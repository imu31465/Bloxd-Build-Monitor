export const id = 225;
export const ids = [225];
export const modules = {
  36220: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      FORMER_BLOCK_IMAGE_NAMES: () => KF.d,
      textureAnimationData: () => sF.x,
      textureNameToIndex: () => sF.y
    });
    var KF = IF(36224),
      sF = IF(11284)
  },
  11400: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      h: () => AF
    });
    var KF = IF(11338);
    const sF = "Air",
      AF = Object.freeze(new KF.e(sF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36224: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      g: () => sF
    });
    const KF = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((FF => [FF, `${FF}_block`])));

    function sF(FF) {
      var cF;
      return null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);