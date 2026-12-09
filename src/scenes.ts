type Scene = {
  action: string;
  camera: string;
  glow: number;
};

export const SCENES: Scene[] = [
  { action: 'street,shelters under fish crate', camera: 'wide push', glow: 10 },
  { action: 'follows glow on cobbles', camera: 'low track', glow: 25 },
  { action: 'gust snuffs flame,paws cup orb', camera: 'CU', glow: 0 },
  { action: 'wick catches,halo gilds rain', camera: 'macro', glow: 70 },
  { action: 'carries lantern home', camera: 'side dolly', glow: 90 },
  { action: 'doorstep,curls in glow', camera: 'crane back', glow: 100 },
];

export function formatScenes(scenes: Scene[]): string {
  const slots = scenes
    .map((scene, index) => `${index + 1} ${scene.action}|${scene.camera}|${scene.glow}`)
    .join(';');
  return `SCENES LOCK+action|cam|glow%:${slots}`;
}
