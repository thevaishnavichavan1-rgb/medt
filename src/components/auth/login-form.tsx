
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Phone, User, Pill } from 'lucide-react';
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber, type ConfirmationResult } from 'firebase/auth';
import { auth } from "@/lib/firebase"; 
import { app } from "@/lib/firebase";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';

type Role = 'patient' | 'pharmacist';

export function LoginForm({ className }: { className?: string }) {
  const [step, setStep] = useState<'role' | 'phone' | 'code'>('role');
  const [role, setRole] = useState<Role>('patient');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  const router = useRouter();
  const { toast } = useToast();

 useEffect(() => {
  if (
    step === "phone" &&
    !recaptchaVerifierRef.current &&
    recaptchaContainerRef.current
  ) {
    recaptchaVerifierRef.current = new RecaptchaVerifier(
      auth,                          // 👈 pehla argument hamesha `auth`
      recaptchaContainerRef.current, // 👈 dusra argument container div
      {
        size: "invisible",
        callback: (response: any) => {
          console.log("reCAPTCHA solved", response);
        },
      }
    );
    recaptchaVerifierRef.current.render();
  }
}, [step]);


  
  const handleRoleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStep('phone');
  }

  const handleSendCode = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!recaptchaVerifierRef.current) {
        toast({ variant: 'destructive', title: 'Error', description: 'reCAPTCHA not initialized. Please refresh.' });
        return;
    }
    setIsLoading(true);
    try {
      const result = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifierRef.current);
      setConfirmationResult(result);
      setStep('code');
      toast({
        title: 'Verification Code Sent',
        description: 'Please check your phone for the code.',
      });
    } catch (error) {
      console.error("SMS Error:", error);
      toast({
        variant: 'destructive',
        title: 'Error Sending Code',
        description: 'Could not send verification code. Please check the phone number and try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!confirmationResult) {
        toast({ variant: 'destructive', title: 'Error', description: 'No confirmation context. Please try sending the code again.' });
        return;
    }
    setIsLoading(true);
    try {
        await confirmationResult.confirm(code);
        toast({
            title: 'Login Successful',
            description: `Welcome! Redirecting to your ${role} dashboard.`,
        });
        if (role === 'pharmacist') {
            router.push('/pharmacist');
        } else {
            router.push('/dashboard');
        }
    } catch (error) {
        console.error("Sign In Error:", error);
        toast({
            variant: 'destructive',
            title: 'Invalid Code',
            description: 'The code you entered is incorrect. Please try again.',
        });
    } finally {
        setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (step) {
      case 'role':
        return (
          <form onSubmit={handleRoleSubmit} className="space-y-6">
            <RadioGroup
              value={role}
              onValueChange={(value: Role) => setRole(value)}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="patient" id="patient" className="peer sr-only" />
                <Label
                  htmlFor="patient"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <User className="mb-3 h-6 w-6" />
                  Patient
                </Label>
              </div>
              <div>
                <RadioGroupItem
                  value="pharmacist"
                  id="pharmacist"
                  className="peer sr-only"
                />
                <Label
                  htmlFor="pharmacist"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <Pill className="mb-3 h-6 w-6" />
                  Pharmacist
                </Label>
              </div>
            </RadioGroup>
            <Button type="submit" className="w-full">
              Continue
            </Button>
          </form>
        );
      case 'phone':
        return (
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
            <div ref={recaptchaContainerRef}></div>
            <Button type="submit" className="w-full" disabled={isLoading || !phoneNumber}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Code
            </Button>
            <Button
                variant="link"
                className="w-full text-muted-foreground"
                onClick={() => { setStep('role'); setPhoneNumber('')}}
                type="button"
              >
                Back to role selection
              </Button>
          </form>
        );
      case 'code':
        return (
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
            <Button type="submit" className="w-full" disabled={isLoading || code.length < 6}>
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
        );
    }
  };

  const getTitle = () => {
    switch(step) {
      case 'role': return 'Choose Your Role';
      case 'phone': return `Sign in as ${role}`;
      case 'code': return 'Enter Verification Code';
      default: return 'Welcome Back';
    }
  }

  const getDescription = () => {
     switch(step) {
      case 'role': return "Are you a patient or a pharmacist?";
      case 'phone': return "Enter your phone number to receive a verification code.";
      case 'code': return `Enter the 6-digit code sent to ${phoneNumber}.`;
      default: return "";
    }
  }

  return (
    <Card className={cn('w-full', className)}>
      <CardHeader>
        <CardTitle>{getTitle()}</CardTitle>
        <CardDescription>
          {getDescription()}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {renderContent()}
      </CardContent>
    </Card>
  );
}
