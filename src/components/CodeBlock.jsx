import { useState } from "react";
import { cn } from "../styles/classNames";

export default function CodeBlock({ code, lang = "js" }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={cn("codeBlock")}>
      <div className={cn("codeBlockHeader")}>
        <span className={cn("codeBlockDot1")} />
        <span className={cn("codeBlockDot2")} />
        <span className={cn("codeBlockDot3")} />
        <span className={cn("codeBlockLang")}>{lang}</span>
        <button
          onClick={handleCopy}
          className="ml-3 text-sm font-mono text-gray-400 hover:text-cyan-300 transition-colors px-3 py-1 rounded border border-[#1e2d3d] hover:border-cyan-500/40"
        >
          {copied ? "✓ copied" : "copy"}
        </button>
      </div>
      <pre className={cn("codeBlockPre")}>{code}</pre>
    </div>
  );
}
