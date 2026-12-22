import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createSupabaseServerClient } from '@/lib/supabase';

/**
 * 관리자 로그인 확인
 * 로그인한 관리자면 null, 아니면 401 응답을 돌려준다.
 *
 * 사용: const denied = await requireAdmin(); if (denied) return denied;
 */
export async function requireAdmin(): Promise<NextResponse | null> {
  const cookieStore = await cookies();
  const supabase = createSupabaseServerClient(cookieStore);

  // getUser()는 Supabase 서버에 토큰을 검증받는다 (getSession()보다 안전)
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}

/**
 * Vercel Cron 요청 확인
 * CRON_SECRET이 설정되어 있으면 Vercel이 보내는 `Authorization: Bearer <CRON_SECRET>`만 허용한다.
 * 설정되어 있지 않으면 기존처럼 모두 허용한다 (환경변수 등록 전에 배포해도 리포트가 끊기지 않도록).
 */
export function requireCron(request: NextRequest): NextResponse | null {
  const secret = process.env.CRON_SECRET;
  if (!secret) return null;

  if (request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}
