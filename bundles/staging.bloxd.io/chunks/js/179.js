export const id = 179;
export const ids = [179];
export const modules = {
  38615: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      FORMER_BLOCK_IMAGE_NAMES: () => TO,
      textureAnimationData: () => SO.s,
      textureNameToIndex: () => SO.u
    });
    const TO = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((OO => [OO, `${OO}_block`])));
    var SO = MO(9579)
  },
  9713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    var TO = MO(9620);
    const SO = "Air",
      HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);