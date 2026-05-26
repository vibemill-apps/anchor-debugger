import { Point3D, Anchor } from "./types";

// Simulated point cloud around a spatial anchor
export const defaultPointCloud: Point3D[] = [
  { x: -0.5, y: 0.2, z: 0.3 },
  { x: 0.3, y: -0.1, z: -0.2 },
  { x: 0.1, y: 0.5, z: 0.0 },
  { x: -0.2, y: -0.3, z: -0.4 },
  { x: 0.4, y: 0.1, z: 0.2 },
  { x: -0.3, y: -0.2, z: 0.5 },
  { x: 0.0, y: 0.4, z: -0.3 },
  { x: 0.2, y: -0.4, z: 0.1 },
  { x: -0.1, y: -0.5, z: -0.1 },
  { x: 0.5, y: 0.3, z: 0.4 },
  { x: -0.4, y: 0.0, z: -0.5 },
  { x: 0.3, y: -0.2, z: 0.0 },
  { x: -0.2, y: 0.1, z: 0.3 },
  { x: 0.1, y: -0.3, z: -0.2 },
  { x: -0.5, y: -0.4, z: 0.5 },
];

export const defaultAnchor: Anchor = {
  position: { x: 0, y: 0, z: 0 },
  normal: { x: 0, y: 1, z: 0 },
};
// works
// nudge
// not sure why
// hmm
// tweak
// not sure why
