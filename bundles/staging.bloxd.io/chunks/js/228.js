export const id = 228;
export const ids = [228];
export const modules = {
  36571: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      FORMER_BLOCK_IMAGE_NAMES: () => Yb.c,
      textureAnimationData: () => Vb.s,
      textureNameToIndex: () => Vb.t
    });
    var Yb = Qb(36574),
      Vb = Qb(11506)
  },
  11602: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(11533);
    const Vb = "Air",
      Hb = Object.freeze(new Yb.d(Vb, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36574: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      f: () => Vb
    });
    const Yb = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((bb => [bb, `${bb}_block`])));

    function Vb(bb) {
      var Lb;
      return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : bb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);