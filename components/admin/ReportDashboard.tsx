'use client';

import { useState, useTransition } from 'react';
import { triggerReportAction } from '@/lib/actions/admin-actions';
import type { ReportStatus } from '@/lib/services/admin/report-admin';
import { Badge, Button, Card, CardHeader, CardTitle, CardContent } from '@heizdoobert/quickquiz-ui';

interface ReportDashboardProps {
  initial: ReportStatus;
}

export default function ReportDashboard({ initial }: ReportDashboardProps) {
  const [status, setStatus] = useState<ReportStatus>(initial);
  const [customEmail, setCustomEmail] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);
  const [pending, startTransition] = useTransition();

  const metrics = status.metrics;

  function runTrigger() {
    setFeedback('');
    setIsError(false);
    startTransition(async () => {
      const emailToUse = customEmail.trim() || undefined;
      const res = await triggerReportAction(emailToUse);
      if (res.success) {
        setFeedback(
          `Report email sent successfully! (messageId: ${res.data.messageId ?? 'delivered'})`
        );
        setIsError(false);
        setStatus((prev) => ({ ...prev, metrics: res.data.metrics }));
      } else {
        setFeedback(res.error.message);
        setIsError(true);
      }
    });
  }

  return (
    <div className="space-y-6">
      {/* Moderation & Health Status Badges Bar */}
      <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-lg border border-cyber-border/70 bg-cyber-violet/20">
        <span className="text-xs font-mono uppercase text-slate-400">System Moderation State:</span>
        <Badge
          variant="success"
          size="sm"
          className="bg-neo-mint/15 text-neo-mint border border-neo-mint/40 font-mono"
        >
          approved
        </Badge>
        <Badge
          variant="warning"
          size="sm"
          className="bg-star-gold/15 text-star-gold border border-star-gold/40 font-mono"
        >
          pending
        </Badge>
        <Badge
          variant="danger"
          size="sm"
          className="bg-pop-coral/15 text-pop-coral border border-pop-coral/40 font-mono"
        >
          quarantined
        </Badge>
      </div>

      {/* Cronjob Status & Schedule Card */}
      <Card variant="elevated" className="border-cyber-border/80 bg-cyber-violet/25">
        <CardHeader>
          <CardTitle className="text-lg font-heading font-bold text-white">
            Cronjob Status & Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-400">Schedule: </span>
              <code className="text-neo-mint font-mono">{status.cronSchedule} (Daily midnight UTC)</code>
            </div>
            <div>
              <span className="text-slate-400">Delivery Status: </span>
              {status.configured ? (
                <Badge variant="success" size="sm" className="font-semibold">
                  Configured
                </Badge>
              ) : (
                <Badge variant="danger" size="sm" className="font-semibold">
                  Missing SendGrid / Email Config
                </Badge>
              )}
            </div>
            <div>
              <span className="text-slate-400">Recipient Email: </span>
              <span className="text-slate-200 font-mono text-xs">
                {status.recipientEmail ?? 'None configured'}
              </span>
            </div>
            <div>
              <span className="text-slate-400">CRON_SECRET: </span>
              {status.cronSecretConfigured ? (
                <Badge variant="success" size="sm">Active</Badge>
              ) : (
                <Badge variant="danger" size="sm">Not configured</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current System Health & Metrics */}
      <Card variant="elevated" className="border-cyber-border/80 bg-cyber-violet/25">
        <CardHeader>
          <CardTitle className="text-lg font-heading font-bold text-white">
            Current System Health
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            {/* Database status */}
            <div className="p-4 bg-cyber-violet/40 rounded-lg border border-cyber-border/80 space-y-1">
              <span className="text-slate-400 block text-xs uppercase font-mono">Database</span>
              <span
                className={`font-black font-mono text-xl ${
                  metrics.dbStatus === 'healthy' ? 'text-neo-mint' : 'text-pop-coral'
                }`}
              >
                {metrics.dbStatus.toUpperCase()}
              </span>
              {metrics.dbError && (
                <p className="text-xs text-pop-coral mt-1 font-mono">{metrics.dbError}</p>
              )}
            </div>

            {/* Total Users */}
            <div className="p-4 bg-cyber-violet/40 rounded-lg border border-cyber-border/80 space-y-1">
              <span className="text-slate-400 block text-xs uppercase font-mono">Total Users</span>
              <span className="text-2xl font-black font-mono text-white">
                {metrics.totalUsers?.toLocaleString() ?? '—'}
              </span>
            </div>

            {/* Total Questions */}
            <div className="p-4 bg-cyber-violet/40 rounded-lg border border-cyber-border/80 space-y-1">
              <span className="text-slate-400 block text-xs uppercase font-mono">Total Questions</span>
              <span className="text-2xl font-black font-mono text-white">
                {metrics.totalQuestions?.toLocaleString() ?? '—'}
              </span>
            </div>
          </div>

          {/* Trigger Report Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-cyber-border/60">
            <input
              type="email"
              value={customEmail}
              onChange={(e) => setCustomEmail(e.target.value)}
              placeholder="Custom recipient email (optional)"
              className="px-3.5 py-2 rounded-lg bg-cyber-violet/60 border border-cyber-border text-white text-sm placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-mint min-w-[280px]"
            />
            <Button
              type="button"
              variant="cyber-accent"
              size="md"
              disabled={pending || !status.configured}
              onClick={runTrigger}
              className="font-heading font-bold"
            >
              {pending ? 'Sending...' : 'Trigger Report Now'}
            </Button>
            {!status.configured && (
              <span className="text-xs text-slate-400">
                Set SENDGRID_API_KEY and PRODUCT_REPORT_EMAIL to enable dispatch.
              </span>
            )}
          </div>

          {feedback && (
            <p
              role="status"
              className={`p-3 rounded-lg text-sm font-semibold border ${
                isError
                  ? 'bg-pop-coral/10 border-pop-coral/30 text-pop-coral'
                  : 'bg-neo-mint/10 border-neo-mint/30 text-neo-mint'
              }`}
            >
              {feedback}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
