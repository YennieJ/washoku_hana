'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navigation from '@/components/navigation';
import dynamic from 'next/dynamic';
import Footer from '@/components/footer';
import ReservationByEmail from '@/components/reservation/reservation-by-email';
import { ONLINE_BOOKING_ENABLED } from '@/constants/site-mode';

// 온라인 예약을 막아 둔 동안 예약 폼 코드(가격 데이터 포함)를 받지 않도록 필요할 때만 불러온다
const BookingCalendar = dynamic(
  () => import('@/components/reservation/booking-calendar')
);
const BookingForm = dynamic(() => import('@/components/reservation/booking-form'));

// useSearchParams를 사용하는 부분을 별도 컴포넌트로 분리
function ReservationContent() {
  const searchParams = useSearchParams();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedDayName, setSelectedDayName] = useState('');
  const [initialMenu, setInitialMenu] = useState<string>('');
  const bookingFormRef = useRef<HTMLElement>(null);
  const isClient = true; // 클라이언트 컴포넌트에서는 항상 true

  // URL에서 메뉴 파라미터 읽기
  useEffect(() => {
    const menuParam = searchParams.get('menu');
    if (menuParam) {
      setInitialMenu(decodeURIComponent(menuParam));
    }
  }, [searchParams]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (selectedDate) {
        e.preventDefault();
        e.returnValue =
          'Your reservation details will be lost. Are you sure you want to leave this page?';
        return e.returnValue;
      }
    };

    const handlePopState = (e: PopStateEvent) => {
      if (selectedDate) {
        const confirmLeave = window.confirm(
          'Your reservation details will be lost. Are you sure you want to leave this page?'
        );
        if (!confirmLeave) {
          e.preventDefault();
          window.history.pushState(null, '', window.location.href);
        }
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);

    // Add history entry to prevent going back
    if (selectedDate) {
      window.history.pushState(null, '', window.location.href);
    }

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [selectedDate]);

  const handleDateSelect = (date: string, dayName: string) => {
    setSelectedDate(date);
    setSelectedDayName(dayName);
  };

  // 날짜 선택 시 BookingForm 영역으로 자동 스크롤
  useEffect(() => {
    if (selectedDate && bookingFormRef.current) {
      setTimeout(() => {
        bookingFormRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [selectedDate]);

  if (!isClient) {
    return (
      <div className="min-h-screen text-white flex items-center justify-center">
        <div className="text-primary">Loading page...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 lg:pt-40 lg:pb-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <h1 className="text-4xl md:text-5xl font-light text-center tracking-wider">
            RESERVATION
          </h1>
        </div>
      </section>

      {/* Step Indicator */}
      <div className="pb-8">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex items-center justify-center space-x-6">
            {/* Step 1 */}
            <div className="flex items-center space-x-4">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm ${
                  !selectedDate
                    ? 'bg-primary text-black'
                    : 'bg-gray-600 text-gray-400'
                }`}
              >
                1
              </div>
            </div>

            {/* Connector 1 */}
            <div
              className={`w-12 h-px ${
                selectedDate ? 'bg-primary' : 'bg-gray-600'
              }`}
            ></div>

            {/* Step 2 */}
            <div className="flex items-center space-x-4">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-medium text-sm ${
                  selectedDate
                    ? 'bg-primary text-black'
                    : 'bg-gray-600 text-gray-400'
                }`}
              >
                2
              </div>
            </div>

            {/* Connector 2 */}
            <div className="w-12 h-px bg-gray-600"></div>

            {/* Step 3 */}
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 rounded-full bg-gray-600 text-gray-400 flex items-center justify-center font-medium text-sm">
                3
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 pb-16 lg:pb-24">
        {/* 1. Reservation Calendar */}
        <section
          className={`relative pt-8 ${
            selectedDate ? 'pb-16 lg:pb-24' : 'pb-8'
          }`}
        >
          <div className="max-w-md mx-auto">
            <BookingCalendar
              onDateSelect={handleDateSelect}
              selectedDate={selectedDate}
            />
          </div>
        </section>

        {/* 2. Reservation Form */}
        {selectedDate ? (
          <section ref={bookingFormRef} className="relative pt-8  lg:pb-24">
            <div className="max-w-2xl mx-auto">
              <BookingForm
                selectedDate={selectedDate}
                selectedDayName={selectedDayName}
                initialMenu={initialMenu}
              />
            </div>
          </section>
        ) : (
          <p className="text-primary text-center">
            Please select a date to continue.
          </p>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function ReservationPage() {
  if (!ONLINE_BOOKING_ENABLED) {
    return <ReservationByEmail />;
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen text-white flex items-center justify-center">
          <div className="text-primary">Loading page...</div>
        </div>
      }
    >
      <ReservationContent />
    </Suspense>
  );
}
