import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { apiCall } from '@/lib/supabase';
import { Artist, Album } from '@shared/schema';
import { Upload, Music, User, Disc, Calendar, Tags } from 'lucide-react';

export function AdminTrackForm() {
  const { toast } = useToast();
  const [artists, setArtists] = useState<Artist[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [formData, setFormData] = useState({
    title: '',
    artistId: '',
    albumId: '',
    genre: 'contemporary',
    duration: '',
    audioUrl: '',
    // For creating new artist/album
    newArtistName: '',
    newArtistBio: '',
    newAlbumTitle: '',
    releaseDate: '',
  });

  const [showNewArtist, setShowNewArtist] = useState(false);
  const [showNewAlbum, setShowNewAlbum] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Note: In a real implementation, you'd need endpoints to fetch artists and albums
        // For now, we'll assume they exist or create new ones
        setArtists([]);
        setAlbums([]);
      } catch (error) {
        console.error('Failed to fetch artists and albums:', error);
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchData();
  }, []);

  const handleCreateArtist = async () => {
    if (!formData.newArtistName.trim()) {
      toast({
        title: "Error",
        description: "Please enter an artist name.",
        variant: "destructive",
      });
      return;
    }

    try {
      const newArtist = await apiCall('/api/admin/artists', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.newArtistName,
          bio: formData.newArtistBio || null,
        }),
      });

      setArtists(prev => [...prev, newArtist]);
      setFormData(prev => ({
        ...prev,
        artistId: newArtist.id,
        newArtistName: '',
        newArtistBio: '',
      }));
      setShowNewArtist(false);

      toast({
        title: "Artist created",
        description: `${newArtist.name} has been created successfully.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create artist. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCreateAlbum = async () => {
    if (!formData.newAlbumTitle.trim() || !formData.artistId) {
      toast({
        title: "Error",
        description: "Please enter an album title and select an artist.",
        variant: "destructive",
      });
      return;
    }

    try {
      const albumData = {
        title: formData.newAlbumTitle,
        artistId: formData.artistId,
        releaseDate: formData.releaseDate ? new Date(formData.releaseDate).toISOString() : null,
      };

      const newAlbum = await apiCall('/api/admin/albums', {
        method: 'POST',
        body: JSON.stringify(albumData),
      });

      setAlbums(prev => [...prev, newAlbum]);
      setFormData(prev => ({
        ...prev,
        albumId: newAlbum.id,
        newAlbumTitle: '',
        releaseDate: '',
      }));
      setShowNewAlbum(false);

      toast({
        title: "Album created",
        description: `${newAlbum.title} has been created successfully.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create album. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.artistId || !formData.duration || !formData.audioUrl) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const trackData = {
        title: formData.title,
        artistId: formData.artistId,
        albumId: formData.albumId || null,
        genre: formData.genre,
        duration: parseInt(formData.duration),
        audioUrl: formData.audioUrl,
      };

      await apiCall('/api/admin/tracks', {
        method: 'POST',
        body: JSON.stringify(trackData),
      });

      toast({
        title: "Track uploaded",
        description: `${formData.title} has been uploaded successfully.`,
      });

      // Reset form
      setFormData({
        title: '',
        artistId: '',
        albumId: '',
        genre: 'contemporary',
        duration: '',
        audioUrl: '',
        newArtistName: '',
        newArtistBio: '',
        newAlbumTitle: '',
        releaseDate: '',
      });
    } catch (error: any) {
      toast({
        title: "Upload failed",
        description: error.message || "Failed to upload track. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingData) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 bg-muted rounded w-24"></div>
            <div className="h-10 bg-muted rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Track Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Music className="h-5 w-5" />
            <span>Track Information</span>
          </CardTitle>
          <CardDescription>Basic information about the track</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Track Title *</Label>
            <Input
              id="title"
              placeholder="Amazing Grace"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
              data-testid="track-title-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="audioUrl">Audio URL *</Label>
            <Input
              id="audioUrl"
              placeholder="https://example.com/track.mp3"
              value={formData.audioUrl}
              onChange={(e) => setFormData(prev => ({ ...prev, audioUrl: e.target.value }))}
              required
              data-testid="audio-url-input"
            />
            <p className="text-sm text-muted-foreground">
              Direct URL to the MP3 file (in production, this would be uploaded to Supabase Storage)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (seconds) *</Label>
              <Input
                id="duration"
                type="number"
                placeholder="240"
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                required
                data-testid="duration-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="genre">Genre</Label>
              <Select value={formData.genre} onValueChange={(value) => setFormData(prev => ({ ...prev, genre: value }))}>
                <SelectTrigger data-testid="genre-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="traditional">Traditional</SelectItem>
                  <SelectItem value="contemporary">Contemporary</SelectItem>
                  <SelectItem value="praise">Praise</SelectItem>
                  <SelectItem value="worship">Worship</SelectItem>
                  <SelectItem value="southern">Southern</SelectItem>
                  <SelectItem value="urban">Urban</SelectItem>
                  <SelectItem value="choir">Choir</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Artist Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <User className="h-5 w-5" />
            <span>Artist</span>
          </CardTitle>
          <CardDescription>Select an existing artist or create a new one</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showNewArtist ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="artistId">Select Artist</Label>
                <Select value={formData.artistId} onValueChange={(value) => setFormData(prev => ({ ...prev, artistId: value }))}>
                  <SelectTrigger data-testid="artist-select">
                    <SelectValue placeholder="Select an artist" />
                  </SelectTrigger>
                  <SelectContent>
                    {artists.map((artist) => (
                      <SelectItem key={artist.id} value={artist.id}>
                        {artist.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowNewArtist(true)}
                data-testid="create-new-artist-button"
              >
                Create New Artist
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="newArtistName">Artist Name *</Label>
                <Input
                  id="newArtistName"
                  placeholder="Artist Name"
                  value={formData.newArtistName}
                  onChange={(e) => setFormData(prev => ({ ...prev, newArtistName: e.target.value }))}
                  data-testid="new-artist-name-input"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newArtistBio">Artist Bio (Optional)</Label>
                <Textarea
                  id="newArtistBio"
                  placeholder="Brief biography..."
                  value={formData.newArtistBio}
                  onChange={(e) => setFormData(prev => ({ ...prev, newArtistBio: e.target.value }))}
                  data-testid="new-artist-bio-input"
                />
              </div>
              <div className="space-x-2">
                <Button type="button" onClick={handleCreateArtist} data-testid="create-artist-button">
                  Create Artist
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowNewArtist(false)}
                  data-testid="cancel-artist-button"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Album Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Disc className="h-5 w-5" />
            <span>Album (Optional)</span>
          </CardTitle>
          <CardDescription>Select an existing album or create a new one</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!showNewAlbum ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="albumId">Select Album</Label>
                <Select value={formData.albumId} onValueChange={(value) => setFormData(prev => ({ ...prev, albumId: value }))}>
                  <SelectTrigger data-testid="album-select">
                    <SelectValue placeholder="Select an album (optional)" />
                  </SelectTrigger>
                  <SelectContent>
                    {albums.map((album) => (
                      <SelectItem key={album.id} value={album.id}>
                        {album.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowNewAlbum(true)}
                disabled={!formData.artistId}
                data-testid="create-new-album-button"
              >
                Create New Album
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="newAlbumTitle">Album Title *</Label>
                <Input
                  id="newAlbumTitle"
                  placeholder="Album Title"
                  value={formData.newAlbumTitle}
                  onChange={(e) => setFormData(prev => ({ ...prev, newAlbumTitle: e.target.value }))}
                  data-testid="new-album-title-input"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="releaseDate">Release Date (Optional)</Label>
                <Input
                  id="releaseDate"
                  type="date"
                  value={formData.releaseDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, releaseDate: e.target.value }))}
                  data-testid="release-date-input"
                />
              </div>
              <div className="space-x-2">
                <Button type="button" onClick={handleCreateAlbum} data-testid="create-album-button">
                  Create Album
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowNewAlbum(false)}
                  data-testid="cancel-album-button"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex justify-end">
        <Button type="submit" disabled={isLoading} size="lg" data-testid="upload-track-button">
          {isLoading ? (
            "Uploading..."
          ) : (
            <>
              <Upload className="h-4 w-4 mr-2" />
              Upload Track
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
