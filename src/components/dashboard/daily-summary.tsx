'use client';

import { useState, useMemo } from 'react';
import { Loader2, Sparkles, AlertTriangle } from 'lucide-react';
import { getDailySummaryAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import type { Dose } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export default function DailySummary({ doses }: { doses: Dose[] }) {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const primaryMedication = useMemo(() => {
    // For MVP, we'll just pick the first medication to summarize.
    return doses.length > 0 ? doses[0].prescription : null;
  }, [doses]);

  const handleGenerateSummary = async () => {
    if (!primaryMedication) return;

    setIsLoading(true);
    setSummary(null);
    setError(null);

    const medicationDoses = doses.filter(
      (d) => d.prescription.id === primaryMedication.id
    );
    const dosesTaken = medicationDoses.filter((d) => d.status === 'taken').length;
    const dosesScheduled = medicationDoses.length;

    const result = await getDailySummaryAction({
      medicationName: primaryMedication.medicationName,
      dosesTaken,
      dosesScheduled,
    });

    if (result.summary) {
      setSummary(result.summary);
    } else {
      setError(result.error);
    }
    setIsLoading(false);
  };

  if (!primaryMedication) {
    return null; // Don't show summary card if there are no medications today
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span>Daily Summary</span>
        </CardTitle>
        <CardDescription>
          AI-powered summary for {primaryMedication.medicationName}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {summary && (
          <div className="rounded-lg border bg-muted/50 p-4 text-sm">
            <p>{summary}</p>
          </div>
        )}
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        <Button
          onClick={handleGenerateSummary}
          disabled={isLoading}
          className="mt-4 w-full"
          variant="outline"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Summary'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
