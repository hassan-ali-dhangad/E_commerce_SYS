import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import ImageWithFallback from '@/components/ui/ImageWithFallback';
import { getCategoryRoute } from '@/constants/routes';
import { heroSlides } from '@/data/banners';
import { useUI } from '@/hooks/useUI';

/**
 * Full-width home hero banner carousel with auto-advance and dot indicators.
 */
export default function HeroCarousel() {
  const navigate = useNavigate();
  const { resetFilters } = useUI();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6500);
    return () => clearInterval(id);
  }, []);

  const currentSlide = heroSlides[slide];

  return (
    <section className="relative isolate min-h-[350px] overflow-hidden rounded-xl bg-[#e4eddb] md:min-h-[370px]">
      <ImageWithFallback
        src={currentSlide.image}
        alt={currentSlide.category}
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[65%_55%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#e5eddb] via-[#e5eddb]/95 to-[#e5eddb]/10 md:via-[#e5eddb]/80" />

      <div className="max-w-lg px-7 py-9 lg:px-12 lg:py-11">
        <Badge variant="eyebrow">{currentSlide.eyebrow}</Badge>
        <h1 className="font-heading text-4xl font-semibold leading-[1.16] tracking-tight text-[#16482d] lg:text-[48px]">
          {currentSlide.title.split('\n').map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h1>
        <p className="mt-4 max-w-xs text-sm leading-6 text-[#36513b]">
          {currentSlide.text}
        </p>
        <Button
          variant="primary"
          className="mt-6 flex items-center gap-4"
          onClick={() => {
            resetFilters();
            navigate(getCategoryRoute(currentSlide.category));
          }}
        >
          Shop now <Icon name="arrow" className="h-4 w-4" />
        </Button>
        <div className="mt-5 flex items-center gap-2 text-xs text-green-950">
          <Icon name="truck" className="h-4 w-4" /> Same-day delivery available
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Hero slide ${index + 1}`}
            aria-pressed={slide === index}
            onClick={() => setSlide(index)}
            className="flex h-11 w-11 items-center justify-center"
          >
            <span
              className={`h-2 rounded-full ${
                slide === index ? 'w-6 bg-green-900' : 'w-2 bg-white'
              }`}
            />
          </button>
        ))}
      </div>

      <span className="absolute bottom-9 right-10 hidden rotate-[-5deg] rounded-xl border-4 border-white bg-[#fff8db] px-5 py-3 text-center text-green-950 lg:block">
        <span className="block text-xs">A little more for less</span>
        <strong className="font-heading text-2xl">{currentSlide.offer}</strong>
      </span>
    </section>
  );
}
