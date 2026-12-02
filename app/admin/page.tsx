import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from '@heizdoobert/quickquiz-ui';
import AdminDenied from '@/components/admin/AdminDenied';
import { authorize } from '@/lib/services/auth/authorize';
import { collectSystemMetrics } from '@/lib/services/reporting/system-report';
import { listQuarantinedQuestions } from '@/lib/services/moderation/moderation';

export default async function AdminIndex() {
  const auth = await authorize('disputes.resolve');
  if (!auth.success) return <AdminDenied code={auth.error.code} />;

  let totalUsers = 0;
  let totalQuestions = 0;
  let dbStatus: 'healthy' | 'degraded' = 'healthy';
  let quarantinedCount = 0;
  let pendingReports = 0;

  try {
    const sysMetrics = await collectSystemMetrics();
    totalUsers = sysMetrics.totalUsers ?? 0;
    totalQuestions = sysMetrics.totalQuestions ?? 0;
    dbStatus = sysMetrics.dbStatus;
  } catch {
    // Graceful fallback for metrics collection
  }

  try {
    const qRes = await listQuarantinedQuestions({ limit: 50, offset: 0 });
    if (qRes.success) {
      quarantinedCount = qRes.data.questions.length;
    }
  } catch {
    // Graceful fallback for quarantine count
  }

  pendingReports = quarantinedCount > 0 ? quarantinedCount : 0;

  return (
    <div className="space-y-8">
      {/* Page Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-cyber-border/70">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-black tracking-wide text-white">
            ADMIN DASHBOARD
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            System overview, moderation queues, and operational metrics
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={dbStatus === 'healthy' ? 'success' : 'danger'} size="md">
            DB: {dbStatus.toUpperCase()}
          </Badge>
          <span className="text-xs font-mono text-slate-400 bg-cyber-violet/50 px-2.5 py-1 rounded border border-cyber-border">
            UTC {new Date().toISOString().slice(11, 19)}
          </span>
        </div>
      </div>

      {/* Metric KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Users */}
        <Card variant="elevated" className="border-cyber-border/80 bg-cyber-violet/30 hover:border-vivid-orange/50 transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Users
            </CardTitle>
            <div className="p-2 rounded-lg bg-neo-mint/10 border border-neo-mint/30 text-neo-mint">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-mono font-black text-white tracking-tight">
              {totalUsers.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="success" size="sm">Active</Badge>
              <span className="text-xs text-slate-400">Registered players</span>
            </div>
          </CardContent>
        </Card>

        {/* Total Questions */}
        <Card variant="elevated" className="border-cyber-border/80 bg-cyber-violet/30 hover:border-vivid-orange/50 transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Questions
            </CardTitle>
            <div className="p-2 rounded-lg bg-bright-orange/10 border border-bright-orange/30 text-bright-orange">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-mono font-black text-white tracking-tight">
              {totalQuestions.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default" size="sm">Question Bank</Badge>
              <span className="text-xs text-slate-400">Live & verified</span>
            </div>
          </CardContent>
        </Card>

        {/* Pending Reports */}
        <Card variant="elevated" className="border-cyber-border/80 bg-cyber-violet/30 hover:border-vivid-orange/50 transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Pending Reports
            </CardTitle>
            <div className="p-2 rounded-lg bg-star-gold/10 border border-star-gold/30 text-star-gold">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-mono font-black text-white tracking-tight">
              {pendingReports.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="warning" size="sm">Requires Action</Badge>
              <span className="text-xs text-slate-400">Dispute items</span>
            </div>
          </CardContent>
        </Card>

        {/* Quarantined Items */}
        <Card variant="elevated" className="border-cyber-border/80 bg-cyber-violet/30 hover:border-pop-coral/50 transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Quarantined Items
            </CardTitle>
            <div className="p-2 rounded-lg bg-pop-coral/10 border border-pop-coral/30 text-pop-coral">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="text-3xl font-mono font-black text-white tracking-tight">
              {quarantinedCount.toLocaleString()}
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={quarantinedCount > 0 ? 'danger' : 'success'} size="sm">
                {quarantinedCount > 0 ? 'Awaiting Review' : 'Queue Clear'}
              </Badge>
              <span className="text-xs text-slate-400">Disputed questions</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Action Navigation Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
        <Card variant="interactive" className="border-cyber-border/80 bg-cyber-violet/20 hover:border-vivid-orange/60">
          <CardHeader>
            <CardTitle className="text-lg font-heading text-white">Dispute Moderation Queue</CardTitle>
            <p className="text-sm text-slate-400">
              Review flagged and disputed trivia questions before returning them to rotation or retiring them.
            </p>
          </CardHeader>
          <CardContent>
            <Link href="/admin/quarantine">
              <Button variant="cyber-accent" size="sm">
                Open Quarantine ({quarantinedCount})
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card variant="interactive" className="border-cyber-border/80 bg-cyber-violet/20 hover:border-vivid-orange/60">
          <CardHeader>
            <CardTitle className="text-lg font-heading text-white">Role Management</CardTitle>
            <p className="text-sm text-slate-400">
              Assign or revoke administrator and moderator access roles across user accounts.
            </p>
          </CardHeader>
          <CardContent>
            <Link href="/admin/roles">
              <Button variant="outline-glow" size="sm">
                Manage Roles
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
