'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, MapPin, DollarSign } from 'lucide-react';
import type { ViolationDetailsProps } from '@/app/data';

export function ViolationDetails({ owner, pickupLocation, towedLocation, penalty }: ViolationDetailsProps) {
  return (
    <Card className="bg-accent/10 border-accent animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="text-accent-foreground">Violation Details Found</CardTitle>
        <CardDescription>A matching record for the detected license plate was found.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex items-center gap-3">
          <User className="h-5 w-5 flex-shrink-0 text-primary" />
          <div>
            <p className="text-muted-foreground">Vehicle Owner</p>
            <p className="font-semibold text-foreground">{owner}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="h-5 w-5 flex-shrink-0 text-primary" />
          <div>
            <p className="text-muted-foreground">Pickup Location</p>
            <p className="font-semibold text-foreground">{pickupLocation}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <MapPin className="h-5 w-5 flex-shrink-0 text-destructive" />
          <div>
            <p className="text-muted-foreground">Towed To</p>
            <p className="font-semibold text-foreground">{towedLocation}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <DollarSign className="h-5 w-5 flex-shrink-0 text-primary" />
          <div>
            <p className="text-muted-foreground">Applicable Penalty</p>
            <p className="font-semibold text-foreground">${penalty.toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
