export const MILO_LOCK =
  'Milo,wet orange tabby,head:body=1:2.5,cream muzzle/chest/paws,amber eyes,left ear nick,red collar,3brow/4flank stripes';

export const LANTERN_LOCK =
  'rice-paper orb-lantern,bamboo ribs,2700K core';

export const VISUAL_LOCK =
  'painterly 3D,indigo/amber,left-backlit rain';

export const LOCK_LINE = `LOCK verbatim every scene:"${MILO_LOCK};${LANTERN_LOCK};${VISUAL_LOCK}"`;

export const PROMPT_LINE =
  'PROMPT=LOCK+action+cam+rain+glow%;NEG=redesign,extra limbs,morph,flicker,text';
