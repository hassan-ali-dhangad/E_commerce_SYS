import CategoryCards from '@/components/home/CategoryCards';
import CollectionSplitBanners from '@/components/home/CollectionSplitBanners';
import FeatureSection from '@/components/home/FeatureSection';
import FreeDeliveryBanner from '@/components/home/FreeDeliveryBanner';
import HeroCarousel from '@/components/home/HeroCarousel';
import Newsletter from '@/components/home/Newsletter';
import Reviews from '@/components/home/Reviews';
import TrustBadges from '@/components/home/TrustBadges';
import ProductCarousel from '@/components/product/ProductCarousel';

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <TrustBadges />
      <CategoryCards />
      <ProductCarousel title="Today’s Deals" deals />
      <FeatureSection
        name="Clothes"
        title="A fresh take on your everyday."
        copy="New season textures. Effortless silhouettes. Find your own kind of style."
      />
      <FreeDeliveryBanner />
      <FeatureSection
        name="Electronics"
        title="Small upgrades. Big possibilities."
        copy="Discover phones, laptops and audio that keep your world connected."
      />
      <ProductCarousel title="Best Sellers" />
      <FeatureSection
        name="Furniture"
        title="Home is your favorite place."
        copy="Beautifully made furniture for the way you live, work and unwind."
      />
      <CollectionSplitBanners />
      <FeatureSection
        name="Groceries"
        title="Fresh food. Feel-good living."
        copy="From farm-fresh produce to pantry favorites. Goodness for the whole family."
      />
      <ProductCarousel title="Recommended for you" />
      <ProductCarousel title="Buy it again" />
      <Reviews />
      <Newsletter />
    </>
  );
}
