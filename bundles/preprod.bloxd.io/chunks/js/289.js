export const id = 289;
export const ids = [289];
export const modules = {
  39615: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      rasterNametag: () => xT
    });
    var dT = NT(39617),
      yT = NT(39620),
      rT = NT(39695);
    async function xT(TT) {
      var wT;
      await rT.i.load();
      const NT = {
          name: TT.name,
          info: null,
          colour: null !== (wT = TT.nameColour) && void 0 !== wT ? wT : "default",
          ranks: TT.ranks,
          effects: [],
          health: null,
          gx: null,
          hideNameSeed: null,
          player: !TT.isYou && void 0 === TT.relation
        },
        xT = document.createElement("canvas");
      xT.getContext("2d", {
        willReadFrequently: !0
      });
      const [YT, GT] = (0, yT.e)((0, yT.i)(dT.d.Nametag, NT), xT, !0);
      return 0 === YT || 0 === GT ? null : {
        src: xT.toDataURL("image/png"),
        width: YT,
        height: GT
      }
    }
  },
  39625: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(TT, wT).getContext("2d", NT);
      const dT = document.createElement("canvas");
      return dT.width = TT, dT.height = wT, dT.getContext("2d", NT)
    }

    function yT(TT, wT) {
      return TT.getContext("2d", wT)
    }
    NT.d(wT, {
      b: () => yT,
      c: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);