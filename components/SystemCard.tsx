import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from '@heizdoobert/quickquiz-ui';
import { System } from '@/lib/supabaseClient';

type Props = {
  system: System;
  canControl: boolean;
  onAction: (action: string) => void;
};

export default function SystemCard({ system, canControl, onAction }: Props) {
  const isHealthy = Boolean(system.status?.healthy);

  return (
    <Card variant="interactive" padding="md" className="w-full max-w-md mb-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle as="h2">{system.name}</CardTitle>
          <div className="flex items-center gap-2">
            <span
              className={`inline-block w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                isHealthy
                  ? 'bg-[#00FFCC] shadow-[0_0_8px_rgba(0,255,204,0.6)]'
                  : 'bg-[#FF4757] shadow-[0_0_8px_rgba(255,71,87,0.6)]'
              }`}
              aria-label={isHealthy ? 'Healthy' : 'Unhealthy'}
            />
            <span className="text-xs font-medium text-[#94A3B8]">
              {isHealthy ? 'Healthy' : 'Degraded'}
            </span>
          </div>
        </div>
        <CardDescription>Type: {system.type}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center text-sm text-[#94A3B8]">
          <span className="mr-2 font-medium text-[#F8FAFC]">Status:</span>
          <span>{isHealthy ? 'Operational' : 'Action Required'}</span>
        </div>
      </CardContent>
      {canControl && (
        <CardFooter className="flex space-x-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onAction('restart')}
          >
            Restart
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onAction('stop')}
          >
            Stop
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
