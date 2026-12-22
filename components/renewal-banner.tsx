import { ADMIN_EMAIL } from '@/constants/email';
import EmailLink from '@/components/email-link';

// 홈페이지 재구성 안내 띠 배너
// 고정 내비게이션 안쪽 맨 위에 붙어서 스크롤해도 계속 보이지만,
// 한 줄 높이만 차지해서 콘텐츠를 가리지 않는다.
// 사이트의 버튼과 같은 브랜드 주황을 배경으로 써서 검정 화면에서 바로 눈에 띄게 한다.
// 광택과 빛줄기 효과는 globals.css의 .banner-gloss 참고.
// 긴 문구는 한 줄에 들어가는 넓은 화면(lg 이상)에서만 보여준다.
export default function RenewalBanner() {
  return (
    <div role="status" className="banner-gloss text-[#1a0f08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-center gap-x-3 sm:gap-x-4 text-sm sm:text-base">
        <span className="font-playfair italic font-bold text-lg sm:text-xl leading-none">
          Renewing
        </span>
        <span className="h-4 w-px bg-[#1a0f08]/30" aria-hidden />
        <span className="font-semibold tracking-wide text-center">
          <span className="lg:hidden">Reserve via </span>
          <span className="hidden lg:inline">
            Our website is being refined. Reservations &amp; inquiries by
            email:{' '}
          </span>
          <EmailLink
            className="font-bold underline decoration-[#1a0f08]/40 underline-offset-4 hover:decoration-[#1a0f08] transition-colors"
            copiedLabel="Copied to clipboard ✓"
          >
            <span className="lg:hidden">email</span>
            <span className="hidden lg:inline">{ADMIN_EMAIL}</span>
          </EmailLink>
        </span>
      </div>
    </div>
  );
}
