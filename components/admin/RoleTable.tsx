'use client';

import { useState, useTransition } from 'react';
import { listAccountsAction } from '@/lib/actions/admin-actions';
import type { AccountRow } from '@/lib/db/roles';
import { Button } from '@heizdoobert/quickquiz-ui';
import RoleRow from './RoleRow';

const PAGE_SIZE = 20;

interface RoleTableProps {
  initial: AccountRow[];
  selfId: string;
}

export default function RoleTable({ initial, selfId }: RoleTableProps) {
  const [accounts, setAccounts] = useState(initial);
  const [search, setSearch] = useState('');
  const [hasMore, setHasMore] = useState(initial.length === PAGE_SIZE);
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();

  function load(term: string, offset: number) {
    startTransition(async () => {
      const res = await listAccountsAction(term, offset);
      if (!res.success) return setError(res.error.message);
      setError('');
      setAccounts((prev) => (offset === 0 ? res.data.accounts : [...prev, ...res.data.accounts]));
      setHasMore(res.data.accounts.length === res.data.limit);
    });
  }

  return (
    <div className="space-y-4">
      {/* Search Header Form */}
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          load(search, 0);
        }}
        className="flex gap-2"
      >
        <label htmlFor="account-search" className="sr-only">
          Search by display name
        </label>
        <input
          id="account-search"
          value={search}
          maxLength={50}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Display name"
          className="flex-1 bg-cyber-violet/60 border border-cyber-border text-white text-sm rounded-lg px-3.5 py-2 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-mint"
        />
        <Button
          type="submit"
          variant="outline-glow"
          disabled={pending}
          className="px-5 font-semibold text-sm"
        >
          Search
        </Button>
      </form>

      {/* Error alert */}
      {error && (
        <p role="alert" className="text-sm font-semibold text-pop-coral bg-pop-coral/10 border border-pop-coral/30 rounded-lg p-3">
          {error}
        </p>
      )}

      {/* Cyber Table Structure */}
      <div className="rounded-lg border border-cyber-border/80 overflow-hidden bg-cyber-violet/10 shadow-lg">
        {/* Table Column Headers */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-cyber-violet/70 border-b border-cyber-border text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
          <div className="flex-1 min-w-[200px]">User Account</div>
          <div className="w-28 shrink-0">Current Role</div>
          <div className="text-right">Actions</div>
        </div>

        {/* Account Rows / Empty State */}
        {accounts.length === 0 ? (
          <div className="p-8 text-center text-slate-300">
            <p role="status">No accounts match.</p>
          </div>
        ) : (
          <ul className="divide-y divide-cyber-border/40">
            {accounts.map((a) => (
              <RoleRow key={a.id} account={a} isSelf={a.id.toLowerCase() === selfId.toLowerCase()} />
            ))}
          </ul>
        )}
      </div>

      {/* Load More Pagination */}
      {hasMore && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={pending}
            onClick={() => load(search, accounts.length)}
            className="px-4 py-2 rounded-lg border border-cyber-border bg-cyber-violet/40 hover:bg-cyber-violet/80 text-neo-mint font-medium text-sm transition-colors duration-150"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}
