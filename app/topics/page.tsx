import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import SearchBox from '@/components/discovery/SearchBox';
import TopicList, { TopicFilterChips } from '@/components/discovery/TopicList';
import { getTopics } from '@/lib/actions/quiz';
import { Badge } from '@heizdoobert/quickquiz-ui';
import { Layers, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Explore Trivia Topics | Quick Quiz',
  description: 'Browse all curated trivia categories, topics, and community quizzes.',
};

// Topics change as questions are verified; prerendering at build time froze an empty list.
export const dynamic = 'force-dynamic';

export default async function TopicsPage() {
  const topics = await getTopics();
  const totalQuestions = topics.reduce((acc, t) => acc + (t.questionCount || 0), 0);

  return (
    <main className="min-h-screen bg-deep-space text-slate-100 flex flex-col">
      <Header />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        {/* Topics Hero Header */}
        <section className="glass rounded-3xl p-6 sm:p-8 border border-cyber-border/80 bg-cyber-violet/60 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-vivid-orange/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-electric-indigo/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          <div className="relative z-10 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-bold text-bright-orange bg-vivid-orange/15 border border-vivid-orange/30">
                <Layers className="w-3.5 h-3.5 text-bright-orange" />
                Category Directory
              </span>
              <Badge variant="warning" size="sm" className="font-mono font-bold">
                {topics.length} Topics
              </Badge>
              <Badge variant="default" size="sm" className="font-mono text-slate-400">
                {totalQuestions} Quizzes
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-black tracking-tight text-white">
              Explore Trivia Topics
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              Browse community-curated categories, jump straight into active questions, or search for custom topics.
            </p>

            {/* Omni-search Box */}
            <div className="mt-2 w-full max-w-2xl">
              <SearchBox
                placeholder="Search across all topics and questions..."
                size="lg"
              />
            </div>

            {/* Topic Filter Chips with active glow outline and badge counts */}
            {topics.length > 0 && (
              <div className="mt-3 flex flex-col gap-2">
                <span className="text-xs font-heading font-semibold text-slate-400">
                  Quick Filter by Category:
                </span>
                <TopicFilterChips
                  topics={topics}
                  selectedTopic="All"
                  showAllOption={true}
                  allLabel="All Categories"
                  totalAllCount={totalQuestions}
                />
              </div>
            )}
          </div>
        </section>

        {/* Topics Responsive Grid */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-heading font-black text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-bright-orange" />
              All Available Topics
            </h2>
            <span className="text-xs font-mono text-slate-400">
              Showing {topics.length} categories
            </span>
          </div>

          <TopicList topics={topics} layout="grid" />
        </section>
      </div>
    </main>
  );
}
