import { useState } from "react";
import { cn } from "../styles/classNames";
import CodeBlock from "./CodeBlock";

export default function ChallengeItem({ num, question, answer, solution }) {
  const [open, setOpen] = useState(false);
  const code = answer || solution || "// No solution provided";
  return (
    <div className={cn("challengeItem")}>
      <div className={cn("challengeNum")}>{num}</div>
      <p className={cn("challengeQ")}>{question}</p>
      <button className={cn("challengeToggle")} onClick={() => setOpen((v) => !v)}>
        {open ? "▼ Hide Answer" : "▶ Show Answer"}
      </button>
      {open && (
        <div className="mt-4">
          <CodeBlock code={code} />
        </div>
      )}
    </div>
  );
}
