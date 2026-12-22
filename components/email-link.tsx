'use client';

import { useEffect, useRef, useState } from 'react';
import { ADMIN_EMAIL } from '@/constants/email';

interface EmailLinkProps {
  /** 메일 앱으로 열 때 미리 채울 제목 */
  subject?: string;
  className?: string;
  children: React.ReactNode;
  /** 복사됐을 때 잠깐 대신 보여줄 내용 */
  copiedLabel?: React.ReactNode;
}

// 이메일 링크
// - 휴대폰(터치 화면): 기존처럼 메일 앱을 연다.
// - 컴퓨터: 메일 앱이 설정되지 않은 경우가 많아서(“계정을 추가하세요” 창)
//   주소를 클립보드에 복사하고 잠깐 "Copied" 표시를 보여준다.
//   복사가 안 되는 브라우저면 메일 앱 열기로 넘어간다.
export default function EmailLink({
  subject,
  className,
  children,
  copiedLabel = 'Email copied!',
}: EmailLinkProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const href = `mailto:${ADMIN_EMAIL}${
    subject ? `?subject=${encodeURIComponent(subject)}` : ''
  }`;

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice || !navigator.clipboard) return; // 메일 앱 열기

    e.preventDefault();
    try {
      await navigator.clipboard.writeText(ADMIN_EMAIL);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = href;
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
      title={`Click to copy ${ADMIN_EMAIL}`}
    >
      {copied ? copiedLabel : children}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </a>
  );
}
