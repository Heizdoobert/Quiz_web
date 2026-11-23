import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import QuizLayout from '@/components/quiz/QuizLayout';
import { getPublicQuestion, getGlobalLeaderboard } from '@/lib/actions/quiz';
import { GhostBenchmarkData } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Play a question',
};

export default async function PlayQuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ pin?: string; ghost?: string; time?: string }>;
}) {
  const { id } = await params;
  const sp = searchParams ? await searchParams : {};
  const [question, leaderboard] = await Promise.all([
    getPublicQuestion(id),
    getGlobalLeaderboard(50),
  ]);
  if (!question) notFound();

  const isChallenge = Boolean(sp?.pin || sp?.ghost);
  const parsedTime = Number.parseInt(sp?.time ?? '', 10);
  const validGhostTime = Number.isFinite(parsedTime) && parsedTime > 0 && parsedTime <= 300
    ? parsedTime * 1000
    : 12000;

  const ghostBenchmark: GhostBenchmarkData | undefined = isChallenge
    ? {
        pin: (sp?.pin ?? 'QQ-789X').slice(0, 16).replace(/[^a-zA-Z0-9-]/g, ''),
        ghostName: (sp?.ghost ?? 'Ghost Benchmark').slice(0, 30),
        ghostTimeMs: validGhostTime,
        currentQuestion: 1,
        totalQuestions: 5,
      }
    : undefined;

  return (
    <main className="min-h-screen bg-deep-space text-slate-100 flex flex-col">
      <QuizLayout
        initialQuestion={question}
        initialLeaderboard={leaderboard}
        ghostBenchmark={ghostBenchmark}
      />
    </main>
  );
}
