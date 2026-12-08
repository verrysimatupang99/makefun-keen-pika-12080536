type Scene = {
  action: string;
  camera: string;
  glow: number;
};

export const SCENES: Scene[] = [
  { action: 'street:shelters under fish crate', camera: 'wide push', glow: 10 },
  { action: 'follows glow mirrored in cobbles', camera: 'low track', glow: 25 },
  { action: 'gust:flame dies,paws shield orb', camera: 'CU', glow: 0 },
  { action: 'wick catches,halo gilds rain', camera: 'macro', glow: 70 },
  { action: 'lantern leads him home', camera: 'crane', glow: 100 },
];

export function formatScenes(scenes: Scene[]): string {
  const slots = scenes
    .map((scene, index) => `${index + 1} ${scene.action}|${scene.camera}|${scene.glow}`)
    .join(';');
  return `SCENES action|cam|glow%:${slots}.`;
}
