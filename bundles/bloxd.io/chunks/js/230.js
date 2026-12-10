export const id = 230;
export const ids = [230];
export const modules = {
  37221: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      FORMER_BLOCK_IMAGE_NAMES: () => tN.c,
      textureAnimationData: () => ON.z,
      textureNameToIndex: () => ON.C
    });
    var tN = eN(37227),
      ON = eN(12141)
  },
  12255: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    var tN = eN(12191);
    const ON = "Air",
      VN = Object.freeze(new tN.h(ON, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  37227: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      g: () => ON
    });
    const tN = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((NN => [NN, `${NN}_block`])));

    function ON(NN) {
      var nN;
      return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : NN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);