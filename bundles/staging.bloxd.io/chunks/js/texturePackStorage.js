export const id = 76;
export const ids = [76];
export const modules = {
  37321: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      announceStoredTexturePack: () => fP.b,
      takeOneShotTexturePack: () => AP.h
    });
    var AP = RP(37323),
      fP = RP(37329)
  },
  37329: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(5418);

    function fP() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const PP = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const JP = new BroadcastChannel(AP.k);
        JP.postMessage({
          stored: PP
        }), JP.close()
      } catch {
        return null
      }
      return PP
    }

    function sP(PP) {
      const JP = "object" === typeof PP && null !== PP ? PP.stored : null;
      return "string" === typeof JP ? JP : null
    }
  },
  37323: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      f: () => fP,
      h: () => sP
    });
    var AP = RP(5418);
    async function fP(PP, JP, RP) {
      let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const sP = SP(await PP.getItem(AP.g, JP));
      if (null === sP || fP()) return null;
      const GP = await PP.getItem(AP.i, JP);
      return fP() ? null : (await async function(PP) {
        await Promise.all([PP.removeItem(AP.g), PP.removeItem(AP.i)])
      }(PP).catch(RP), {
        pack: sP,
        source: "string" === typeof GP ? GP : null
      })
    }

    function sP(PP) {
      return (0, AP.s)() ? Promise.resolve(null) : fP(PP, !1, (PP => {
        console.error("Error removing temporary texture pack: ", PP)
      }), AP.s)
    }

    function SP(PP) {
      if ("object" !== typeof PP || null === PP) return null;
      const JP = PP.metaData;
      return "object" !== typeof JP || null === JP || "string" !== typeof JP.id ? null : PP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);