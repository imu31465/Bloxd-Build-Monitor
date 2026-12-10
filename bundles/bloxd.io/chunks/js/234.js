export const id = 234;
export const ids = [234];
export const modules = {
  37149: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      FORMER_BLOCK_IMAGE_NAMES: () => bf,
      textureAnimationData: () => ef.p,
      textureNameToIndex: () => ef.r
    });
    const bf = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ff => [ff, `${ff}_block`])));
    var ef = If(11847)
  },
  11963: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      e: () => Lf
    });
    var bf = If(11880);
    const ef = "Air",
      Lf = Object.freeze(new bf.d(ef, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);