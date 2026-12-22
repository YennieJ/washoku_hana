import MenuItemCard from '@/components/menu/menu-item-card';
import { menuItems } from '@/constants/menu-items';
import { SHOW_GUEST_LIMITS, SHOW_PRICES } from '@/constants/site-mode';

export default function MenuItemsSection() {
  return (
    <section className="relative py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="space-y-10 lg:space-y-12">
          {menuItems.map(
            ({
              price,
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              priceTiers,
              minGuests,
              maxGuests,
              inquiryRequired,
              ...item
            }) => (
              <MenuItemCard
                key={item.title}
                {...item}
                // 숨김 중인 가격·인원 데이터는 아예 넘기지 않는다
                price={SHOW_PRICES ? price : ''}
                {...(SHOW_GUEST_LIMITS
                  ? { minGuests, maxGuests, inquiryRequired }
                  : {})}
                imageFit={item.imageFit as 'contain' | 'cover'}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
