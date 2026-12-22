import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import MenuHeroSection from '@/components/menu/hero-section';
import MenuItemsSection from '@/components/menu/menu-item-section';
import FAQSection from '@/components/menu/faq-section';
import { faqItems } from '@/constants/faq-items';
import { SHOW_GUEST_LIMITS, SHOW_PRICES } from '@/constants/site-mode';

// 가격·인원 숨김 중에는 그 내용이 빠진 답변만 브라우저로 넘긴다
const visibleFaqItems = faqItems.map(
  ({ question, answer, answerWithoutPrice, answerWithoutGuestLimits }) => ({
    question,
    answer:
      (!SHOW_GUEST_LIMITS && answerWithoutGuestLimits) ||
      (!SHOW_PRICES && answerWithoutPrice) ||
      answer,
  }),
);

export default function MenuPage() {
  return (
    <div className="min-h-screen text-white">
      <Navigation />

      {/* Hero Section */}
      <MenuHeroSection />
      <MenuItemsSection />

      <div className="relative py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
        </div>
      </div>

      {/* FAQ Section */}
      <FAQSection faqItems={visibleFaqItems} />

      <Footer />
    </div>
  );
}
