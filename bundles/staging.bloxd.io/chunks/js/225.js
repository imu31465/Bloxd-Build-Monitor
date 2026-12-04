export const id = 225;
export const ids = [225];
export const modules = {
  36436: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      FORMER_BLOCK_IMAGE_NAMES: () => fs.c,
      textureAnimationData: () => Bs.r,
      textureNameToIndex: () => Bs.u
    });
    var fs = xs(36445),
      Bs = xs(11351)
  },
  11457: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    var fs = xs(11392);
    const Bs = "Air",
      Gs = Object.freeze(new fs.f(Bs, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36445: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs,
      e: () => Bs
    });
    const fs = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ss => [ss, `${ss}_block`])));

    function Bs(ss) {
      var ds;
      return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);