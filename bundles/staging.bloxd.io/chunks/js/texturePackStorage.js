export const id = 68;
export const ids = [68];
export const modules = {
  35542: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      announceStoredTexturePack: () => sJ.b,
      takeOneShotTexturePack: () => eJ.j
    });
    var eJ = cJ(35545),
      sJ = cJ(35550)
  },
  35550: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    var eJ = cJ(4549);

    function sJ() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const JJ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ZJ = new BroadcastChannel(eJ.h);
        ZJ.postMessage({
          stored: JJ
        }), ZJ.close()
      } catch {
        return null
      }
      return JJ
    }

    function nJ(JJ) {
      const ZJ = "object" === typeof JJ && null !== JJ ? JJ.stored : null;
      return "string" === typeof ZJ ? ZJ : null
    }
  },
  35545: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      f: () => sJ,
      j: () => nJ
    });
    var eJ = cJ(4549);
    async function sJ(JJ, ZJ, cJ) {
      let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const nJ = WJ(await JJ.getItem(eJ.f, ZJ));
      if (null === nJ || sJ()) return null;
      const PJ = await JJ.getItem(eJ.g, ZJ);
      return sJ() ? null : (await async function(JJ) {
        await Promise.all([JJ.removeItem(eJ.f), JJ.removeItem(eJ.g)])
      }(JJ).catch(cJ), {
        pack: nJ,
        source: "string" === typeof PJ ? PJ : null
      })
    }

    function nJ(JJ) {
      return (0, eJ.q)() ? Promise.resolve(null) : sJ(JJ, !1, (JJ => {
        console.error("Error removing temporary texture pack: ", JJ)
      }), eJ.q)
    }

    function WJ(JJ) {
      if ("object" !== typeof JJ || null === JJ) return null;
      const ZJ = JJ.metaData;
      return "object" !== typeof ZJ || null === ZJ || "string" !== typeof ZJ.id ? null : JJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);