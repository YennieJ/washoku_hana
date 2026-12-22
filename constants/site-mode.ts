// 홈페이지 재구성 기간 설정
// 재구성 중에는 사이트로 예약을 받지 않고 이메일로만 받는다.
// 이 상수들을 검색하면 숨겨 둔 곳을 모두 찾을 수 있다.

/** false: 온라인 예약(예약 화면, 예약 API, 예약 메일 API)을 막고 이메일 안내로 대신한다. */
export const ONLINE_BOOKING_ENABLED = false;

/** false: 메뉴와 FAQ의 가격을 숨긴다. */
export const SHOW_PRICES = false;

/** false: 메뉴와 FAQ의 예약 가능 인원(최소·최대)을 숨긴다. */
export const SHOW_GUEST_LIMITS = false;

/** true: 모든 고객 페이지 상단에 재구성 안내 배너를 띄운다. */
export const SHOW_RENEWAL_BANNER = true;
