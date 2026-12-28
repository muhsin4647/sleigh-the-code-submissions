import { useEffect, useState } from 'react';
import { GallerySection } from './components/GallerySection';
import { HowToJoinSection } from './components/HowToJoinSection';
import { OrnamentModal } from './components/OrnamentModal';
import { SubmitStudioModal } from './components/SubmitStudioModal';
import { VirtualTree } from './components/VirtualTree';
import { SEED_ORNAMENTS } from './data/seedOrnaments';
import type { LightMode, Ornament } from './types/ornament';
import { sanitizeImportedOrnament } from './utils/sandbox';

const STORAGE_ORNAMENTS_KEY = 'codemas-tree-ornaments-v1';
const STORAGE_LIKES_KEY = 'codemas-tree-likes-v1';

function loadInitialOrnaments(): Ornament[] {
  try {
    const raw = localStorage.getItem(STORAGE_ORNAMENTS_KEY);
    if (!raw) return SEED_ORNAMENTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Ornament[];
    }
  } catch {
    // Fall back to curated sample showcase
  }
  return SEED_ORNAMENTS;
}

function loadInitialLikes(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_LIKES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [ornaments, setOrnaments] = useState<Ornament[]>(loadInitialOrnaments);
  const [likedIds, setLikedIds] = useState<string[]>(loadInitialLikes);
  const [lightMode, setLightMode] = useState<LightMode>('twinkle');
  const [snowActive, setSnowActive] = useState(true);
  const [showLabels, setShowLabels] = useState(false);
  const [rearrangeMode, setRearrangeMode] = useState(false);
  const [movingId, setMovingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORNAMENTS_KEY, JSON.stringify(ornaments));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [ornaments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify(likedIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [likedIds]);

  const selectedOrnament = selectedId
    ? ornaments.find((o) => o.id === selectedId) ?? null
    : null;

  const handleCycleLights = () => {
    setLightMode((prev) =>
      prev === 'twinkle' ? 'steady' : prev === 'steady' ? 'off' : 'twinkle'
    );
  };

  const handleToggleLike = (id: string) => {
    const alreadyLiked = likedIds.includes(id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setOrnaments((prev) =>
      prev.map((orn) =>
        orn.id === id
          ? { ...orn, likes: Math.max(0, orn.likes + (alreadyLiked ? -1 : 1)) }
          : orn
      )
    );
  };

  const handleMoveOrnament = (id: string, x: number, y: number) => {
    setOrnaments((prev) =>
      prev.map((orn) => (orn.id === id ? { ...orn, x, y } : orn))
    );
  };

  const handleAddOrnament = (
    entry: Omit<Ornament, 'id' | 'likes' | 'createdAt' | 'isCustom'>
  ) => {
    const newItem: Ornament = {
      ...entry,
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      likes: 1,
      createdAt: new Date().toISOString().slice(0, 10),
      isCustom: true,
    };
    setOrnaments((prev) => {
      // Keep only the newest topper at the crown by placing an old topper onto the upper boughs
      if (newItem.placement === 'topper') {
        return [
          ...prev.map((o) =>
            o.placement === 'topper' ? { ...o, placement: 'tree' as const, x: 50, y: 20 } : o
          ),
          newItem,
        ];
      }
      return [...prev, newItem];
    });
    setLikedIds((prev) => [...prev, newItem.id]);
    document.getElementById('tree')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteOrnament = (id: string) => {
    setOrnaments((prev) => prev.filter((o) => o.id !== id));
    setLikedIds((prev) => prev.filter((item) => item !== id));
    if (selectedId === id) setSelectedId(null);
    if (movingId === id) setMovingId(null);
  };

  const handleImportJson = (rawText: string): { added: number; error?: string } => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return { added: 0, error: 'That file is not valid JSON.' };
    }

    const items = Array.isArray(parsed) ? parsed : [parsed];
    const validEntries: Ornament[] = [];

    for (const item of items) {
      const check = sanitizeImportedOrnament(item);
      if (check.valid && check.data) {
        validEntries.push({
          ...check.data,
          id: `import-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          likes: 0,
          createdAt: new Date().toISOString().slice(0, 10),
          isCustom: true,
        });
      }
    }

    if (validEntries.length === 0) {
      return {
        added: 0,
        error: 'No valid ornaments found. Include title, creatorName, and code fields.',
      };
    }

    setOrnaments((prev) => [...prev, ...validEntries]);
    return { added: validEntries.length };
  };

  const handleRequestMove = (id: string) => {
    setRearrangeMode(true);
    setMovingId(id);
    document.getElementById('tree')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetDemo = () => {
    setOrnaments(SEED_ORNAMENTS);
    setLikedIds([]);
    setMovingId(null);
    setRearrangeMode(false);
    setSelectedId(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1612] text-[#F5EFE4]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 w-full bg-[#08120E]/92 backdrop-blur-md border-b border-[#D8C7A6]/12">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#tree"
            className="font-display text-xl font-semibold tracking-tight text-[#FAF7F2] whitespace-nowrap shrink-0"
          >
            Codemas Tree
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm text-[#B5C2BA]"
          >
            <a
              href="#tree"
              className="hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
            >
              Virtual Tree
            </a>
            <a
              href="#gallery"
              className="hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </a>
            <a
              href="#participate"
              className="hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Code Studio
            </button>
          </nav>

          {/* Zone 3: Single primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#DFB463] text-[#0B1612] hover:bg-[#ECD08F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF7F2]"
            >
              Hang Ornament
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <VirtualTree
          ornaments={ornaments}
          lightMode={lightMode}
          snowActive={snowActive}
          showLabels={showLabels}
          rearrangeMode={rearrangeMode}
          onCycleLights={handleCycleLights}
          onToggleSnow={() => setSnowActive((s) => !s)}
          onToggleLabels={() => setShowLabels((l) => !l)}
          onToggleRearrange={() => {
            setRearrangeMode((r) => !r);
            setMovingId(null);
          }}
          onSelectOrnament={(orn) => setSelectedId(orn.id)}
          onMoveOrnament={handleMoveOrnament}
          onOpenSubmit={() => setStudioOpen(true)}
          movingId={movingId}
          onSetMovingId={setMovingId}
        />

        <GallerySection
          ornaments={ornaments}
          likedIds={likedIds}
          onSelectOrnament={(orn) => setSelectedId(orn.id)}
          onToggleLike={handleToggleLike}
          onImportJson={handleImportJson}
        />

        <HowToJoinSection onOpenSubmit={() => setStudioOpen(true)} />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#D8C7A6]/12 bg-[#07100D]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D9E94]">
          <p>
            <span className="font-display text-sm text-[#FAF7F2] mr-2">Codemas Tree</span>
            <span>Open creative coding showcase for the winter holidays.</span>
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#tree" className="hover:text-[#FAF7F2] transition-colors whitespace-nowrap">
              Back to Tree
            </a>
            <button
              type="button"
              onClick={() => setStudioOpen(true)}
              className="hover:text-[#FAF7F2] transition-colors whitespace-nowrap cursor-pointer"
            >
              Hang Ornament
            </button>
            <button
              type="button"
              onClick={handleResetDemo}
              className="hover:text-[#DFB463] transition-colors whitespace-nowrap cursor-pointer"
            >
              Reset Default Tree
            </button>
          </div>
        </div>
      </footer>

      {/* Ornament Inspection Modal */}
      <OrnamentModal
        ornament={selectedOrnament}
        liked={selectedOrnament ? likedIds.includes(selectedOrnament.id) : false}
        onClose={() => setSelectedId(null)}
        onToggleLike={handleToggleLike}
        onRequestMove={handleRequestMove}
        onDelete={handleDeleteOrnament}
      />

      {/* Interactive Code & Hang Studio Modal */}
      <SubmitStudioModal
        open={studioOpen}
        onClose={() => setStudioOpen(false)}
        onAddOrnament={handleAddOrnament}
      />
    </div>
  );
}
