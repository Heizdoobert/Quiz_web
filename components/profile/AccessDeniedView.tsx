'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldAlert, LogIn } from 'lucide-react';
import { Card, CardContent, Button } from '@heizdoobert/quickquiz-ui';
import { useSession } from '@/hooks/shared/use-session';

export default function AccessDeniedView() {
  const { requireSignIn } = useSession();

  return (
    <Card
      variant="bordered"
      padding="lg"
      className="flex flex-col items-center justify-center py-12 px-6 text-center border-pop-coral/40 bg-cyber-violet/70 max-w-lg mx-auto shadow-2xl backdrop-blur-md rounded-2xl"
      role="alert"
    >
      <CardContent className="flex flex-col items-center">
        <div className="w-16 h-16 rounded-2xl bg-pop-coral/15 border border-pop-coral/40 flex items-center justify-center mb-5 text-pop-coral shadow-[0_0_20px_rgba(255,71,87,0.25)]">
          <ShieldAlert className="w-8 h-8" aria-hidden="true" />
        </div>

        <h2 className="text-2xl font-black font-heading text-white mb-2 tracking-wide">
          Yêu Cầu Đăng Nhập
        </h2>

        <p className="text-slate-300 text-sm leading-relaxed max-w-sm mb-6">
          Vui lòng đăng nhập để truy cập Bảng Điều Khiển Creator, quản lý bộ câu hỏi và theo dõi số liệu phân tích của bạn.
        </p>

        <div className="flex items-center gap-3 flex-wrap justify-center">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => requireSignIn()}
            icon={<LogIn className="w-4 h-4 text-deep-space" aria-hidden="true" />}
            className="cursor-pointer active:scale-95 shadow-[0_0_15px_rgba(255,107,0,0.35)]"
          >
            Đăng Nhập Ngay
          </Button>

          <Link href="/">
            <Button
              type="button"
              variant="secondary"
              size="md"
              icon={<ArrowLeft className="w-4 h-4" aria-hidden="true" />}
              className="cursor-pointer"
            >
              Về Trang Chủ
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
