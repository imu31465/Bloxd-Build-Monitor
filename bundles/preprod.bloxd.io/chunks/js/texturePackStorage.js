export const id = 80;
export const ids = [80];
export const modules = {
  40363: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      announceStoredTexturePack: () => Sk.e,
      takeOneShotTexturePack: () => Xk.j
    });
    var Xk = Ck(40371),
      Sk = Ck(40374)
  },
  40374: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk
    });
    var Xk = Ck(6880);

    function Sk() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ek = new BroadcastChannel(Xk.j);
        ek.postMessage({
          stored: kk
        }), ek.close()
      } catch {
        return null
      }
      return kk
    }

    function Tk(kk) {
      const ek = "object" === typeof kk && null !== kk ? kk.stored : null;
      return "string" === typeof ek ? ek : null
    }
  },
  40371: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      i: () => Sk,
      j: () => Tk
    });
    var Xk = Ck(6880);
    async function Sk(kk, ek, Ck) {
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Tk = wk(await kk.getItem(Xk.f, ek));
      if (null === Tk || Sk()) return null;
      const ik = await kk.getItem(Xk.i, ek);
      return Sk() ? null : (await async function(kk) {
        await Promise.all([kk.removeItem(Xk.f), kk.removeItem(Xk.i)])
      }(kk).catch(Ck), {
        pack: Tk,
        source: "string" === typeof ik ? ik : null
      })
    }

    function Tk(kk) {
      return (0, Xk.s)() ? Promise.resolve(null) : Sk(kk, !1, (kk => {
        console.error("Error removing temporary texture pack: ", kk)
      }), Xk.s)
    }

    function wk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const ek = kk.metaData;
      return "object" !== typeof ek || null === ek || "string" !== typeof ek.id ? null : kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);