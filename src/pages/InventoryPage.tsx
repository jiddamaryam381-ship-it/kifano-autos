import { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { FEATURED_SLUGS, VEHICLES } from '../data/vehicles';
import { VehicleCard } from '../components/VehicleCard';
import type { AppRoute } from '../components/Header';

interface InventoryPageProps {
  initialCondition?: 'All' | 'New Cars' | 'Used Cars';
  initialBrand?: string;
  initialQuery?: string;
  onNavigate: (route: AppRoute) => void;
}

type PriceRangeKey = 'all' | 'under-15m' | '15m-50m' | '50m-120m' | 'over-120m';
type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'year-desc';

const PRICE_RANGES: Array<{ key: PriceRangeKey; label: string }> = [
  { key: 'all', label: 'All Prices' },
  { key: 'under-15m', label: 'Under ₦15,000,000' },
  { key: '15m-50m', label: '₦15,000,000 – ₦50,000,000' },
  { key: '50m-120m', label: '₦50,000,000 – ₦120,000,000' },
  { key: 'over-120m', label: '₦120,000,000+' },
];

export function InventoryPage({
  initialCondition = 'All',
  initialBrand = 'All',
  initialQuery = '',
  onNavigate,
}: InventoryPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [condition, setCondition] = useState<'All' | 'New Cars' | 'Used Cars'>(initialCondition);
  const [brand, setBrand] = useState(initialBrand);
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const brandOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const v of VEHICLES) {
      counts.set(v.make, (counts.get(v.make) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, []);

  const conditionCounts = useMemo(() => {
    return {
      All: VEHICLES.length,
      'New Cars': VEHICLES.filter((v) => v.condition === 'New Cars').length,
      'Used Cars': VEHICLES.filter((v) => v.condition === 'Used Cars').length,
    };
  }, []);

  const filteredVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = VEHICLES.filter((v) => {
      if (condition !== 'All' && v.condition !== condition) return false;
      if (brand !== 'All' && v.make !== brand) return false;

      if (priceRange === 'under-15m' && v.priceNumeric >= 15_000_000) return false;
      if (priceRange === '15m-50m' && (v.priceNumeric < 15_000_000 || v.priceNumeric > 50_000_000)) {
        return false;
      }
      if (
        priceRange === '50m-120m' &&
        (v.priceNumeric < 50_000_000 || v.priceNumeric > 120_000_000)
      ) {
        return false;
      }
      if (priceRange === 'over-120m' && v.priceNumeric <= 120_000_000) return false;

      if (q) {
        const haystack = [
          v.title,
          v.make,
          v.officialBrand,
          v.tagline,
          v.yearSpec,
          v.color,
          v.engineSize,
          v.transmission,
          v.description,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceNumeric - b.priceNumeric);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceNumeric - a.priceNumeric);
    } else if (sortBy === 'year-desc') {
      sorted.sort((a, b) => (b.yearNumeric ?? 0) - (a.yearNumeric ?? 0));
    } else {
      sorted.sort((a, b) => {
        const idxA = FEATURED_SLUGS.indexOf(a.slug);
        const idxB = FEATURED_SLUGS.indexOf(b.slug);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return (b.yearNumeric ?? 0) - (a.yearNumeric ?? 0);
      });
    }

    return sorted;
  }, [query, condition, brand, priceRange, sortBy]);

  const hasActiveFilters =
    query.trim() !== '' || condition !== 'All' || brand !== 'All' || priceRange !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCondition('All');
    setBrand('All');
    setPriceRange('all');
    setSortBy('featured');
  };

  return (
    <div className="bg-[#09090B] min-h-screen">
      <section className="border-b border-white/10 bg-[#111114]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C9A45C]">
                Kefiano Autos Inventory
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#FAFAFA] text-balance">
                Explore Available Vehicles
              </h1>
              <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
                Search and filter verified New Cars and Used Cars from the Kefiano Autos showroom in Abuja.
              </p>
            </div>

            <div className="text-sm text-zinc-400 font-mono tabular-nums shrink-0">
              Showing <span className="text-[#FAFAFA] font-medium">{filteredVehicles.length}</span> of{' '}
              <span>{VEHICLES.length}</span> vehicles
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="mt-8 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Keyword Search */}
              <div className="lg:col-span-5 relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search model, brand, year, color..."
                  aria-label="Search vehicles"
                  className="w-full h-11 pl-10 pr-4 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#C9A45C] transition-colors"
                />
              </div>

              {/* Brand Select */}
              <div className="lg:col-span-3">
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  aria-label="Filter by brand"
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#C9A45C] transition-colors"
                >
                  <option value="All">All Brands ({VEHICLES.length})</option>
                  {brandOptions.map(([makeName, count]) => (
                    <option key={makeName} value={makeName}>
                      {makeName} ({count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Select */}
              <div className="lg:col-span-2">
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceRangeKey)}
                  aria-label="Filter by price range"
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#C9A45C] transition-colors"
                >
                  {PRICE_RANGES.map((range) => (
                    <option key={range.key} value={range.key}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Select */}
              <div className="lg:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  aria-label="Sort vehicles"
                  className="w-full h-11 px-3.5 rounded-md bg-[#09090B] border border-white/12 text-sm text-[#FAFAFA] focus:outline-none focus:border-[#C9A45C] transition-colors"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="year-desc">Year: Newest First</option>
                </select>
              </div>
            </div>

            {/* Condition Tabs + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div
                className="inline-flex items-center p-1 bg-[#09090B] border border-white/10 rounded-md"
                role="tablist"
                aria-label="Filter by vehicle condition"
              >
                {(['All', 'New Cars', 'Used Cars'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={condition === tab}
                    onClick={() => setCondition(tab)}
                    className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      condition === tab
                        ? 'bg-[#C9A45C] text-[#09090B] font-semibold'
                        : 'text-zinc-300 hover:text-[#FAFAFA]'
                    }`}
                  >
                    {tab === 'All' ? 'All Vehicles' : tab}{' '}
                    <span className="font-mono opacity-75 tabular-nums">
                      ({conditionCounts[tab]})
                    </span>
                  </button>
                ))}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-md border border-white/12 text-xs font-medium text-zinc-300 hover:text-[#C9A45C] hover:border-[#C9A45C]/50 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredVehicles.length === 0 ? (
            <div className="bg-[#111114] border border-white/10 rounded-lg p-12 text-center max-w-xl mx-auto space-y-4">
              <SlidersHorizontal className="w-8 h-8 text-[#C9A45C] mx-auto" strokeWidth={1.5} />
              <h2 className="font-display text-2xl font-semibold text-[#FAFAFA]">
                No matching vehicles found
              </h2>
              <p className="text-sm text-zinc-400">
                Try adjusting your search keywords, brand selection, or price range to view available vehicles.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#C9A45C] hover:bg-[#D8B772] text-[#09090B] text-sm font-semibold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Show All {VEHICLES.length} Vehicles</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.slug}
                  vehicle={vehicle}
                  onSelect={(slug) => onNavigate({ page: 'vehicle', slug })}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
