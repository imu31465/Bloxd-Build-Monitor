export const id = 248;
export const ids = [248];
export const modules = {
  37610: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      FORMER_BLOCK_IMAGE_NAMES: () => kO,
      textureAnimationData: () => LO.u,
      textureNameToIndex: () => LO.y
    });
    const kO = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((OO => [OO, `${OO}_block`])));
    var LO = EO(12305)
  },
  12428: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      h: () => zO
    });
    var kO = EO(12338);
    const LO = "Air",
      zO = Object.freeze(new kO.h(LO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);