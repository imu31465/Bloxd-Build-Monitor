export const id = 77;
export const ids = [77];
export const modules = {
  38430: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      announceStoredTexturePack: () => LO.e,
      takeOneShotTexturePack: () => kO.j
    });
    var kO = EO(38433),
      LO = EO(38442)
  },
  38442: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      h: () => zO
    });
    var kO = EO(5790);

    function LO() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const OO = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const yO = new BroadcastChannel(kO.m);
        yO.postMessage({
          stored: OO
        }), yO.close()
      } catch {
        return null
      }
      return OO
    }

    function zO(OO) {
      const yO = "object" === typeof OO && null !== OO ? OO.stored : null;
      return "string" === typeof yO ? yO : null
    }
  },
  38433: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      i: () => LO,
      j: () => zO
    });
    var kO = EO(5790);
    async function LO(OO, yO, EO) {
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const zO = nO(await OO.getItem(kO.i, yO));
      if (null === zO || LO()) return null;
      const dO = await OO.getItem(kO.l, yO);
      return LO() ? null : (await async function(OO) {
        await Promise.all([OO.removeItem(kO.i), OO.removeItem(kO.l)])
      }(OO).catch(EO), {
        pack: zO,
        source: "string" === typeof dO ? dO : null
      })
    }

    function zO(OO) {
      return (0, kO.t)() ? Promise.resolve(null) : LO(OO, !1, (OO => {
        console.error("Error removing temporary texture pack: ", OO)
      }), kO.t)
    }

    function nO(OO) {
      if ("object" !== typeof OO || null === OO) return null;
      const yO = OO.metaData;
      return "object" !== typeof yO || null === yO || "string" !== typeof yO.id ? null : OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);