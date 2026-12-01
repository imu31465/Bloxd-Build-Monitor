export const id = 220;
export const ids = [220];
export const modules = {
  35831: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      FORMER_BLOCK_IMAGE_NAMES: () => HF.b,
      textureAnimationData: () => oF.t,
      textureNameToIndex: () => oF.u
    });
    var HF = pF(35836),
      oF = pF(10797)
  },
  10911: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => vF
    });
    var HF = pF(10849);
    const oF = "Air",
      vF = Object.freeze(new HF.c(oF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  35836: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF,
      f: () => oF
    });
    const HF = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((FF => [FF, `${FF}_block`])));

    function oF(FF) {
      var jF;
      return null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);