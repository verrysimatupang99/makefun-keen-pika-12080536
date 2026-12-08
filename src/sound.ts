export const SOUND_BED = {
  durationSeconds: 25,
  ambience: 'asphalt rain -22dB(+4 S3)',
  hum: 'hum 110+220Hz tracks glow,-30 unlit/-18 lit',
  music: 'felt piano Am 62bpm enters S4',
  voice: 'no speech;1 close soft mew S5',
  master: '-14LUFS',
};

export const SOUND_LINE = `SOUND=${SOUND_BED.durationSeconds}s bed under all cuts:${SOUND_BED.ambience};${SOUND_BED.hum};${SOUND_BED.music};${SOUND_BED.voice};${SOUND_BED.master}.`;
