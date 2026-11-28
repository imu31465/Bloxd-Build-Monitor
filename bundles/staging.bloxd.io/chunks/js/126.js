export const id = 126;
export const ids = [126];
export const modules = {
  42323: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      FORMER_BLOCK_IMAGE_NAMES: () => dt.d,
      textureAnimationData: () => qt.q,
      textureNameToIndex: () => qt.u
    });
    var dt = bt(40233),
      qt = bt(5751)
  },
  5847: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      g: () => Kt
    });
    var dt = bt(5798);
    const qt = "Air",
      Kt = Object.freeze(new dt.f(qt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40233: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt,
      g: () => qt
    });
    const dt = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((tt => [tt, `${tt}_block`])));

    function qt(tt) {
      var jt;
      return null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);