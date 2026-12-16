export const id = 82;
export const ids = [82];
export const modules = {
  39491: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      announceStoredTexturePack: () => rI.b,
      takeOneShotTexturePack: () => pI.j
    });
    var pI = iI(39496),
      rI = iI(39503)
  },
  39503: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    var pI = iI(6305);

    function rI() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const JI = new BroadcastChannel(pI.l);
        JI.postMessage({
          stored: II
        }), JI.close()
      } catch {
        return null
      }
      return II
    }

    function mI(II) {
      const JI = "object" === typeof II && null !== II ? II.stored : null;
      return "string" === typeof JI ? JI : null
    }
  },
  39496: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      g: () => rI,
      j: () => mI
    });
    var pI = iI(6305);
    async function rI(II, JI, iI) {
      let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const mI = EI(await II.getItem(pI.f, JI));
      if (null === mI || rI()) return null;
      const gI = await II.getItem(pI.j, JI);
      return rI() ? null : (await async function(II) {
        await Promise.all([II.removeItem(pI.f), II.removeItem(pI.j)])
      }(II).catch(iI), {
        pack: mI,
        source: "string" === typeof gI ? gI : null
      })
    }

    function mI(II) {
      return (0, pI.r)() ? Promise.resolve(null) : rI(II, !1, (II => {
        console.error("Error removing temporary texture pack: ", II)
      }), pI.r)
    }

    function EI(II) {
      if ("object" !== typeof II || null === II) return null;
      const JI = II.metaData;
      return "object" !== typeof JI || null === JI || "string" !== typeof JI.id ? null : II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);