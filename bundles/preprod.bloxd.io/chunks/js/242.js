export const id = 242;
export const ids = [242];
export const modules = {
  37240: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      FORMER_BLOCK_IMAGE_NAMES: () => Kx,
      textureAnimationData: () => rx.u,
      textureNameToIndex: () => rx.x
    });
    const Kx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));
    var rx = Hx(12047)
  },
  12183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx
    });
    var Kx = Hx(12101);
    const rx = "Air",
      vx = Object.freeze(new Kx.g(rx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);