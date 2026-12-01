export const id = 215;
export const ids = [215];
export const modules = {
  43250: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      FORMER_BLOCK_IMAGE_NAMES: () => rx.c,
      textureAnimationData: () => Kx.x,
      textureNameToIndex: () => Kx.y
    });
    var rx = Ox(41120),
      Kx = Ox(10785)
  },
  10872: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => hx
    });
    var rx = Ox(10824);
    const Kx = "Air",
      hx = Object.freeze(new rx.f(Kx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41120: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx,
      g: () => Kx
    });
    const rx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));

    function Kx(xx) {
      var Hx;
      return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);