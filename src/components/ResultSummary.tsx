import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import type { SessionQuestion } from '../data/questions';

export interface AnsweredRecord {
  question: SessionQuestion;
  selectedChoice: string;
  isCorrect: boolean;
}

interface ResultSummaryProps {
  records: AnsweredRecord[];
  isReviewMode: boolean;
  modeLabel: string;
  onRetryMistakes: () => void;
  onStartNewQuiz: () => void;
}

export function ResultSummary({
  records,
  isReviewMode,
  modeLabel,
  onRetryMistakes,
  onStartNewQuiz,
}: ResultSummaryProps) {
  const totalCount = records.length;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const wrongRecords = records.filter((r) => !r.isCorrect);
  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;

  return (
    <section className="space-y-6">
      {/* Score Overview */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {isReviewMode
                ? `復習セッション完了 · ${modeLabel}`
                : `クイズ完了 · ${modeLabel}（全${totalCount}問）`}
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900">
              {wrongRecords.length === 0
                ? '全問正解です！'
                : `${totalCount}問中 ${correctCount}問正解`}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {wrongRecords.length === 0
                ? '主語と動詞の組み合わせをしっかりマスターできています。'
                : `間違えた ${wrongRecords.length}問 を復習して、ルールを定着させましょう。`}
            </p>
          </div>

          <div className="flex items-baseline gap-4 md:text-right shrink-0">
            <div>
              <div className="text-xs text-slate-500">正答数</div>
              <div className="text-3xl font-bold text-slate-900 font-mono-tabular">
                {correctCount}
                <span className="text-lg font-normal text-slate-400">
                  {' '}
                  / {totalCount}
                </span>
              </div>
            </div>
            <div className="h-10 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <div className="text-xs text-slate-500">正答率</div>
              <div className="text-3xl font-bold text-blue-600 font-mono-tabular">
                {accuracy}%
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-7 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
          {wrongRecords.length > 0 && (
            <button
              type="button"
              onClick={onRetryMistakes}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>ミスした問題だけ復習（{wrongRecords.length}問）</span>
            </button>
          )}

          <button
            type="button"
            onClick={onStartNewQuiz}
            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              wrongRecords.length === 0
                ? 'text-white bg-blue-600 hover:bg-blue-700'
                : 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>新しい10問に挑戦</span>
          </button>
        </div>
      </div>

      {/* Question-by-question breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h2 className="text-base font-semibold text-slate-900 pb-4 border-b border-slate-100">
          回答の振り返り
        </h2>

        <ul className="divide-y divide-slate-100">
          {records.map((record, index) => (
            <li key={record.question.id} className="py-4 first:pt-4 last:pb-0">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-medium text-slate-600">
                      Q{index + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {record.question.subjectPattern
                        ? `${record.question.subjectPattern} / ${record.question.category}`
                        : record.question.category}
                    </span>
                  </div>

                  <p className="text-base font-semibold text-slate-900">
                    {record.question.beforeBlank}
                    <span className="underline decoration-blue-400 decoration-2 underline-offset-4 font-bold text-blue-700">
                      {record.question.answer}
                    </span>
                    {record.question.afterBlank}
                  </p>

                  <p className="text-sm text-slate-600">{record.question.ja}</p>

                  <p className="text-xs sm:text-sm text-slate-700 pt-0.5">
                    {record.question.explanation}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  {record.isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>正解</span>
                    </span>
                  ) : (
                    <div className="space-y-0.5">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 whitespace-nowrap">
                        <XCircle className="w-4 h-4" aria-hidden="true" />
                        <span>不正解</span>
                      </span>
                      <div className="text-xs text-slate-500">
                        選択: {record.selectedChoice}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
