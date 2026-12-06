export const id = 75;
export const ids = [75];
export const modules = {
  36720: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      announceStoredTexturePack: () => os.b,
      takeOneShotTexturePack: () => ks.h
    });
    var ks = ts(36729),
      os = ts(36736)
  },
  36736: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os,
      e: () => Es
    });
    var ks = ts(5193);

    function os() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Cs = new BroadcastChannel(ks.m);
        Cs.postMessage({
          stored: ss
        }), Cs.close()
      } catch {
        return null
      }
      return ss
    }

    function Es(ss) {
      const Cs = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof Cs ? Cs : null
    }
  },
  36729: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => os,
      h: () => Es
    });
    var ks = ts(5193);
    async function os(ss, Cs, ts) {
      let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Es = Ps(await ss.getItem(ks.f, Cs));
      if (null === Es || os()) return null;
      const Os = await ss.getItem(ks.i, Cs);
      return os() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(ks.f), ss.removeItem(ks.i)])
      }(ss).catch(ts), {
        pack: Es,
        source: "string" === typeof Os ? Os : null
      })
    }

    function Es(ss) {
      return (0, ks.v)() ? Promise.resolve(null) : os(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), ks.v)
    }

    function Ps(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Cs = ss.metaData;
      return "object" !== typeof Cs || null === Cs || "string" !== typeof Cs.id ? null : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);