export const id = 75;
export const ids = [75];
export const modules = {
  36939: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      announceStoredTexturePack: () => aU.d,
      takeOneShotTexturePack: () => tU.g
    });
    var tU = FU(36948),
      aU = FU(36956)
  },
  36956: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      h: () => gU
    });
    var tU = FU(5258);

    function aU() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const uU = new BroadcastChannel(tU.f);
        uU.postMessage({
          stored: UU
        }), uU.close()
      } catch {
        return null
      }
      return UU
    }

    function gU(UU) {
      const uU = "object" === typeof UU && null !== UU ? UU.stored : null;
      return "string" === typeof uU ? uU : null
    }
  },
  36948: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => aU,
      g: () => gU
    });
    var tU = FU(5258);
    async function aU(UU, uU, FU) {
      let aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const gU = pU(await UU.getItem(tU.d, uU));
      if (null === gU || aU()) return null;
      const nU = await UU.getItem(tU.e, uU);
      return aU() ? null : (await async function(UU) {
        await Promise.all([UU.removeItem(tU.d), UU.removeItem(tU.e)])
      }(UU).catch(FU), {
        pack: gU,
        source: "string" === typeof nU ? nU : null
      })
    }

    function gU(UU) {
      return (0, tU.o)() ? Promise.resolve(null) : aU(UU, !1, (UU => {
        console.error("Error removing temporary texture pack: ", UU)
      }), tU.o)
    }

    function pU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const uU = UU.metaData;
      return "object" !== typeof uU || null === uU || "string" !== typeof uU.id ? null : UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);