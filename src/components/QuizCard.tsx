import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import type { SessionQuestion } from '../data/questions';

interface QuizCardProps {
  question: SessionQuestion;
  currentIndex: number;
  totalCount: number;
  selectedChoice: string | null;
  isReviewMode: boolean;
  modeLabel: string;
  onSelectChoice: (choice: string) => void;
  onNext: () => void;
}

export function QuizCard({
  question,
  currentIndex,
  totalCount,
  selectedChoice,
  isReviewMode,
  modeLabel,
  onSelectChoice,
  onNext,
}: QuizCardProps) {
  const isAnswered = selectedChoice !== null;
  const isCorrect = isAnswered && selectedChoice === question.answer;
  const isLast = currentIndex + 1 === totalCount;

  const progressPercent = Math.round(
    ((currentIndex + (isAnswered ? 1 : 0)) / totalCount) * 100
  );

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
      {/* Metadata & Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-900 font-mono-tabular">
            問題 {currentIndex + 1} / {totalCount}
          </span>
          <span aria-hidden="true">·</span>
          <span>{isReviewMode ? 'ミスした問題の復習' : modeLabel}</span>
          {isAnswered && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-slate-700 font-medium">
                {question.subjectPattern
                  ? `${question.subjectPattern} / ${question.category}`
                  : question.category}
              </span>
            </>
          )}
        </div>

        <span className="text-xs text-slate-400 font-mono-tabular">
          {progressPercent}%
        </span>
      </div>

      {/* Subtle hairline progress bar */}
      <div
        className="mt-3 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="クイズの進捗"
      >
        <div
          className="h-full bg-blue-600 transition-transform duration-200 ease-out origin-left"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Prompt Sentence & Japanese Translation */}
      <div className="mt-7">
        <p className="text-xs font-medium text-slate-500 mb-2">
          空欄に入る適切な語を1つ選んでください
        </p>

        <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug tracking-tight">
          {question.beforeBlank}
          <span
            className={`inline-flex items-center justify-center min-w-[4.5rem] px-3 py-0.5 mx-1 rounded-lg border text-center align-baseline transition-colors ${
              !isAnswered
                ? 'bg-slate-50 border-slate-300 border-dashed text-slate-400'
                : isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-blue-50 border-blue-300 text-blue-800'
            }`}
          >
            {isAnswered ? question.answer : '____'}
          </span>
          {question.afterBlank}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
          {question.ja}
        </p>
      </div>

      {/* 4 Choice Buttons */}
      <div
        className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3"
        role="group"
        aria-label="選択肢"
      >
        {question.choices.map((choice, idx) => {
          const isSelected = selectedChoice === choice;
          const isAnswerOption = choice === question.answer;

          let buttonStyle =
            'bg-white border-slate-200 text-slate-900 hover:border-blue-400 hover:bg-blue-50/40';
          let keyBadgeStyle = 'text-slate-400 border-slate-200 bg-slate-50';

          if (isAnswered) {
            if (isAnswerOption) {
              buttonStyle =
                'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
              keyBadgeStyle =
                'text-emerald-700 border-emerald-300 bg-emerald-100';
            } else if (isSelected && !isAnswerOption) {
              buttonStyle = 'bg-rose-50 border-rose-400 text-rose-900';
              keyBadgeStyle = 'text-rose-700 border-rose-300 bg-rose-100';
            } else {
              buttonStyle =
                'bg-slate-50/70 border-slate-200 text-slate-400 opacity-75';
              keyBadgeStyle = 'text-slate-300 border-slate-200 bg-white';
            }
          }

          return (
            <button
              key={choice}
              type="button"
              disabled={isAnswered}
              onClick={() => onSelectChoice(choice)}
              className={`group flex items-center justify-between gap-3 w-full min-h-[52px] px-4 py-3 text-left text-base font-medium border rounded-lg transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isAnswered ? 'cursor-default' : 'cursor-pointer'
              } ${buttonStyle}`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 text-xs font-mono-tabular font-medium border rounded ${keyBadgeStyle}`}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <span className="text-lg">{choice}</span>
              </span>

              {isAnswered && isAnswerOption && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>正解</span>
                </span>
              )}

              {isAnswered && isSelected && !isAnswerOption && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 whitespace-nowrap shrink-0">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>あなたの回答</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Immediate Feedback & Explanation */}
      {isAnswered && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 p-5 rounded-xl border ${
            isCorrect
              ? 'bg-emerald-50/70 border-emerald-200'
              : 'bg-rose-50/70 border-rose-200'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-base font-bold text-emerald-900">
                      正解！
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle
                      className="w-5 h-5 text-rose-700 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-base font-bold text-rose-900">
                      不正解（正解は「{question.answer}」）
                    </span>
                  </>
                )}
              </div>

              <p className="mt-2 text-sm sm:text-base text-slate-800 leading-relaxed">
                {question.explanation}
              </p>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>{isLast ? '結果を見る' : '次の問題へ'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
