export const id = 69;
export const ids = [69];
export const modules = {
  35975: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      announceStoredTexturePack: () => aC.c,
      takeOneShotTexturePack: () => oC.g
    });
    var oC = lC(35977),
      aC = lC(35984)
  },
  35984: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      d: () => PC
    });
    var oC = lC(4711);

    function aC() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const CC = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const DC = new BroadcastChannel(oC.n);
        DC.postMessage({
          stored: CC
        }), DC.close()
      } catch {
        return null
      }
      return CC
    }

    function PC(CC) {
      const DC = "object" === typeof CC && null !== CC ? CC.stored : null;
      return "string" === typeof DC ? DC : null
    }
  },
  35977: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      f: () => aC,
      g: () => PC
    });
    var oC = lC(4711);
    async function aC(CC, DC, lC) {
      let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const PC = AC(await CC.getItem(oC.g, DC));
      if (null === PC || aC()) return null;
      const KC = await CC.getItem(oC.j, DC);
      return aC() ? null : (await async function(CC) {
        await Promise.all([CC.removeItem(oC.g), CC.removeItem(oC.j)])
      }(CC).catch(lC), {
        pack: PC,
        source: "string" === typeof KC ? KC : null
      })
    }

    function PC(CC) {
      return (0, oC.u)() ? Promise.resolve(null) : aC(CC, !1, (CC => {
        console.error("Error removing temporary texture pack: ", CC)
      }), oC.u)
    }

    function AC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const DC = CC.metaData;
      return "object" !== typeof DC || null === DC || "string" !== typeof DC.id ? null : CC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);