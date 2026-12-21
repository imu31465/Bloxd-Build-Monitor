export const id = 319;
export const ids = [319];
export const modules = {
  41406: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      rasterNametag: () => wk
    });
    var rk = jk(41415),
      Yk = jk(41420),
      Qk = jk(41522);
    async function wk(kk) {
      var Rk;
      await Qk.k.load();
      const jk = {
          name: kk.name,
          info: null,
          colour: null !== (Rk = kk.nameColour) && void 0 !== Rk ? Rk : "default",
          ranks: kk.ranks,
          effects: [],
          health: null,
          MT: null,
          hideNameSeed: null,
          player: !kk.isYou && void 0 === kk.relation
        },
        wk = document.createElement("canvas");
      wk.getContext("2d", {
        willReadFrequently: !0
      });
      const [Tk, ck] = (0, Yk.d)((0, Yk.f)(rk.d.Nametag, jk), wk, !0);
      return 0 === Tk || 0 === ck ? null : {
        src: wk.toDataURL("image/png"),
        width: Tk,
        height: ck
      }
    }
  },
  41422: (kk, Rk, jk) => {
    function rk(kk, Rk, jk) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, Rk).getContext("2d", jk);
      const rk = document.createElement("canvas");
      return rk.width = kk, rk.height = Rk, rk.getContext("2d", jk)
    }

    function Yk(kk, Rk) {
      return kk.getContext("2d", Rk)
    }
    jk.d(Rk, {
      c: () => Yk,
      e: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);