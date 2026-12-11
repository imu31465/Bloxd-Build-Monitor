export const id = 283;
export const ids = [283];
export const modules = {
  39798: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      rasterNametag: () => Bx
    });
    var Kx = Hx(39806),
      rx = Hx(39810),
      vx = Hx(39893);
    async function Bx(xx) {
      var Ex;
      await vx.j.load();
      const Hx = {
          name: xx.name,
          info: null,
          colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
          ranks: xx.ranks,
          effects: [],
          health: null,
          aB: null,
          hideNameSeed: null,
          player: !xx.isYou && void 0 === xx.relation
        },
        Bx = document.createElement("canvas");
      Bx.getContext("2d", {
        willReadFrequently: !0
      });
      const [ox, fx] = (0, rx.e)((0, rx.i)(Kx.d.Nametag, Hx), Bx, !0);
      return 0 === ox || 0 === fx ? null : {
        src: Bx.toDataURL("image/png"),
        width: ox,
        height: fx
      }
    }
  },
  39819: (xx, Ex, Hx) => {
    function Kx(xx, Ex, Hx) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
      const Kx = document.createElement("canvas");
      return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
    }

    function rx(xx, Ex) {
      return xx.getContext("2d", Ex)
    }
    Hx.d(Ex, {
      d: () => rx,
      h: () => Kx
    })
  },
  39904: (xx, Ex, Hx) => {
    function Kx() {
      return Hx(39909)
    }

    function rx() {
      return Hx(39915)
    }

    function vx(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    Hx.d(Ex, {
      c: () => vx,
      e: () => Kx,
      g: () => rx
    })
  },
  39909: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39915: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);