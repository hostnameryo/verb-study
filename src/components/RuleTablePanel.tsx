import { X } from 'lucide-react';
import {
  RULE_TABLE_HEADERS,
  RULE_TABLE_ROWS,
  type QuizQuestion,
  type RuleTableRow,
} from '../data/questions';

interface RuleTablePanelProps {
  onClose: () => void;
  highlightQuestion: QuizQuestion | null;
}

export function RuleTablePanel({
  onClose,
  highlightQuestion,
}: RuleTablePanelProps) {
  const activeSubject = highlightQuestion?.subjectPattern ?? null;
  const activeColumn = highlightQuestion?.ruleColumnKey ?? null;
  const isExceptionActive = activeColumn === 'exception';

  return (
    <section
      aria-label="主語と動詞のルール表"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            主語と動詞のルール表
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            主語の種類と時制・動詞の分類の対応一覧
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          aria-label="ルール表を閉じる"
        >
          <X className="w-4 h-4" aria-hidden="true" />
          <span>閉じる</span>
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[460px]">
          <thead>
            <tr className="border-b border-slate-200">
              {RULE_TABLE_HEADERS.map((header) => (
                <th
                  key={header.key}
                  scope="col"
                  className="py-2.5 px-3 text-xs font-semibold text-slate-700 whitespace-nowrap"
                >
                  {header.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {RULE_TABLE_ROWS.map((row) => {
              const isRowMatched = activeSubject === row.subject && !isExceptionActive;
              return (
                <tr
                  key={row.subject}
                  className={
                    isRowMatched
                      ? 'bg-blue-50/50 transition-colors'
                      : 'hover:bg-slate-50/70 transition-colors'
                  }
                >
                  {RULE_TABLE_HEADERS.map((col) => {
                    const cellValue = row[col.key as keyof RuleTableRow];
                    const isExactCell =
                      isRowMatched &&
                      col.key !== 'subject' &&
                      col.key === activeColumn;

                    return (
                      <td
                        key={col.key}
                        className={`py-3 px-3 whitespace-nowrap ${
                          col.key === 'subject'
                            ? 'text-slate-800 font-medium'
                            : 'text-slate-700'
                        } ${
                          isExactCell
                            ? 'bg-blue-600 text-white font-semibold rounded-md'
                            : ''
                        }`}
                      >
                        {cellValue}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div
        className={`mt-4 pt-4 border-t border-slate-100 text-sm leading-relaxed rounded-lg transition-colors ${
          isExceptionActive ? 'bg-blue-50/80 px-3 py-2.5 text-slate-900' : 'text-slate-700'
        }`}
      >
        <span className="font-semibold text-slate-900">例外的な形：</span>
        <span>
          仮定の話では、主語が <em className="italic font-medium">he</em> でも{' '}
          <strong className="font-semibold text-slate-900">If he were ...</strong>{' '}
          のように <em className="italic font-medium">were</em> を使うことがあるよ。
        </span>
      </div>
    </section>
  );
}
