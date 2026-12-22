import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  CircleAlert,
  RotateCcw,
  Star,
  Sun,
} from 'lucide-react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/content';

function QuestionVisual({ visualType }: { visualType: QuizQuestion['visualType'] }) {
  if (visualType === 'stars') {
    return (
      <div
        className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 py-5 px-4 rounded-2xl bg-[#EDF7FD] border border-[#DCE7EE] mb-6"
        aria-label="Six bright yellow stars to count"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="flex flex-col items-center">
            <Star
              className="w-10 h-10 sm:w-12 sm:h-12 text-[#D99B00] fill-[#F5B700]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    );
  }

  if (visualType === 'paint-mix') {
    return (
      <div className="flex items-center justify-center gap-4 sm:gap-6 py-5 px-4 rounded-2xl bg-[#FAFCF9] border border-[#DCE7EE] mb-6">
        <div className="flex flex-col items-center gap-1.5">
          <span
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0284C7] border-2 border-white shadow-sm"
            aria-hidden="true"
          />
          <span className="text-sm font-bold text-[#182935]">Blue</span>
        </div>
        <span className="font-display text-3xl font-bold text-[#475E6E]" aria-hidden="true">
          +
        </span>
        <div className="flex flex-col items-center gap-1.5">
          <span
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F5B700] border-2 border-white shadow-sm"
            aria-hidden="true"
          />
          <span className="text-sm font-bold text-[#182935]">Yellow</span>
        </div>
        <span className="font-display text-3xl font-bold text-[#475E6E]" aria-hidden="true">
          =
        </span>
        <div className="flex flex-col items-center gap-1.5">
          <span
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#EDF7FD] border-2 border-dashed border-[#7B97AA] flex items-center justify-center font-display text-2xl font-bold text-[#0369A1]"
            aria-hidden="true"
          >
            ?
          </span>
          <span className="text-sm font-bold text-[#475E6E]">Mystery</span>
        </div>
      </div>
    );
  }

  if (visualType === 'sun') {
    return (
      <div className="flex items-center justify-center py-5 px-4 rounded-2xl bg-[#FEF9E6] border border-[#F5E1A4] mb-6">
        <div className="flex items-center gap-4">
          <Sun className="w-14 h-14 text-[#D99B00] fill-[#FFE27A]" aria-hidden="true" />
          <p className="font-display text-xl font-semibold text-[#182935]">
            Daytime Sky Clue
          </p>
        </div>
      </div>
    );
  }

  if (visualType === 'elephant' || visualType === 'rabbit') {
    return null;
  }

  return null;
}

export default function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === currentQuestion.correctOptionId;

  function handleSelectOption(optionId: string) {
    if (hasAnswered) {
      return;
    }
    setSelectedOptionId(optionId);
    if (optionId === currentQuestion.correctOptionId) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIndex + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setScore(0);
    setFinished(false);
  }

  function getResultMessage() {
    if (score === QUIZ_QUESTIONS.length) {
      return 'Amazing work! You answered every single question right!';
    }
    if (score >= 3) {
      return 'Wonderful job! You know so many cool things about the world.';
    }
    return 'Great try, explorer! Playing again helps our brains remember even better.';
  }

  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100);

  return (
    <section id="quiz" className="py-14 sm:py-20 bg-[#FEF9E6] border-t border-[#ECE2B8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-bold text-[#9A6B00] mb-2">
              Play &amp; Learn <span aria-hidden="true" className="mx-1.5 text-[#C7A757]">·</span> 5 Fun Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#182935]">
              Friendly Explorer Quiz
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-2 self-start sm:self-auto bg-white border border-[#E6D69C] rounded-2xl px-4 py-2.5"
            aria-live="polite"
          >
            <Star className="w-5 h-5 text-[#D99B00] fill-[#F5B700] shrink-0" aria-hidden="true" />
            <span className="font-display text-lg font-bold text-[#182935] tabular-nums whitespace-nowrap">
              Score: {score} / {QUIZ_QUESTIONS.length}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-[#E6D69C] p-6 sm:p-8 lg:p-10">
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm font-bold text-[#475E6E] mb-2">
              <span>
                {finished
                  ? 'All done!'
                  : `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`}
              </span>
              {!finished && <span>{currentQuestion.topic}</span>}
            </div>
            <div className="w-full h-3 rounded-full bg-[#EDF2F5] overflow-hidden" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="h-full bg-[#15803D] rounded-full transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
          </div>

          {!finished ? (
            <div key={currentQuestion.id} className="animate-gentle-pop">
              <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#182935] leading-snug mb-6">
                {currentQuestion.question}
              </h3>

              <QuestionVisual visualType={currentQuestion.visualType} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                {currentQuestion.options.map((option) => {
                  const isChosen = option.id === selectedOptionId;
                  const isOptionCorrect = option.id === currentQuestion.correctOptionId;

                  let buttonClasses =
                    'bg-[#FAFCF9] text-[#182935] border-[#C9D9E4] hover:bg-[#EDF7FD] hover:border-[#0369A1]';

                  if (hasAnswered) {
                    if (isOptionCorrect) {
                      buttonClasses = 'bg-[#ECF9F2] text-[#14532D] border-[#15803D]';
                    } else if (isChosen) {
                      buttonClasses = 'bg-[#FEF2F2] text-[#7F1D1D] border-[#DC2626]';
                    } else {
                      buttonClasses = 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]';
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(option.id)}
                      className={`min-h-[60px] px-5 py-3 rounded-2xl border-2 font-display text-lg font-semibold flex items-center justify-between gap-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2 disabled:cursor-default ${buttonClasses}`}
                    >
                      <span>{option.label}</span>
                      {hasAnswered && isOptionCorrect && (
                        <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0" aria-hidden="true" />
                      )}
                      {hasAnswered && isChosen && !isOptionCorrect && (
                        <CircleAlert className="w-6 h-6 text-[#DC2626] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-gentle-pop ${
                    isCorrect
                      ? 'bg-[#ECF9F2] border-[#86EFAC]'
                      : 'bg-[#EDF7FD] border-[#BAE6FD]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <Star className="w-6 h-6 text-[#0369A1] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <p className="font-display text-lg font-bold text-[#182935]">
                        {isCorrect ? 'Great job!' : 'Good try!'}
                      </p>
                      <p className="text-base text-[#334B5B] leading-relaxed">
                        {isCorrect ? currentQuestion.successMessage : currentQuestion.retryTip}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#0369A1] hover:bg-[#075985] text-white font-display text-base font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2"
                  >
                    {currentIndex + 1 >= QUIZ_QUESTIONS.length ? 'See Score' : 'Next Question'}
                    <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 sm:py-8 animate-gentle-pop">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#FEF9E6] border-2 border-[#F5B700] mb-5">
                <Award className="w-10 h-10 text-[#D99B00]" aria-hidden="true" />
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#182935] mb-2 tabular-nums">
                You scored {score} out of {QUIZ_QUESTIONS.length}!
              </h3>

              <p className="text-lg text-[#3F5666] max-w-lg mx-auto mb-8 leading-relaxed">
                {getResultMessage()}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-2xl bg-[#F5B700] hover:bg-[#E0A600] text-[#182935] font-display text-lg font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#182935] focus-visible:ring-offset-2"
                >
                  <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Play Again
                </button>

                <a
                  href="#coloring"
                  className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white font-display text-lg font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
                >
                  Try Coloring
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
