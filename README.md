# 🎵 Anointa - Gospel Music Streaming Service

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org/)

> A modern, luxurious gospel music streaming platform with professional Spotify-style dark theme interface, featuring tiered subscriptions and seamless user experience.

## 📖 Table of Contents

- [🎯 Overview](#-overview)
- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🚀 Tech Stack](#-tech-stack)
- [⚡ Quick Start](#-quick-start)
- [🔧 Environment Setup](#-environment-setup)
- [📊 Database Schema](#-database-schema)
- [🛠️ Development](#️-development)
- [📱 API Documentation](#-api-documentation)
- [🎨 UI Components](#-ui-components)
- [🔐 Authentication](#-authentication)
- [💳 Payment Integration](#-payment-integration)
- [📁 Project Structure](#-project-structure)
- [🚀 Deployment](#-deployment)
- [🧪 Testing](#-testing)
- [📋 Troubleshooting](#-troubleshooting)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🎯 Overview

**Anointa.com** is a premium gospel music streaming service that provides a curated listening experience for gospel music enthusiasts. The platform offers a modern, responsive interface with comprehensive playlist management, secure user authentication, and administrative tools for content management.

### 🎭 Brand Identity
- **Logo**: Beautiful golden Anointa logo featuring a cross with treble clef and musical waves
- **Design**: Professional dark theme streaming interface matching Spotify/Apple Music aesthetics
- **Mission**: Discover the world's most uplifting gospel music collection

### 💎 Subscription Model
| Plan | Price | Features |
|------|-------|----------|
| **Visitor** | Free | 20-second previews of all tracks |
| **Free** | Free | Unlimited streaming after registration |
| **Premium** | $9.99/month | Unlimited streaming + 10 MP3 downloads/month |

## ✨ Features

### 🎵 Core Music Features
- **🎧 High-Quality Streaming**: Seamless audio playback with custom controls
- **⏯️ Smart Preview System**: 20-second previews for unauthenticated users
- **📱 Responsive Audio Player**: Bottom-fixed player with play/pause, skip, volume controls
- **🎶 Genre Organization**: Traditional, Contemporary, Praise, Worship, Southern, Urban, Choir
- **📊 Playback Analytics**: Stream tracking and listening history

### 👤 User Experience
- **🎨 Dark Theme Interface**: Professional Spotify-style design with sidebar navigation
- **🔍 Advanced Search**: Search tracks, artists, and albums with real-time filtering
- **❤️ Favorites System**: Like and organize favorite tracks
- **📝 Playlist Management**: Create, edit, and organize custom playlists
- **👤 User Profiles**: Personalized dashboard with listening statistics
- **⚙️ Settings Panel**: Account management and preferences

### 🔐 Authentication & Security
- **🔑 JWT-Based Authentication**: Secure token-based session management
- **🔒 Password Security**: Bcrypt hashing for secure password storage
- **👥 Role-Based Access**: Admin privileges for content management
- **🎫 Plan-Based Features**: Tiered access control (Free vs Premium)

### 💳 Payment & Subscriptions
- **💰 Stripe Integration**: Complete payment processing with subscription management
- **📊 Billing Dashboard**: Customer portal for subscription management
- **📈 Usage Tracking**: Download limits and usage monitoring for premium users
- **🔄 Automatic Billing**: Recurring subscription handling with webhooks

### 👑 Admin Features
- **📁 Content Management**: Upload and manage tracks, albums, and artists
- **🖼️ Media Upload**: Cover art and audio file management via Supabase Storage
- **📊 Analytics Dashboard**: User engagement and streaming statistics
- **⚙️ System Management**: User management and content moderation

## 🏗️ Architecture

### Frontend Architecture
```
React 18 + TypeScript
├── Vite (Build Tool)
├── Wouter (Routing)
├── Tailwind CSS (Styling)
├── Shadcn/ui Components
├── TanStack Query (State Management)
├── React Context (Global State)
└── Audio Player (HTML5 API)
```

### Backend Architecture  
```
Express.js + Node.js
├── Drizzle ORM (Database)
├── PostgreSQL (Database)
├── JWT Authentication
├── Multer (File Upload)
├── Stripe SDK (Payments)
└── Supabase (Storage)
```

### Database Design
```
PostgreSQL
├── Users (Authentication & Profiles)
├── Artists (Music Creators)
├── Albums (Music Collections)
├── Tracks (Individual Songs)
├── Playlists (User Collections)
├── Favorites (User Preferences)
├── Streams (Analytics)
└── Downloads (Usage Tracking)
```

## 🚀 Tech Stack

### Core Technologies
- **Frontend**: React 18.3, TypeScript 5.6, Vite 5.4
- **Backend**: Node.js 20.x, Express.js 4.21, TypeScript
- **Database**: PostgreSQL with Drizzle ORM 0.39
- **Authentication**: JWT + bcrypt password hashing
- **Storage**: Supabase Storage for audio files and media

### UI & Design
- **Styling**: Tailwind CSS 3.4 with custom dark theme
- **Components**: Radix UI primitives + Shadcn/ui components
- **Icons**: Lucide React icon library
- **Typography**: Inter (sans-serif) + Playfair Display (serif)
- **Animations**: Framer Motion + Tailwind CSS animations

### Developer Experience
- **Build Tools**: Vite (frontend) + ESBuild (backend)
- **Type Safety**: TypeScript with Zod schema validation
- **Code Quality**: ESLint + Prettier (implied)
- **Database**: Drizzle ORM with type-safe queries
- **Forms**: React Hook Form + Zod validation

### External Services
- **Payments**: Stripe 18.5 (Subscriptions & Billing)
- **Storage**: Supabase (Audio files & Cover art)
- **Database**: PostgreSQL (Neon/Supabase)
- **Deployment**: Replit (Development & Hosting)

### Development Tools
- **Package Manager**: npm
- **Version Control**: Git
- **Environment**: Node.js 20.x
- **Database Tools**: Drizzle Kit (migrations)
- **Build Process**: Vite + TypeScript compilation

## ⚡ Quick Start

### Prerequisites
- Node.js 20.x or higher
- PostgreSQL database
- Stripe account (for payments)
- Supabase account (for storage)

### 1. Clone & Install
```bash
git clone <repository-url>
cd anointa
npm install
```

### 2. Environment Setup
Create `.env` file with required environment variables:

```env
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Authentication
SESSION_SECRET=your-super-secret-jwt-key

# Stripe Payment Processing
STRIPE_SECRET_KEY=sk_test_...
VITE_STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_PRICE_ID=price_...

# Supabase Storage
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 3. Database Setup
```bash
# Push schema to database
npm run db:push

# If you get data-loss warnings, force the push:
npm run db:push --force

# The app will automatically seed sample data on first run
```

**Note**: PostgreSQL is required for this application - the schema includes advanced features like UUIDs and enums that require a proper database backend.

### 4. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### 5. Admin Access
- Create a user account with email: `admin@anointa.com`
- **Important**: This is a temporary admin system based on email matching. For production use, implement proper role-based permissions in the database schema.

## 🔧 Environment Setup

### Required Environment Variables

#### Database Configuration
```env
DATABASE_URL=postgresql://username:password@hostname:port/database
```

#### Authentication
```env
SESSION_SECRET=your-256-bit-secret-key-for-jwt-signing
```

#### Stripe Payment Processing
```env
STRIPE_SECRET_KEY=sk_live_... # or sk_test_... for testing
VITE_STRIPE_PUBLIC_KEY=pk_live_... # or pk_test_... for testing
STRIPE_PRICE_ID=price_... # Your premium subscription price ID
STRIPE_WEBHOOK_SECRET=whsec_... # For webhook verification (see webhook setup below)
```

**Critical**: For Stripe webhooks to work, you must configure raw body parsing. See [Stripe Webhook Setup](#stripe-webhook-setup) section.

#### Supabase Storage
```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key # NEVER expose to frontend!
```

**Required Buckets**: The app needs these Supabase Storage buckets:
- `audio-files` - For MP3 tracks (private, requires authentication)
- `cover-art` - For album covers (public read access)
- `profile-images` - For user avatars (private)

#### Supabase Storage Setup
Create the required buckets in your Supabase dashboard:

1. **Create Buckets**:
   ```sql
   -- Run in Supabase SQL Editor
   INSERT INTO storage.buckets (id, name, public) VALUES 
   ('audio-files', 'audio-files', false),
   ('cover-art', 'cover-art', true),
   ('profile-images', 'profile-images', false);
   ```

2. **Set Bucket Policies**:
   ```sql
   -- Public read access for cover art
   CREATE POLICY "Public read access for cover art" ON storage.objects
   FOR SELECT USING (bucket_id = 'cover-art');
   
   -- Authenticated users can upload to audio-files  
   CREATE POLICY "Authenticated users can upload audio" ON storage.objects
   FOR INSERT WITH CHECK (bucket_id = 'audio-files' AND auth.role() = 'authenticated');
   
   -- Admin can manage all files
   CREATE POLICY "Admin full access" ON storage.objects
   FOR ALL USING (auth.jwt() ->> 'email' = 'admin@anointa.com');
   ```

3. **Test Storage Access**:
   ```bash
   # Test upload (requires admin JWT)
   curl -X POST https://your-project.supabase.co/storage/v1/object/audio-files/test.mp3 \
     -H "Authorization: Bearer YOUR_SUPABASE_JWT" \
     -F "file=@test.mp3"
   ```

### Optional Environment Variables
```env
NODE_ENV=development # or production
VITE_APP_NAME=Anointa # App name for frontend
```

## 📊 Database Schema

### Core Entities

#### Users Table
```sql
users (
  id: varchar (UUID, Primary Key)
  email: text (Unique, Not Null)
  username: text (Unique, Not Null) 
  password: text (Hashed, Not Null)
  plan_type: enum('free', 'premium') DEFAULT 'free'
  stripe_customer_id: text
  stripe_subscription_id: text
  downloads_used: integer DEFAULT 0
  downloads_reset_date: timestamp
  created_at: timestamp DEFAULT now()
)
```

#### Artists Table  
```sql
artists (
  id: varchar (UUID, Primary Key)
  name: text (Not Null)
  bio: text
  image_url: text
  created_at: timestamp DEFAULT now()
)
```

#### Albums Table
```sql
albums (
  id: varchar (UUID, Primary Key)
  title: text (Not Null)
  artist_id: varchar (Foreign Key → artists.id)
  cover_url: text
  release_date: timestamp  
  created_at: timestamp DEFAULT now()
)
```

#### Tracks Table
```sql
tracks (
  id: varchar (UUID, Primary Key)
  title: text (Not Null)
  artist_id: varchar (Foreign Key → artists.id)
  album_id: varchar (Foreign Key → albums.id)
  audio_url: text (Public preview URL)
  audio_storage_path: text (Secure Supabase path)
  duration: integer (Seconds, Not Null)
  genre: enum('traditional', 'contemporary', 'praise', 'worship', 'southern', 'urban', 'choir')
  is_visible: boolean DEFAULT true
  created_at: timestamp DEFAULT now()
)
```

#### Playlists & Relationships
```sql
playlists (
  id: varchar (UUID, Primary Key)
  name: text (Not Null)
  user_id: varchar (Foreign Key → users.id)
  is_public: boolean DEFAULT false
  created_at: timestamp DEFAULT now()
)

playlist_tracks (
  id: varchar (UUID, Primary Key)
  playlist_id: varchar (Foreign Key → playlists.id)
  track_id: varchar (Foreign Key → tracks.id)
  position: integer (Not Null)
  added_at: timestamp DEFAULT now()
)

favorites (
  id: varchar (UUID, Primary Key)
  user_id: varchar (Foreign Key → users.id)
  track_id: varchar (Foreign Key → tracks.id)
  created_at: timestamp DEFAULT now()
)
```

#### Analytics Tables
```sql
streams (
  id: varchar (UUID, Primary Key)
  user_id: varchar (Foreign Key → users.id, Nullable)
  track_id: varchar (Foreign Key → tracks.id)
  duration: integer (Seconds listened)
  is_preview: boolean DEFAULT false
  created_at: timestamp DEFAULT now()
)

downloads (
  id: varchar (UUID, Primary Key)
  user_id: varchar (Foreign Key → users.id)
  track_id: varchar (Foreign Key → tracks.id)
  created_at: timestamp DEFAULT now()
)
```

## 🛠️ Development

### Available Scripts
```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production  
npm run start        # Start production server

# Database
npm run db:push      # Push schema changes to database
npm run check        # TypeScript type checking
```

### Development Workflow

#### 1. Frontend Development
- Components are located in `client/src/components/`
- Pages are in `client/src/pages/`
- Use TypeScript for all components
- Follow the existing component patterns (functional components + hooks)
- Utilize Tailwind CSS for styling
- Use Shadcn/ui components for consistency

#### 2. Backend Development  
- API routes are defined in `server/routes.ts`
- Use Drizzle ORM for database operations
- Follow RESTful API conventions
- Implement proper error handling and validation
- Use TypeScript interfaces from `shared/schema.ts`

#### 3. Database Changes
1. Update schema in `shared/schema.ts`
2. Run `npm run db:push` to apply changes
3. Update TypeScript types if needed
4. Test the changes locally

#### 4. Adding New Features
1. Define data models in `shared/schema.ts` 
2. Create API endpoints in `server/routes.ts`
3. Update storage interface in `server/storage.ts`
4. Build frontend components in `client/src/`
5. Add routing in `client/src/App.tsx`

### Code Style Guidelines

#### React Components
```tsx
// Use functional components with TypeScript
interface Props {
  title: string;
  onAction: () => void;
}

export function MyComponent({ title, onAction }: Props) {
  const [state, setState] = useState<string>('');
  
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{title}</h1>
      <Button onClick={onAction}>Action</Button>
    </div>
  );
}
```

#### API Routes
```typescript
app.get('/api/resource', authenticateToken, async (req: any, res) => {
  try {
    const data = await storage.getResource(req.user.id);
    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});
```

## 📱 API Documentation

### Authentication Endpoints

#### POST `/api/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "username": "string (required)",
  "email": "string (required, valid email)",
  "password": "string (required, min 6 characters)"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com", 
    "username": "username",
    "planType": "free"
  },
  "token": "jwt-token"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### POST `/api/auth/login`
Authenticate user and receive access token.

**Request Body:**
```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "username", 
    "planType": "free|premium"
  },
  "token": "jwt-token"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### GET `/api/auth/me`
Get current user information (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "username",
  "planType": "free|premium",
  "downloadsUsed": 0
}
```

### Music Endpoints

#### GET `/api/tracks`
Get all visible tracks with artist and album information.

**Response:**
```json
[
  {
    "id": "uuid",
    "title": "Amazing Grace",
    "duration": 240,
    "genre": "traditional",
    "audioUrl": "https://...",
    "artist": {
      "id": "uuid", 
      "name": "Artist Name"
    },
    "album": {
      "id": "uuid",
      "title": "Album Title",
      "coverUrl": "https://..."
    },
    "isFavorite": false
  }
]
```

#### GET `/api/tracks/featured`
Get featured tracks for homepage display.

#### GET `/api/tracks/:id/stream`
Stream a track (requires authentication for full tracks).

**Parameters:**
- `preview`: boolean - if true, returns 20-second preview

#### GET `/api/tracks/:id/download`  
Download track as MP3 (requires premium subscription).

**Headers:**
```
Authorization: Bearer <jwt-token>
```

### Playlist Endpoints

#### GET `/api/playlists`
Get user's playlists (requires authentication).

#### POST `/api/playlists`
Create a new playlist.

**Request Body:**
```json
{
  "name": "string (required)"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/playlists \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "My Gospel Favorites"}'
```

#### GET `/api/playlists/:id`
Get playlist with tracks.

#### DELETE `/api/playlists/:id`
Delete a playlist.

#### POST `/api/playlists/:id/tracks`
Add track to playlist.

**Request Body:**
```json
{
  "trackId": "uuid (required)"
}
```

#### DELETE `/api/playlists/:playlistId/tracks/:trackId`
Remove track from playlist.

### Favorites Endpoints

#### GET `/api/favorites`
Get user's favorite tracks.

#### POST `/api/favorites`
Add track to favorites.

**Request Body:**
```json
{
  "trackId": "uuid (required)"
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/favorites \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"trackId": "track-uuid-here"}'
```

#### DELETE `/api/favorites/:trackId`
Remove track from favorites.

### Admin Endpoints

All admin endpoints require admin privileges (`admin@anointa.com` email).

#### POST `/api/admin/artists`
Create a new artist.

#### POST `/api/admin/albums`  
Create a new album.

#### POST `/api/admin/tracks`
Upload a new track with audio file.

**Content-Type:** `multipart/form-data`

**Form Data:**
- `title`: string
- `artistId`: uuid
- `albumId`: uuid (optional)
- `genre`: string
- `duration`: number
- `audioFile`: File (.mp3)

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/admin/tracks \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
  -F "title=Amazing Grace" \
  -F "artistId=artist-uuid-here" \
  -F "albumId=album-uuid-here" \
  -F "genre=traditional" \
  -F "duration=240" \
  -F "audioFile=@/path/to/track.mp3"
```

### Payment Endpoints

#### POST `/api/create-subscription`
Create Stripe subscription for premium plan.

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "subscriptionId": "sub_...",
  "clientSecret": "pi_..._secret_..."
}
```

**Example cURL:**
```bash
curl -X POST http://localhost:5000/api/create-subscription \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"
```

**Note**: Uses Stripe API with `payment_intent.client_secret` for payment confirmation.

#### POST `/api/stripe/webhook`
Stripe webhook for subscription events.

**Headers:**
```
stripe-signature: t=...,v1=...
```

**Body:** Raw Stripe event payload

**Supported Events:**
- `invoice.payment_succeeded` - Resets monthly download limit
- `customer.subscription.deleted` - Downgrades user to free plan

### Error Handling

All endpoints return consistent error format:

```json
{
  "message": "Error description",
  "error": "Error details (development only)"
}
```

**HTTP Status Codes:**
- `200`: Success
- `400`: Bad Request (validation errors)
- `401`: Unauthorized (missing/invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

## 🎨 UI Components

### Design System

#### Colors (Dark Theme)
```css
:root {
  --background: hsl(0 0% 0%);           /* Pure black */
  --foreground: hsl(0 0% 98%);          /* Near white */
  --card: hsl(0 0% 7%);                 /* Dark gray */
  --card-foreground: hsl(0 0% 98%);     /* Near white */
  --primary: hsl(142.1 76.2% 36.3%);    /* Green accent */
  --primary-foreground: hsl(355.7 100% 97.3%); /* Light text */
  --secondary: hsl(240 3.7% 15.9%);     /* Medium gray */
  --muted: hsl(240 3.7% 15.9%);         /* Muted gray */
  --accent: hsl(240 3.7% 15.9%);        /* Accent gray */
  --destructive: hsl(0 62.8% 30.6%);    /* Red for errors */
  --border: hsl(240 3.7% 15.9%);        /* Border gray */
  --input: hsl(240 3.7% 15.9%);         /* Input gray */
  --ring: hsl(142.1 76.2% 36.3%);       /* Focus ring */
  
  /* Anointa Brand Colors */
  --gold: hsl(45 100% 51%);             /* Golden accent */
  --gold-dark: hsl(38 92% 50%);         /* Darker gold */
}
```

#### Typography
- **Primary Font**: Inter (sans-serif) - Clean, modern readability
- **Display Font**: Playfair Display (serif) - Elegant headings
- **Logo Font**: Custom styling with gradient effects

#### Component Library
All components are built on Radix UI primitives with Tailwind CSS styling:

- **Buttons**: Multiple variants (default, destructive, outline, secondary, ghost)
- **Forms**: Controlled inputs with validation and error handling
- **Navigation**: Sidebar navigation with active states
- **Cards**: Content containers with consistent spacing
- **Dialogs**: Modal overlays for actions and forms
- **Dropdowns**: Menu and selection components
- **Toast**: Notification system for user feedback

### Key Components

#### AudioPlayer (`client/src/components/audio-player.tsx`)
- Fixed bottom position
- Play/pause, skip, volume controls
- Progress bar with seeking
- Track information display
- Queue management

#### Navigation (`client/src/components/navigation.tsx`)  
- Left sidebar layout
- Logo and brand identity
- Navigation menu with active states
- User profile and upgrade prompt
- Responsive design for mobile

#### TrackCard (`client/src/components/track-card.tsx`)
- Album artwork display
- Track metadata (title, artist, duration)
- Play button overlay
- Favorite toggle
- Hover effects and animations

#### AuthModal (`client/src/components/auth-modal.tsx`)
- Login/Register tabs
- Form validation with Zod
- Error handling and feedback
- Social proof and branding

### Layout System

#### Page Structure
```tsx
<div className="flex h-screen bg-black text-white">
  {/* Sidebar Navigation */}
  <div className="w-64 bg-black border-r border-gray-800">
    <Navigation />
  </div>
  
  {/* Main Content */}
  <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
    {/* Top Bar */}
    <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md">
      <TopBar />
    </div>
    
    {/* Page Content */}
    <div className="p-6">
      <PageContent />
    </div>
  </div>
</div>
```

#### Grid Systems
- **Track Grid**: Responsive grid (2-6 columns) for music browsing
- **Playlist Grid**: Card-based layout for playlist overview  
- **Dashboard Grid**: Mixed layout with quick actions and content sections

### Responsive Design
- **Mobile First**: Tailwind's mobile-first breakpoint system
- **Sidebar Collapse**: Navigation adapts to screen size
- **Touch Friendly**: Large tap targets for mobile devices
- **Flexible Grids**: Content adapts from 1-6 columns based on screen size

## 🔐 Authentication

### JWT Implementation

#### Token Structure
```javascript
{
  "userId": "uuid",
  "email": "user@example.com", 
  "iat": 1640995200, // Issued at
  "exp": 1641081600  // Expires (24 hours)
}
```

#### Authentication Middleware
```typescript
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
```

### Frontend Authentication State

#### useAuth Hook
```typescript
const { user, login, register, logout } = useAuth();

// Login
await login(email, password);

// Register  
await register(email, username, password);

// Logout
logout();

// Check authentication
if (user) {
  // User is authenticated
}
```

#### Protected Routes
```typescript
function ProtectedPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!user) {
      setLocation('/auth');
    }
  }, [user]);

  if (!user) return null;
  
  return <PageContent />;
}
```

### Password Security
- **Hashing**: bcrypt with salt rounds (10)
- **Validation**: Minimum 6 characters required
- **Storage**: Only hashed passwords stored in database

### Session Management
- **Token Storage**: localStorage for persistence
- **Auto-refresh**: Token validation on app startup
- **Logout**: Clears token and redirects to home

## 💳 Payment Integration

### Stripe Configuration

#### Subscription Model
- **Premium Plan**: $9.99/month recurring subscription
- **Features**: Unlimited streaming + 10 downloads/month
- **Payment Methods**: Credit/debit cards via Stripe

#### Implementation Flow
1. User clicks "Upgrade to Premium"
2. Stripe customer created (if new)
3. Subscription created with payment intent
4. Frontend handles 3D Secure authentication
5. Webhook updates user plan on successful payment
6. Download limits reset monthly via webhook

### Frontend Integration
```typescript
// Create subscription
const { subscriptionId, clientSecret } = await apiCall('/api/create-subscription');

// Handle payment with Stripe Elements
const { error } = await stripe.confirmPayment({
  elements,
  confirmParams: {
    return_url: `${window.location.origin}/subscription/success`,
  },
});
```

### Backend Integration
```typescript
// Create Stripe subscription
const subscription = await stripe.subscriptions.create({
  customer: customerId,
  items: [{ price: process.env.STRIPE_PRICE_ID }],
  payment_behavior: 'default_incomplete',
  expand: ['latest_invoice.confirmation_secret'],
});

// Return client secret for frontend
res.json({
  subscriptionId: subscription.id,
  clientSecret: subscription.latest_invoice?.confirmation_secret
});
```

### Webhook Handling
```typescript
app.post('/api/stripe/webhook', async (req, res) => {
  const event = stripe.webhooks.constructEvent(
    req.body, 
    req.headers['stripe-signature'], 
    process.env.STRIPE_WEBHOOK_SECRET
  );

  switch (event.type) {
    case 'invoice.payment_succeeded':
      // Reset download count for billing period
      await storage.resetDownloadCount(userId);
      break;
      
    case 'customer.subscription.deleted':
      // Downgrade user to free plan
      await storage.updateUserPlan(userId, 'free');
      break;
  }
});
```

### Download Limits
- **Tracking**: Each download increments `downloads_used`
- **Reset**: Monthly reset via Stripe webhooks on successful billing
- **Enforcement**: API blocks downloads when limit reached
- **UI Feedback**: Progress indicator shows usage (X/10 downloads)

### Stripe Webhook Setup

**Critical**: Stripe webhooks require raw body access for signature verification. Here's the Express middleware configuration:

```typescript
// IMPORTANT: Add webhook route BEFORE express.json() middleware
app.post('/api/stripe/webhook', 
  express.raw({ type: 'application/json' }), // Raw body required for signature verification
  async (req, res) => {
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
        // Reset monthly download limit
        break;
      case 'customer.subscription.deleted':
        // Downgrade user to free plan
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  }
);

// JSON parser for other routes (must come AFTER webhook route)
app.use(express.json());
```

#### Production Webhook Configuration
1. **Create Webhook Endpoint in Stripe Dashboard**:
   - URL: `https://yourdomain.com/api/stripe/webhook`
   - Events: `invoice.payment_succeeded`, `customer.subscription.deleted`
   - Copy the webhook secret to `STRIPE_WEBHOOK_SECRET`

2. **Testing with Stripe CLI**:
   ```bash
   # Install Stripe CLI
   npm install -g stripe
   
   # Forward webhooks to local development
   stripe listen --forward-to localhost:5000/api/stripe/webhook
   
   # Trigger test events
   stripe trigger invoice.payment_succeeded
   ```

3. **Common Webhook Errors**:
   - **"Invalid signature"**: Check `STRIPE_WEBHOOK_SECRET` and ensure raw body parsing
   - **"No handler"**: Verify event types match those in switch statement
   - **"Customer not found"**: Ensure Stripe customer email matches user records

#### Webhook Event Flow
```typescript
// invoice.payment_succeeded → Reset download count
// customer.subscription.deleted → Downgrade to free plan
```

## 📁 Project Structure

```
anointa/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── admin-track-form.tsx # Admin track upload form
│   │   │   ├── audio-player.tsx     # Global audio player component
│   │   │   ├── auth-modal.tsx       # Login/register modal
│   │   │   ├── navigation.tsx       # Sidebar navigation
│   │   │   ├── playlist-dialog.tsx  # Create playlist modal
│   │   │   ├── track-card.tsx       # Track display component
│   │   │   └── ui/                  # Shadcn/ui base components
│   │   ├── hooks/                   # Custom React hooks
│   │   │   ├── use-audio.tsx        # Audio player state management
│   │   │   ├── use-auth.tsx         # Authentication context
│   │   │   ├── use-mobile.tsx       # Mobile responsiveness
│   │   │   └── use-toast.ts         # Toast notification system
│   │   ├── lib/                     # Utility libraries
│   │   │   ├── queryClient.ts       # TanStack Query configuration
│   │   │   ├── supabase.ts          # Supabase client setup
│   │   │   └── utils.ts             # Helper utilities
│   │   ├── pages/                   # Application pages/routes
│   │   │   ├── admin.tsx            # Admin content management
│   │   │   ├── auth.tsx             # Login/register page
│   │   │   ├── dashboard.tsx        # User music library
│   │   │   ├── favorites.tsx        # Liked songs page
│   │   │   ├── home.tsx             # Homepage with featured content
│   │   │   ├── not-found.tsx        # 404 error page
│   │   │   ├── playlists.tsx        # Playlist management
│   │   │   ├── settings.tsx         # Account settings
│   │   │   └── subscribe.tsx        # Premium subscription page
│   │   ├── assets/                  # Static assets (images, icons)
│   │   ├── App.tsx                  # Main app component with routing
│   │   ├── index.css                # Global styles and Tailwind
│   │   └── main.tsx                 # React app entry point
│   └── index.html                   # HTML template with meta tags
├── server/                          # Backend Express application  
│   ├── index.ts                     # Server entry point
│   ├── routes.ts                    # API route definitions
│   ├── storage.ts                   # Database interface layer
│   ├── supabase.ts                  # Supabase admin client
│   ├── seed-data.ts                 # Database seeding script
│   └── vite.ts                      # Vite development server integration
├── shared/                          # Shared TypeScript definitions
│   └── schema.ts                    # Database schema and types
├── attached_assets/                 # User uploaded assets
│   └── anointa-logo3_*.png         # Brand logo files
├── components.json                  # Shadcn/ui configuration
├── drizzle.config.ts                # Database migration configuration
├── package.json                     # Dependencies and scripts
├── postcss.config.js                # PostCSS configuration
├── tailwind.config.ts               # Tailwind CSS configuration  
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite build configuration
├── replit.md                        # Replit-specific documentation
└── README.md                        # This file
```

### File Organization Principles

#### Separation of Concerns
- **client/**: All frontend code (React, UI components, pages)
- **server/**: All backend code (Express, API routes, business logic)
- **shared/**: Code shared between frontend and backend (types, schemas)

#### Component Structure
- **components/ui/**: Base UI components (buttons, inputs, cards)
- **components/**: Business-specific components (auth, audio, navigation)
- **pages/**: Route components representing full pages
- **hooks/**: Custom React hooks for state management

#### Backend Architecture
- **routes.ts**: All API endpoints and route handlers
- **storage.ts**: Database abstraction layer with type-safe methods
- **supabase.ts**: File storage and external service integrations

#### Configuration Files
- **Tailwind**: Custom theming and utility classes
- **TypeScript**: Strict type checking across entire codebase
- **Vite**: Modern build tooling with hot reload
- **Drizzle**: Database schema and migration management

## 🚀 Deployment

### Production Build
```bash
# Build frontend and backend
npm run build

# Start production server
npm run start
```

### Environment Variables (Production)
Ensure all environment variables are set in production:

```env
NODE_ENV=production
DATABASE_URL=postgresql://... # Production database
SESSION_SECRET=... # Strong secret key
STRIPE_SECRET_KEY=sk_live_... # Live Stripe keys
VITE_STRIPE_PUBLIC_KEY=pk_live_...
SUPABASE_URL=... # Production Supabase project
```

### Database Deployment
```bash
# Apply schema to production database
npm run db:push
```

### CDN & Assets
- Audio files stored in Supabase Storage
- Cover art and media via Supabase CDN
- Frontend assets bundled by Vite

### Health Checks
The server includes basic health monitoring:
- Database connection verification
- Automatic data seeding
- Error logging and monitoring

### Performance Considerations
- **Caching**: TanStack Query caches API responses
- **Code Splitting**: Vite automatically splits bundles
- **Image Optimization**: Supabase Storage handles image optimization  
- **Database Indexing**: Primary keys and foreign keys indexed
- **Connection Pooling**: PostgreSQL connection pooling enabled

### Scaling Recommendations
- **Database**: Use read replicas for analytics queries
- **Storage**: Supabase Storage scales automatically
- **CDN**: Enable Supabase CDN for global asset delivery
- **Monitoring**: Add application monitoring (e.g., Sentry)
- **Load Balancing**: Use multiple server instances if needed

## 🧪 Testing

### Testing Strategy

#### Manual Testing Checklist

**Authentication Flow:**
- [ ] User registration with validation
- [ ] User login with correct/incorrect credentials  
- [ ] JWT token persistence across sessions
- [ ] Logout functionality
- [ ] Protected route access

**Music Streaming:**
- [ ] Preview playback (20 seconds for non-authenticated)
- [ ] Full track streaming (authenticated users)
- [ ] Audio player controls (play, pause, seek, volume)
- [ ] Track progression and queue management

**User Features:**
- [ ] Track favoriting/unfavoriting
- [ ] Playlist creation, editing, deletion
- [ ] Adding/removing tracks from playlists
- [ ] Search and filtering functionality
- [ ] User settings and profile updates

**Premium Features:**
- [ ] Subscription upgrade flow via Stripe
- [ ] Download limit enforcement (10 per month)
- [ ] Download functionality for premium users
- [ ] Usage tracking and reset

**Admin Features:**
- [ ] Artist, album, and track creation
- [ ] File upload for audio and cover art
- [ ] Content visibility management
- [ ] Admin-only access control

### Testing Commands
```bash
# Type checking
npm run check

# Database schema validation  
npm run db:push --dry-run
```

### Browser Testing
Test in multiple browsers and devices:
- **Desktop**: Chrome, Firefox, Safari, Edge
- **Mobile**: iOS Safari, Android Chrome
- **Features**: Responsive design, audio playback, touch interactions

### Performance Testing
- **Load Times**: Monitor initial page load and navigation
- **Audio Performance**: Test streaming quality and buffering
- **Database Queries**: Monitor query performance and optimization
- **Memory Usage**: Check for memory leaks in audio player

## 📋 Troubleshooting

### Common Issues

#### Database Connection
**Error**: `Database connection failed`
**Solutions**:
1. Verify `DATABASE_URL` in environment variables
2. Check PostgreSQL server status
3. Ensure database exists and is accessible
4. Verify connection string format

#### Audio Playback Issues
**Error**: `Failed to load audio` or playback stuttering
**Solutions**:
1. Check audio file format (MP3 recommended)
2. Verify Supabase Storage permissions
3. Test audio URLs directly in browser
4. Check network connection and CORS settings

#### Authentication Problems  
**Error**: `Invalid token` or `Unauthorized`
**Solutions**:
1. Clear localStorage and re-login
2. Verify `SESSION_SECRET` environment variable
3. Check token expiration (24 hours)
4. Ensure JWT middleware is properly configured

#### Payment Integration
**Error**: `Stripe payment failed`
**Solutions**:
1. Verify Stripe API keys (test vs live)
2. Check webhook endpoint configuration
3. Test with Stripe test cards
4. Verify `STRIPE_PRICE_ID` is correct

#### File Upload Issues
**Error**: `File upload failed`
**Solutions**:
1. Check file size limits (adjust Multer configuration)
2. Verify Supabase Storage bucket permissions
3. Ensure proper file types (MP3 for audio)
4. Check network connection during upload

### Development Issues

#### Hot Reload Not Working
1. Check Vite configuration
2. Verify file extensions in imports
3. Restart development server
4. Clear browser cache

#### TypeScript Errors
1. Run `npm run check` to see all errors
2. Verify shared types in `shared/schema.ts`
3. Check import/export statements
4. Update TypeScript dependencies if needed

#### CSS Not Loading
1. Check Tailwind configuration
2. Verify PostCSS setup
3. Ensure imports in `index.css`
4. Check for class name typos

### Performance Issues

#### Slow Database Queries
1. Check query complexity in Drizzle ORM
2. Add database indexes for frequently queried columns
3. Use query profiling tools
4. Consider pagination for large datasets

#### Large Bundle Sizes
1. Analyze bundle with Vite build analyzer
2. Remove unused dependencies
3. Implement code splitting
4. Optimize images and assets

### Production Issues

#### Server Not Starting
1. Check production environment variables
2. Verify build process completed successfully
3. Check server logs for specific errors
4. Ensure all dependencies installed

#### Audio Not Playing in Production
1. Verify CORS settings for audio files
2. Check HTTPS requirements for audio playback
3. Test Supabase Storage URLs directly
4. Ensure CDN configuration is correct

### Getting Help

If you encounter issues not covered here:

1. **Check Logs**: Review server and browser console logs
2. **Verify Environment**: Ensure all environment variables are set correctly
3. **Test Integrations**: Test external services (Stripe, Supabase) independently  
4. **Community**: Search for similar issues in relevant documentation
5. **Documentation**: Reference official docs for Stripe, Supabase, Drizzle, etc.

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Clone your fork locally
3. Follow the [Quick Start](#-quick-start) guide
4. Create a feature branch for your changes
5. Test your changes thoroughly
6. Submit a pull request

### Code Standards
- Use TypeScript for all new code
- Follow existing component patterns
- Write descriptive commit messages
- Ensure responsive design compatibility
- Test across different browsers and devices

### Pull Request Process
1. Create descriptive PR title and description
2. Include screenshots for UI changes
3. Test all affected functionality
4. Ensure no TypeScript errors (`npm run check`)
5. Update documentation if needed

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 🎯 Quick Links

- **Live Demo**: [anointa.com](https://anointa.com) *(if deployed)*
- **Admin Login**: Use `admin@anointa.com` email for admin access
- **Stripe Test Cards**: Use `4242 4242 4242 4242` for testing payments
- **Support**: For technical support, check the [Troubleshooting](#-troubleshooting) section

---

**Built with ❤️ for gospel music lovers worldwide**

*Anointa - Discover the world's most uplifting gospel music collection*