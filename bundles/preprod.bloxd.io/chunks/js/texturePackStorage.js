export const id = 75;
export const ids = [75];
export const modules = {
  36661: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      announceStoredTexturePack: () => sF.d,
      takeOneShotTexturePack: () => KF.k
    });
    var KF = IF(36664),
      sF = IF(36670)
  },
  36670: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      e: () => AF
    });
    var KF = IF(5051);

    function sF() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const cF = new BroadcastChannel(KF.i);
        cF.postMessage({
          stored: FF
        }), cF.close()
      } catch {
        return null
      }
      return FF
    }

    function AF(FF) {
      const cF = "object" === typeof FF && null !== FF ? FF.stored : null;
      return "string" === typeof cF ? cF : null
    }
  },
  36664: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      g: () => sF,
      k: () => AF
    });
    var KF = IF(5051);
    async function sF(FF, cF, IF) {
      let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const AF = uF(await FF.getItem(KF.f, cF));
      if (null === AF || sF()) return null;
      const iF = await FF.getItem(KF.g, cF);
      return sF() ? null : (await async function(FF) {
        await Promise.all([FF.removeItem(KF.f), FF.removeItem(KF.g)])
      }(FF).catch(IF), {
        pack: AF,
        source: "string" === typeof iF ? iF : null
      })
    }

    function AF(FF) {
      return (0, KF.p)() ? Promise.resolve(null) : sF(FF, !1, (FF => {
        console.error("Error removing temporary texture pack: ", FF)
      }), KF.p)
    }

    function uF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const cF = FF.metaData;
      return "object" !== typeof cF || null === cF || "string" !== typeof cF.id ? null : FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);