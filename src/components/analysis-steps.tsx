'use client';

import { CheckCircle2, XCircle, Loader2, Circle, AlertTriangle } from 'lucide-react';
import type { Step, Status } from '@/app/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const statusIcons: Record<Status, React.ReactNode> = {
  pending: <Circle className="h-5 w-5 text-muted-foreground" />,
  loading: <Loader2 className="h-5 w-5 animate-spin text-primary" />,
  success: <CheckCircle2 className="h-5 w-5 text-green-500" />,
  error: <XCircle className="h-5 w-5 text-destructive" />,
  warning: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
};

const statusTextColor: Record<Status, string> = {
  pending: 'text-muted-foreground',
  loading: 'text-primary',
  success: 'text-foreground',
  error: 'text-destructive',
  warning: 'text-yellow-600',
};

export function AnalysisSteps({ steps }: { steps: Step[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Realtime Validation Report</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {steps.map((step, index) => (
            <li key={index} className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-0.5">{statusIcons[step.status]}</div>
              <div className="flex-grow">
                <p className={cn('font-semibold', statusTextColor[step.status])}>{step.title}</p>
                {step.message && <p className="text-sm text-muted-foreground">{step.message}</p>}
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
