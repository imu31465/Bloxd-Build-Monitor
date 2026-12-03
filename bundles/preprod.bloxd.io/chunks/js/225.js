export const id = 225;
export const ids = [225];
export const modules = {
  36530: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      FORMER_BLOCK_IMAGE_NAMES: () => tU.e,
      textureAnimationData: () => aU.v,
      textureNameToIndex: () => aU.z
    });
    var tU = FU(36532),
      aU = FU(11314)
  },
  11425: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU
    });
    var tU = FU(11361);
    const aU = "Air",
      gU = Object.freeze(new tU.g(aU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36532: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      f: () => aU
    });
    const tU = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((UU => [UU, `${UU}_block`])));

    function aU(UU) {
      var uU;
      return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);