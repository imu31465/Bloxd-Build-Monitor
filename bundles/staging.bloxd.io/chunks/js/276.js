export const id = 276;
export const ids = [276];
export const modules = {
  39619: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      rasterNametag: () => nf
    });
    var bf = If(39622),
      ef = If(39625),
      Lf = If(39697);
    async function nf(ff) {
      var tf;
      await Lf.j.load();
      const If = {
          name: ff.name,
          info: null,
          colour: null !== (tf = ff.nameColour) && void 0 !== tf ? tf : "default",
          ranks: ff.ranks,
          effects: [],
          health: null,
          Od: null,
          hideNameSeed: null,
          player: !ff.isYou && void 0 === ff.relation
        },
        nf = document.createElement("canvas");
      nf.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ef, af] = (0, ef.c)((0, ef.d)(bf.e.Nametag, If), nf, !0);
      return 0 === Ef || 0 === af ? null : {
        src: nf.toDataURL("image/png"),
        width: Ef,
        height: af
      }
    }
  },
  39628: (ff, tf, If) => {
    function bf(ff, tf, If) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ff, tf).getContext("2d", If);
      const bf = document.createElement("canvas");
      return bf.width = ff, bf.height = tf, bf.getContext("2d", If)
    }

    function ef(ff, tf) {
      return ff.getContext("2d", tf)
    }
    If.d(tf, {
      d: () => ef,
      f: () => bf
    })
  },
  39705: (ff, tf, If) => {
    function bf() {
      return If(39714)
    }

    function ef() {
      return If(39723)
    }

    function Lf(ff) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ff)
    }
    If.d(tf, {
      d: () => Lf,
      h: () => bf,
      l: () => ef
    })
  },
  39714: (ff, tf, If) => {
    ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39723: (ff, tf, If) => {
    ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);