export const id = 230;
export const ids = [230];
export const modules = {
  37081: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      FORMER_BLOCK_IMAGE_NAMES: () => us.b,
      textureAnimationData: () => ns.u,
      textureNameToIndex: () => ns.w
    });
    var us = Gs(37090),
      ns = Gs(11861)
  },
  11990: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(11912);
    const ns = "Air",
      cs = Object.freeze(new us.f(ns, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  37090: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      e: () => ns
    });
    const us = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((ss => [ss, `${ss}_block`])));

    function ns(ss) {
      var ws;
      return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);