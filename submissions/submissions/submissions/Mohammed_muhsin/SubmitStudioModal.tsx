import { useEffect, useMemo, useState } from 'react';
import { Download, X } from 'lucide-react';
import { STARTER_TEMPLATES } from '../data/seedOrnaments';
import {
  CATEGORY_LABELS,
  type Ornament,
  type OrnamentCategory,
  type OrnamentPlacement,
} from '../types/ornament';
import { buildOrnamentSrcDoc } from '../utils/sandbox';

interface SubmitStudioModalProps {
  open: boolean;
  onClose: () => void;
  onAddOrnament: (ornament: Omit<Ornament, 'id' | 'likes' | 'createdAt' | 'isCustom'>) => void;
}

export function SubmitStudioModal({ open, onClose, onAddOrnament }: SubmitStudioModalProps) {
  const [title, setTitle] = useState('');
  const [creatorName, setCreatorName] = useState('');
  const [creatorHandle, setCreatorHandle] = useState('');
  const [category, setCategory] = useState<OrnamentCategory>('ornament');
  const [placement, setPlacement] = useState<OrnamentPlacement>('tree');
  const [description, setDescription] = useState('');
  const [code, setCode] = useState(STARTER_TEMPLATES[0].code);
  const [posX, setPosX] = useState(48);
  const [posY, setPosY] = useState(46);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const previewSrcDoc = useMemo(() => buildOrnamentSrcDoc(code), [code]);

  if (!open) return null;

  const handleApplyTemplate = (templateId: string) => {
    const found = STARTER_TEMPLATES.find((t) => t.id === templateId);
    if (!found) return;
    setCode(found.code);
    setCategory(found.category);
  };

  const handleMiniTreeClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (placement !== 'tree') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(20, Math.min(80, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(18, Math.min(78, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    setPosX(x);
    setPosY(y);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanCreator = creatorName.trim();
    const cleanCode = code.trim();
    if (!cleanTitle) {
      setError('Please give your creation a title.');
      return;
    }
    if (!cleanCreator) {
      setError('Please enter your name so it can appear alongside your creation.');
      return;
    }
    if (!cleanCode) {
      setError('Please add some HTML, CSS, or SVG code for your ornament.');
      return;
    }

    setError(null);
    onAddOrnament({
      title: cleanTitle,
      creatorName: cleanCreator,
      creatorHandle: creatorHandle.trim().replace(/^@+/, '') || undefined,
      category,
      placement,
      description:
        description.trim() ||
        'A custom coded creation contributed directly through the Codemas Tree studio.',
      medium: 'Custom HTML / CSS / SVG',
      x: placement === 'topper' ? 50 : placement === 'ground' ? 50 : posX,
      y: placement === 'topper' ? 7.5 : placement === 'ground' ? 92 : posY,
      scale: 1,
      code: cleanCode,
    });

    // Reset inputs for the next submission
    setTitle('');
    setDescription('');
    setError(null);
    onClose();
  };

  const handleDownloadDraft = () => {
    const payload = {
      title: title.trim() || 'My Coded Ornament',
      creatorName: creatorName.trim() || 'Your Name',
      creatorHandle: creatorHandle.trim().replace(/^@+/, '') || undefined,
      category,
      placement,
      description: description.trim() || 'A coded ornament for the Codemas Tree showcase.',
      medium: 'HTML / CSS / SVG',
      x: posX,
      y: posY,
      code,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title.trim() || 'ornament').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050B09]/84 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#0F1E18] border border-[#D8C7A6]/22 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#D8C7A6]/12">
          <div>
            <h2
              id="studio-modal-title"
              className="font-display text-2xl font-medium text-[#FAF7F2]"
            >
              Hang Your Coded Creation
            </h2>
            <p className="text-xs text-[#92A298] mt-0.5">
              Write standalone HTML, CSS, or SVG — it runs live in an isolated sandbox and joins the tree.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close studio"
            className="p-2 rounded-lg text-[#92A298] hover:text-[#FAF7F2] hover:bg-[#183026] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto codemas-scroll">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Metadata + Code Editor */}
            <div className="lg:col-span-7 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#D8C7A6]/12">
              {error && (
                <div className="px-4 py-2.5 rounded-lg bg-[#C14443]/15 border border-[#C14443]/40 text-xs text-[#F7B9B8]">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="orn-title" className="block text-xs font-medium text-[#C4D0C9] mb-1.5">
                    Creation Title
                  </label>
                  <input
                    id="orn-title"
                    type="text"
                    required
                    maxLength={60}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Spinning Brass Star"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 text-sm text-[#FAF7F2] placeholder:text-[#5B6D62] focus:outline-none focus:border-[#DFB463]"
                  />
                </div>
                <div>
                  <label htmlFor="orn-creator" className="block text-xs font-medium text-[#C4D0C9] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="orn-creator"
                    type="text"
                    required
                    maxLength={50}
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    placeholder="e.g. Asha Menon"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 text-sm text-[#FAF7F2] placeholder:text-[#5B6D62] focus:outline-none focus:border-[#DFB463]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="orn-handle" className="block text-xs font-medium text-[#C4D0C9] mb-1.5">
                    Handle (Optional)
                  </label>
                  <input
                    id="orn-handle"
                    type="text"
                    maxLength={40}
                    value={creatorHandle}
                    onChange={(e) => setCreatorHandle(e.target.value)}
                    placeholder="@github"
                    className="w-full px-3.5 py-2 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 text-sm text-[#FAF7F2] placeholder:text-[#5B6D62] focus:outline-none focus:border-[#DFB463]"
                  />
                </div>

                <div>
                  <label htmlFor="orn-category" className="block text-xs font-medium text-[#C4D0C9] mb-1.5">
                    Category
                  </label>
                  <select
                    id="orn-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as OrnamentCategory)}
                    className="w-full px-3 py-2 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#DFB463]"
                  >
                    {(Object.keys(CATEGORY_LABELS) as OrnamentCategory[]).map((key) => (
                      <option key={key} value={key}>
                        {CATEGORY_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="orn-placement" className="block text-xs font-medium text-[#C4D0C9] mb-1.5">
                    Placement
                  </label>
                  <select
                    id="orn-placement"
                    value={placement}
                    onChange={(e) => setPlacement(e.target.value as OrnamentPlacement)}
                    className="w-full px-3 py-2 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#DFB463]"
                  >
                    <option value="tree">On the Tree</option>
                    <option value="ground">Running on Ground</option>
                    <option value="topper">Tree Topper</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="orn-desc" className="block text-xs font-medium text-[#C4D0C9] mb-1.5">
                  Short Description (Optional)
                </label>
                <input
                  id="orn-desc"
                  type="text"
                  maxLength={200}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share how you built it or what inspired it"
                  className="w-full px-3.5 py-2 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 text-sm text-[#FAF7F2] placeholder:text-[#5B6D62] focus:outline-none focus:border-[#DFB463]"
                />
              </div>

              {/* Starter Template Selector */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label htmlFor="orn-code" className="text-xs font-medium text-[#C4D0C9]">
                    HTML, CSS &amp; SVG Code
                  </label>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {STARTER_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleApplyTemplate(tpl.id)}
                        className="px-2.5 py-1 rounded text-[11px] font-medium bg-[#0B1612] border border-[#D8C7A6]/18 text-[#C4D0C9] hover:border-[#DFB463]/60 hover:text-[#FAF7F2] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {tpl.label}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  id="orn-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  spellCheck={false}
                  rows={12}
                  className="w-full p-3.5 rounded-lg bg-[#07100D] border border-[#D8C7A6]/20 font-mono text-xs leading-relaxed text-[#E3DAC8] focus:outline-none focus:border-[#DFB463] codemas-scroll resize-y"
                />
              </div>
            </div>

            {/* Right Column: Live Sandboxed Preview + Branch Spot Picker */}
            <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5 bg-[#0B1612]/55">
              <div>
                <p className="text-xs font-medium text-[#C4D0C9] mb-2">Live Preview</p>
                <div className="w-full aspect-square max-h-[250px] rounded-xl border border-[#D8C7A6]/16 bg-[radial-gradient(circle_at_50%_50%,rgba(34,76,58,0.5)_0%,rgba(7,16,13,0.96)_76%)] flex items-center justify-center overflow-hidden">
                  <iframe
                    title="Live ornament code preview"
                    sandbox="allow-scripts"
                    srcDoc={previewSrcDoc}
                    className="w-full h-full border-0 bg-transparent"
                  />
                </div>
              </div>

              {placement === 'tree' && (
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-medium text-[#C4D0C9]">Pick a Branch Spot</span>
                    <span className="font-mono text-[#92A298] tabular-nums">
                      {posX}%, {posY}%
                    </span>
                  </div>
                  <div
                    onClick={handleMiniTreeClick}
                    className="relative w-full max-w-[200px] mx-auto aspect-[200/210] rounded-xl border border-[#D8C7A6]/16 bg-[#07100D]/80 cursor-crosshair overflow-hidden"
                    role="button"
                    tabIndex={0}
                    aria-label="Click on the miniature tree to choose where your ornament hangs"
                  >
                    <svg viewBox="0 0 200 210" className="w-full h-full opacity-90">
                      <polygon points="100,16 32,180 168,180" fill="#183F30" />
                      <polygon points="100,16 52,135 148,135" fill="#21523E" />
                      <polygon points="100,16 68,85 132,85" fill="#2B674F" />
                      <rect x="90" y="180" width="20" height="22" rx="2" fill="#543622" />
                    </svg>
                    <span
                      style={{ left: `${posX}%`, top: `${posY}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#DFB463] border-2 border-[#FAF7F2] shadow-md pointer-events-none"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-2.5 pt-2">
                <button
                  type="submit"
                  className="w-full px-5 py-2.5 rounded-lg bg-[#DFB463] text-[#0B1612] text-sm font-semibold hover:bg-[#ECD08F] transition-colors cursor-pointer"
                >
                  Hang on the Tree
                </button>
                <button
                  type="button"
                  onClick={handleDownloadDraft}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#D8C7A6]/22 text-xs font-medium text-[#C4D0C9] hover:text-[#FAF7F2] hover:border-[#D8C7A6]/50 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Entry JSON for Repo</span>
                </button>
                <p className="text-[11px] text-[#7E9086] text-center leading-relaxed">
                  Entries save right in your browser on this device. Use Download JSON to
                  share your ornament with the event repository.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
