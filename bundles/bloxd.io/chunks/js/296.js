export const id = 296;
export const ids = [296];
export const modules = {
  40508: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      rasterNametag: () => nO
    });
    var kO = EO(40514),
      LO = EO(40519),
      zO = EO(40606);
    async function nO(OO) {
      var yO;
      await zO.i.load();
      const EO = {
          name: OO.name,
          info: null,
          colour: null !== (yO = OO.nameColour) && void 0 !== yO ? yO : "default",
          ranks: OO.ranks,
          effects: [],
          health: null,
          qB: null,
          hideNameSeed: null,
          player: !OO.isYou && void 0 === OO.relation
        },
        nO = document.createElement("canvas");
      nO.getContext("2d", {
        willReadFrequently: !0
      });
      const [dO, BO] = (0, LO.e)((0, LO.h)(kO.e.Nametag, EO), nO, !0);
      return 0 === dO || 0 === BO ? null : {
        src: nO.toDataURL("image/png"),
        width: dO,
        height: BO
      }
    }
  },
  40525: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, yO).getContext("2d", EO);
      const kO = document.createElement("canvas");
      return kO.width = OO, kO.height = yO, kO.getContext("2d", EO)
    }

    function LO(OO, yO) {
      return OO.getContext("2d", yO)
    }
    EO.d(yO, {
      b: () => LO,
      d: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);