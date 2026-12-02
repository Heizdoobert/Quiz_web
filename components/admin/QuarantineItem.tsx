'use client';

import { useState, useTransition } from 'react';
import { resolveQuarantineAction } from '@/lib/actions/admin-actions';
import type { QuarantinedQuestion } from '@/lib/db/questions';
import { MAX_NOTE_LENGTH } from '@/lib/constants/moderation';
import { Badge, Button } from '@heizdoobert/quickquiz-ui';

interface QuarantineItemProps {
  question: QuarantinedQuestion;
  onDone: (id: string, message: string) => void;
}

// One quarantined question with its answer key and open disputes. Restore puts it back in play,
// retire rejects it; either way it leaves the queue.
export default function QuarantineItem({ question, onDone }: QuarantineItemProps) {
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();
  const options = Array.isArray(question.options) ? question.options.map(String) : [];

  function resolve(outcome: 'restore' | 'retire') {
    startTransition(async () => {
      const res = await resolveQuarantineAction(question.id, outcome, note);
      if (res.success) return onDone(question.id, `Question ${res.data.outcome}.`);
      // Another moderator got there first: it is not in the queue any more.
      if (res.error.code === 'CONFLICT' || res.error.code === 'NOT_FOUND') {
        return onDone(question.id, res.error.message);
      }
      setError(res.error.message);
    });
  }

  return (
    <li className="p-5 rounded-lg border border-cyber-border/80 bg-cyber-violet/25 hover:border-cyber-border transition-all duration-150 space-y-4">
      {/* Header: Prompt and Status Chips */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <h2 className="text-base sm:text-lg font-heading font-semibold text-white leading-snug">
          {question.prompt}
        </h2>
        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant="danger"
            size="sm"
            className="bg-pop-coral/15 text-pop-coral border border-pop-coral/40 font-mono uppercase tracking-wide"
          >
            quarantined
          </Badge>
          <Badge
            variant="warning"
            size="sm"
            className="bg-star-gold/15 text-star-gold border border-star-gold/40 font-mono"
          >
            pending
          </Badge>
        </div>
      </div>

      {/* Options List with Highlighted Correct Answer */}
      <ol className="list-decimal pl-6 text-sm text-slate-200 space-y-1">
        {options.map((option, i) => (
          <li key={i} className={i === question.correct_index ? 'text-neo-mint font-medium' : 'text-slate-300'}>
            {option}
            {i === question.correct_index && (
              <strong className="ml-2 text-neo-mint font-bold">(correct)</strong>
            )}
          </li>
        ))}
      </ol>

      {/* Explanation if available */}
      {question.explanation && (
        <p className="text-xs text-slate-400 bg-cyber-violet/50 p-2.5 rounded border border-cyber-border/40">
          <span className="text-slate-300 font-semibold">Explanation: </span>
          {question.explanation}
        </p>
      )}

      {/* Dispute details */}
      <div className="space-y-1">
        <p className="text-xs uppercase font-mono tracking-wider text-slate-400">
          {question.dispute_count} disputes
        </p>
        <ul className="list-disc pl-6 text-xs text-slate-300 space-y-0.5">
          {question.disputes.map((d) => (
            <li key={d.id}>{d.reason}</li>
          ))}
        </ul>
      </div>

      {/* Note Input */}
      <div>
        <label htmlFor={`note-${question.id}`} className="block text-xs font-medium text-slate-300 mb-1">
          Note (optional)
        </label>
        <textarea
          id={`note-${question.id}`}
          value={note}
          maxLength={MAX_NOTE_LENGTH}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Provide context for moderation decision..."
          className="w-full bg-cyber-violet/60 border border-cyber-border text-white text-sm rounded-lg p-2.5 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-mint"
          rows={2}
        />
        <p className="text-xs text-slate-400 mt-1">
          {note.length}/{MAX_NOTE_LENGTH}
        </p>
      </div>

      {/* Action Buttons: Duyệt (Approve/Restore) and Xóa (Reject/Retire) */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button
          type="button"
          variant="cyber-accent"
          size="sm"
          disabled={pending}
          onClick={() => resolve('restore')}
          className="flex items-center gap-1.5"
        >
          <span className="font-semibold">Duyệt</span>
          <span className="text-xs opacity-90 font-mono">Restore</span>
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          disabled={pending}
          onClick={() => resolve('retire')}
          className="flex items-center gap-1.5"
        >
          <span className="font-semibold">Xóa</span>
          <span className="text-xs opacity-90 font-mono">Retire</span>
        </Button>
      </div>

      {/* Error display */}
      {error && (
        <p role="alert" className="mt-2 text-sm text-pop-coral font-medium">
          {error}
        </p>
      )}
    </li>
  );
}
