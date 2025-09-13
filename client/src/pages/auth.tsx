import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { AuthModal } from '@/components/auth-modal';
import { useLocation } from 'wouter';

export default function Auth() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (user) {
      setLocation('/dashboard');
    }
  }, [user, setLocation]);

  const handleClose = () => {
    setLocation('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-accent p-4">
      <AuthModal
        isOpen={true}
        onClose={handleClose}
        defaultTab="register"
      />
    </div>
  );
}
