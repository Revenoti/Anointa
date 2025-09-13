import { storage } from "./storage";

export async function seedSampleData() {
  try {
    console.log('🌱 Starting database seeding...');

    // Check if data already exists
    const existingTracks = await storage.getTracks();
    if (existingTracks.length > 0) {
      console.log('📊 Sample data already exists, skipping seed');
      return;
    }

    // Create sample artists
    const artist1 = await storage.createArtist({
      name: "Grace Williams",
      bio: "Award-winning gospel vocalist known for her powerful worship anthems and contemporary praise music.",
      imageUrl: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=face"
    });

    const artist2 = await storage.createArtist({
      name: "Joyful Voices Choir",
      bio: "A 50-member choir bringing traditional gospel harmonies to modern audiences worldwide.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
    });

    const artist3 = await storage.createArtist({
      name: "David Thompson",
      bio: "Contemporary Christian artist blending urban gospel with traditional spiritual roots.",
      imageUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671d66?w=400&h=400&fit=crop&crop=face"
    });

    // Create sample albums
    const album1 = await storage.createAlbum({
      title: "Songs of Praise",
      artistId: artist1.id,
      coverUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
      releaseDate: new Date('2023-06-15')
    });

    const album2 = await storage.createAlbum({
      title: "Heavenly Harmonies",
      artistId: artist2.id,
      coverUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
      releaseDate: new Date('2023-09-22')
    });

    const album3 = await storage.createAlbum({
      title: "Urban Gospel",
      artistId: artist3.id,
      coverUrl: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400&h=400&fit=crop",
      releaseDate: new Date('2024-01-10')
    });

    // Create sample tracks with demo audio URLs
    const sampleTracks = [
      {
        title: "Amazing Grace (Reborn)",
        artistId: artist1.id,
        albumId: album1.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 245, // 4:05
        genre: "contemporary" as const
      },
      {
        title: "Blessed Assurance",
        artistId: artist1.id,
        albumId: album1.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 198, // 3:18
        genre: "traditional" as const
      },
      {
        title: "How Great Thou Art",
        artistId: artist2.id,
        albumId: album2.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 312, // 5:12
        genre: "choir" as const
      },
      {
        title: "Wade in the Water",
        artistId: artist2.id,
        albumId: album2.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 267, // 4:27
        genre: "traditional" as const
      },
      {
        title: "Lift Every Voice",
        artistId: artist3.id,
        albumId: album3.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 223, // 3:43
        genre: "urban" as const
      },
      {
        title: "Victory Song",
        artistId: artist3.id,
        albumId: album3.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 289, // 4:49
        genre: "contemporary" as const
      },
      {
        title: "Holy Spirit Rain Down",
        artistId: artist1.id,
        albumId: album1.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 334, // 5:34
        genre: "worship" as const
      },
      {
        title: "Swing Low, Sweet Chariot",
        artistId: artist2.id,
        albumId: album2.id,
        audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3", // Demo audio
        duration: 201, // 3:21
        genre: "traditional" as const
      }
    ];

    for (const trackData of sampleTracks) {
      await storage.createTrack(trackData);
    }

    console.log('✅ Sample data seeded successfully!');
    console.log(`📊 Created: ${sampleTracks.length} tracks, 3 albums, 3 artists`);
    
  } catch (error) {
    console.error('❌ Failed to seed sample data:', error);
  }
}