export const id = 75;
export const ids = [75];
export const modules = {
  36792: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      announceStoredTexturePack: () => QI.e,
      takeOneShotTexturePack: () => WI.k
    });
    var WI = sI(36799),
      QI = sI(36806)
  },
  36806: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => TI
    });
    var WI = sI(5191);

    function QI() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const RI = new BroadcastChannel(WI.h);
        RI.postMessage({
          stored: II
        }), RI.close()
      } catch {
        return null
      }
      return II
    }

    function TI(II) {
      const RI = "object" === typeof II && null !== II ? II.stored : null;
      return "string" === typeof RI ? RI : null
    }
  },
  36799: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(5191);
    async function QI(II, RI, sI) {
      let QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const TI = eI(await II.getItem(WI.e, RI));
      if (null === TI || QI()) return null;
      const gI = await II.getItem(WI.g, RI);
      return QI() ? null : (await async function(II) {
        await Promise.all([II.removeItem(WI.e), II.removeItem(WI.g)])
      }(II).catch(sI), {
        pack: TI,
        source: "string" === typeof gI ? gI : null
      })
    }

    function TI(II) {
      return (0, WI.m)() ? Promise.resolve(null) : QI(II, !1, (II => {
        console.error("Error removing temporary texture pack: ", II)
      }), WI.m)
    }

    function eI(II) {
      if ("object" !== typeof II || null === II) return null;
      const RI = II.metaData;
      return "object" !== typeof RI || null === RI || "string" !== typeof RI.id ? null : II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);