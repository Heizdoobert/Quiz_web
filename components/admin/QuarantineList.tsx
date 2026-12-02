'use client';

import { useState, useTransition } from 'react';
import { listQuarantineAction } from '@/lib/actions/admin-actions';
import type { QuarantinedQuestion } from '@/lib/db/questions';
import QuarantineItem from './QuarantineItem';

const PAGE_SIZE = 20;

interface QuarantineListProps {
  initial: QuarantinedQuestion[];
}

export default function QuarantineList({ initial }: QuarantineListProps) {
  const [questions, setQuestions] = useState(initial);
  const [hasMore, setHasMore] = useState(initial.length === PAGE_SIZE);
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();

  function loadMore() {
    // Resolved questions leave the queue, so what is already loaded is exactly the offset.
    startTransition(async () => {
      const res = await listQuarantineAction(questions.length);
      if (!res.success) return setMessage(res.error.message);
      setQuestions((prev) => [...prev, ...res.data.questions]);
      setHasMore(res.data.questions.length === res.data.limit);
    });
  }

  return (
    <div className="space-y-4">
      <p role="status" className="text-sm text-slate-300 mb-2">
        {message}
      </p>

      {questions.length === 0 ? (
        <div className="p-8 rounded-lg border border-cyber-border bg-cyber-violet/10 text-center">
          <p className="text-slate-300 font-medium">Nothing awaiting moderation.</p>
          <p className="text-xs text-slate-400 mt-1">All disputes have been resolved or queue is clear.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {questions.map((q) => (
            <QuarantineItem
              key={q.id}
              question={q}
              onDone={(id, text) => {
                setQuestions((prev) => prev.filter((item) => item.id !== id));
                setMessage(text);
              }}
            />
          ))}
        </ul>
      )}

      {hasMore && (
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            disabled={pending}
            onClick={loadMore}
            className="px-4 py-2 rounded-lg border border-cyber-border bg-cyber-violet/40 hover:bg-cyber-violet/80 text-neo-mint font-medium text-sm transition-colors duration-150"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
