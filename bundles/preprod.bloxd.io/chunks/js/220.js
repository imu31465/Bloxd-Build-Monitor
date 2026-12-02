export const id = 220;
export const ids = [220];
export const modules = {
  36228: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      FORMER_BLOCK_IMAGE_NAMES: () => tV.c,
      textureAnimationData: () => pV.u,
      textureNameToIndex: () => pV.w
    });
    var tV = PV(36230),
      pV = PV(11060)
  },
  11134: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      d: () => fV
    });
    var tV = PV(11101);
    const pV = "Air",
      fV = Object.freeze(new tV.h(pV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  36230: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV,
      e: () => pV
    });
    const tV = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((VV => [VV, `${VV}_block`])));

    function pV(VV) {
      var XV;
      return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);