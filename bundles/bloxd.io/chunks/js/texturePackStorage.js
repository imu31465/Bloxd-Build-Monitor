export const id = 75;
export const ids = [75];
export const modules = {
  36879: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      announceStoredTexturePack: () => Bs.d,
      takeOneShotTexturePack: () => fs.g
    });
    var fs = xs(36885),
      Bs = xs(36894)
  },
  36894: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      g: () => Gs
    });
    var fs = xs(5134);

    function Bs() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ss = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ds = new BroadcastChannel(fs.m);
        ds.postMessage({
          stored: ss
        }), ds.close()
      } catch {
        return null
      }
      return ss
    }

    function Gs(ss) {
      const ds = "object" === typeof ss && null !== ss ? ss.stored : null;
      return "string" === typeof ds ? ds : null
    }
  },
  36885: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      g: () => Gs
    });
    var fs = xs(5134);
    async function Bs(ss, ds, xs) {
      let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Gs = Ys(await ss.getItem(fs.g, ds));
      if (null === Gs || Bs()) return null;
      const Xs = await ss.getItem(fs.i, ds);
      return Bs() ? null : (await async function(ss) {
        await Promise.all([ss.removeItem(fs.g), ss.removeItem(fs.i)])
      }(ss).catch(xs), {
        pack: Gs,
        source: "string" === typeof Xs ? Xs : null
      })
    }

    function Gs(ss) {
      return (0, fs.v)() ? Promise.resolve(null) : Bs(ss, !1, (ss => {
        console.error("Error removing temporary texture pack: ", ss)
      }), fs.v)
    }

    function Ys(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const ds = ss.metaData;
      return "object" !== typeof ds || null === ds || "string" !== typeof ds.id ? null : ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);