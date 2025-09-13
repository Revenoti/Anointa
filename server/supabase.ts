import { createClient } from '@supabase/supabase-js';

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set');
}

// Server-side Supabase client with service role key for admin operations
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

// Client-side Supabase client for frontend operations
export const supabaseClient = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY || ''
);

// Storage bucket names
export const STORAGE_BUCKETS = {
  AUDIO: 'audio-files',
  COVERS: 'cover-images',
} as const;

// Helper function to get public URL for files
export function getPublicUrl(bucket: string, path: string): string {
  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

// Helper function to create signed URL for downloads
export async function createSignedDownloadUrl(bucket: string, path: string, expiresIn: number = 3600): Promise<string> {
  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .createSignedUrl(path, expiresIn);
  
  if (error) {
    throw new Error(`Failed to create signed URL: ${error.message}`);
  }
  
  return data.signedUrl;
}

// Helper function to upload file
export async function uploadFile(
  bucket: string, 
  path: string, 
  file: Buffer | File,
  options?: { contentType?: string }
): Promise<{ path: string; publicUrl?: string }> {
  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .upload(path, file, {
      contentType: options?.contentType,
      upsert: true
    });
  
  if (error) {
    throw new Error(`Failed to upload file: ${error.message}`);
  }
  
  // For public buckets (like covers), also return the public URL
  // For private buckets (like audio), only return the storage path
  const result: { path: string; publicUrl?: string } = { path: data.path };
  
  // Check if bucket is public by attempting to get public URL
  try {
    const bucketInfo = await supabaseAdmin.storage.getBucket(bucket);
    if (bucketInfo.data?.public) {
      result.publicUrl = getPublicUrl(bucket, data.path);
    }
  } catch (error) {
    // If we can't determine bucket publicity, assume private for security
    console.log(`Could not determine bucket publicity for ${bucket}, treating as private`);
  }
  
  return result;
}

// Initialize storage buckets if they don't exist
export async function initializeStorageBuckets(): Promise<void> {
  try {
    // Check and create audio bucket
    const { data: audioBuckets } = await supabaseAdmin.storage.listBuckets();
    const audioExists = audioBuckets?.some(bucket => bucket.name === STORAGE_BUCKETS.AUDIO);
    
    if (!audioExists) {
      await supabaseAdmin.storage.createBucket(STORAGE_BUCKETS.AUDIO, {
        public: false, // Private bucket for secure downloads
        allowedMimeTypes: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg']
      });
      console.log('✅ Created audio-files bucket (private)');
    } else {
      // Migration: Ensure existing audio bucket is private for security
      const audioBucket = audioBuckets?.find(bucket => bucket.name === STORAGE_BUCKETS.AUDIO);
      if (audioBucket?.public) {
        try {
          await supabaseAdmin.storage.updateBucket(STORAGE_BUCKETS.AUDIO, {
            public: false,
            allowedMimeTypes: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg']
          });
          console.log('🔒 Migrated audio-files bucket to private for security');
        } catch (updateError) {
          console.warn('⚠️ Could not automatically migrate audio bucket to private. Manual intervention required:', updateError);
        }
      }
    }
    
    // Check and create covers bucket  
    const coversExists = audioBuckets?.some(bucket => bucket.name === STORAGE_BUCKETS.COVERS);
    
    if (!coversExists) {
      await supabaseAdmin.storage.createBucket(STORAGE_BUCKETS.COVERS, {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp']
      });
      console.log('✅ Created cover-images bucket');
    }
  } catch (error) {
    console.error('Failed to initialize storage buckets:', error);
  }
}