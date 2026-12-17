export const id = 82;
export const ids = [82];
export const modules = {
  39216: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      announceStoredTexturePack: () => SO.d,
      takeOneShotTexturePack: () => TO.h
    });
    var TO = MO(39222),
      SO = MO(39231)
  },
  39231: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      e: () => HO
    });
    var TO = MO(6173);

    function SO() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const DO = new BroadcastChannel(TO.l);
        DO.postMessage({
          stored: OO
        }), DO.close()
      } catch {
        return null
      }
      return OO
    }

    function HO(OO) {
      const DO = "object" === typeof OO && null !== OO ? OO.stored : null;
      return "string" === typeof DO ? DO : null
    }
  },
  39222: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => SO,
      h: () => HO
    });
    var TO = MO(6173);
    async function SO(OO, DO, MO) {
      let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const HO = IO(await OO.getItem(TO.h, DO));
      if (null === HO || SO()) return null;
      const uO = await OO.getItem(TO.k, DO);
      return SO() ? null : (await async function(OO) {
        await Promise.all([OO.removeItem(TO.h), OO.removeItem(TO.k)])
      }(OO).catch(MO), {
        pack: HO,
        source: "string" === typeof uO ? uO : null
      })
    }

    function HO(OO) {
      return (0, TO.s)() ? Promise.resolve(null) : SO(OO, !1, (OO => {
        console.error("Error removing temporary texture pack: ", OO)
      }), TO.s)
    }

    function IO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const DO = OO.metaData;
      return "object" !== typeof DO || null === DO || "string" !== typeof DO.id ? null : OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);