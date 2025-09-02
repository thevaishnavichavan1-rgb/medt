import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function PillpalLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary) / 0.2)" />
      <path d="m14.29 11.3-4.58-4.58a3 3 0 0 0-4.24 4.24l4.58 4.58a3 3 0 0 0 4.24-4.24Z" fill="currentColor" />
      <path d="m11.3 14.29-4.58 4.58" stroke="hsl(var(--card))" strokeWidth="2.5" />
      <path d="M7.4 7.4 16.6 16.6" stroke="hsl(var(--card))" strokeWidth="1.5" />
    </svg>
  );
}
