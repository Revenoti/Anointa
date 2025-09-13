import { 
  type User, 
  type InsertUser, 
  type Artist,
  type InsertArtist,
  type Album,
  type InsertAlbum,
  type Track, 
  type InsertTrack,
  type TrackWithDetails,
  type Playlist,
  type InsertPlaylist,
  type PlaylistWithTracks,
  type Stream,
  type InsertStream,
  type Download,
  type InsertDownload,
  users,
  artists,
  albums,
  tracks,
  playlists,
  playlistTracks,
  favorites,
  streams,
  downloads
} from "@shared/schema";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
const { Pool } = pg;
import { eq, desc, and, sql, count } from "drizzle-orm";
import { supabaseAdmin, uploadFile, createSignedDownloadUrl, STORAGE_BUCKETS, initializeStorageBuckets } from "./supabase";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set");
}

// Clean and validate the DATABASE_URL
let databaseUrl = process.env.DATABASE_URL.trim();

// Remove any duplicate/concatenated URLs (take only the first one)
if (databaseUrl.includes('postgresql://postgres')) {
  const urls = databaseUrl.split('postgresql://postgres');
  if (urls.length > 2) {
    // Reconstruct the first valid URL
    databaseUrl = 'postgresql://postgres' + urls[1];
  }
}

// Fix URL encoding issues with special characters in password
try {
  const url = new URL(databaseUrl);
  // If we have a password with special characters, re-encode it
  if (url.password && (url.password.includes('@') || url.password.includes('#'))) {
    const encodedPassword = encodeURIComponent(url.password);
    databaseUrl = databaseUrl.replace(`:${url.password}@`, `:${encodedPassword}@`);
  }
} catch (e) {
  // URL parsing failed, try manual fix for common password issues
  databaseUrl = databaseUrl.replace(/@#/g, '%40%23');
}

console.log('Using DATABASE_URL:', databaseUrl.replace(/:([^:@]+)@/, ':****@')); // Log with hidden password

const pool = new Pool({
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: false }
});

const db = drizzle(pool);

// Add startup health check
pool.connect()
  .then(client => {
    client.query('SELECT 1')
      .then(() => {
        console.log('✅ Database connection successful');
        client.release();
        // Initialize Supabase storage buckets
        initializeStorageBuckets();
        // Seed sample data
        import('./seed-data').then(({ seedSampleData }) => {
          seedSampleData();
        });
      })
      .catch(err => {
        console.error('❌ Database query failed:', err.message);
        client.release();
      });
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err.message);
  });

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;
  updateStripeCustomerId(userId: string, customerId: string): Promise<User>;
  updateUserStripeInfo(userId: string, data: { customerId: string; subscriptionId: string }): Promise<User>;

  // Artists
  getArtists(): Promise<Artist[]>;
  getArtist(id: string): Promise<Artist | undefined>;
  createArtist(artist: InsertArtist): Promise<Artist>;
  updateArtist(id: string, updates: Partial<Artist>): Promise<Artist>;

  // Albums
  getAlbums(): Promise<Album[]>;
  getAlbum(id: string): Promise<Album | undefined>;
  getAlbumsByArtist(artistId: string): Promise<Album[]>;
  createAlbum(album: InsertAlbum): Promise<Album>;
  updateAlbum(id: string, updates: Partial<Album>): Promise<Album>;

  // Tracks
  getTracks(): Promise<TrackWithDetails[]>;
  getTrack(id: string): Promise<TrackWithDetails | undefined>;
  getTracksByArtist(artistId: string): Promise<TrackWithDetails[]>;
  getTracksByAlbum(albumId: string): Promise<TrackWithDetails[]>;
  getFeaturedTracks(limit?: number): Promise<TrackWithDetails[]>;
  createTrack(track: InsertTrack): Promise<Track>;
  updateTrack(id: string, updates: Partial<Track>): Promise<Track>;

  // Playlists
  getPlaylistsByUser(userId: string): Promise<Playlist[]>;
  getPlaylist(id: string): Promise<PlaylistWithTracks | undefined>;
  createPlaylist(playlist: InsertPlaylist): Promise<Playlist>;
  updatePlaylist(id: string, updates: Partial<Playlist>): Promise<Playlist>;
  deletePlaylist(id: string): Promise<void>;
  addTrackToPlaylist(playlistId: string, trackId: string): Promise<void>;
  removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void>;

  // Favorites
  getFavorites(userId: string): Promise<TrackWithDetails[]>;
  addFavorite(userId: string, trackId: string): Promise<void>;
  removeFavorite(userId: string, trackId: string): Promise<void>;
  isFavorite(userId: string, trackId: string): Promise<boolean>;

  // Streams
  recordStream(stream: InsertStream): Promise<Stream>;
  getStreamStats(): Promise<{ totalStreams: number; monthlyStreams: number }>;

  // Downloads
  recordDownload(download: InsertDownload): Promise<Download>;
  getDownloadCount(userId: string): Promise<number>;
  resetDownloadCount(userId: string): Promise<void>;
  getDownloadStats(): Promise<{ totalDownloads: number; monthlyDownloads: number }>;

  // Analytics
  getAnalytics(): Promise<{
    totalTracks: number;
    totalUsers: number;
    totalStreams: number;
    totalDownloads: number;
    monthlyStreams: number;
    monthlyDownloads: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const result = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return result[0];
  }

  async updateStripeCustomerId(userId: string, customerId: string): Promise<User> {
    const result = await db.update(users)
      .set({ stripeCustomerId: customerId })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  }

  async updateUserStripeInfo(userId: string, data: { customerId: string; subscriptionId: string }): Promise<User> {
    const result = await db.update(users)
      .set({ 
        stripeCustomerId: data.customerId,
        stripeSubscriptionId: data.subscriptionId,
        planType: "premium"
      })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  }

  // Artists
  async getArtists(): Promise<Artist[]> {
    return await db.select().from(artists).orderBy(artists.name);
  }

  async getArtist(id: string): Promise<Artist | undefined> {
    const result = await db.select().from(artists).where(eq(artists.id, id));
    return result[0];
  }

  async createArtist(artist: InsertArtist): Promise<Artist> {
    const result = await db.insert(artists).values(artist).returning();
    return result[0];
  }

  async updateArtist(id: string, updates: Partial<Artist>): Promise<Artist> {
    const result = await db.update(artists).set(updates).where(eq(artists.id, id)).returning();
    return result[0];
  }

  // Albums
  async getAlbums(): Promise<Album[]> {
    return await db.select().from(albums).orderBy(desc(albums.releaseDate));
  }

  async getAlbum(id: string): Promise<Album | undefined> {
    const result = await db.select().from(albums).where(eq(albums.id, id));
    return result[0];
  }

  async getAlbumsByArtist(artistId: string): Promise<Album[]> {
    return await db.select().from(albums).where(eq(albums.artistId, artistId)).orderBy(desc(albums.releaseDate));
  }

  async createAlbum(album: InsertAlbum): Promise<Album> {
    const result = await db.insert(albums).values(album).returning();
    return result[0];
  }

  async updateAlbum(id: string, updates: Partial<Album>): Promise<Album> {
    const result = await db.update(albums).set(updates).where(eq(albums.id, id)).returning();
    return result[0];
  }

  // Tracks
  async getTracks(): Promise<TrackWithDetails[]> {
    const result = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
      })
      .from(tracks)
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(eq(tracks.isVisible, true))
      .orderBy(desc(tracks.createdAt));

    return result.map(r => ({
      ...r,
      artist: r.artist!,
      album: r.album || undefined,
    }));
  }

  async getTrack(id: string): Promise<TrackWithDetails | undefined> {
    const result = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
      })
      .from(tracks)
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(and(eq(tracks.id, id), eq(tracks.isVisible, true)));

    if (!result[0]) return undefined;

    const r = result[0];
    return {
      ...r,
      artist: r.artist!,
      album: r.album || undefined,
    };
  }

  async getTracksByArtist(artistId: string): Promise<TrackWithDetails[]> {
    const result = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
      })
      .from(tracks)
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(and(eq(tracks.artistId, artistId), eq(tracks.isVisible, true)))
      .orderBy(desc(tracks.createdAt));

    return result.map(r => ({
      ...r,
      artist: r.artist!,
      album: r.album || undefined,
    }));
  }

  async getTracksByAlbum(albumId: string): Promise<TrackWithDetails[]> {
    const result = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
      })
      .from(tracks)
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(and(eq(tracks.albumId, albumId), eq(tracks.isVisible, true)))
      .orderBy(tracks.title);

    return result.map(r => ({
      ...r,
      artist: r.artist!,
      album: r.album || undefined,
    }));
  }

  async getFeaturedTracks(limit = 8): Promise<TrackWithDetails[]> {
    const result = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
      })
      .from(tracks)
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(eq(tracks.isVisible, true))
      .orderBy(desc(tracks.createdAt))
      .limit(limit);

    return result.map(r => ({
      ...r,
      artist: r.artist!,
      album: r.album || undefined,
    }));
  }

  async createTrack(track: InsertTrack): Promise<Track> {
    const result = await db.insert(tracks).values(track).returning();
    return result[0];
  }

  async updateTrack(id: string, updates: Partial<Track>): Promise<Track> {
    const result = await db.update(tracks).set(updates).where(eq(tracks.id, id)).returning();
    return result[0];
  }

  // Playlists
  async getPlaylistsByUser(userId: string): Promise<Playlist[]> {
    return await db.select().from(playlists).where(eq(playlists.userId, userId)).orderBy(playlists.name);
  }

  async getPlaylist(id: string): Promise<PlaylistWithTracks | undefined> {
    const playlistResult = await db.select().from(playlists).where(eq(playlists.id, id));
    if (!playlistResult[0]) return undefined;

    const tracksResult = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
        position: playlistTracks.position,
      })
      .from(playlistTracks)
      .leftJoin(tracks, eq(playlistTracks.trackId, tracks.id))
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(eq(playlistTracks.playlistId, id))
      .orderBy(playlistTracks.position);

    const playlistTracksWithDetails = tracksResult.map(r => ({
      id: r.id!,
      title: r.title!,
      artistId: r.artistId!,
      albumId: r.albumId,
      audioUrl: r.audioUrl!,
      duration: r.duration!,
      genre: r.genre!,
      isVisible: r.isVisible!,
      createdAt: r.createdAt!,
      artist: r.artist!,
      album: r.album || undefined,
    }));

    return {
      ...playlistResult[0],
      tracks: playlistTracksWithDetails,
    };
  }

  async createPlaylist(playlist: InsertPlaylist): Promise<Playlist> {
    const result = await db.insert(playlists).values(playlist).returning();
    return result[0];
  }

  async updatePlaylist(id: string, updates: Partial<Playlist>): Promise<Playlist> {
    const result = await db.update(playlists).set(updates).where(eq(playlists.id, id)).returning();
    return result[0];
  }

  async deletePlaylist(id: string): Promise<void> {
    await db.delete(playlistTracks).where(eq(playlistTracks.playlistId, id));
    await db.delete(playlists).where(eq(playlists.id, id));
  }

  async addTrackToPlaylist(playlistId: string, trackId: string): Promise<void> {
    const maxPosition = await db
      .select({ max: sql<number>`max(${playlistTracks.position})` })
      .from(playlistTracks)
      .where(eq(playlistTracks.playlistId, playlistId));

    const position = (maxPosition[0]?.max || 0) + 1;

    await db.insert(playlistTracks).values({
      playlistId,
      trackId,
      position,
    });
  }

  async removeTrackFromPlaylist(playlistId: string, trackId: string): Promise<void> {
    await db.delete(playlistTracks)
      .where(and(eq(playlistTracks.playlistId, playlistId), eq(playlistTracks.trackId, trackId)));
  }

  // Favorites
  async getFavorites(userId: string): Promise<TrackWithDetails[]> {
    const result = await db
      .select({
        id: tracks.id,
        title: tracks.title,
        artistId: tracks.artistId,
        albumId: tracks.albumId,
        audioUrl: tracks.audioUrl,
        audioStoragePath: tracks.audioStoragePath,
        duration: tracks.duration,
        genre: tracks.genre,
        isVisible: tracks.isVisible,
        createdAt: tracks.createdAt,
        artist: artists,
        album: albums,
      })
      .from(favorites)
      .leftJoin(tracks, eq(favorites.trackId, tracks.id))
      .leftJoin(artists, eq(tracks.artistId, artists.id))
      .leftJoin(albums, eq(tracks.albumId, albums.id))
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt));

    return result.map(r => ({
      id: r.id!,
      title: r.title!,
      artistId: r.artistId!,
      albumId: r.albumId,
      audioUrl: r.audioUrl!,
      duration: r.duration!,
      genre: r.genre!,
      isVisible: r.isVisible!,
      createdAt: r.createdAt!,
      artist: r.artist!,
      album: r.album || undefined,
      isFavorite: true,
    }));
  }

  async addFavorite(userId: string, trackId: string): Promise<void> {
    await db.insert(favorites).values({ userId, trackId });
  }

  async removeFavorite(userId: string, trackId: string): Promise<void> {
    await db.delete(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.trackId, trackId)));
  }

  async isFavorite(userId: string, trackId: string): Promise<boolean> {
    const result = await db.select()
      .from(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.trackId, trackId)));
    return result.length > 0;
  }

  // Streams
  async recordStream(stream: InsertStream): Promise<Stream> {
    const result = await db.insert(streams).values(stream).returning();
    return result[0];
  }

  async getStreamStats(): Promise<{ totalStreams: number; monthlyStreams: number }> {
    const totalResult = await db.select({ count: count() }).from(streams);
    const monthlyResult = await db
      .select({ count: count() })
      .from(streams)
      .where(sql`${streams.createdAt} >= date_trunc('month', now())`);

    return {
      totalStreams: totalResult[0]?.count || 0,
      monthlyStreams: monthlyResult[0]?.count || 0,
    };
  }

  // Downloads
  async recordDownload(download: InsertDownload): Promise<Download> {
    const result = await db.insert(downloads).values(download).returning();
    
    // Increment user's download count
    await db.update(users)
      .set({ downloadsUsed: sql`${users.downloadsUsed} + 1` })
      .where(eq(users.id, download.userId));

    return result[0];
  }

  async getDownloadCount(userId: string): Promise<number> {
    const user = await this.getUser(userId);
    return user?.downloadsUsed || 0;
  }

  async resetDownloadCount(userId: string): Promise<void> {
    await db.update(users)
      .set({ 
        downloadsUsed: 0,
        downloadsResetDate: sql`now()`
      })
      .where(eq(users.id, userId));
  }

  async getDownloadStats(): Promise<{ totalDownloads: number; monthlyDownloads: number }> {
    const totalResult = await db.select({ count: count() }).from(downloads);
    const monthlyResult = await db
      .select({ count: count() })
      .from(downloads)
      .where(sql`${downloads.createdAt} >= date_trunc('month', now())`);

    return {
      totalDownloads: totalResult[0]?.count || 0,
      monthlyDownloads: monthlyResult[0]?.count || 0,
    };
  }

  // Analytics
  async getAnalytics(): Promise<{
    totalTracks: number;
    totalUsers: number;
    totalStreams: number;
    totalDownloads: number;
    monthlyStreams: number;
    monthlyDownloads: number;
  }> {
    const [trackCount, userCount, streamStats, downloadStats] = await Promise.all([
      db.select({ count: count() }).from(tracks).where(eq(tracks.isVisible, true)),
      db.select({ count: count() }).from(users),
      this.getStreamStats(),
      this.getDownloadStats(),
    ]);

    return {
      totalTracks: trackCount[0]?.count || 0,
      totalUsers: userCount[0]?.count || 0,
      totalStreams: streamStats.totalStreams,
      totalDownloads: downloadStats.totalDownloads,
      monthlyStreams: streamStats.monthlyStreams,
      monthlyDownloads: downloadStats.monthlyDownloads,
    };
  }
}

export const storage = new DatabaseStorage();
