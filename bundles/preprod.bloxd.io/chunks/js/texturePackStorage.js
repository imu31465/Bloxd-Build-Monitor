export const id = 80;
export const ids = [80];
export const modules = {
  39083: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      announceStoredTexturePack: () => sD.c,
      takeOneShotTexturePack: () => kD.g
    });
    var kD = FD(39086),
      sD = FD(39089)
  },
  39089: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      d: () => UD
    });
    var kD = FD(6005);

    function sD() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const DD = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const JD = new BroadcastChannel(kD.g);
        JD.postMessage({
          stored: DD
        }), JD.close()
      } catch {
        return null
      }
      return DD
    }

    function UD(DD) {
      const JD = "object" === typeof DD && null !== DD ? DD.stored : null;
      return "string" === typeof JD ? JD : null
    }
  },
  39086: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      c: () => sD,
      g: () => UD
    });
    var kD = FD(6005);
    async function sD(DD, JD, FD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const UD = xD(await DD.getItem(kD.c, JD));
      if (null === UD || sD()) return null;
      const dD = await DD.getItem(kD.f, JD);
      return sD() ? null : (await async function(DD) {
        await Promise.all([DD.removeItem(kD.c), DD.removeItem(kD.f)])
      }(DD).catch(FD), {
        pack: UD,
        source: "string" === typeof dD ? dD : null
      })
    }

    function UD(DD) {
      return (0, kD.n)() ? Promise.resolve(null) : sD(DD, !1, (DD => {
        console.error("Error removing temporary texture pack: ", DD)
      }), kD.n)
    }

    function xD(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const JD = DD.metaData;
      return "object" !== typeof JD || null === JD || "string" !== typeof JD.id ? null : DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);