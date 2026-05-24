import { Point3D, Anchor } from "./types";

// Rotate a point by a quaternion (simplified: rotate around Y axis for normal vector)
function rotateAroundY(point: Point3D, angle: number): Point3D {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: point.x * cos + point.z * sin,
    y: point.y,
    z: -point.x * sin + point.z * cos,
  };
}

// Transform point cloud based on anchor offset, normal rotation, and depth calibration
export function transformPointCloud(
  cloud: Point3D[],
  anchor: Anchor,
  depthScale: number
): Point3D[] {
  // 1. Apply depth calibration (scale z)
  const scaled = cloud.map(p => ({
    ...p,
    z: p.z * depthScale,
  }));

  // 2. Rotate points by the angle between default normal (0,1,0) and anchor normal
  const defaultNormal = { x: 0, y: 1, z: 0 };
  const targetNormal = anchor.normal;
  // Compute rotation angle around Y axis
  const dot = defaultNormal.y * targetNormal.y + defaultNormal.z * targetNormal.z; // simplified: ignore x rotation for now
  const angle = Math.acos(dot);
  // Determine sign
  const crossY = defaultNormal.y * targetNormal.z - defaultNormal.z * targetNormal.y;
  const signedAngle = crossY >= 0 ? angle : -angle;
  const rotated = scaled.map(p => rotateAroundY(p, signedAngle));

  // 3. Translate by anchor offset
  return rotated.map(p => ({
    x: p.x + anchor.position.x,
    y: p.y + anchor.position.y,
    z: p.z + anchor.position.z,
  }));
}
