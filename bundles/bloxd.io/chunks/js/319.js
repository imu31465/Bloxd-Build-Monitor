export const id = 319;
export const ids = [319];
export const modules = {
  41662: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      rasterNametag: () => pU
    });
    var nU = eU(41664),
      FU = eU(41670),
      OU = eU(41756);
    async function pU(UU) {
      var jU;
      await OU.l.load();
      const eU = {
          name: UU.name,
          info: null,
          colour: null !== (jU = UU.nameColour) && void 0 !== jU ? jU : "default",
          ranks: UU.ranks,
          effects: [],
          health: null,
          Xq: null,
          hideNameSeed: null,
          player: !UU.isYou && void 0 === UU.relation
        },
        pU = document.createElement("canvas");
      pU.getContext("2d", {
        willReadFrequently: !0
      });
      const [KU, TU] = (0, FU.d)((0, FU.e)(nU.c.Nametag, eU), pU, !0);
      return 0 === KU || 0 === TU ? null : {
        src: pU.toDataURL("image/png"),
        width: KU,
        height: TU
      }
    }
  },
  41676: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, jU).getContext("2d", eU);
      const nU = document.createElement("canvas");
      return nU.width = UU, nU.height = jU, nU.getContext("2d", eU)
    }

    function FU(UU, jU) {
      return UU.getContext("2d", jU)
    }
    eU.d(jU, {
      c: () => FU,
      g: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);