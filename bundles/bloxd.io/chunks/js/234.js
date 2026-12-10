export const id = 234;
export const ids = [234];
export const modules = {
  37147: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      FORMER_BLOCK_IMAGE_NAMES: () => mr,
      textureAnimationData: () => xr.q,
      textureNameToIndex: () => xr.t
    });
    const mr = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((rr => [rr, `${rr}_block`])));
    var xr = or(11845)
  },
  11969: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      g: () => Vr
    });
    var mr = or(11896);
    const xr = "Air",
      Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);