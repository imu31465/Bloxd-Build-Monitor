export const id = 258;
export const ids = [258];
export const modules = {
  38142: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      FORMER_BLOCK_IMAGE_NAMES: () => kD,
      textureAnimationData: () => sD.q,
      textureNameToIndex: () => sD.s
    });
    const kD = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((DD => [DD, `${DD}_block`])));
    var sD = FD(12684)
  },
  12805: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => UD
    });
    var kD = FD(12728);
    const sD = "Air",
      UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);