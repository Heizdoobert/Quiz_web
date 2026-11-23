import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import SearchResultList from '@/components/discovery/SearchResultList';
import { getTopicQuestions } from '@/lib/actions/quiz';
import { Badge } from '@heizdoobert/quickquiz-ui';
import { Hash, Play, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';

// Player-typed topic names become public URLs, so keep these out of search
// engines until that's decided (see docs/specs/discovery.md Open Questions).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function TopicPage({
  params,
  searchParams,
}: {
  params: Promise<{ topic: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { topic: encodedTopic } = await params;
  let topic = encodedTopic;
  try {
    topic = decodeURIComponent(encodedTopic);
  } catch {
    topic = encodedTopic;
  }
  const safeTopicSlug = encodeURIComponent(topic);
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(pageParam || '1', 10) || 1);
  const { results, hasMore } = await getTopicQuestions(topic, page);

  return (
    <main className="min-h-screen bg-deep-space text-slate-100 flex flex-col">
      <Header />
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {/* Back Link */}
        <div>
          <Link
            href="/topics"
            className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-slate-400 hover:text-bright-orange transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to all topics
          </Link>
        </div>

        {/* Topic Header Hero */}
        <section className="glass rounded-3xl p-6 sm:p-8 border border-cyber-border/80 bg-cyber-violet/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="p-3 rounded-2xl bg-vivid-orange/15 border border-vivid-orange/30 text-bright-orange shrink-0 shadow-md shadow-vivid-orange/10">
              <Hash className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="warning" size="sm" className="font-bold uppercase tracking-wider">
                  Topic Hub
                </Badge>
                {results.length > 0 && (
                  <Badge variant="default" size="sm" className="font-mono text-slate-400">
                    {results.length} questions
                  </Badge>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-heading font-black text-white truncate">
                {topic}
              </h1>
            </div>
          </div>

          {results.length > 0 && (
            <Link
              href={`/q/${results[0].id}`}
              className="qq-btn qq-btn--primary qq-btn--md font-heading font-black shrink-0 shadow-lg shadow-vivid-orange/25 hover:shadow-vivid-orange/45 active:scale-95"
            >
              <Play className="w-4 h-4 fill-current mr-1" />
              <span>Play Topic Now</span>
            </Link>
          )}
        </section>

        {/* Questions Grid */}
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-heading font-bold text-slate-200">
            Questions in {topic}
          </h2>

          {results.length === 0 ? (
            <div className="w-full flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-cyber-border/80 bg-cyber-violet/40 glass">
              <p className="text-sm text-slate-400 mb-4">No questions in this topic yet.</p>
              <Link
                href="/topics"
                className="qq-btn qq-btn--outline-glow qq-btn--sm font-heading font-bold"
              >
                <span>Browse other topics</span>
              </Link>
            </div>
          ) : (
            <SearchResultList results={results} />
          )}

          {/* Pagination */}
          {(page > 1 || hasMore) && (
            <nav
              aria-label="Topic questions pagination"
              className="flex items-center justify-between pt-6 border-t border-cyber-border/40 mt-4"
            >
              {page > 1 ? (
                <Link
                  href={`/topics/${safeTopicSlug}?page=${page - 1}`}
                  className="qq-btn qq-btn--outline-glow qq-btn--sm font-heading font-bold"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  <span>Previous</span>
                </Link>
              ) : (
                <div />
              )}

              <span className="text-xs font-mono text-slate-400">
                Page {page}
              </span>

              {hasMore ? (
                <Link
                  href={`/topics/${safeTopicSlug}?page=${page + 1}`}
                  className="qq-btn qq-btn--outline-glow qq-btn--sm font-heading font-bold"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </section>
      </div>
    </main>
  );
}
