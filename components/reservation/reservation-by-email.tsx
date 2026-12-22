import Link from 'next/link';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { ADMIN_EMAIL } from '@/constants/email';
import EmailLink from '@/components/email-link';

// 온라인 예약을 막아 둔 동안(ONLINE_BOOKING_ENABLED=false) 예약 페이지 대신 보여주는 안내
export default function ReservationByEmail() {
  const details = [
    'Preferred date & time',
    'Number of guests',
    'Menu of interest',
    'Event location (city)',
    'Allergies or special requests',
  ];

  return (
    <div className="min-h-screen text-white">
      <Navigation />

      <section className="relative pt-36 pb-20 lg:pt-48 lg:pb-24">
        <div className="max-w-2xl mx-auto px-6 sm:px-8 text-center">
          <div className="text-xs md:text-sm tracking-[0.3em] uppercase text-primary mb-6 font-light">
            Reservations
          </div>
          <h1 className="font-playfair text-4xl md:text-5xl font-light tracking-wider mb-8">
            Reserve by Email
          </h1>
          <p className="text-base md:text-lg text-gray-300 font-light leading-relaxed">
            Our website is currently being refined. In the meantime, we are
            happily accepting reservations and inquiries by email.
          </p>

          <EmailLink
            subject="Reservation Inquiry"
            className="inline-block mt-10 px-10 py-3 bg-primary text-white hover:bg-primary/90 transition-colors font-light tracking-wide"
            copiedLabel="Email address copied ✓"
          >
            Email Us to Reserve
          </EmailLink>
          <p className="mt-4 text-sm text-gray-400 font-light">{ADMIN_EMAIL}</p>
        </div>

        <div className="max-w-md mx-auto px-6 sm:px-8 mt-16">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="py-10">
            <p className="text-center text-sm tracking-[0.2em] uppercase text-gray-400 mb-6">
              Helpful to include
            </p>
            <ul className="space-y-3 text-gray-300 font-light">
              {details.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-1 w-1 rounded-full bg-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <p className="text-center text-sm text-gray-400 font-light mt-10">
            Explore our courses on the{' '}
            <Link
              href="/menu"
              className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              menu page
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
