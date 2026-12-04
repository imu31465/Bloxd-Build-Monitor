export const id = 75;
export const ids = [75];
export const modules = {
  36612: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      announceStoredTexturePack: () => as.b,
      takeOneShotTexturePack: () => Ps.k
    });
    var Ps = qs(36618),
      as = qs(36625)
  },
  36625: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      e: () => Ys
    });
    var Ps = qs(5093);

    function as() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Ms = new BroadcastChannel(Ps.m);
        Ms.postMessage({
          stored: ss
        }), Ms.close()
      } catch {
        return null
      }
      return ss
    }

    function Ys(ss) {
      const Ms = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof Ms ? Ms : null
    }
  },
  36618: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      k: () => Ys
    });
    var Ps = qs(5093);
    async function as(ss, Ms, qs) {
      let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ys = bs(await ss.getItem(Ps.f, Ms));
      if (null === Ys || as()) return null;
      const gs = await ss.getItem(Ps.i, Ms);
      return as() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(Ps.f), ss.removeItem(Ps.i)])
      }(ss).catch(qs), {
        pack: Ys,
        source: "string" === typeof gs ? gs : null
      })
    }

    function Ys(ss) {
      return (0, Ps.v)() ? Promise.resolve(null) : as(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), Ps.v)
    }

    function bs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Ms = ss.metaData;
      return "object" !== typeof Ms || null === Ms || "string" !== typeof Ms.id ? null : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);