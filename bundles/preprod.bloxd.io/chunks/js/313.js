export const id = 313;
export const ids = [313];
export const modules = {
  42306: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      rasterNametag: () => wk
    });
    var Xk = Ck(42309),
      Sk = Ck(42312),
      Tk = Ck(42399);
    async function wk(kk) {
      var ek;
      await Tk.j.load();
      const Ck = {
          name: kk.name,
          info: null,
          colour: null !== (ek = kk.nameColour) && void 0 !== ek ? ek : "default",
          ranks: kk.ranks,
          effects: [],
          health: null,
          ki: null,
          hideNameSeed: null,
          player: !kk.isYou && void 0 === kk.relation
        },
        wk = document.createElement("canvas");
      wk.getContext("2d", {
        willReadFrequently: !0
      });
      const [ik, Gk] = (0, Sk.e)((0, Sk.i)(Xk.c.Nametag, Ck), wk, !0);
      return 0 === ik || 0 === Gk ? null : {
        src: wk.toDataURL("image/png"),
        width: ik,
        height: Gk
      }
    }
  },
  42319: (kk, ek, Ck) => {
    function Xk(kk, ek, Ck) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, ek).getContext("2d", Ck);
      const Xk = document.createElement("canvas");
      return Xk.width = kk, Xk.height = ek, Xk.getContext("2d", Ck)
    }

    function Sk(kk, ek) {
      return kk.getContext("2d", ek)
    }
    Ck.d(ek, {
      c: () => Sk,
      e: () => Xk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);