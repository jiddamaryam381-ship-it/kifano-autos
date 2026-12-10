import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { VehicleListing } from '../data/vehicles';
import { buildWhatsAppUrl } from '../data/dealership';
import { SafeImage } from './SafeImage';

interface VehicleCardProps {
  vehicle: VehicleListing;
  onSelect: (slug: string) => void;
}

export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  const metaParts: string[] = [vehicle.condition];
  if (vehicle.yearSpec) metaParts.push(vehicle.yearSpec);
  if (vehicle.mileage) metaParts.push(vehicle.mileage);
  if (vehicle.transmission) metaParts.push(vehicle.transmission);

  const whatsappMessage = `Hello Kefiano Autos, I am interested in the ${vehicle.title} listed at ${vehicle.priceDisplay}. Please share availability and showroom viewing details.`;

  return (
    <article className="group flex flex-col bg-[#111114] border border-white/10 rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A45C]/45">
      <button
        type="button"
        onClick={() => onSelect(vehicle.slug)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#18181D] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
        aria-label={`View details for ${vehicle.title}`}
      >
        <SafeImage
          src={vehicle.images[0]}
          alt={vehicle.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        {vehicle.images.length > 1 && (
          <span className="absolute bottom-3 right-3 text-[11px] font-mono tabular-nums text-zinc-200 bg-[#09090B]/75 px-2 py-0.5 rounded">
            {vehicle.images.length} photos
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col justify-between p-5 gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
            {metaParts.map((part, idx) => (
              <span key={`${vehicle.slug}-meta-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                )}
                <span>{part}</span>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(vehicle.slug)}
            className="block w-full text-left focus-visible:outline-none focus-visible:underline"
          >
            <h3 className="font-sans text-[17px] font-semibold leading-snug text-[#FAFAFA] group-hover:text-[#C9A45C] transition-colors line-clamp-1">
              {vehicle.title}
            </h3>
          </button>

          <p className="text-xs text-zinc-400 truncate">
            {[vehicle.make, vehicle.engineSize, vehicle.color].filter(Boolean).join(' · ')}
          </p>
        </div>

        <div className="pt-3 border-t border-white/8 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono text-[15px] font-medium text-[#C9A45C] tabular-nums truncate">
              {vehicle.priceDisplay}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp enquiry for ${vehicle.title}`}
              className="inline-flex items-center justify-center h-10 w-10 rounded-md border border-white/12 text-zinc-300 hover:text-[#C9A45C] hover:border-[#C9A45C]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              title="Enquire via WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onSelect(vehicle.slug)}
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-md bg-white/[0.06] hover:bg-[#C9A45C] text-xs font-medium text-[#FAFAFA] hover:text-[#09090B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
