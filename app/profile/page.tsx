'use client';

import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { getUserQuizzes, exportUserData, getQuestionAnalytics, QuestionAnalytics } from '@/lib/actions/users';
import { ClientQuestion } from '@/lib/types';
import { downloadJson } from '@/lib/utils/format';
import { useSession } from '@/hooks/shared/use-session';
import Header from '@/components/layout/Header';
import CreatorDashboardHeader from '@/components/profile/CreatorDashboardHeader';
import CreatorQuizCard from '@/components/profile/CreatorQuizCard';
import CreatorEmptyState from '@/components/profile/CreatorEmptyState';
import CreatorSkeleton from '@/components/profile/CreatorSkeleton';
import CreatorErrorState from '@/components/profile/CreatorErrorState';
import AccessDeniedView from '@/components/profile/AccessDeniedView';
import { QuestionAnalyticsPanel } from '@/components/profile/QuestionAnalyticsPanel';
import DeleteAccount from '@/components/profile/DeleteAccount';
import AuthorSuggestions from '@/components/community/AuthorSuggestions';
import {
  AlertCircle,
  User,
  Flame,
  Sparkles,
  BarChart3,
  Shield,
  Layers,
  Award,
  Users,
  Target,
} from 'lucide-react';
import { Card, CardContent, Badge, Button } from '@heizdoobert/quickquiz-ui';

type ProfileTab = 'quizzes' | 'analytics' | 'account';

export default function ProfilePage() {
  const { account, requireSignIn: ensureSession } = useSession();
  const [activeTab, setActiveTab] = useState<ProfileTab>('quizzes');
  const [quizzes, setQuizzes] = useState<ClientQuestion[]>([]);
  const [analytics, setAnalytics] = useState<QuestionAnalytics[]>([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [reloadTrigger, setReloadTrigger] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    if (!account) {
      setLoading(false);
      setQuizzes([]);
      setAnalytics([]);
      setFetchError(null);
      return;
    }

    setLoading(true);
    setFetchError(null);

    async function load() {
      try {
        const [quizRes, analyticsRes] = await Promise.all([
          getUserQuizzes(),
          getQuestionAnalytics().catch(() => ({ success: false, data: [] })),
        ]);

        if (!isCancelled) {
          if (quizRes.success) {
            setQuizzes(quizRes.quizzes);
            setFetchError(null);
          } else {
            setFetchError(quizRes.error);
            setQuizzes([]);
          }

          if (analyticsRes.success && analyticsRes.data) {
            setAnalytics(analyticsRes.data);
          }

          setLoading(false);
        }
      } catch (err) {
        if (!isCancelled) {
          setFetchError(err instanceof Error ? err.message : 'Không thể tải danh sách quizzes.');
          setQuizzes([]);
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      isCancelled = true;
    };
  }, [account, reloadTrigger]);

  const handleRetry = useCallback(() => {
    setLoading(true);
    setFetchError(null);
    setReloadTrigger((prev) => prev + 1);
  }, []);

  const handleExport = async () => {
    if (!account || exporting) return;
    setExporting(true);
    setExportSuccess(false);
    setActionError(null);

    try {
      if (!(await ensureSession())) {
        setActionError('Đăng nhập để tải dữ liệu sao lưu.');
        return;
      }
      const res = await exportUserData();
      if (res.success) {
        const label = account.id.slice(0, 8);
        downloadJson(`quick-quiz-backup-${label}.json`, res.data);
        setExportSuccess(true);
        setTimeout(() => setExportSuccess(false), 4000);
      } else {
        setActionError(res.error);
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Đã có lỗi xảy ra trong quá trình xuất dữ liệu.');
    } finally {
      setExporting(false);
    }
  };

  // Aggregate stats
  const totalPlays = useMemo(() => {
    if (analytics.length > 0) {
      return analytics.reduce((acc, q) => acc + (q.play_count || 0), 0);
    }
    return quizzes.reduce((acc, q) => {
      const customQ = q as unknown as { play_count?: number; plays?: number };
      return acc + (customQ.play_count || customQ.plays || 0);
    }, 0);
  }, [analytics, quizzes]);

  const avgAccuracy = useMemo(() => {
    if (analytics.length === 0) return 85.0;
    const sum = analytics.reduce((acc, q) => acc + Number(q.accuracy_rate || 0), 0);
    return sum / analytics.length;
  }, [analytics]);

  const userNickname = (account as unknown as { username?: string })?.username || 'Cyber Creator';

  return (
    <div className="min-h-screen bg-deep-space text-slate-100 flex flex-col selection:bg-neo-mint selection:text-deep-space">
      <Header />

      <main
        key={account?.id || 'disconnected'}
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16"
      >
        {!account ? (
          <AccessDeniedView />
        ) : (
          <div className="space-y-8">
            {/* Cyber Command Center: Hero Section */}
            <section
              aria-label="Thông tin hồ sơ người dùng"
              className="p-6 sm:p-8 rounded-3xl bg-cyber-violet/70 border border-cyber-border shadow-2xl backdrop-blur-xl relative overflow-hidden"
            >
              {/* Subtle Sunset Cyber Ambient Glow */}
              <div
                className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-vivid-orange/10 blur-3xl pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-electric-indigo/10 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* User Avatar & Identity */}
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-linear-to-br from-bright-orange/20 via-vivid-orange/20 to-transparent border-2 border-vivid-orange flex items-center justify-center text-bright-orange shadow-[0_0_20px_rgba(255,107,0,0.35)] shrink-0">
                    <User className="w-8 h-8 sm:w-10 sm:h-10" aria-hidden="true" />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h1 className="text-xl sm:text-2xl font-black font-heading text-white tracking-wide">
                        {userNickname}
                      </h1>
                      <Badge variant="warning" size="sm" className="font-heading font-bold uppercase tracking-wider">
                        Hạng Kim Cương
                      </Badge>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                      <span>ID: {account.id.slice(0, 8)}...</span>
                      <span>•</span>
                      <span className="text-neo-mint font-medium">Cyber Node #2088</span>
                    </div>

                    {/* Streak Pill */}
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vivid-orange/15 border border-vivid-orange/40 text-bright-orange text-xs font-mono font-bold shadow-[0_0_10px_rgba(255,107,0,0.2)]">
                        <Flame className="w-3.5 h-3.5 fill-bright-orange animate-pulse" aria-hidden="true" />
                        <span>7 Ngày Streak 🔥</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Command Center Action */}
                <div className="flex items-center gap-3">
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => {
                      window.location.href = '/?create=true#create-quiz-section';
                    }}
                    icon={<Sparkles className="w-4 h-4 text-deep-space" aria-hidden="true" />}
                    className="shadow-[0_0_15px_rgba(255,107,0,0.35)] cursor-pointer"
                  >
                    Tạo Gói Quiz
                  </Button>
                </div>
              </div>

              {/* High-Level Stats Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-cyber-border/70">
                {/* Stats Card 1: Created Quizzes */}
                <Card
                  variant="elevated"
                  padding="sm"
                  className="bg-cyber-violet-light/50 border border-cyber-border rounded-xl"
                >
                  <CardContent className="flex items-center gap-3 p-1">
                    <div className="p-2.5 rounded-xl bg-neo-mint/15 border border-neo-mint/30 text-neo-mint shrink-0">
                      <Layers className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Quizzes Đã Tạo</p>
                      <p className="font-heading font-black text-lg text-white font-mono">
                        {quizzes.length}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats Card 2: Cumulative Plays */}
                <Card
                  variant="elevated"
                  padding="sm"
                  className="bg-cyber-violet-light/50 border border-cyber-border rounded-xl"
                >
                  <CardContent className="flex items-center gap-3 p-1">
                    <div className="p-2.5 rounded-xl bg-bright-orange/15 border border-bright-orange/30 text-bright-orange shrink-0">
                      <Users className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Lượt Chơi</p>
                      <p className="font-heading font-black text-lg text-white font-mono">
                        {totalPlays.toLocaleString('vi-VN')}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats Card 3: Avg Accuracy */}
                <Card
                  variant="elevated"
                  padding="sm"
                  className="bg-cyber-violet-light/50 border border-cyber-border rounded-xl"
                >
                  <CardContent className="flex items-center gap-3 p-1">
                    <div className="p-2.5 rounded-xl bg-crypto-gold/15 border border-crypto-gold/30 text-crypto-gold shrink-0">
                      <Target className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Độ Chính Xác TB</p>
                      <p className="font-heading font-black text-lg text-white font-mono">
                        {avgAccuracy.toFixed(1)}%
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats Card 4: Creator Reputation */}
                <Card
                  variant="elevated"
                  padding="sm"
                  className="bg-cyber-violet-light/50 border border-cyber-border rounded-xl"
                >
                  <CardContent className="flex items-center gap-3 p-1">
                    <div className="p-2.5 rounded-xl bg-electric-indigo/15 border border-electric-indigo/30 text-electric-indigo shrink-0">
                      <Award className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Điểm Uy Tín</p>
                      <p className="font-heading font-black text-lg text-white font-mono">
                        98/100
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Navigation Tabs: Quizzes | Analytics | Account */}
            <div className="border-b border-cyber-border pb-px">
              <nav
                role="tablist"
                aria-label="Các phân mục hồ sơ người dùng"
                className="flex items-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar"
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-quizzes"
                  aria-selected={activeTab === 'quizzes'}
                  aria-controls="panel-quizzes"
                  tabIndex={activeTab === 'quizzes' ? 0 : -1}
                  onClick={() => setActiveTab('quizzes')}
                  className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider rounded-t-xl transition-all cursor-pointer border-b-2 ${
                    activeTab === 'quizzes'
                      ? 'border-vivid-orange bg-vivid-orange/10 text-bright-orange shadow-[0_2px_10px_rgba(255,107,0,0.2)]'
                      : 'border-transparent text-slate-400 hover:text-white hover:bg-cyber-violet/40'
                  }`}
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Quizzes Đã Tạo ({quizzes.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  id="tab-analytics"
                  aria-selected={activeTab === 'analytics'}
                  aria-controls="panel-analytics"
                  tabIndex={activeTab === 'analytics' ? 0 : -1}
                  onClick={() => setActiveTab('analytics')}
                  className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider rounded-t-xl transition-all cursor-pointer border-b-2 ${
                    activeTab === 'analytics'
                      ? 'border-vivid-orange bg-vivid-orange/10 text-bright-orange shadow-[0_2px_10px_rgba(255,107,0,0.2)]'
                      : 'border-transparent text-slate-400 hover:text-white hover:bg-cyber-violet/40'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" aria-hidden="true" />
                  <span>Thống Kê Câu Hỏi</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  id="tab-account"
                  aria-selected={activeTab === 'account'}
                  aria-controls="panel-account"
                  tabIndex={activeTab === 'account' ? 0 : -1}
                  onClick={() => setActiveTab('account')}
                  className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-heading font-bold uppercase tracking-wider rounded-t-xl transition-all cursor-pointer border-b-2 ${
                    activeTab === 'account'
                      ? 'border-pop-coral bg-pop-coral/10 text-pop-coral shadow-[0_2px_10px_rgba(255,71,87,0.2)]'
                      : 'border-transparent text-slate-400 hover:text-white hover:bg-cyber-violet/40'
                  }`}
                >
                  <Shield className="w-4 h-4" aria-hidden="true" />
                  <span>Tài Khoản & Bảo Mật</span>
                </button>
              </nav>
            </div>

            {/* Error Banner */}
            {actionError && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-pop-coral/10 border border-pop-coral/30 text-pop-coral flex items-center justify-between gap-3 text-sm shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{actionError}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActionError(null)}
                  className="text-xs uppercase font-heading font-bold text-slate-300 hover:text-white px-2 py-1 rounded-md hover:bg-pop-coral/20 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pop-coral"
                  aria-label="Đóng thông báo lỗi"
                >
                  Đóng
                </button>
              </div>
            )}

            {/* Tab 1: Created Quizzes */}
            {activeTab === 'quizzes' && (
              <div
                role="tabpanel"
                id="panel-quizzes"
                aria-labelledby="tab-quizzes"
                tabIndex={0}
                className="space-y-6 focus-visible:outline-none"
              >
                <CreatorDashboardHeader
                  quizCount={quizzes.length}
                  totalPlays={totalPlays}
                  avgRating={4.9}
                  exporting={exporting}
                  exportSuccess={exportSuccess}
                  onExport={handleExport}
                />

                {loading ? (
                  <CreatorSkeleton />
                ) : fetchError ? (
                  <CreatorErrorState
                    error={fetchError}
                    onRetry={handleRetry}
                    retrying={loading}
                  />
                ) : quizzes.length === 0 ? (
                  <CreatorEmptyState />
                ) : (
                  <section aria-labelledby="created-quizzes-heading">
                    <h2 id="created-quizzes-heading" className="sr-only">
                      Danh Sách Câu Hỏi Bạn Đã Tạo
                    </h2>
                    <ul
                      role="list"
                      aria-label="Danh sách câu hỏi của bạn"
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
                    >
                      {quizzes.map((quiz) => (
                        <CreatorQuizCard key={quiz.id} quiz={quiz} />
                      ))}
                    </ul>
                  </section>
                )}

                <AuthorSuggestions accountId={account.id} />
              </div>
            )}

            {/* Tab 2: Question Analytics */}
            {activeTab === 'analytics' && (
              <div
                role="tabpanel"
                id="panel-analytics"
                aria-labelledby="tab-analytics"
                tabIndex={0}
                className="focus-visible:outline-none"
              >
                <QuestionAnalyticsPanel initialData={analytics.length > 0 ? analytics : undefined} />
              </div>
            )}

            {/* Tab 3: Account & Danger Zone */}
            {activeTab === 'account' && (
              <div
                role="tabpanel"
                id="panel-account"
                aria-labelledby="tab-account"
                tabIndex={0}
                className="space-y-6 focus-visible:outline-none"
              >
                {/* Account Details Card */}
                <Card variant="default" padding="lg" className="bg-cyber-violet/50 border border-cyber-border rounded-2xl">
                  <CardContent className="space-y-4">
                    <h3 className="text-base font-heading font-bold text-white">
                      Thông Tin Phiên Làm Việc
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="p-3 rounded-xl bg-deep-space/70 border border-cyber-border">
                        <span className="text-slate-400 block mb-1">Mã Định Danh (Account ID):</span>
                        <span className="font-mono font-bold text-white select-all">{account.id}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-deep-space/70 border border-cyber-border">
                        <span className="text-slate-400 block mb-1">Trạng Thái Sáng Tạo:</span>
                        <span className="font-bold text-neo-mint">Đã kích hoạt quyền Creator</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Backup & Data Export Section */}
                <Card variant="default" padding="lg" className="bg-cyber-violet/50 border border-cyber-border rounded-2xl">
                  <CardContent className="space-y-4">
                    <h3 className="text-base font-heading font-bold text-white">
                      Sao Lưu & Xuất Dữ Liệu
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                      Tải về toàn bộ lịch sử đấu, kết quả bài làm và các câu hỏi quiz bạn đã tạo dưới định dạng chuẩn JSON để lưu trữ ngoại tuyến.
                    </p>
                    <div>
                      <Button
                        type="button"
                        variant="secondary"
                        size="md"
                        onClick={handleExport}
                        loading={exporting}
                        className="cursor-pointer"
                      >
                        {exportSuccess ? 'Đã Xuất File Thành Công' : 'Tải File Sao Lưu (.json)'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Danger Zone: Delete Account */}
                <DeleteAccount />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
