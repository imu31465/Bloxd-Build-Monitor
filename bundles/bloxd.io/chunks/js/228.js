export const id = 228;
export const ids = [228];
export const modules = {
  36723: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      FORMER_BLOCK_IMAGE_NAMES: () => Zx.d,
      textureAnimationData: () => Px.s,
      textureNameToIndex: () => Px.v
    });
    var Zx = gx(36729),
      Px = gx(11659)
  },
  11772: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(11705);
    const Px = "Air",
      Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36729: (xx, px, gx) => {
    gx.d(px, {
      d: () => Zx,
      g: () => Px
    });
    const Zx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));

    function Px(xx) {
      var px;
      return null !== (px = Zx.get(xx)) && void 0 !== px ? px : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);