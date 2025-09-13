import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useStripe, useElements, PaymentElement, Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { apiCall } from '@/lib/supabase';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { Check, Crown, ArrowLeft, Loader2 } from 'lucide-react';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const SubscribeForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/dashboard`,
        },
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Payment Successful",
          description: "Welcome to Anointa Premium!",
        });
        setLocation('/dashboard');
      }
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      <Button 
        type="submit" 
        className="w-full" 
        size="lg"
        disabled={!stripe || !elements || isLoading}
        data-testid="subscribe-submit-button"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Crown className="h-4 w-4 mr-2" />
            Start Premium Subscription
          </>
        )}
      </Button>
    </form>
  );
};

export default function Subscribe() {
  const { user, refreshUser } = useAuth();
  const [, setLocation] = useLocation();
  const [clientSecret, setClientSecret] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      setLocation('/auth');
      return;
    }

    if (user.planType === 'premium') {
      toast({
        title: "Already Premium",
        description: "You already have a premium subscription.",
      });
      setLocation('/dashboard');
      return;
    }

    const createSubscription = async () => {
      try {
        const response = await apiCall('/api/create-subscription', {
          method: 'POST',
        });

        if (response.clientSecret) {
          setClientSecret(response.clientSecret);
        } else {
          toast({
            title: "Error",
            description: "Failed to initialize payment. Please try again.",
            variant: "destructive",
          });
          setLocation('/dashboard');
        }
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to initialize payment.",
          variant: "destructive",
        });
        setLocation('/dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    createSubscription();
  }, [user, setLocation, toast]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-accent py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => setLocation('/dashboard')}
          className="mb-8"
          data-testid="back-button"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-playfair font-bold text-foreground mb-4">
            Upgrade to Premium
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Unlock the full gospel music experience with premium features and unlimited downloads.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Plan Benefits */}
          <Card className="border-2 border-primary">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Crown className="h-6 w-6 text-secondary" />
                <CardTitle className="text-2xl font-playfair">Premium Plan</CardTitle>
              </div>
              <div className="text-4xl font-bold text-foreground mb-2">
                $9.99<span className="text-lg font-normal text-muted-foreground">/month</span>
              </div>
              <CardDescription>
                Full access to all premium features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>Everything in Free plan</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>10 MP3 downloads per month</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>High-quality audio streaming</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>Offline listening capability</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>Priority customer support</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>Early access to new releases</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-secondary mr-3 flex-shrink-0" />
                  <span>Ad-free experience</span>
                </li>
              </ul>

              <div className="mt-8 p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2">30-Day Money-Back Guarantee</h4>
                <p className="text-sm text-muted-foreground">
                  Try Premium risk-free. Cancel anytime within 30 days for a full refund.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Information</CardTitle>
              <CardDescription>
                Secure payment powered by Stripe
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <span className="ml-2">Loading payment form...</span>
                </div>
              ) : clientSecret ? (
                <Elements 
                  stripe={stripePromise} 
                  options={{ 
                    clientSecret,
                    appearance: {
                      theme: 'stripe',
                      variables: {
                        colorPrimary: 'hsl(235.63, 100%, 48.43%)',
                        fontFamily: 'Inter, sans-serif',
                      },
                    },
                  }}
                >
                  <SubscribeForm />
                </Elements>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    Unable to load payment form. Please try again.
                  </p>
                  <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                    className="mt-4"
                  >
                    Retry
                  </Button>
                </div>
              )}

              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>By subscribing, you agree to our Terms of Service and Privacy Policy.</p>
                <p className="mt-2">Billing is handled securely by Stripe.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
