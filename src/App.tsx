import { useCallback, useEffect, useState } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { QuizCard } from './components/QuizCard';
import { ResultSummary, type AnsweredRecord } from './components/ResultSummary';
import { RuleTablePanel } from './components/RuleTablePanel';
import {
  QUIZ_MODES,
  generateRandomQuiz,
  prepareSessionQuestion,
  type QuizMode,
  type SessionQuestion,
} from './data/questions';

type ViewPhase = 'quiz' | 'result';

export default function App() {
  const [quizMode, setQuizMode] = useState<QuizMode>('random');
  const [questions, setQuestions] = useState<SessionQuestion[]>(() =>
    generateRandomQuiz('random', 10)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [records, setRecords] = useState<AnsweredRecord[]>([]);
  const [phase, setPhase] = useState<ViewPhase>('quiz');
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [isRuleTableOpen, setIsRuleTableOpen] = useState(false);

  const currentQuestion = questions[currentIndex] ?? null;
  const correctSoFar = records.filter((r) => r.isCorrect).length;
  const activeModeLabel =
    QUIZ_MODES.find((m) => m.id === quizMode)?.label ?? 'ランダム';

  const handleSelectChoice = useCallback(
    (choice: string) => {
      if (!currentQuestion || selectedChoice !== null) return;
      const isCorrect = choice === currentQuestion.answer;
      setSelectedChoice(choice);
      setRecords((prev) => [
        ...prev,
        {
          question: currentQuestion,
          selectedChoice: choice,
          isCorrect,
        },
      ]);
    },
    [currentQuestion, selectedChoice]
  );

  const handleNext = useCallback(() => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedChoice(null);
    } else {
      setPhase('result');
    }
  }, [currentIndex, questions.length]);

  const handleStartNewQuiz = useCallback(
    (modeOverride?: QuizMode) => {
      const targetMode = modeOverride ?? quizMode;
      setQuestions(generateRandomQuiz(targetMode, 10));
      setCurrentIndex(0);
      setSelectedChoice(null);
      setRecords([]);
      setIsReviewMode(false);
      setPhase('quiz');
    },
    [quizMode]
  );

  const handleSelectMode = useCallback(
    (nextMode: QuizMode) => {
      setQuizMode(nextMode);
      handleStartNewQuiz(nextMode);
    },
    [handleStartNewQuiz]
  );

  const handleRetryMistakes = useCallback(() => {
    const missed = records
      .filter((r) => !r.isCorrect)
      .map((r) => prepareSessionQuestion(r.question));

    if (missed.length === 0) return;

    setQuestions(missed);
    setCurrentIndex(0);
    setSelectedChoice(null);
    setRecords([]);
    setIsReviewMode(true);
    setPhase('quiz');
  }, [records]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'quiz' || !currentQuestion) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (selectedChoice === null) {
        const keyIndex = ['1', '2', '3', '4'].indexOf(e.key);
        if (keyIndex !== -1 && currentQuestion.choices[keyIndex]) {
          e.preventDefault();
          handleSelectChoice(currentQuestion.choices[keyIndex]);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentQuestion, selectedChoice, handleSelectChoice, handleNext]);

  const highlightForTable =
    phase === 'quiz' && selectedChoice !== null ? currentQuestion : null;

  const orderedModes = [
    QUIZ_MODES.find((m) => m.id === 'be-present')!,
    QUIZ_MODES.find((m) => m.id === 'be-past')!,
    QUIZ_MODES.find((m) => m.id === 'have-has')!,
    QUIZ_MODES.find((m) => m.id === 'do-does')!,
    QUIZ_MODES.find((m) => m.id === 'random')!,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar: 3-zone clean layout */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleStartNewQuiz();
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-600 transition-colors"
          >
            英語動詞クイズ
          </a>

          <div className="hidden sm:flex items-center gap-6 text-sm text-slate-600">
            <span className="whitespace-nowrap shrink-0 font-mono-tabular">
              {phase === 'quiz'
                ? `進行: ${currentIndex + 1} / ${questions.length}`
                : `結果: ${correctSoFar} / ${records.length} 正解`}
            </span>
            <button
              type="button"
              onClick={() => handleStartNewQuiz()}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>新しい10問</span>
            </button>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              aria-expanded={isRuleTableOpen}
              onClick={() => setIsRuleTableOpen((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isRuleTableOpen
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>
                {isRuleTableOpen ? 'ルール表を閉じる' : 'ルール表を見る'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 w-full px-4 sm:px-6 py-6 sm:py-9">
        {/* Out-of-header Mode Selector Bar */}
        <div
          className={`mx-auto mb-6 ${
            isRuleTableOpen ? 'max-w-7xl' : 'max-w-3xl'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
              出題範囲を選択
            </span>
            <div
              role="group"
              aria-label="出題範囲"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg"
            >
              {orderedModes.map((mode) => {
                const isActive = quizMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectMode(mode.id)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className={`mx-auto transition-all ${
            isRuleTableOpen
              ? 'max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
              : 'max-w-3xl'
          }`}
        >
          {/* Mobile / Tablet Rule Table appears above the question when toggled */}
          {isRuleTableOpen && (
            <div className="lg:hidden">
              <RuleTablePanel
                onClose={() => setIsRuleTableOpen(false)}
                highlightQuestion={highlightForTable}
              />
            </div>
          )}

          {/* Primary Quiz or Result Stage */}
          <div className={isRuleTableOpen ? 'lg:col-span-6' : ''}>
            {phase === 'quiz' && currentQuestion ? (
              <QuizCard
                question={currentQuestion}
                currentIndex={currentIndex}
                totalCount={questions.length}
                selectedChoice={selectedChoice}
                isReviewMode={isReviewMode}
                modeLabel={activeModeLabel}
                onSelectChoice={handleSelectChoice}
                onNext={handleNext}
              />
            ) : (
              <ResultSummary
                records={records}
                isReviewMode={isReviewMode}
                modeLabel={activeModeLabel}
                onRetryMistakes={handleRetryMistakes}
                onStartNewQuiz={() => handleStartNewQuiz()}
              />
            )}

            {/* Mobile quick reset link */}
            <div className="mt-4 flex sm:hidden items-center justify-between text-xs text-slate-500 px-1">
              <span className="font-mono-tabular">
                {phase === 'quiz'
                  ? `正解数: ${correctSoFar} 問`
                  : `正答率: ${
                      records.length > 0
                        ? Math.round((correctSoFar / records.length) * 100)
                        : 0
                    }%`}
              </span>
              <button
                type="button"
                onClick={() => handleStartNewQuiz()}
                className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>新しい10問でやり直す</span>
              </button>
            </div>
          </div>

          {/* Desktop Side-by-Side Rule Table Panel */}
          {isRuleTableOpen && (
            <aside className="hidden lg:block lg:col-span-6 lg:sticky lg:top-24">
              <RuleTablePanel
                onClose={() => setIsRuleTableOpen(false)}
                highlightQuestion={highlightForTable}
              />
            </aside>
          )}
        </div>
      </main>
    </div>
  );
}
