export const SOUND_BED = {
  durationSeconds: 30,
  sampleRateKhz: 48,
  ambience: 'rain-22dB(+3S3,-4S6)',
  hum: 'hum110+220Hz=-30+.14*glow dB',
  music: 'piano Am A-C-E-G 62bpm S4+',
  voice: 'no speech,1 soft mew S6',
  master: '-14LUFS',
};

export const SOUND_LINE = `AUDIO single ${SOUND_BED.durationSeconds}s${SOUND_BED.sampleRateKhz}k bed:${SOUND_BED.ambience};${SOUND_BED.hum};${SOUND_BED.music};${SOUND_BED.voice};${SOUND_BED.master}`;
