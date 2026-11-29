export const id = 126;
export const ids = [126];
export const modules = {
  42469: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      FORMER_BLOCK_IMAGE_NAMES: () => fX.c,
      textureAnimationData: () => aX.x,
      textureNameToIndex: () => aX.A
    });
    var fX = CX(40328),
      aX = CX(5691)
  },
  5786: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      e: () => nX
    });
    var fX = CX(5745);
    const aX = "Air",
      nX = Object.freeze(new fX.f(aX, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40328: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX,
      f: () => aX
    });
    const fX = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((XX => [XX, `${XX}_block`])));

    function aX(XX) {
      var RX;
      return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : XX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);