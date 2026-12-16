export const id = 314;
export const ids = [314];
export const modules = {
  41167: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      rasterNametag: () => jw
    });
    var Fw = Uw(41169),
      Dw = Uw(41175),
      uw = Uw(41250);
    async function jw(ww) {
      var Pw;
      await uw.k.load();
      const Uw = {
          name: ww.name,
          info: null,
          colour: null !== (Pw = ww.nameColour) && void 0 !== Pw ? Pw : "default",
          ranks: ww.ranks,
          effects: [],
          health: null,
          rK: null,
          hideNameSeed: null,
          player: !ww.isYou && void 0 === ww.relation
        },
        jw = document.createElement("canvas");
      jw.getContext("2d", {
        willReadFrequently: !0
      });
      const [pw, ow] = (0, Dw.d)((0, Dw.e)(Fw.d.Nametag, Uw), jw, !0);
      return 0 === pw || 0 === ow ? null : {
        src: jw.toDataURL("image/png"),
        width: pw,
        height: ow
      }
    }
  },
  41179: (ww, Pw, Uw) => {
    function Fw(ww, Pw, Uw) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, Pw).getContext("2d", Uw);
      const Fw = document.createElement("canvas");
      return Fw.width = ww, Fw.height = Pw, Fw.getContext("2d", Uw)
    }

    function Dw(ww, Pw) {
      return ww.getContext("2d", Pw)
    }
    Uw.d(Pw, {
      b: () => Dw,
      c: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);