export const cameraConfig = {
  home: { position: [0, 0, 9] as [number, number, number], fov: 46 },
  vessel: { position: [0, 1.2, 8.5] as [number, number, number], fov: 52 },
  planet: { position: [0, 0.4, 10] as [number, number, number], fov: 44 },
  damping: 0.035,
} as const;
