import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { TrackCard } from '@/components/track-card';
import { AuthModal } from '@/components/auth-modal';
import { Button } from '@/components/ui/button';
import { TrackWithDetails } from '@shared/schema';
import { apiCall } from '@/lib/supabase';
import { Play, Headphones, Music, Infinity, Download, ArrowRight, Check, Crown } from 'lucide-react';

export default function Home() {
  const { user } = useAuth();
  const [featuredTracks, setFeaturedTracks] = useState<TrackWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    const fetchFeaturedTracks = async () => {
      try {
        const tracks = await apiCall('/api/tracks/featured?limit=8');
        setFeaturedTracks(tracks);
      } catch (error) {
        console.error('Failed to fetch featured tracks:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedTracks();
  }, []);

  const handleGetStarted = () => {
    if (user) {
      // User is already logged in, redirect to dashboard
      window.location.href = '/dashboard';
    } else {
      setAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-accent">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-playfair font-bold leading-tight mb-6">
                <span className="gradient-gold">Elevate Your Spirit</span><br />
                <span className="text-foreground">with Gospel Music</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl">
                Discover the world's most uplifting gospel music collection. Stream unlimited tracks, preview any song, and take your favorites with you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold"
                  onClick={handleGetStarted}
                  data-testid="hero-start-listening-button"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Start Listening Free
                </Button>
                <Link href="/subscribe">
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-4 text-lg font-semibold"
                    data-testid="hero-try-premium-button"
                  >
                    <Headphones className="h-5 w-5 mr-2" />
                    Try Premium
                  </Button>
                </Link>
              </div>
              <div className="flex items-center justify-center lg:justify-start space-x-8 mt-8 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Music className="h-4 w-4 text-secondary mr-2" />
                  <span>20-second previews</span>
                </div>
                <div className="flex items-center">
                  <Infinity className="h-4 w-4 text-secondary mr-2" />
                  <span>Unlimited streaming</span>
                </div>
                <div className="flex items-center">
                  <Download className="h-4 w-4 text-secondary mr-2" />
                  <span>Premium downloads</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                {/* Hero album art grid */}
                <div className="group relative">
                  <img 
                    src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                    alt="Gospel album cover"
                    className="w-full h-32 sm:h-40 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="group relative mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                    alt="Church interior"
                    className="w-full h-32 sm:h-40 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="group relative -mt-4">
                  <img 
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                    alt="Gospel choir"
                    className="w-full h-32 sm:h-40 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="group relative">
                  <img 
                    src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                    alt="Cross at sunset"
                    className="w-full h-32 sm:h-40 object-cover rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tracks Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-foreground mb-4">
              Featured Gospel Tracks
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover uplifting gospel music from renowned artists. Preview any track for 20 seconds or sign up to stream in full.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="bg-background border border-border rounded-xl p-6 animate-pulse">
                  <div className="w-full h-48 bg-muted rounded-lg mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-3 bg-muted rounded mb-2 w-3/4"></div>
                  <div className="h-3 bg-muted rounded mb-4 w-1/2"></div>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 bg-muted rounded-full"></div>
                    <div className="h-3 bg-muted rounded w-8"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {featuredTracks.map((track) => (
                  <TrackCard
                    key={track.id}
                    track={track}
                    showDownload={false}
                  />
                ))}
              </div>

              <div className="text-center">
                <Link href={user ? "/dashboard" : "/auth"}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-3"
                    data-testid="browse-library-button"
                  >
                    Browse Full Library
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-foreground mb-4">
              Choose Your Plan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start with free unlimited streaming, or upgrade to Premium for downloads and exclusive features.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-card border border-border rounded-2xl p-8 transition-all duration-300 hover:shadow-lg">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-playfair font-bold text-foreground mb-2">Free</h3>
                <div className="text-4xl font-bold text-foreground mb-4">
                  $0<span className="text-lg font-normal text-muted-foreground">/month</span>
                </div>
                <p className="text-muted-foreground">Perfect for discovering gospel music</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>20-second previews without signup</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>Unlimited full streaming after signup</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>Create playlists & mark favorites</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>Mobile-responsive web player</span>
                </li>
              </ul>
              <Button
                className="w-full"
                variant="outline"
                onClick={handleGetStarted}
                data-testid="free-plan-button"
              >
                Get Started Free
              </Button>
            </div>

            {/* Premium Plan */}
            <div className="bg-card border-2 border-primary rounded-2xl p-8 relative premium-glow transition-all duration-300">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                  <Crown className="h-4 w-4 mr-1" />
                  Most Popular
                </span>
              </div>
              <div className="text-center mb-8">
                <h3 className="text-2xl font-playfair font-bold text-foreground mb-2">Premium</h3>
                <div className="text-4xl font-bold text-foreground mb-4">
                  $9.99<span className="text-lg font-normal text-muted-foreground">/month</span>
                </div>
                <p className="text-muted-foreground">Full gospel music experience</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>Everything in Free plan</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>10 MP3 downloads per month</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>High-quality audio streaming</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>Offline listening capability</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3" />
                  <span>Priority customer support</span>
                </li>
              </ul>
              <Link href="/subscribe">
                <Button className="w-full" data-testid="premium-plan-button">
                  Start Premium Trial
                </Button>
              </Link>
            </div>
          </div>

          <div className="text-center mt-12 text-muted-foreground text-sm">
            <p>All plans include 30-day money-back guarantee • Cancel anytime • Powered by Stripe</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-bold mb-6">
            Start Your Gospel Music Journey Today
          </h2>
          <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of believers who have found their perfect worship soundtrack. Begin with free streaming and upgrade whenever you're ready.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-8 py-4 text-lg font-semibold"
              onClick={handleGetStarted}
              data-testid="cta-start-free-button"
            >
              <Play className="h-5 w-5 mr-2" />
              Start Free Today
            </Button>
            <Link href="/subscribe">
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold"
                data-testid="cta-try-premium-button"
              >
                <Crown className="h-5 w-5 mr-2" />
                Try Premium
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center items-center space-x-8 text-sm opacity-75">
            <div className="flex items-center mb-2">
              <Check className="h-4 w-4 mr-2" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center mb-2">
              <Check className="h-4 w-4 mr-2" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center mb-2">
              <Check className="h-4 w-4 mr-2" />
              <span>30-day guarantee</span>
            </div>
          </div>
        </div>
      </section>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultTab="register"
      />
    </div>
  );
}
