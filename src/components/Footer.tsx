import { ArrowUp, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#182935] text-[#F1F5F9] py-12 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-bold text-white mb-2">
              Bal Duniya
            </p>
            <p className="text-sm font-bold text-[#FFE27A] mb-3">
              Recommended for Ages 4 to 10
            </p>
            <p className="text-base text-[#CBD8E1] leading-relaxed max-w-md">
              A calm, colorful corner of the web where children read kind stories, practice playful curiosity, and paint freely.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#86EFAC] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-display text-xl font-semibold text-white mb-2">
                  For Parents &amp; Guardians
                </h2>
                <p className="text-base text-[#CBD8E1] leading-relaxed mb-3">
                  Bal Duniya is built to keep screen time gentle and worry-free. There are no external advertisements, no surprise pop-ups, no sign-ups, and no open chat rooms.
                </p>
                <p className="text-sm text-[#A9BCC8]">
                  No external ads <span aria-hidden="true" className="mx-1.5">·</span> No pop-ups <span aria-hidden="true" className="mx-1.5">·</span> No open chat <span aria-hidden="true" className="mx-1.5">·</span> Audio uses your browser&apos;s built-in voice
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#A9BCC8]">
          <p>© {new Date().getFullYear()} Bal Duniya. Made for curious young minds.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-white hover:text-[#FFE27A] transition-colors whitespace-nowrap"
          >
            Back to top
            <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
