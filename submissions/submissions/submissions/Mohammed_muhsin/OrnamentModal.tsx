import { useEffect, useState } from 'react';
import { Check, Code2, Copy, Download, Eye, Heart, Move, Trash2, X } from 'lucide-react';
import { CATEGORY_LABELS, type Ornament } from '../types/ornament';
import { OrnamentRenderer } from './OrnamentRenderer';

interface OrnamentModalProps {
  ornament: Ornament | null;
  liked: boolean;
  onClose: () => void;
  onToggleLike: (id: string) => void;
  onRequestMove: (id: string) => void;
  onDelete: (id: string) => void;
}

export function OrnamentModal({
  ornament,
  liked,
  onClose,
  onToggleLike,
  onRequestMove,
  onDelete,
}: OrnamentModalProps) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    setTab('preview');
    setCopiedCode(false);
  }, [ornament?.id]);

  useEffect(() => {
    if (!ornament) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [ornament, onClose]);

  if (!ornament) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(ornament.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  const handleDownloadJson = () => {
    const payload = {
      title: ornament.title,
      creatorName: ornament.creatorName,
      creatorHandle: ornament.creatorHandle,
      category: ornament.category,
      placement: ornament.placement,
      description: ornament.description,
      medium: ornament.medium,
      x: ornament.x,
      y: ornament.y,
      scale: ornament.scale ?? 1,
      code: ornament.code,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ornament.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050B09]/82 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ornament-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#0F1E18] border border-[#D8C7A6]/22 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#D8C7A6]/12">
          <div>
            <p className="text-xs text-[#92A298] mb-1">
              <span>{CATEGORY_LABELS[ornament.category]}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{ornament.medium}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>
                {ornament.placement === 'topper'
                  ? 'Tree Topper'
                  : ornament.placement === 'ground'
                    ? 'Ground Animation'
                    : 'Tree Branch'}
              </span>
            </p>
            <h2
              id="ornament-modal-title"
              className="font-display text-2xl sm:text-3xl font-medium text-[#FAF7F2] leading-tight"
            >
              {ornament.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-[#92A298] hover:text-[#FAF7F2] hover:bg-[#183026] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto codemas-scroll grid grid-cols-1 md:grid-cols-12">
          {/* Left Preview / Code Pane */}
          <div className="md:col-span-7 flex flex-col border-b md:border-b-0 md:border-r border-[#D8C7A6]/12">
            {/* Switcher */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-[#D8C7A6]/10 bg-[#0B1612]/60">
              <div className="flex items-center gap-1 p-1 bg-[#0B1612] rounded-lg border border-[#D8C7A6]/12">
                <button
                  type="button"
                  onClick={() => setTab('preview')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    tab === 'preview'
                      ? 'bg-[#1A3329] text-[#FAF7F2]'
                      : 'text-[#92A298] hover:text-[#F5EFE4]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Live Preview</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('code')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    tab === 'code'
                      ? 'bg-[#1A3329] text-[#FAF7F2]'
                      : 'text-[#92A298] hover:text-[#F5EFE4]'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </button>
              </div>

              {tab === 'code' && (
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#DFB463] hover:bg-[#DFB463]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              )}
            </div>

            {tab === 'preview' ? (
              <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] flex items-center justify-center p-10 bg-[radial-gradient(circle_at_50%_48%,rgba(34,76,58,0.55)_0%,rgba(11,22,18,0.95)_72%)]">
                <div className="w-56 h-56 flex items-center justify-center">
                  <OrnamentRenderer ornament={ornament} />
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-[300px] sm:min-h-[340px] max-h-[380px] overflow-auto codemas-scroll bg-[#07100D] p-5">
                <pre className="font-mono text-xs leading-relaxed text-[#E3DAC8] whitespace-pre-wrap break-words">
                  <code>{ornament.code}</code>
                </pre>
              </div>
            )}
          </div>

          {/* Right Metadata & Actions */}
          <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="text-xs text-[#92A298] mb-1">Created by</p>
                <p className="text-base font-semibold text-[#FAF7F2]">{ornament.creatorName}</p>
                {ornament.creatorHandle && (
                  <p className="text-xs text-[#DFB463] mt-0.5">@{ornament.creatorHandle}</p>
                )}
              </div>

              <div className="border-t border-[#D8C7A6]/12 pt-4">
                <p className="text-xs text-[#92A298] mb-1.5">About this creation</p>
                <p className="text-sm leading-relaxed text-[#C9D4CE]">{ornament.description}</p>
              </div>

              <dl className="border-t border-[#D8C7A6]/12 pt-4 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-[#92A298]">Submitted</dt>
                  <dd className="text-[#F5EFE4] font-medium mt-0.5 tabular-nums">{ornament.createdAt}</dd>
                </div>
                <div>
                  <dt className="text-[#92A298]">Tree Coordinates</dt>
                  <dd className="text-[#F5EFE4] font-medium mt-0.5 tabular-nums font-mono">
                    {ornament.placement === 'ground'
                      ? 'Floor Track'
                      : `${Math.round(ornament.x)}%, ${Math.round(ornament.y)}%`}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#D8C7A6]/12">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleLike(ornament.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    liked
                      ? 'bg-[#B83B3A] text-[#FAF7F2] hover:bg-[#9E2F2E]'
                      : 'bg-[#DFB463] text-[#0B1612] hover:bg-[#ECD08F]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span className="tabular-nums">{liked ? 'Cheered' : 'Cheer'} ({ornament.likes})</span>
                </button>

                {ornament.placement === 'tree' && (
                  <button
                    type="button"
                    onClick={() => {
                      onRequestMove(ornament.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D8C7A6]/25 text-sm text-[#F5EFE4] hover:border-[#DFB463]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Move className="w-4 h-4 text-[#DFB463]" />
                    <span>Move</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg border border-[#D8C7A6]/20 text-xs font-medium text-[#C4D0C9] hover:text-[#FAF7F2] hover:border-[#D8C7A6]/45 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Entry JSON</span>
                </button>

                {ornament.isCustom && (
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(ornament.id);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C14443]/35 text-xs font-medium text-[#F29C9B] hover:bg-[#C14443]/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
