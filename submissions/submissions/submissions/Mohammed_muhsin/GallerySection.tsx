import { useMemo, useRef, useState } from 'react';
import { Heart, Search, Upload } from 'lucide-react';
import { CATEGORY_LABELS, type Ornament, type OrnamentCategory } from '../types/ornament';
import { OrnamentRenderer } from './OrnamentRenderer';

interface GallerySectionProps {
  ornaments: Ornament[];
  likedIds: string[];
  onSelectOrnament: (ornament: Ornament) => void;
  onToggleLike: (id: string) => void;
  onImportJson: (text: string) => { added: number; error?: string };
}

type FilterOption = 'all' | OrnamentCategory;

const FILTER_OPTIONS: Array<{ value: FilterOption; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'ornament', label: 'Ornaments' },
  { value: 'bell', label: 'Bells' },
  { value: 'gift', label: 'Gifts' },
  { value: 'sweater', label: 'Sweaters' },
  { value: 'snowflake', label: 'Snowflakes' },
  { value: 'animation', label: 'Animations' },
];

export function GallerySection({
  ornaments,
  likedIds,
  onSelectOrnament,
  onToggleLike,
  onImportJson,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'newest'>('popular');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ornaments
      .filter((o) => (filter === 'all' ? true : o.category === filter))
      .filter((o) => {
        if (!q) return true;
        return (
          o.title.toLowerCase().includes(q) ||
          o.creatorName.toLowerCase().includes(q) ||
          o.description.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'popular') return b.likes - a.likes;
        return b.createdAt.localeCompare(a.createdAt);
      });
  }, [ornaments, filter, query, sortBy]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = onImportJson(text);
      if (result.error) {
        setImportFeedback(result.error);
      } else {
        setImportFeedback(`Added ${result.added} ${result.added === 1 ? 'creation' : 'creations'} to the tree.`);
      }
    } catch {
      setImportFeedback('Could not read the selected JSON file.');
    }
    e.target.value = '';
    setTimeout(() => setImportFeedback(null), 4000);
  };

  return (
    <section
      id="gallery"
      className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24"
    >
      {/* Editorial Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D8C7A6]/12">
        <div>
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DFB463]/90 mb-2">
            The Collection
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#FAF7F2] text-balance">
            Every ornament on the tree
          </h2>
          <p className="mt-2.5 text-sm text-[#9FB0A6] max-w-xl leading-relaxed">
            Explore each coded creation up close, cheer for your favorites, or import
            participant JSON files directly from the event repository.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D8C7A6]/25 text-xs font-medium text-[#F5EFE4] hover:border-[#DFB463]/65 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5 text-[#DFB463]" />
            <span>Import JSON</span>
          </button>
        </div>
      </div>

      {importFeedback && (
        <p className="mt-4 text-xs text-[#ECD08F]">{importFeedback}</p>
      )}

      {/* Filter & Search Toolbar */}
      <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-[#10201A] rounded-lg border border-[#D8C7A6]/12 w-fit"
          role="tablist"
          aria-label="Filter creations by category"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={filter === opt.value}
              onClick={() => setFilter(opt.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === opt.value
                  ? 'bg-[#DFB463] text-[#0B1612]'
                  : 'text-[#B5C2BA] hover:text-[#FAF7F2]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#7F9187] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or creator"
              aria-label="Search ornaments by title or creator"
              className="pl-9 pr-3.5 py-2 w-56 sm:w-64 rounded-lg bg-[#10201A] border border-[#D8C7A6]/16 text-xs text-[#FAF7F2] placeholder:text-[#6C7F74] focus:outline-none focus:border-[#DFB463]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'popular' | 'newest')}
            aria-label="Sort creations"
            className="px-3 py-2 rounded-lg bg-[#10201A] border border-[#D8C7A6]/16 text-xs text-[#F5EFE4] focus:outline-none focus:border-[#DFB463]"
          >
            <option value="popular">Most cheered</option>
            <option value="newest">Newest first</option>
          </select>
        </div>
      </div>

      {/* 3-Column Showcase Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 py-16 text-center border border-[#D8C7A6]/12 rounded-2xl bg-[#10201A]/40">
          <p className="font-display text-xl text-[#FAF7F2]">No matching ornaments found</p>
          <p className="mt-2 text-sm text-[#92A298]">
            Try clearing your search or choosing another category above.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((ornament) => {
            const isLiked = likedIds.includes(ornament.id);
            return (
              <article
                key={ornament.id}
                className="group flex flex-col rounded-xl border border-[#D8C7A6]/14 bg-[#10201A]/75 hover:border-[#DFB463]/42 transition-colors overflow-hidden"
              >
                {/* Live Stage */}
                <button
                  type="button"
                  onClick={() => onSelectOrnament(ornament)}
                  className="relative aspect-[4/3] w-full flex items-center justify-center p-8 bg-[radial-gradient(circle_at_50%_46%,rgba(34,76,58,0.42)_0%,rgba(9,20,16,0.92)_78%)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFB463]"
                  aria-label={`Open ${ornament.title} by ${ornament.creatorName}`}
                >
                  <div className="w-32 h-32 transition-transform duration-300 group-hover:scale-110">
                    <OrnamentRenderer ornament={ornament} />
                  </div>
                </button>

                {/* Unboxed Editorial Card Metadata */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4 border-t border-[#D8C7A6]/10">
                  <div>
                    <p className="text-xs text-[#92A298] mb-1.5">
                      <span>{CATEGORY_LABELS[ornament.category]}</span>
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      <span>{ornament.medium}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectOrnament(ornament)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-display text-xl font-medium text-[#FAF7F2] group-hover:text-[#ECD08F] transition-colors">
                        {ornament.title}
                      </h3>
                    </button>
                    <p className="mt-1.5 text-sm text-[#9FB0A6] line-clamp-2 leading-relaxed">
                      {ornament.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D8C7A6]/10 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#D6CEBC] truncate">
                      by <span className="font-medium text-[#FAF7F2]">{ornament.creatorName}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleLike(ornament.id)}
                      aria-label={isLiked ? `Remove cheer from ${ornament.title}` : `Cheer ${ornament.title}`}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium tabular-nums transition-colors cursor-pointer shrink-0 ${
                        isLiked
                          ? 'text-[#F09A99] bg-[#B83B3A]/18'
                          : 'text-[#B5C2BA] hover:text-[#FAF7F2] hover:bg-[#193026]'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
                      <span>{ornament.likes}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
