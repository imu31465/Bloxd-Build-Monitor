export const id = 126;
export const ids = [126];
export const modules = {
  42471: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      FORMER_BLOCK_IMAGE_NAMES: () => eJ.e,
      textureAnimationData: () => sJ.A,
      textureNameToIndex: () => sJ.B
    });
    var eJ = cJ(40308),
      sJ = cJ(5835)
  },
  5932: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(5875);
    const sJ = "Air",
      nJ = Object.freeze(new eJ.f(sJ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40308: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => eJ,
      g: () => sJ
    });
    const eJ = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((JJ => [JJ, `${JJ}_block`])));

    function sJ(JJ) {
      var ZJ;
      return null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : JJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);