export const id = 69;
export const ids = [69];
export const modules = {
  35859: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      announceStoredTexturePack: () => ws.b,
      takeOneShotTexturePack: () => Ts.i
    });
    var Ts = fs(35865),
      ws = fs(35872)
  },
  35872: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      f: () => Ds
    });
    var Ts = fs(4712);

    function ws() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const Qs = new BroadcastChannel(Ts.l);
        Qs.postMessage({
          stored: ss
        }), Qs.close()
      } catch {
        return null
      }
      return ss
    }

    function Ds(ss) {
      const Qs = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof Qs ? Qs : null
    }
  },
  35865: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      e: () => ws,
      i: () => Ds
    });
    var Ts = fs(4712);
    async function ws(ss, Qs, fs) {
      let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Ds = Ks(await ss.getItem(Ts.h, Qs));
      if (null === Ds || ws()) return null;
      const ls = await ss.getItem(Ts.i, Qs);
      return ws() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(Ts.h), ss.removeItem(Ts.i)])
      }(ss).catch(fs), {
        pack: Ds,
        source: "string" === typeof ls ? ls : null
      })
    }

    function Ds(ss) {
      return (0, Ts.u)() ? Promise.resolve(null) : ws(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), Ts.u)
    }

    function Ks(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const Qs = ss.metaData;
      return "object" !== typeof Qs || null === Qs || "string" !== typeof Qs.id ? null : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);