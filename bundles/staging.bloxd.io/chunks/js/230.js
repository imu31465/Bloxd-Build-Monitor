export const id = 230;
export const ids = [230];
export const modules = {
  37189: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      FORMER_BLOCK_IMAGE_NAMES: () => Lt.c,
      textureAnimationData: () => Rt.r,
      textureNameToIndex: () => Rt.s
    });
    var Lt = ht(37192),
      Rt = ht(11932)
  },
  12051: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    var Lt = ht(11984);
    const Rt = "Air",
      At = Object.freeze(new Lt.f(Rt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  37192: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      f: () => Rt
    });
    const Lt = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((tt => [tt, `${tt}_block`])));

    function Rt(tt) {
      var pt;
      return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);