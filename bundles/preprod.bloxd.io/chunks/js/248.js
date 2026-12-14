export const id = 248;
export const ids = [248];
export const modules = {
  37737: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      FORMER_BLOCK_IMAGE_NAMES: () => Zp,
      textureAnimationData: () => Tp.u,
      textureNameToIndex: () => Tp.w
    });
    const Zp = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((pp => [pp, `${pp}_block`])));
    var Tp = gp(12357)
  },
  12488: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => zp
    });
    var Zp = gp(12404);
    const Tp = "Air",
      zp = Object.freeze(new Zp.g(Tp, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);