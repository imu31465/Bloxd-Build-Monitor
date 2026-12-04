export const id = 225;
export const ids = [225];
export const modules = {
  36222: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      FORMER_BLOCK_IMAGE_NAMES: () => Ps.e,
      textureAnimationData: () => as.v,
      textureNameToIndex: () => as.x
    });
    var Ps = qs(36227),
      as = qs(11282)
  },
  11390: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ys
    });
    var Ps = qs(11331);
    const as = "Air",
      Ys = Object.freeze(new Ps.d(as, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36227: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps,
      i: () => as
    });
    const Ps = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ss => [ss, `${ss}_block`])));

    function as(ss) {
      var Ms;
      return null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);