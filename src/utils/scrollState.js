// Shared high-frequency mutable telemetry state for WebGL useFrame loops.
// Mutated directly by Lenis, scroll listeners, and pointer handlers without triggering React re-renders.
export const scrollState = {
  progress: 0,
  velocity: 0,
  smoothedVelocity: 0,
  mouseX: 0,
  mouseY: 0,
  rawMouseX: 0,
  rawMouseY: 0,
};
