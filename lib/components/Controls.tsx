"use client";

import { Anchor } from "@/lib/types";

interface ControlsProps {
  anchor: Anchor;
  depth: number;
  onAnchorChange: (anchor: Anchor) => void;
  onDepthChange: (depth: number) => void;
  onLoadExample: () => void;
}

export default function Controls({
  anchor,
  depth,
  onAnchorChange,
  onDepthChange,
  onLoadExample,
}: ControlsProps) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 flex flex-wrap gap-4 items-end">
      <div className="flex flex-col">
        <label className="text-xs text-slate-400 mb-1">Anchor Offset X</label>
        <input
          type="number"
          value={anchor.position.x}
          onChange={(e) =>
            onAnchorChange({
              ...anchor,
              position: { ...anchor.position, x: parseFloat(e.target.value) || 0 },
            })
          }
          className="w-20 bg-slate-800 text-slate-100 rounded px-2 py-1 border border-slate-600"
        />
      </div>
      <div className="flex flex-col">
        <label className="text-xs text-slate-400 mb-1">Y</label>
        <input
          type="number"
          value={anchor.position.y}
          onChange={(e) =>
            onAnchorChange({
              ...anchor,
              position: { ...anchor.position, y: parseFloat(e.target.value) || 0 },
            })
          }
          className="w-20 bg-slate-800 text-slate-100 rounded px-2 py-1 border border-slate-600"
        />
      </div>
      <div className="flex flex-col">
        <label className="text-xs text-slate-400 mb-1">Z</label>
        <input
          type="number"
          value={anchor.position.z}
          onChange={(e) =>
            onAnchorChange({
              ...anchor,
              position: { ...anchor.position, z: parseFloat(e.target.value) || 0 },
            })
          }
          className="w-20 bg-slate-800 text-slate-100 rounded px-2 py-1 border border-slate-600"
        />
      </div>

      <div className="border-l border-slate-600 pl-4">
        <label className="text-xs text-slate-400 mb-1">Plane Normal (nx, ny, nz)</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={anchor.normal.x}
            onChange={(e) =>
              onAnchorChange({
                ...anchor,
                normal: { ...anchor.normal, x: parseFloat(e.target.value) || 0 },
              })
            }
            className="w-16 bg-slate-800 text-slate-100 rounded px-2 py-1 border border-slate-600"
            placeholder="nx"
          />
          <input
            type="number"
            value={anchor.normal.y}
            onChange={(e) =>
              onAnchorChange({
                ...anchor,
                normal: { ...anchor.normal, y: parseFloat(e.target.value) || 0 },
              })
            }
            className="w-16 bg-slate-800 text-slate-100 rounded px-2 py-1 border border-slate-600"
            placeholder="ny"
          />
          <input
            type="number"
            value={anchor.normal.z}
            onChange={(e) =>
              onAnchorChange({
                ...anchor,
                normal: { ...anchor.normal, z: parseFloat(e.target.value) || 0 },
              })
            }
            className="w-16 bg-slate-800 text-slate-100 rounded px-2 py-1 border border-slate-600"
            placeholder="nz"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <label className="text-xs text-slate-400 mb-1">Depth Calibration</label>
        <input
          type="range"
          min={0.5}
          max={2}
          step={0.01}
          value={depth}
          onChange={(e) => onDepthChange(parseFloat(e.target.value))}
          className="w-32"
        />
        <span className="text-xs text-slate-300 mt-1">{depth.toFixed(2)}</span>
      </div>

      <button
        onClick={onLoadExample}
        className="bg-cyan-700 hover:bg-cyan-600 text-white text-sm px-3 py-1 rounded transition"
      >
        Load Example
      </button>
    </div>
  );
}
