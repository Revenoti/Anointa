import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/use-auth";
import { AudioProvider } from "@/hooks/use-audio";
import { Navigation } from "@/components/navigation";
import { AudioPlayer } from "@/components/audio-player";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Dashboard from "@/pages/dashboard";
import Auth from "@/pages/auth";
import Subscribe from "@/pages/subscribe";
import Admin from "@/pages/admin";
import Favorites from "@/pages/favorites";
import Settings from "@/pages/settings";
import Playlists from "@/pages/playlists";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/auth" component={Auth} />
      <Route path="/subscribe" component={Subscribe} />
      <Route path="/admin" component={Admin} />
      <Route path="/favorites" component={Favorites} />
      <Route path="/settings" component={Settings} />
      <Route path="/playlists" component={Playlists} />
      <Route path="/playlists/:id" component={Playlists} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <AudioProvider>
            <div className="min-h-screen bg-background">
              <Navigation />
              <main className="pb-24">
                <Router />
              </main>
              <AudioPlayer />
            </div>
            <Toaster />
          </AudioProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
