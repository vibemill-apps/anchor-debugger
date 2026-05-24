"use client";

import { useRef, useEffect, useState } from "react";
import { Point3D } from "@/lib/types";

interface CanvasViewerProps {
  pointCloud: Point3D[];
}

export default function CanvasViewer({ pointCloud }: CanvasViewerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredPoint, setHoveredPoint] = useState<Point3D | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 0.5;
    const step = 30;
    for (let x = 0; x <= canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Center of canvas
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    // Store point positions for hover detection
    const pointPositions: { px: number; py: number; point: Point3D }[] = [];

    // Draw points (top-down view: x horizontal, z vertical)
    pointCloud.forEach((point) => {
      // Scale factor
      const scale = 80;
      const px = cx + point.x * scale;
      const py = cy - point.z * scale; // invert y for screen

      pointPositions.push({ px, py, point });

      // Color based on distance from origin
      const dist = Math.sqrt(point.x ** 2 + point.y ** 2 + point.z ** 2);
      const normalized = Math.min(dist, 1);
      const r = Math.floor(0 + normalized * 255);
      const g = Math.floor(255 - normalized * 200);
      const b = Math.floor(255 - normalized * 100);
      ctx.fillStyle = `rgb(${r},${g},${b})`;

      // Radius based on intensity or fixed
      const radius = 3 + normalized * 2;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, 2 * Math.PI);
      ctx.fill();
    });

    // Draw axes
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 1;
    // X axis
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(canvas.width, cy);
    ctx.stroke();
    // Z axis
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, canvas.height);
    ctx.stroke();

    // Labels
    ctx.fillStyle = "#94a3b8";
    ctx.font = "10px monospace";
    ctx.fillText("+X", canvas.width - 15, cy - 5);
    ctx.fillText("+Z", cx + 5, 15);

    // Mouse move handler for hover
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const mouseX = (e.clientX - rect.left) * scaleX;
      const mouseY = (e.clientY - rect.top) * scaleY;

      const threshold = 8;
      let found: Point3D | null = null;
      for (const { px, py, point } of pointPositions) {
        const dx = mouseX - px;
        const dy = mouseY - py;
        if (Math.sqrt(dx * dx + dy * dy) < threshold) {
          found = point;
          break;
        }
      }
      setHoveredPoint(found);
      setTooltipPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setHoveredPoint(null);
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [pointCloud]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="w-full h-auto rounded"
      />
      {hoveredPoint && (
        <div
          className="absolute pointer-events-none bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-slate-200"
          style={{
            left: tooltipPos.x + 12,
            top: tooltipPos.y + 12,
          }}
        >
          <div>X: {hoveredPoint.x.toFixed(2)}</div>
          <div>Y: {hoveredPoint.y.toFixed(2)}</div>
          <div>Z: {hoveredPoint.z.toFixed(2)}</div>
          {hoveredPoint.intensity !== undefined && (
            <div>I: {hoveredPoint.intensity.toFixed(2)}</div>
          )}
        </div>
      )}
    </div>
  );
}
