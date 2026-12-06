export const id = 225;
export const ids = [225];
export const modules = {
  36296: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      FORMER_BLOCK_IMAGE_NAMES: () => ks.c,
      textureAnimationData: () => os.t,
      textureNameToIndex: () => os.w
    });
    var ks = ts(36302),
      os = ts(11557)
  },
  11671: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    var ks = ts(11597);
    const os = "Air",
      Es = Object.freeze(new ks.e(os, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36302: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ks,
      e: () => os
    });
    const ks = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ss => [ss, `${ss}_block`])));

    function os(ss) {
      var Cs;
      return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);