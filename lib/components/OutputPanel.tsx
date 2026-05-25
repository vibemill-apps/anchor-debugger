"use client";

import { Anchor } from "@/lib/types";
import { useState, useCallback } from "react";

interface OutputPanelProps {
  anchor: Anchor;
  depth: number;
}

export default function OutputPanel({ anchor, depth }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const data = {
      anchor: {
        position: anchor.position,
        normal: anchor.normal,
      },
      depthCalibration: depth,
    };
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [anchor, depth]);

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-cyan-300">Output Parameters</h3>
      <div className="bg-slate-800 p-3 rounded text-sm">
        <div className="mb-2">
          <span className="text-slate-400">Anchor Position: </span>
          <span className="text-slate-200">
            ({anchor.position.x.toFixed(2)}, {anchor.position.y.toFixed(2)}, {anchor.position.z.toFixed(2)})
          </span>
        </div>
        <div className="mb-2">
          <span className="text-slate-400">Plane Normal: </span>
          <span className="text-slate-200">
            ({anchor.normal.x.toFixed(2)}, {anchor.normal.y.toFixed(2)}, {anchor.normal.z.toFixed(2)})
          </span>
        </div>
        <div>
          <span className="text-slate-400">Depth Calib: </span>
          <span className="text-slate-200">{depth.toFixed(2)}</span>
        </div>
      </div>
      <button
        onClick={handleCopy}
        className="bg-cyan-700 hover:bg-cyan-600 text-white py-2 px-4 rounded transition flex items-center justify-center gap-2"
      >
        {copied ? (
          <>
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            Copied!
          </>
        ) : (
          <>
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            Copy Parameters
          </>
        )}
      </button>
    </div>
  );
}
