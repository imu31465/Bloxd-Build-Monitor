export const id = 243;
export const ids = [243];
export const modules = {
  37122: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      FORMER_BLOCK_IMAGE_NAMES: () => dT,
      textureAnimationData: () => yT.s,
      textureNameToIndex: () => yT.w
    });
    const dT = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((TT => [TT, `${TT}_block`])));
    var yT = NT(12068)
  },
  12192: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => rT
    });
    var dT = NT(12105);
    const yT = "Air",
      rT = Object.freeze(new dT.f(yT, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);