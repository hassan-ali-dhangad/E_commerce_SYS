import Icon from '@/components/ui/Icon';
import { trustBadges } from '@/data/banners';

/**
 * Four-column trust assurances bar displayed below the hero carousel.
 */
export default function TrustBadges() {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-gray-200 bg-white px-4 py-4 lg:grid-cols-4">
      {trustBadges.map(({ icon, title, subtitle }) => (
        <div key={title} className="flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-800">
            <Icon name={icon} className="h-6 w-6" />
          </span>
          <div>
            <strong className="block text-sm font-semibold">{title}</strong>
            <span className="hidden text-xs text-gray-600 md:block">
              {subtitle}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
