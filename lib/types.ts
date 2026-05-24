export interface Point3D {
  x: number;
  y: number;
  z: number;
  intensity?: number;
}

export interface Anchor {
  position: Point3D;
  normal: Point3D; // plane normal
}
