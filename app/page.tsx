"use client";

import { useState, useCallback } from "react";
import { defaultPointCloud, defaultAnchor } from "@/lib/data";
import { Anchor, Point3D } from "@/lib/types";
import Header from "@/lib/components/Header";
import Controls from "@/lib/components/Controls";
import CanvasViewer from "@/lib/components/CanvasViewer";
import OutputPanel from "@/lib/components/OutputPanel";
import { transformPointCloud } from "@/lib/utils";

export default function Home() {
  const [pointCloud, setPointCloud] = useState<Point3D[]>(defaultPointCloud);
  const [anchor, setAnchor] = useState<Anchor>(defaultAnchor);
  const [depthCalibration, setDepthCalibration] = useState(1.0);

  const transformedCloud = useCallback(
    () => transformPointCloud(pointCloud, anchor, depthCalibration),
    [pointCloud, anchor, depthCalibration]
  );

  const handleAnchorChange = (updated: Anchor) => setAnchor(updated);
  const handleDepthChange = (val: number) => setDepthCalibration(val);
  const handleLoadExample = () => {
    setPointCloud(defaultPointCloud);
    setAnchor(defaultAnchor);
    setDepthCalibration(1.0);
  };

  return (
    <div className="min-h-screen bg-slate-1050 text-slate-100 font-mono flex flex-col items-center p-4">
      <Header />
      <div className="w-full max-w-6xl flex flex-col gap-4">
        <Controls
          anchor={anchor}
          depth={depthCalibration}
          onAnchorChange={handleAnchorChange}
          onDepthChange={handleDepthChange}
          onLoadExample={handleLoadExample}
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-slate-900 rounded-lg border border-slate-700 p-2">
            <CanvasViewer pointCloud={transformedCloud()} />
          </div>
          <div className="bg-slate-900 rounded-lg border border-slate-700 p-4">
            <OutputPanel anchor={anchor} depth={depthCalibration} />
          </div>
        </div>
      </div>
    </div>
  );
}
// fix later
// works
// hmm
