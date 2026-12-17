export const id = 82;
export const ids = [82];
export const modules = {
  39652: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      announceStoredTexturePack: () => FU.d,
      takeOneShotTexturePack: () => nU.i
    });
    var nU = eU(39655),
      FU = eU(39661)
  },
  39661: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      g: () => OU
    });
    var nU = eU(6385);

    function FU() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const jU = new BroadcastChannel(nU.l);
        jU.postMessage({
          stored: UU
        }), jU.close()
      } catch {
        return null
      }
      return UU
    }

    function OU(UU) {
      const jU = "object" === typeof UU && null !== UU ? UU.stored : null;
      return "string" === typeof jU ? jU : null
    }
  },
  39655: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => FU,
      i: () => OU
    });
    var nU = eU(6385);
    async function FU(UU, jU, eU) {
      let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const OU = pU(await UU.getItem(nU.e, jU));
      if (null === OU || FU()) return null;
      const KU = await UU.getItem(nU.h, jU);
      return FU() ? null : (await async function(UU) {
        await Promise.all([UU.removeItem(nU.e), UU.removeItem(nU.h)])
      }(UU).catch(eU), {
        pack: OU,
        source: "string" === typeof KU ? KU : null
      })
    }

    function OU(UU) {
      return (0, nU.w)() ? Promise.resolve(null) : FU(UU, !1, (UU => {
        console.error("Error removing temporary texture pack: ", UU)
      }), nU.w)
    }

    function pU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const jU = UU.metaData;
      return "object" !== typeof jU || null === jU || "string" !== typeof jU.id ? null : UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);