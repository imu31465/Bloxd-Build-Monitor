export const id = 77;
export const ids = [77];
export const modules = {
  38607: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      announceStoredTexturePack: () => Tp.c,
      takeOneShotTexturePack: () => Zp.e
    });
    var Zp = gp(38616),
      Tp = gp(38619)
  },
  38619: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => zp
    });
    var Zp = gp(6018);

    function Tp() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const pp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const op = new BroadcastChannel(Zp.l);
        op.postMessage({
          stored: pp
        }), op.close()
      } catch {
        return null
      }
      return pp
    }

    function zp(pp) {
      const op = "object" === typeof pp && null !== pp ? pp.stored : null;
      return "string" === typeof op ? op : null
    }
  },
  38616: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(6018);
    async function Tp(pp, op, gp) {
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const zp = Op(await pp.getItem(Zp.d, op));
      if (null === zp || Tp()) return null;
      const Dp = await pp.getItem(Zp.h, op);
      return Tp() ? null : (await async function(pp) {
        await Promise.all([pp.removeItem(Zp.d), pp.removeItem(Zp.h)])
      }(pp).catch(gp), {
        pack: zp,
        source: "string" === typeof Dp ? Dp : null
      })
    }

    function zp(pp) {
      return (0, Zp.r)() ? Promise.resolve(null) : Tp(pp, !1, (pp => {
        console.error("Error removing temporary texture pack: ", pp)
      }), Zp.r)
    }

    function Op(pp) {
      if ("object" !== typeof pp || null === pp) return null;
      const op = pp.metaData;
      return "object" !== typeof op || null === op || "string" !== typeof op.id ? null : pp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);