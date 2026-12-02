'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Trash2, ShieldAlert } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { deleteMyAccount } from '@/lib/actions/users';
import { useSession } from '@/hooks/shared/use-session';
import { logger } from '@/lib/logger';
import { Button } from '@heizdoobert/quickquiz-ui';

const CONFIRM_WORD = 'DELETE';

export default function DeleteAccount() {
  const router = useRouter();
  const { clearSession } = useSession();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    if (busy) return;
    setOpen(false);
    setTyped('');
    setError(null);
  };

  const confirm = async () => {
    if (busy || typed !== CONFIRM_WORD) return;
    setBusy(true);
    setError(null);
    try {
      const res = await deleteMyAccount();
      if (res.success) {
        clearSession();
        router.push('/');
        return;
      }
      setError(res.error);
    } catch (err) {
      logger.error('delete_account_failed', err);
      setError('Không thể xóa tài khoản lúc này. Vui lòng thử lại sau.');
    }
    setBusy(false);
  };

  return (
    <div
      role="region"
      aria-labelledby="danger-zone-heading"
      className="mt-8 rounded-2xl border border-pop-coral/40 bg-pop-coral/5 p-6 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2.5 text-pop-coral mb-2">
        <ShieldAlert className="w-5 h-5 shrink-0" aria-hidden="true" />
        <h2 id="danger-zone-heading" className="text-base font-heading font-bold uppercase tracking-wider text-pop-coral">
          Vùng Nguy Hiểm: Xóa Tài Khoản
        </h2>
      </div>

      <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
        Xóa vĩnh viễn tài khoản của bạn và toàn bộ dữ liệu đi kèm bao gồm điểm số, chuỗi thắng và các câu hỏi đã tạo. Hành động này không thể hoàn tác. Vui lòng sao lưu dữ liệu trước khi xóa.
      </p>

      <div className="mt-5">
        <Button
          type="button"
          variant="destructive"
          size="md"
          onClick={() => setOpen(true)}
          icon={<Trash2 className="w-4 h-4" aria-hidden="true" />}
          className="cursor-pointer active:scale-95 shadow-[0_0_12px_rgba(255,71,87,0.3)]"
          aria-label="Mở hộp thoại xác nhận xóa tài khoản"
        >
          Xóa Tài Khoản
        </Button>
      </div>

      <Modal
        isOpen={open}
        onClose={close}
        title="Xác Nhận Xóa Tài Khoản?"
        icon={<Trash2 className="w-5 h-5 text-pop-coral" />}
        footer={
          <div className="flex items-center justify-end gap-3 w-full">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={close}
              disabled={busy}
              className="cursor-pointer"
            >
              Hủy Bỏ
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="md"
              onClick={confirm}
              disabled={busy || typed !== CONFIRM_WORD}
              loading={busy}
              icon={<Trash2 className="w-4 h-4" aria-hidden="true" />}
              className="cursor-pointer"
              aria-label="Xác nhận xóa tài khoản vĩnh viễn"
            >
              Xác Nhận Xóa
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-300 leading-relaxed font-medium">
            Hành động này <strong className="text-pop-coral">không thể khôi phục</strong>. Toàn bộ dữ liệu sau đây sẽ bị xóa hoàn toàn khỏi hệ thống:
          </p>

          <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1.5 marker:text-pop-coral">
            <li>Thông tin đăng nhập, hồ sơ và định danh người chơi</li>
            <li>Lịch sử kết quả câu hỏi, số điểm và bảng xếp hạng thành tích</li>
            <li>Tất cả các câu hỏi quiz bạn đã đóng góp kèm bình luận liên quan</li>
            <li>Các nhóm và phòng thi đấu bạn đang làm chủ sở hữu</li>
          </ul>

          <div className="pt-2">
            <label htmlFor="delete-confirm" className="block text-xs font-heading font-bold text-slate-300 mb-2">
              Nhập từ khóa <span className="text-pop-coral font-mono">{CONFIRM_WORD}</span> để xác nhận:
            </label>
            <input
              id="delete-confirm"
              type="text"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={CONFIRM_WORD}
              autoComplete="off"
              spellCheck={false}
              className="w-full rounded-xl bg-deep-space border border-cyber-border px-3.5 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pop-coral font-mono placeholder:text-slate-600 transition-colors"
            />
          </div>

          {error && (
            <div role="alert" className="p-3 rounded-xl bg-pop-coral/15 border border-pop-coral/40 flex items-center gap-2.5 text-xs text-pop-coral font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
