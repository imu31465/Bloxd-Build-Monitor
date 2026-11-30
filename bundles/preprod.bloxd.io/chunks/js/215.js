export const id = 215;
export const ids = [215];
export const modules = {
  43023: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      FORMER_BLOCK_IMAGE_NAMES: () => oC.e,
      textureAnimationData: () => aC.v,
      textureNameToIndex: () => aC.x
    });
    var oC = lC(40861),
      aC = lC(10709)
  },
  10813: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      e: () => PC
    });
    var oC = lC(10749);
    const aC = "Air",
      PC = Object.freeze(new oC.c(aC, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40861: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC,
      i: () => aC
    });
    const oC = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((CC => [CC, `${CC}_block`])));

    function aC(CC) {
      var DC;
      return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);