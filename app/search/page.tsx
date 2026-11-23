import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import SearchBox from '@/components/discovery/SearchBox';
import SearchResultList from '@/components/discovery/SearchResultList';
import TopicList, { TopicFilterChips } from '@/components/discovery/TopicList';
import { searchQuestions, getTopics } from '@/lib/actions/quiz';
import { Badge } from '@heizdoobert/quickquiz-ui';
import { Sparkles, ChevronLeft, ChevronRight, Compass } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Search Trivia & Questions | Quick Quiz',
  description: 'Search questions, discover categories, and play quizzes on Quick Quiz.',
  robots: { index: false, follow: false },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string; category?: string }>;
}) {
  const { q = '', page: pageParam } = await searchParams;
  const page = Math.max(1, parseInt(pageParam || '1', 10) || 1);

  // Parallel fetch: search results and topics for category filter chips
  const [searchData, topics] = await Promise.all([
    q ? searchQuestions(q, page) : Promise.resolve({ results: [], hasMore: false }),
    getTopics(),
  ]);

  const { results, hasMore } = searchData;

  return (
    <main className="min-h-screen bg-deep-space text-slate-100 flex flex-col">
      <Header />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {/* Search Hero Section */}
        <section className="glass rounded-3xl p-6 sm:p-8 border border-cyber-border/80 bg-cyber-violet/60 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-vivid-orange/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-electric-indigo/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-bold text-bright-orange bg-vivid-orange/15 border border-vivid-orange/30">
                <Sparkles className="w-3.5 h-3.5 text-crypto-gold" />
                Discovery Engine
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-black tracking-tight text-white">
              {q ? (
                <>
                  Results for <span className="bg-linear-to-r from-bright-orange via-vivid-orange to-deep-orange bg-clip-text text-transparent">&quot;{q}&quot;</span>
                </>
              ) : (
                'Find Questions & Trivia'
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Explore thousands of verified trivia questions across Web3, Gaming, Science, and Culture.
            </p>

            {/* Omni-search Box with / keyboard shortcut & debounce */}
            <div className="mt-2 w-full max-w-2xl">
              <SearchBox
                defaultValue={q}
                autoFocus={!q}
                size="lg"
                placeholder="Search questions by topic, keyword, or prompt..."
              />
            </div>

            {/* Category & Topic Filter Chips with active glow outline and badge counts */}
            {topics.length > 0 && (
              <div className="mt-3 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-heading font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-bright-orange" />
                    Popular Topics & Categories
                  </span>
                  <Link
                    href="/topics"
                    className="text-bright-orange hover:text-white transition-colors underline-offset-4 hover:underline"
                  >
                    View All Topics →
                  </Link>
                </div>
                <TopicFilterChips
                  topics={topics}
                  selectedTopic={q || 'All'}
                  showAllOption={true}
                  allLabel="All Quizzes"
                />
              </div>
            )}
          </div>
        </section>

        {/* Results Section */}
        {q ? (
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-heading font-bold text-slate-200">
                  Search Results
                </h2>
                {results.length > 0 && (
                  <Badge variant="warning" size="sm" className="font-mono font-bold">
                    {results.length} found
                  </Badge>
                )}
              </div>

              {(page > 1 || hasMore) && (
                <span className="text-xs font-mono text-slate-400">
                  Page {page}
                </span>
              )}
            </div>

            {/* Responsive Quiz Grid */}
            <SearchResultList results={results} emptyQuery={q} />

            {/* Cyber Pagination */}
            {(page > 1 || hasMore) && (
              <nav
                aria-label="Search pagination"
                className="flex items-center justify-between pt-6 border-t border-cyber-border/40 mt-4"
              >
                {page > 1 ? (
                  <Link
                    href={`/search?q=${encodeURIComponent(q)}&page=${page - 1}`}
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
                    href={`/search?q=${encodeURIComponent(q)}&page=${page + 1}`}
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
        ) : (
          /* When no query is entered: Trending topics grid */
          <section className="flex flex-col gap-4 mt-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-heading font-black text-slate-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-bright-orange" />
                Featured Topics
              </h2>
              <Link
                href="/topics"
                className="text-xs font-heading font-bold text-bright-orange hover:text-white transition-colors"
              >
                Browse All ({topics.length}) →
              </Link>
            </div>

            <TopicList topics={topics} layout="grid" />
          </section>
        )}
      </div>
    </main>
  );
}
