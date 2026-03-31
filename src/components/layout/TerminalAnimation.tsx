"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const codeLines = [
  { prompt: "~/zenlabs", command: "git checkout -b zendev/zenlabs" },
  { prompt: "~/zenlabs", command: "npm run zenlabs", output: ">> powered by zendev⚡" },
  { prompt: "", command: "", output: ">> engineering mindset installed ...." },
  { prompt: "", command: "", output: ">> Future Skills upscaling..." },
];

export function TerminalAnimation({ className }: { className?: string }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (visibleLines >= codeLines.length) {
      const timeout = setTimeout(() => {
        setVisibleLines(0);
        setCurrentText("");
        setIsTyping(true);
      }, 3000);
      return () => clearTimeout(timeout);
    }

    const currentLine = codeLines[visibleLines];
    const fullCommand = currentLine.command;

    if (currentText.length < fullCommand.length) {
      const timeout = setTimeout(() => {
        setCurrentText(fullCommand.slice(0, currentText.length + 1));
      }, 50 + Math.random() * 30);
      return () => clearTimeout(timeout);
    } else {
      setIsTyping(false);
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
        setCurrentText("");
        setIsTyping(true);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [visibleLines, currentText]);

  return (
    <div className={cn("rounded-lg border bg-[#1a1b26] text-sm font-mono overflow-hidden shadow-2xl", className)}>
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#24253a] border-b border-[#2a2b3d]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="text-[#565869] text-xs ml-2">terminal — zsh</span>
      </div>

      {/* Terminal content */}
      <div className="p-4 min-h-[280px] space-y-2">
        {codeLines.slice(0, visibleLines).map((line, i) => (
          <div key={i}>
            {(line.prompt || line.command) && (
              <div className="flex gap-2">
                {line.prompt && <span className="text-[#7aa2f7]">{line.prompt}</span>}
                {line.command && <span className="text-[#c0caf5]">$</span>}
                {line.command && <span className="text-[#a9b1d6]">{line.command}</span>}
              </div>
            )}
            {line.output && (
              <div className="text-[#9ece6a] pl-4 mt-1">{line.output}</div>
            )}
          </div>
        ))}

        {visibleLines < codeLines.length && (
          <div className="flex gap-2">
            <span className="text-[#7aa2f7]">{codeLines[visibleLines].prompt}</span>
            <span className="text-[#c0caf5]">$</span>
            <span className="text-[#a9b1d6]">{currentText}</span>
            {isTyping && (
              <span className="inline-block w-2 h-5 bg-[#c0caf5] animate-pulse" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
