export const id = 68;
export const ids = [68];
export const modules = {
  35577: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      announceStoredTexturePack: () => aX.e,
      takeOneShotTexturePack: () => fX.j
    });
    var fX = CX(35581),
      aX = CX(35589)
  },
  35589: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      i: () => nX
    });
    var fX = CX(4476);

    function aX() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const XX = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const RX = new BroadcastChannel(fX.h);
        RX.postMessage({
          stored: XX
        }), RX.close()
      } catch {
        return null
      }
      return XX
    }

    function nX(XX) {
      const RX = "object" === typeof XX && null !== XX ? XX.stored : null;
      return "string" === typeof RX ? RX : null
    }
  },
  35581: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      f: () => aX,
      j: () => nX
    });
    var fX = CX(4476);
    async function aX(XX, RX, CX) {
      let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const nX = AX(await XX.getItem(fX.e, RX));
      if (null === nX || aX()) return null;
      const oX = await XX.getItem(fX.f, RX);
      return aX() ? null : (await async function(XX) {
        await Promise.all([XX.removeItem(fX.e), XX.removeItem(fX.f)])
      }(XX).catch(CX), {
        pack: nX,
        source: "string" === typeof oX ? oX : null
      })
    }

    function nX(XX) {
      return (0, fX.p)() ? Promise.resolve(null) : aX(XX, !1, (XX => {
        console.error("Error removing temporary texture pack: ", XX)
      }), fX.p)
    }

    function AX(XX) {
      if ("object" !== typeof XX || null === XX) return null;
      const RX = XX.metaData;
      return "object" !== typeof RX || null === RX || "string" !== typeof RX.id ? null : XX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);