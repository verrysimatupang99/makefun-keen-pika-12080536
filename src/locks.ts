export const MILO_LOCK =
  'MILO=wet orange #E07B2A tabby,body=1.5 heads,cream muzzle/chest/paws,amber eyes,left-ear nick,red collar,ringed tail,3 brow+4 flank stripes';

export const LANTERN_LOCK =
  'LANTERN=rice-paper orb,bamboo ribs,red tassel,2700K core';

export const VISUAL_LOCK =
  'LOOK=painterly 3D,sky#17263A,amber#F2A34A,backlit rain';

export const LOCK_LINE = `LOCK verbatim every scene:"${MILO_LOCK};${LANTERN_LOCK};${VISUAL_LOCK}".`;

export const PROMPT_LINE =
  'PROMPT=[LOCK]+action+cam+glow%;NEG=text,extra limbs,morph.';
