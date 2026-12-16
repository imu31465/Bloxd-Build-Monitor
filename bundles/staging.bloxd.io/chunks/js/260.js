export const id = 260;
export const ids = [260];
export const modules = {
  38174: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      FORMER_BLOCK_IMAGE_NAMES: () => Fw,
      textureAnimationData: () => Dw.r,
      textureNameToIndex: () => Dw.s
    });
    const Fw = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ww => [ww, `${ww}_block`])));
    var Dw = Uw(12813)
  },
  12933: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw
    });
    var Fw = Uw(12857);
    const Dw = "Air",
      uw = Object.freeze(new Fw.g(Dw, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);