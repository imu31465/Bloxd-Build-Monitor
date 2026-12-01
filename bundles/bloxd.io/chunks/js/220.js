export const id = 220;
export const ids = [220];
export const modules = {
  35752: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      FORMER_BLOCK_IMAGE_NAMES: () => pr.b,
      textureAnimationData: () => sr.y,
      textureNameToIndex: () => sr.z
    });
    var pr = tr(35759),
      sr = tr(10657)
  },
  10747: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr
    });
    var pr = tr(10699);
    const sr = "Air",
      Kr = Object.freeze(new pr.f(sr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  35759: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr,
      e: () => sr
    });
    const pr = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((rr => [rr, `${rr}_block`])));

    function sr(rr) {
      var Lr;
      return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);