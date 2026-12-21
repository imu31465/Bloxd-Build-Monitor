export const id = 82;
export const ids = [82];
export const modules = {
  39346: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      announceStoredTexturePack: () => Yk.d,
      takeOneShotTexturePack: () => rk.g
    });
    var rk = jk(39354),
      Yk = jk(39361)
  },
  39361: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      g: () => Qk
    });
    var rk = jk(6282);

    function Yk() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Rk = new BroadcastChannel(rk.l);
        Rk.postMessage({
          stored: kk
        }), Rk.close()
      } catch {
        return null
      }
      return kk
    }

    function Qk(kk) {
      const Rk = "object" === typeof kk && null !== kk ? kk.stored : null;
      return "string" === typeof Rk ? Rk : null
    }
  },
  39354: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      d: () => Yk,
      g: () => Qk
    });
    var rk = jk(6282);
    async function Yk(kk, Rk, jk) {
      let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Qk = wk(await kk.getItem(rk.f, Rk));
      if (null === Qk || Yk()) return null;
      const Tk = await kk.getItem(rk.h, Rk);
      return Yk() ? null : (await async function(kk) {
        await Promise.all([kk.removeItem(rk.f), kk.removeItem(rk.h)])
      }(kk).catch(jk), {
        pack: Qk,
        source: "string" === typeof Tk ? Tk : null
      })
    }

    function Qk(kk) {
      return (0, rk.t)() ? Promise.resolve(null) : Yk(kk, !1, (kk => {
        console.error("Error removing temporary texture pack: ", kk)
      }), rk.t)
    }

    function wk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const Rk = kk.metaData;
      return "object" !== typeof Rk || null === Rk || "string" !== typeof Rk.id ? null : kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);