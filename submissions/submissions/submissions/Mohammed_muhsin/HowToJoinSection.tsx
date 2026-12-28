import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { REPO_EXAMPLE_JSON } from '../data/seedOrnaments';

interface HowToJoinSectionProps {
  onOpenSubmit: () => void;
}

export function HowToJoinSection({ onOpenSubmit }: HowToJoinSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(REPO_EXAMPLE_JSON);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="participate"
      className="border-t border-[#D8C7A6]/12 bg-[#08120E]"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        {/* Left: Candlelit Crafting Table Photograph */}
        <div className="lg:col-span-5 flex">
          <div className="relative w-full min-h-[340px] rounded-2xl overflow-hidden border border-[#D8C7A6]/16 bg-[#10201A]">
            <img
              src="/src/assets/images/maker_workshop_banner_1798435262911.jpg"
              alt="Brass sleigh bells, glass baubles, paper snowflakes, and velvet ribbons on a candlelit walnut table"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center lg:h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07100D]/80 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 text-xs text-[#E8DFCE] leading-relaxed">
              Every element stays small, self-contained, and attributed directly to the person who coded it.
            </p>
          </div>
        </div>

        {/* Right: Editorial Participation Guide */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#DFB463]/90 mb-2">
              Open to Everyone
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#FAF7F2] text-balance">
              How to hang your creation on the tree
            </h2>
            <p className="mt-3 text-sm text-[#9FB0A6] leading-relaxed max-w-2xl">
              Whether it is your first SVG snowflake or a lively running Santa Claus
              animation, pick one festive element and bring it to life with HTML, CSS,
              and SVG.
            </p>

            <div className="mt-8 space-y-6">
              {[
                {
                  num: '01.',
                  title: 'Choose a single element',
                  body: 'Skip the whole tree — focus on one detail like a glass bauble, knit sweater, candy cane, gift box, lantern, or moving holiday character.',
                },
                {
                  num: '02.',
                  title: 'Code and preview it live',
                  body: 'Open the studio right here to write or customize HTML, CSS keyframes, and inline SVG with an instant sandboxed preview.',
                },
                {
                  num: '03.',
                  title: 'Hang it or export your entry JSON',
                  body: 'Place your creation directly on the virtual tree in your browser, or download its JSON file to submit alongside your pull request in the event repo.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="grid grid-cols-12 gap-4 pt-5 border-t border-[#D8C7A6]/12"
                >
                  <span className="col-span-2 sm:col-span-1 font-display text-lg text-[#DFB463] tabular-nums">
                    {step.num}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="text-base font-semibold text-[#FAF7F2]">{step.title}</h3>
                    <p className="mt-1 text-sm text-[#9FB0A6] leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copyable Repo Submission Format */}
          <div className="rounded-xl border border-[#D8C7A6]/16 bg-[#0B1612] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#D8C7A6]/10">
              <span className="text-xs font-medium text-[#C4D0C9]">
                Repository entry format (JSON)
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFB463] hover:text-[#ECD08F] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
            </div>
            <pre className="p-4 overflow-x-auto codemas-scroll font-mono text-xs leading-relaxed text-[#D8CFAE]">
              <code>{REPO_EXAMPLE_JSON}</code>
            </pre>
          </div>

          <div>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="px-5 py-2.5 rounded-lg bg-[#DFB463] text-[#0B1612] text-sm font-semibold hover:bg-[#ECD08F] transition-colors cursor-pointer"
            >
              Open Ornament Studio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
