import { useState } from 'react';
import { BookOpen, HelpCircle, Palette, Sun } from 'lucide-react';
import { HERO_IMAGE } from '../data/content';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#EDF7FD] via-[#FAFCF9] to-[#FAFCF9] pt-8 pb-14 sm:pt-12 sm:pb-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-bold text-[#0369A1] tracking-wide mb-3">
              Ages 4 to 10 <span aria-hidden="true" className="mx-1.5 text-[#7B97AA]">·</span> Safe &amp; Ad-Free
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[#182935] mb-5">
              Welcome to Bal Duniya, your happy place to learn and play.
            </h1>

            <p className="text-lg sm:text-[1.2rem] leading-relaxed text-[#3F5666] max-w-xl mb-8">
              Listen to sweet moral stories, try a cheerful five-question quiz, and paint colorful pictures on your very own drawing board.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
              <a
                href="#stories"
                className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-7 py-3 rounded-2xl bg-[#F5B700] hover:bg-[#E0A600] text-[#182935] font-display text-lg font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#182935] focus-visible:ring-offset-2"
              >
                <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                Read Stories
              </a>

              <a
                href="#quiz"
                className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-7 py-3 rounded-2xl bg-[#0369A1] hover:bg-[#075985] text-white font-display text-lg font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2"
              >
                <HelpCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                Play Quiz
              </a>

              <a
                href="#coloring"
                className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-7 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white font-display text-lg font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
              >
                <Palette className="w-5 h-5 shrink-0" aria-hidden="true" />
                Color &amp; Draw
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-3xl overflow-hidden bg-[#FEF9E6] border border-[#DCE7EE] aspect-[16/10] lg:aspect-auto lg:min-h-[380px] flex items-center justify-center">
              {!imageError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FEF9E6] via-[#EDF7FD] to-[#ECF9F2] p-8 text-center">
                  <Sun className="w-16 h-16 text-[#D99B00] mb-3 animate-gentle-float" aria-hidden="true" />
                  <p className="font-display text-2xl font-semibold text-[#182935]">
                    Stories, Quiz &amp; Coloring
                  </p>
                  <p className="text-base text-[#475E6E] mt-1">
                    Ready for curious young explorers
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
