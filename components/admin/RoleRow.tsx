'use client';

import { useState, useTransition } from 'react';
import { setRoleAction } from '@/lib/actions/admin-actions';
import type { AccountRow } from '@/lib/db/roles';
import { ROLES } from '@/lib/services/rbac/rbac';
import { Badge, Button } from '@heizdoobert/quickquiz-ui';

interface RoleRowProps {
  account: AccountRow;
  isSelf: boolean;
}

export default function RoleRow({ account, isSelf }: RoleRowProps) {
  const [role, setRole] = useState(account.role);
  const [picked, setPicked] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [pending, startTransition] = useTransition();
  const label = `${account.display_name ?? '(no name)'} (${account.id.slice(0, 8)})`;

  function save(next: string) {
    startTransition(async () => {
      const res = await setRoleAction(account.id, next);
      if (res.success) setRole(next);
      setMessage(res.success ? `${label} is now ${next}.` : res.error.message);
      setPicked(null);
    });
  }

  function renderRoleBadge(currentRole: string) {
    if (currentRole === 'admin') {
      return (
        <Badge size="sm" className="bg-[#FFD166]/15 text-[#FFD166] border border-[#FFD166]/40 font-mono font-semibold">
          Admin
        </Badge>
      );
    }
    if (currentRole === 'moderator') {
      return (
        <Badge size="sm" className="bg-[#00F5D4]/15 text-[#00F5D4] border border-[#00F5D4]/40 font-mono font-semibold">
          Moderator
        </Badge>
      );
    }
    return (
      <Badge size="sm" className="bg-slate-800/60 text-slate-400 border border-slate-700 font-mono">
        Player
      </Badge>
    );
  }

  return (
    <li className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 border-b border-cyber-border/60 transition-colors duration-150 odd:bg-cyber-violet/40 even:bg-cyber-violet/20 hover:bg-cyber-violet/70">
      {/* Account display & ID */}
      <div className="flex-1 min-w-[200px] flex items-center gap-2">
        <span className="font-medium text-slate-100">{account.display_name ?? '(no name)'}</span>
        <span className="text-xs font-mono text-slate-400">({account.id.slice(0, 8)})</span>
        {isSelf && (
          <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-vivid-orange/20 text-bright-orange border border-vivid-orange/30">
            You
          </span>
        )}
      </div>

      {/* Current Role Badge */}
      <div className="w-28 shrink-0 flex items-center">
        {renderRoleBadge(role)}
      </div>

      {/* Role Selector & Actions */}
      <div className="flex items-center gap-2">
        <select
          aria-label={`Role of ${label}`}
          value={picked ?? role}
          disabled={isSelf || pending}
          title={isSelf ? 'You cannot change your own role.' : undefined}
          onChange={(e) => setPicked(e.target.value === role ? null : e.target.value)}
          className="bg-cyber-violet border border-cyber-border text-white text-sm rounded px-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-mint disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        {picked && (
          <span className="flex items-center gap-2 text-sm text-slate-200 ml-2">
            <span>
              Change to <strong className="text-bright-orange">{picked}</strong>?
            </span>
            <Button
              type="button"
              size="sm"
              variant="outline-glow"
              disabled={pending}
              onClick={() => save(picked)}
            >
              Confirm
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={pending}
              onClick={() => setPicked(null)}
            >
              Cancel
            </Button>
          </span>
        )}

        {!picked && !isSelf && role !== 'user' && (
          <Button
            type="button"
            size="sm"
            variant="destructive"
            disabled={pending}
            onClick={() => setPicked('user')}
            className="text-xs"
          >
            Revoke
          </Button>
        )}
      </div>

      {/* Status Message */}
      {message && (
        <span role="status" className="basis-full text-xs text-slate-300 pt-1">
          {message}
        </span>
      )}
    </li>
  );
}
