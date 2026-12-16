export const id = 260;
export const ids = [260];
export const modules = {
  38508: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      FORMER_BLOCK_IMAGE_NAMES: () => pI,
      textureAnimationData: () => rI.n,
      textureNameToIndex: () => rI.o
    });
    const pI = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((II => [II, `${II}_block`])));
    var rI = iI(12989)
  },
  13119: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => mI
    });
    var pI = iI(13038);
    const rI = "Air",
      mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);