export const id = 72;
export const ids = [72];
export const modules = {
  36220: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      announceStoredTexturePack: () => oF.e,
      takeOneShotTexturePack: () => HF.h
    });
    var HF = pF(36229),
      oF = pF(36234)
  },
  36234: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      f: () => vF
    });
    var HF = pF(4806);

    function oF() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const FF = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const jF = new BroadcastChannel(HF.l);
        jF.postMessage({
          stored: FF
        }), jF.close()
      } catch {
        return null
      }
      return FF
    }

    function vF(FF) {
      const jF = "object" === typeof FF && null !== FF ? FF.stored : null;
      return "string" === typeof jF ? jF : null
    }
  },
  36229: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      g: () => oF,
      h: () => vF
    });
    var HF = pF(4806);
    async function oF(FF, jF, pF) {
      let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const vF = WF(await FF.getItem(HF.e, jF));
      if (null === vF || oF()) return null;
      const tF = await FF.getItem(HF.i, jF);
      return oF() ? null : (await async function(FF) {
        await Promise.all([FF.removeItem(HF.e), FF.removeItem(HF.i)])
      }(FF).catch(pF), {
        pack: vF,
        source: "string" === typeof tF ? tF : null
      })
    }

    function vF(FF) {
      return (0, HF.r)() ? Promise.resolve(null) : oF(FF, !1, (FF => {
        console.error("Error removing temporary texture pack: ", FF)
      }), HF.r)
    }

    function WF(FF) {
      if ("object" !== typeof FF || null === FF) return null;
      const jF = FF.metaData;
      return "object" !== typeof jF || null === jF || "string" !== typeof jF.id ? null : FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);