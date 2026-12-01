import CategoryCards from '@/components/home/CategoryCards';
import DealsSection from '@/components/home/DealsSection';
import FeaturedSection from '@/components/home/FeaturedSection';
import HeroCarousel from '@/components/home/HeroCarousel';
import Newsletter from '@/components/home/Newsletter';
import PromoBanner from '@/components/home/PromoBanner';
import Reviews from '@/components/home/Reviews';
import TrustBadges from '@/components/home/TrustBadges';
import ProductCarousel from '@/components/product/ProductCarousel';

/**
 * Storefront landing page assembling hero, trust assurances, categories, deals, and featured sections.
 */
export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TrustBadges />
      <CategoryCards />
      <DealsSection />
      <FeaturedSection name="Clothes" />
      <PromoBanner variant="freeDelivery" />
      <FeaturedSection name="Electronics" />
      <ProductCarousel title="Best Sellers" />
      <FeaturedSection name="Furniture" />
      <PromoBanner variant="dual" />
      <FeaturedSection name="Groceries" />
      <ProductCarousel title="Recommended for you" />
      <ProductCarousel title="Buy it again" />
      <Reviews />
      <Newsletter />
    </>
  );
}
