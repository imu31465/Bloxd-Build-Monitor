export const id = 314;
export const ids = [314];
export const modules = {
  41627: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      rasterNametag: () => EI
    });
    var pI = iI(41634),
      rI = iI(41638),
      mI = iI(41732);
    async function EI(II) {
      var JI;
      await mI.l.load();
      const iI = {
          name: II.name,
          info: null,
          colour: null !== (JI = II.nameColour) && void 0 !== JI ? JI : "default",
          ranks: II.ranks,
          effects: [],
          health: null,
          Ru: null,
          hideNameSeed: null,
          player: !II.isYou && void 0 === II.relation
        },
        EI = document.createElement("canvas");
      EI.getContext("2d", {
        willReadFrequently: !0
      });
      const [gI, wI] = (0, rI.d)((0, rI.e)(pI.d.Nametag, iI), EI, !0);
      return 0 === gI || 0 === wI ? null : {
        src: EI.toDataURL("image/png"),
        width: gI,
        height: wI
      }
    }
  },
  41645: (II, JI, iI) => {
    function pI(II, JI, iI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
      const pI = document.createElement("canvas");
      return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
    }

    function rI(II, JI) {
      return II.getContext("2d", JI)
    }
    iI.d(JI, {
      d: () => rI,
      g: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);