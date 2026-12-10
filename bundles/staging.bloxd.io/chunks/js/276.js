export const id = 276;
export const ids = [276];
export const modules = {
  39599: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      rasterNametag: () => Zr
    });
    var mr = or(39603),
      xr = or(39607),
      Vr = or(39682);
    async function Zr(rr) {
      var Wr;
      await Vr.m.load();
      const or = {
          name: rr.name,
          info: null,
          colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
          ranks: rr.ranks,
          effects: [],
          health: null,
          Cg: null,
          hideNameSeed: null,
          player: !rr.isYou && void 0 === rr.relation
        },
        Zr = document.createElement("canvas");
      Zr.getContext("2d", {
        willReadFrequently: !0
      });
      const [dr, Rr] = (0, xr.b)((0, xr.d)(mr.e.Nametag, or), Zr, !0);
      return 0 === dr || 0 === Rr ? null : {
        src: Zr.toDataURL("image/png"),
        width: dr,
        height: Rr
      }
    }
  },
  39610: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
      const mr = document.createElement("canvas");
      return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
    }

    function xr(rr, Wr) {
      return rr.getContext("2d", Wr)
    }
    or.d(Wr, {
      d: () => xr,
      e: () => mr
    })
  },
  39689: (rr, Wr, or) => {
    function mr() {
      return or(39691)
    }

    function xr() {
      return or(39699)
    }

    function Vr(rr) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
    }
    or.d(Wr, {
      c: () => Vr,
      d: () => mr,
      g: () => xr
    })
  },
  39691: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39699: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);