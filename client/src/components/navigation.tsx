import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import AnointaLogo from '@assets/anointa-logo3_1757736495435.png';
import { 
  Home, 
  Music, 
  Heart, 
  User, 
  Menu, 
  X, 
  Settings,
  Headphones,
  Crown
} from 'lucide-react';

export function Navigation() {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Library', href: '/dashboard', icon: Music },
    { name: 'Favorites', href: '/favorites', icon: Heart },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border" data-testid="main-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex-shrink-0" data-testid="logo-link">
              <div className="flex items-center space-x-3 group">
                <img 
                  src={AnointaLogo} 
                  alt="Anointa" 
                  className="w-8 h-8 rounded-lg group-hover:scale-105 transition-transform"
                />
                <h1 className="text-2xl font-playfair font-bold gradient-gold group-hover:text-yellow-400 transition-colors">
                  Anointa
                </h1>
              </div>
            </Link>
            
            {user && (
              <div className="hidden md:block">
                <div className="flex items-baseline space-x-6">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          location === item.href
                            ? 'text-primary bg-accent'
                            : 'text-foreground hover:text-primary hover:bg-accent/50'
                        }`}
                        data-testid={`nav-${item.name.toLowerCase()}`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="hidden md:flex items-center space-x-2 text-sm">
                  <span className="text-muted-foreground">Welcome,</span>
                  <span className="font-medium">{user.username}</span>
                  {user.planType === 'premium' && (
                    <Crown className="h-4 w-4 text-secondary" />
                  )}
                </div>
                
                {user.planType === 'free' && (
                  <Link href="/subscribe">
                    <Button size="sm" className="hidden md:flex" data-testid="upgrade-button">
                      <Headphones className="h-4 w-4 mr-2" />
                      Upgrade to Premium
                    </Button>
                  </Link>
                )}
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={logout}
                  className="hidden md:flex"
                  data-testid="logout-button"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="ghost" size="sm" data-testid="signin-button">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth">
                  <Button size="sm" data-testid="getstarted-button">
                    Get Started
                  </Button>
                </Link>
              </>
            )}

            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {user && navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium transition-colors ${
                      location === item.href
                        ? 'text-primary bg-accent'
                        : 'text-foreground hover:text-primary hover:bg-accent/50'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`mobile-nav-${item.name.toLowerCase()}`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              
              {user ? (
                <>
                  <div className="flex items-center space-x-2 px-3 py-2 text-sm">
                    <User className="h-4 w-4" />
                    <span>{user.username}</span>
                    {user.planType === 'premium' && (
                      <Crown className="h-4 w-4 text-secondary" />
                    )}
                  </div>
                  {user.planType === 'free' && (
                    <Link href="/subscribe" onClick={() => setMobileMenuOpen(false)}>
                      <Button size="sm" className="w-full justify-start" data-testid="mobile-upgrade-button">
                        <Headphones className="h-4 w-4 mr-2" />
                        Upgrade to Premium
                      </Button>
                    </Link>
                  )}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full justify-start"
                    data-testid="mobile-logout-button"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <div className="space-y-2">
                  <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full justify-start" data-testid="mobile-signin-button">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="sm" className="w-full justify-start" data-testid="mobile-getstarted-button">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
