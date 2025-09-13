import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertArtistSchema,
  insertAlbumSchema,
  insertTrackSchema, 
  insertPlaylistSchema 
} from "@shared/schema";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import multer from "multer";
import Stripe from "stripe";
import { uploadFile, createSignedDownloadUrl, STORAGE_BUCKETS } from "./supabase";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

if (!process.env.SESSION_SECRET) {
  throw new Error('Missing required session secret: SESSION_SECRET');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
});

const JWT_SECRET = process.env.SESSION_SECRET;
const upload = multer({ storage: multer.memoryStorage() });

// Export webhook handler with raw body parsing (must be registered before JSON parsing)
export const webhookHandler = [
  express.raw({ type: 'application/json' }), 
  async (req: any, res: any) => {
    const sig = req.headers['stripe-signature'] as string;
    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
    } catch (err: any) {
      console.log(`Webhook signature verification failed.`, err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
      case 'invoice.payment_succeeded':
        const invoice = event.data.object as Stripe.Invoice;
        if ((invoice as any).subscription) {
          // Upgrade user to premium and reset download count
          const subscription = await stripe.subscriptions.retrieve((invoice as any).subscription as string);
          if (subscription.customer) {
            const customer = await stripe.customers.retrieve(subscription.customer as string);
            if (customer && !customer.deleted && customer.email) {
              const user = await storage.getUserByEmail(customer.email);
              if (user) {
                // CRITICAL: Upgrade to premium plan
                await storage.updateUser(user.id, { 
                  planType: 'premium',
                  stripeSubscriptionId: subscription.id
                });
                // Reset monthly download count
                await storage.resetDownloadCount(user.id);
                console.log(`User ${user.email} upgraded to premium with subscription ${subscription.id}`);
              }
            }
          }
        }
        break;
      case 'customer.subscription.deleted':
        const subscription = event.data.object as Stripe.Subscription;
        if (subscription.customer) {
          const customer = await stripe.customers.retrieve(subscription.customer as string);
          if (customer && !customer.deleted && customer.email) {
            const user = await storage.getUserByEmail(customer.email);
            if (user) {
              await storage.updateUser(user.id, { 
                planType: 'free',
                stripeSubscriptionId: null 
              });
            }
          }
        }
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  }
];

interface AuthRequest extends Request {
  user?: any;
}

// Middleware to verify JWT token
const authenticateToken = async (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = await storage.getUser(decoded.userId);
    if (!user) {
      return res.sendStatus(401);
    }
    req.user = user;
    next();
  } catch (error) {
    return res.sendStatus(403);
  }
};

// Middleware to check if user is admin
const requireAdmin = (req: any, res: any, next: any) => {
  if (!req.user || req.user.email !== 'admin@anointa.com') {
    return res.sendStatus(403);
  }
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      // Generate JWT token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.json({
        user: { id: user.id, email: user.email, username: user.username, planType: user.planType },
        token,
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate JWT token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.json({
        user: { id: user.id, email: user.email, username: user.username, planType: user.planType },
        token,
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req: any, res) => {
    const user = req.user;
    res.json({
      id: user.id,
      email: user.email,
      username: user.username,
      planType: user.planType,
      downloadsUsed: user.downloadsUsed,
    });
  });

  // Stripe subscription routes
  app.post('/api/create-subscription', authenticateToken, async (req: any, res) => {
    const user = req.user;

    if (user.stripeSubscriptionId) {
      const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId, {
        expand: ['latest_invoice.payment_intent']
      });
      
      // If subscription is in any active state, prevent duplicate subscriptions
      if (['active', 'trialing', 'past_due', 'unpaid'].includes(subscription.status)) {
        return res.status(409).json({ 
          error: { message: 'User already has an active subscription' },
          subscriptionId: subscription.id,
          status: subscription.status
        });
      }
      
      // If incomplete and has payment intent, return client secret to complete payment
      if (subscription.status === 'incomplete' && subscription.latest_invoice && typeof subscription.latest_invoice === 'object') {
        const paymentIntent = (subscription.latest_invoice as any).payment_intent;
        if (paymentIntent && typeof paymentIntent === 'object') {
          return res.json({
            subscriptionId: subscription.id,
            clientSecret: paymentIntent.client_secret,
          });
        }
      }
    }

    try {
      let customerId = user.stripeCustomerId;
      
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: user.email,
          name: user.username,
        });
        customerId = customer.id;
        await storage.updateStripeCustomerId(user.id, customerId);
      }

      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{
          price: process.env.STRIPE_PRICE_ID || 'price_1234567890', // This should be set in environment
        }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
        metadata: {
          userId: user.id  // For reliable webhook mapping
        }
      });

      await storage.updateUserStripeInfo(user.id, {
        customerId: customerId,
        subscriptionId: subscription.id
      });

      // Use payment_intent.client_secret for Stripe API
      const paymentIntent = (subscription.latest_invoice as any)?.payment_intent;
      const clientSecret = paymentIntent && typeof paymentIntent === 'object' ? paymentIntent.client_secret : null;
      res.json({
        subscriptionId: subscription.id,
        clientSecret,
      });
    } catch (error: any) {
      return res.status(400).json({ error: { message: error.message } });
    }
  });

  // Note: Webhook is registered in server/index.ts before JSON parsing


  // Tracks routes
  app.get("/api/tracks", async (req, res) => {
    try {
      const tracks = await storage.getTracks();
      res.json(tracks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/tracks/featured", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 8;
      const tracks = await storage.getFeaturedTracks(limit);
      res.json(tracks);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/tracks/:id", async (req, res) => {
    try {
      const track = await storage.getTrack(req.params.id);
      if (!track) {
        return res.status(404).json({ message: "Track not found" });
      }
      res.json(track);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Download route for premium users
  app.post("/api/tracks/:id/download", authenticateToken, async (req: any, res) => {
    const user = req.user;
    const trackId = req.params.id;

    if (user.planType !== 'premium') {
      return res.status(403).json({ message: "Premium subscription required" });
    }

    try {
      // Check current month download count from database (more accurate than user.downloadsUsed)
      const currentDownloads = await storage.getDownloadCount(user.id);
      if (currentDownloads >= 10) {
        return res.status(403).json({ 
          message: "Monthly download limit reached", 
          downloadsUsed: currentDownloads,
          limit: 10 
        });
      }

      const track = await storage.getTrack(trackId);
      if (!track) {
        return res.status(404).json({ message: "Track not found" });
      }

      // Generate a signed URL for secure download first
      let downloadUrl: string;
      
      if (track.audioStoragePath) {
        // Use the stored storage path for secure signed URL
        try {
          downloadUrl = await createSignedDownloadUrl(STORAGE_BUCKETS.AUDIO, track.audioStoragePath, 3600); // 1 hour expiry
        } catch (error) {
          console.error('Failed to create signed URL:', error);
          return res.status(500).json({ message: "Unable to generate download link" });
        }
      } else {
        // Fallback for external URLs (non-Supabase files)
        downloadUrl = track.audioUrl;
      }
      
      // Record the download only after successful URL generation
      await storage.recordDownload({ userId: user.id, trackId });
      
      res.json({ downloadUrl });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get streaming URL for track (requires authentication for full streams)
  app.get("/api/tracks/:id/stream", authenticateToken, async (req: any, res) => {
    try {
      const trackId = req.params.id;
      const track = await storage.getTrack(trackId);
      
      if (!track) {
        return res.status(404).json({ message: "Track not found" });
      }

      const user = req.user;
      let streamUrl: string;
      let streamType = 'full';
      
      if (track.audioStoragePath) {
        // Generate signed URL for streaming with reduced expiry for security
        try {
          streamUrl = await createSignedDownloadUrl(STORAGE_BUCKETS.AUDIO, track.audioStoragePath, 600); // 10 minutes for security
        } catch (error) {
          console.error('Failed to create streaming URL:', error);
          return res.status(500).json({ message: "Unable to generate streaming URL" });
        }
      } else {
        // External URL, return directly
        streamUrl = track.audioUrl;
      }
      
      res.json({ streamUrl, streamType, expiresIn: 600 });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Stream preview of track (server-side proxy, 20-second limit enforced)
  app.get("/api/tracks/:id/preview", async (req, res) => {
    try {
      const trackId = req.params.id;
      const track = await storage.getTrack(trackId);
      
      if (!track) {
        return res.status(404).json({ message: "Track not found" });
      }

      if (!track.audioStoragePath) {
        return res.status(400).json({ message: "Preview not available for external files" });
      }

      // Create a temporary signed URL for server-side fetching only
      const signedUrl = await createSignedDownloadUrl(STORAGE_BUCKETS.AUDIO, track.audioStoragePath, 300);
      
      // Fetch the audio file from Supabase
      const audioResponse = await fetch(signedUrl);
      if (!audioResponse.ok) {
        throw new Error('Failed to fetch audio file');
      }

      // Set appropriate headers for audio streaming
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('X-Preview-Duration', '20'); // Hint for client
      res.setHeader('Cache-Control', 'public, max-age=300'); // 5 minute cache
      
      // Calculate approximate byte range for 20 seconds (rough estimate: 320kbps = 40KB/sec * 20sec = 800KB)
      const maxPreviewBytes = 800 * 1024; // 800KB approximation for 20 seconds
      
      if (!audioResponse.body) {
        throw new Error('No audio data available');
      }

      // Stream only the first portion of the file
      const reader = audioResponse.body.getReader();
      let bytesRead = 0;
      
      try {
        while (bytesRead < maxPreviewBytes) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const remainingBytes = maxPreviewBytes - bytesRead;
          const chunkToSend = value.length <= remainingBytes ? value : value.slice(0, remainingBytes);
          
          res.write(chunkToSend);
          bytesRead += chunkToSend.length;
          
          if (chunkToSend.length < value.length) break; // We've hit our limit
        }
      } finally {
        reader.releaseLock();
      }
      
      res.end();
    } catch (error: any) {
      console.error('Preview streaming error:', error);
      res.status(500).json({ message: "Unable to stream preview" });
    }
  });

  // Stream tracking
  app.post("/api/tracks/:id/stream", async (req, res) => {
    try {
      const { duration, isPreview, userId } = req.body;
      const trackId = req.params.id;

      await storage.recordStream({
        userId: userId || null,
        trackId,
        duration,
        isPreview: isPreview || false,
      });

      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Playlists routes
  app.get("/api/playlists", authenticateToken, async (req: any, res) => {
    try {
      const playlists = await storage.getPlaylistsByUser(req.user.id);
      res.json(playlists);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/playlists/:id", authenticateToken, async (req: any, res) => {
    try {
      const playlist = await storage.getPlaylist(req.params.id);
      if (!playlist || playlist.userId !== req.user.id) {
        return res.status(404).json({ message: "Playlist not found" });
      }
      res.json(playlist);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/playlists", authenticateToken, async (req: any, res) => {
    try {
      const playlistData = insertPlaylistSchema.parse({
        ...req.body,
        userId: req.user.id,
      });
      
      const playlist = await storage.createPlaylist(playlistData);
      res.json(playlist);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/playlists/:id/tracks", authenticateToken, async (req: any, res) => {
    try {
      const { trackId } = req.body;
      const playlistId = req.params.id;

      // Verify playlist ownership
      const playlist = await storage.getPlaylist(playlistId);
      if (!playlist || playlist.userId !== req.user.id) {
        return res.status(404).json({ message: "Playlist not found" });
      }

      await storage.addTrackToPlaylist(playlistId, trackId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/playlists/:id/tracks/:trackId", authenticateToken, async (req: any, res) => {
    try {
      const { id: playlistId, trackId } = req.params;

      // Verify playlist ownership
      const playlist = await storage.getPlaylist(playlistId);
      if (!playlist || playlist.userId !== req.user.id) {
        return res.status(404).json({ message: "Playlist not found" });
      }

      await storage.removeTrackFromPlaylist(playlistId, trackId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Favorites routes
  app.get("/api/favorites", authenticateToken, async (req: any, res) => {
    try {
      const favorites = await storage.getFavorites(req.user.id);
      res.json(favorites);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/favorites", authenticateToken, async (req: any, res) => {
    try {
      const { trackId } = req.body;
      await storage.addFavorite(req.user.id, trackId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/favorites/:trackId", authenticateToken, async (req: any, res) => {
    try {
      await storage.removeFavorite(req.user.id, req.params.trackId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Admin routes
  app.get("/api/admin/analytics", authenticateToken, requireAdmin, async (req, res) => {
    try {
      const analytics = await storage.getAnalytics();
      res.json(analytics);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/admin/artists", authenticateToken, requireAdmin, async (req, res) => {
    try {
      const artistData = insertArtistSchema.parse(req.body);
      const artist = await storage.createArtist(artistData);
      res.json(artist);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/admin/albums", authenticateToken, requireAdmin, async (req, res) => {
    try {
      const albumData = insertAlbumSchema.parse(req.body);
      const album = await storage.createAlbum(albumData);
      res.json(album);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.post("/api/admin/tracks", authenticateToken, requireAdmin, upload.single('audio'), async (req, res) => {
    try {
      const trackData = insertTrackSchema.parse({
        ...req.body,
        duration: parseInt(req.body.duration),
      });
      
      let audioUrl: string;
      let audioStoragePath: string | null = null;
      
      if (req.file) {
        // Upload audio file to Supabase Storage
        const fileName = `${Date.now()}-${req.file.originalname}`;
        const filePath = `tracks/${fileName}`;
        
        // Store the file path, not the public URL
        audioStoragePath = filePath;
        
        try {
          const uploadResult = await uploadFile(
            STORAGE_BUCKETS.AUDIO,
            filePath,
            req.file.buffer,
            { contentType: req.file.mimetype }
          );
          // Use a placeholder URL for audioUrl field (since we use audioStoragePath for actual access)
          audioUrl = `supabase://${STORAGE_BUCKETS.AUDIO}/${uploadResult.path}`;
        } catch (error) {
          return res.status(500).json({ message: "Failed to upload audio file" });
        }
      } else if (req.body.audioUrl) {
        audioUrl = req.body.audioUrl;
      } else {
        return res.status(400).json({ message: "Audio file or URL is required" });
      }
      
      const track = await storage.createTrack({
        ...trackData,
        audioUrl,
        audioStoragePath,
      });
      res.json(track);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
