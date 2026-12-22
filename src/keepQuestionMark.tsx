import React from "react";

export function keepQuestionMark(text: string): string {
  return text.replace(/[ \u202F](?=\?)/g, "\u00A0");
}

export function QuestionText({ text }: { text: string }): React.ReactNode {
  const fixed = keepQuestionMark(text);
  const parts = fixed.split(/(\S+\u00A0\?)/g);
  if (parts.length === 1) return fixed;
  return parts.map((part, index) =>
    /\S+\u00A0\?$/.test(part) ? (
      <span key={index} className="keep-question-mark">
        {part}
      </span>
    ) : (
      part
    )
  );
}
