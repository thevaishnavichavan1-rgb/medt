'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function LoginForm({ className }: { className?: string }) {
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSendCode = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock sending code
    setTimeout(() => {
      setIsLoading(false);
      setStep('code');
      toast({
        title: 'Verification Code',
        description: 'This is a demo. Please enter any 6 digits to continue.',
      });
    }, 1000);
  };

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock sign-in
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: 'Login Successful',
        description: "Welcome to PillPal! Redirecting to your dashboard.",
      });
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <CardTitle>Welcome Back</CardTitle>
        <CardDescription>
          {step === 'phone'
            ? 'Enter your phone number to sign in.'
            : `This is a demo. Enter any 6 digits to sign in.`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === 'phone' ? (
          <form onSubmit={handleSendCode} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  className="pl-10"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading || !phoneNumber}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Code
            </Button>
          </form>
        ) : (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="code">Verification Code</Label>
              <Input
                id="code"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <Button type="submit" className="w-full" variant="accent" disabled={isLoading || code.length < 6}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Sign In
            </Button>
             <Button
                variant="link"
                className="w-full text-muted-foreground"
                onClick={() => { setStep('phone'); setCode(''); }}
                type="button"
              >
                Use a different phone number
              </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
