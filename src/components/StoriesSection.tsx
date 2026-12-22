import { useEffect, useRef, useState } from 'react';
import { BookOpen, Square, Volume2, VolumeX } from 'lucide-react';
import { STORIES, StoryItem } from '../data/content';

export default function StoriesSection() {
  const [selectedStoryId, setSelectedStoryId] = useState<string>(STORIES[0].id);
  const [speakingStoryId, setSpeakingStoryId] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const readerRef = useRef<HTMLDivElement | null>(null);

  const selectedStory = STORIES.find((s) => s.id === selectedStoryId) ?? STORIES[0];
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function';

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  function stopSpeaking() {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingStoryId(null);
  }

  function handleListen(story: StoryItem) {
    setAudioNotice(null);

    if (speakingStoryId === story.id) {
      stopSpeaking();
      return;
    }

    setSelectedStoryId(story.id);

    if (!speechSupported) {
      setAudioNotice(
        "Audio reading isn't available in this browser, so you can read the story right below together!"
      );
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const text = `${story.title}. ${story.paragraphs.join(' ')} The lesson is: ${story.moralLine}`;
      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.88;
      utterance.pitch = 1.05;

      utterance.onend = () => {
        setSpeakingStoryId((current) => (current === story.id ? null : current));
      };

      utterance.onerror = () => {
        setSpeakingStoryId(null);
        setAudioNotice(
          'Sound could not play right now. No worries—let us read the story together on the page!'
        );
      };

      setSpeakingStoryId(story.id);
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeakingStoryId(null);
      setAudioNotice(
        "Audio reading isn't available right now, so let's read the story together on the page!"
      );
    }
  }

  function handleOpenStory(storyId: string) {
    if (speakingStoryId && speakingStoryId !== storyId) {
      stopSpeaking();
    }
    setSelectedStoryId(storyId);
    setAudioNotice(null);
    readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  return (
    <section id="stories" className="py-14 sm:py-20 bg-white border-t border-[#DCE7EE]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-bold text-[#0369A1] mb-2">
            Story Corner <span aria-hidden="true" className="mx-1.5 text-[#7B97AA]">·</span> Read or Listen
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#182935] mb-3">
            Short moral stories with big lessons
          </h2>
          <p className="text-lg text-[#475E6E] leading-relaxed">
            Pick a story below to read aloud together, or tap Listen to hear a friendly voice tell the tale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {STORIES.map((story) => {
            const isSelected = story.id === selectedStoryId;
            const isSpeaking = story.id === speakingStoryId;
            const hasImageError = Boolean(imageErrors[story.id]);

            return (
              <article
                key={story.id}
                className={`flex flex-col rounded-3xl overflow-hidden border transition-all duration-150 ${
                  isSelected
                    ? 'bg-[#EDF7FD] border-[#0369A1]'
                    : 'bg-[#FAFCF9] border-[#DCE7EE] hover:border-[#94B8CE]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleOpenStory(story.id)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#FEF9E6] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0369A1]"
                  aria-label={`Open story: ${story.title}`}
                >
                  {!hasImageError ? (
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImageErrors((prev) => ({ ...prev, [story.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${story.fallbackBg} p-6 text-center`}
                    >
                      <BookOpen className="w-12 h-12 text-[#0369A1] mb-2" aria-hidden="true" />
                      <span className="font-display text-lg font-semibold text-[#182935]">
                        {story.title}
                      </span>
                    </div>
                  )}
                </button>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <p className="text-xs font-bold text-[#475E6E] mb-1.5">
                    {story.moral}
                    <span aria-hidden="true" className="mx-1.5 text-[#94B8CE]">·</span>
                    {story.readTime}
                    <span aria-hidden="true" className="mx-1.5 text-[#94B8CE]">·</span>
                    {story.ageRange}
                  </p>

                  <h3 className="font-display text-2xl font-bold text-[#182935] mb-2">
                    {story.title}
                  </h3>

                  <p className="text-base text-[#3F5666] leading-relaxed mb-5 flex-1">
                    {story.summary}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleListen(story)}
                      aria-pressed={isSpeaking}
                      className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2 rounded-2xl font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 ${
                        isSpeaking
                          ? 'bg-[#182935] text-white hover:bg-[#273E4F]'
                          : 'bg-[#0369A1] text-white hover:bg-[#075985]'
                      }`}
                    >
                      {isSpeaking ? (
                        <>
                          <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                          Stop Audio
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                          Listen
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenStory(story.id)}
                      className={`inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2 rounded-2xl font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 ${
                        isSelected
                          ? 'bg-white text-[#0369A1] border border-[#0369A1]'
                          : 'bg-white text-[#182935] border border-[#C6D6E2] hover:bg-[#EDF7FD]'
                      }`}
                    >
                      Read
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div
          ref={readerRef}
          className={`rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#DCE7EE] ${selectedStory.surfaceTint} animate-gentle-pop`}
          aria-live="polite"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-white border border-[#DCE7EE]">
                {!imageErrors[selectedStory.id] ? (
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${selectedStory.fallbackBg} p-6 text-center`}
                  >
                    <BookOpen className="w-14 h-14 text-[#0369A1] mb-2" aria-hidden="true" />
                    <span className="font-display text-xl font-semibold text-[#182935]">
                      {selectedStory.title}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm font-bold text-[#0369A1] mb-1">
                    Now Reading <span aria-hidden="true" className="mx-1.5 text-[#7B97AA]">·</span> {selectedStory.moral}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#182935]">
                    {selectedStory.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => handleListen(selectedStory)}
                  className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl font-display text-base font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 ${
                    speakingStoryId === selectedStory.id
                      ? 'bg-[#182935] text-white hover:bg-[#273E4F]'
                      : 'bg-[#F5B700] text-[#182935] hover:bg-[#E0A600]'
                  }`}
                >
                  {speakingStoryId === selectedStory.id ? (
                    <>
                      <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                      Stop Reading
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                      Listen to Story
                    </>
                  )}
                </button>
              </div>

              {speakingStoryId === selectedStory.id && (
                <p className="flex items-center gap-2 text-sm font-bold text-[#0369A1] mb-4">
                  <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Reading this story aloud...
                </p>
              )}

              {audioNotice && (
                <p
                  role="status"
                  className="flex items-start gap-2.5 rounded-2xl bg-white border border-[#F5B700] px-4 py-3 text-sm font-semibold text-[#182935] mb-5"
                >
                  <VolumeX className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{audioNotice}</span>
                </p>
              )}

              <div className="space-y-4 text-lg leading-[1.75] text-[#182935] mb-6">
                {selectedStory.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#C9D9E4]">
                <p className="font-display text-lg font-semibold text-[#15803D]">
                  Lesson: <span className="font-body font-bold text-[#182935]">{selectedStory.moralLine}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
