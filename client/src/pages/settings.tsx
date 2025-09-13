import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useLocation, Link } from 'wouter';
import AnointaLogo from '@assets/anointa-logo3_1757736495435.png';
import { 
  Search, 
  Home, 
  Music, 
  Heart, 
  PlayCircle,
  Plus,
  Library,
  Clock,
  TrendingUp,
  User,
  Download,
  Headphones,
  Crown,
  ChevronLeft,
  ChevronRight,
  Settings as SettingsIcon,
  Mail, 
  CreditCard,
  Shield,
  ListMusic
} from 'lucide-react';

export default function Settings() {
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  if (!user) {
    setLocation('/auth');
    return null;
  }

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate update
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });
    }, 1000);
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Signed out",
      description: "You have been signed out successfully.",
    });
    setLocation('/');
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Left Sidebar - Same as other pages */}
      <div className="w-64 bg-black border-r border-gray-800 flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <img 
                src={AnointaLogo} 
                alt="Anointa" 
                className="w-10 h-10 rounded-lg group-hover:scale-105 transition-transform"
              />
              <span className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                Anointa
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 p-4">
          <nav className="space-y-2">
            <Link href="/">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-home">
                <Home className="h-5 w-5" />
                <span className="font-medium">Home</span>
              </div>
            </Link>
            
            <div 
              className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors"
              data-testid="nav-search"
            >
              <Search className="h-5 w-5" />
              <span>Search</span>
            </div>

            <Link href="/dashboard">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-library">
                <Library className="h-5 w-5" />
                <span>Your Library</span>
              </div>
            </Link>
            
            <div className="mt-6 mb-4">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Your Music</span>
                <Plus className="h-4 w-4 text-gray-400 cursor-pointer hover:text-white" />
              </div>
            </div>
            
            <Link href="/favorites">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-favorites">
                <Heart className="h-5 w-5" />
                <span>Liked Songs</span>
              </div>
            </Link>
            
            <Link href="/playlists">
              <div className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors" data-testid="nav-playlists">
                <Music className="h-5 w-5" />
                <span>Playlists</span>
              </div>
            </Link>
          </nav>
        </div>

        {/* Bottom User Info */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.username}</p>
              <p className="text-xs text-gray-400">{user.planType} plan</p>
            </div>
          </div>
          {user.planType === 'free' && (
            <Link href="/subscribe">
              <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700 text-black font-semibold">
                <Crown className="h-4 w-4 mr-2" />
                Upgrade
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-900 to-black">
        {/* Top Bar */}
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-md z-10 p-4 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <button className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/settings">
                <Button variant="ghost" size="sm" className="text-white bg-gray-800">
                  <SettingsIcon className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout} className="text-gray-400 hover:text-white">
                Sign out
              </Button>
            </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="p-6">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg flex items-center justify-center">
                <SettingsIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
                <p className="text-gray-400">Manage your account and preferences</p>
              </div>
            </div>
          </div>

          <div className="max-w-4xl space-y-6">
            {/* Profile Information */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <User className="h-5 w-5" />
                  <span>Profile Information</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Update your account details and contact information.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-gray-300">Username</Label>
                      <Input
                        id="username"
                        defaultValue={user.username}
                        className="bg-gray-700 border-gray-600 text-white"
                        data-testid="username-input"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue={user.email}
                        className="bg-gray-700 border-gray-600 text-white"
                        data-testid="email-input"
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isLoading} 
                    className="bg-green-600 hover:bg-green-700 text-white"
                    data-testid="update-profile-button"
                  >
                    {isLoading ? "Updating..." : "Update Profile"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Subscription Info */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Crown className="h-5 w-5 text-yellow-500" />
                  <span>Subscription</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Manage your subscription and billing information.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                    <div>
                      <h4 className="font-semibold capitalize text-white">
                        {user.planType} Plan
                      </h4>
                      <p className="text-sm text-gray-400">
                        {user.planType === 'premium' 
                          ? 'Unlimited streaming + 10 downloads/month'
                          : 'Unlimited streaming only'
                        }
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-white">
                        {user.planType === 'premium' ? '$9.99' : '$0'}
                      </p>
                      <p className="text-sm text-gray-400">/month</p>
                    </div>
                  </div>

                  {user.planType === 'premium' && (
                    <div className="p-4 border border-gray-600 rounded-lg">
                      <div className="flex items-center space-x-3 mb-2">
                        <Download className="h-5 w-5 text-green-500" />
                        <h4 className="font-semibold text-white">Download Usage</h4>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">
                          This month: {user.downloadsUsed || 0} / 10 downloads
                        </span>
                        <div className="w-32 h-2 bg-gray-700 rounded-full">
                          <div 
                            className="h-2 bg-green-500 rounded-full transition-all duration-300"
                            style={{ width: `${((user.downloadsUsed || 0) / 10) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-3">
                    {user.planType === 'free' ? (
                      <Button 
                        onClick={() => setLocation('/subscribe')} 
                        className="bg-yellow-600 hover:bg-yellow-700 text-black font-semibold"
                        data-testid="upgrade-button"
                      >
                        <Crown className="h-4 w-4 mr-2" />
                        Upgrade to Premium
                      </Button>
                    ) : (
                      <Button 
                        variant="outline" 
                        className="border-gray-600 text-white hover:bg-gray-700"
                        data-testid="manage-billing-button"
                      >
                        <CreditCard className="h-4 w-4 mr-2" />
                        Manage Billing
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Shield className="h-5 w-5 text-blue-500" />
                  <span>Security</span>
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Manage your account security and password.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Button 
                    variant="outline" 
                    className="border-gray-600 text-white hover:bg-gray-700"
                    data-testid="change-password-button"
                  >
                    Change Password
                  </Button>
                  
                  <Separator className="bg-gray-700" />
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold text-red-400">Danger Zone</h4>
                    <p className="text-sm text-gray-400">
                      Once you sign out, you'll need to sign in again to access your account.
                    </p>
                    <Button 
                      variant="destructive" 
                      onClick={handleLogout}
                      className="bg-red-600 hover:bg-red-700"
                      data-testid="signout-button"
                    >
                      Sign Out
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}