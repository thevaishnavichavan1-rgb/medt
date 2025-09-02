import { LoginForm } from '@/components/auth/login-form';
import { PillpalLogo } from '@/components/icons/pillpal-logo';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="flex w-full max-w-sm flex-col items-center gap-4 text-center">
        <PillpalLogo className="h-20 w-20 text-primary" />
        <h1 className="font-headline text-5xl font-bold text-accent">
          PillPal
        </h1>
        <p className="text-lg text-muted-foreground">
          Your personal medication companion.
        </p>
      </div>
      <LoginForm className="mt-8 w-full max-w-sm" />
    </main>
  );
}
