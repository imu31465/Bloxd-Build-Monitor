export const id = 76;
export const ids = [76];
export const modules = {
  37625: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      announceStoredTexturePack: () => Rt.c,
      takeOneShotTexturePack: () => Lt.h
    });
    var Lt = ht(37629),
      Rt = ht(37634)
  },
  37634: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      f: () => At
    });
    var Lt = ht(5653);

    function Rt() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const pt = new BroadcastChannel(Lt.l);
        pt.postMessage({
          stored: tt
        }), pt.close()
      } catch {
        return null
      }
      return tt
    }

    function At(tt) {
      const pt = "object" === typeof tt && null !== tt ? tt.stored : null;
      return "string" === typeof pt ? pt : null
    }
  },
  37629: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => Rt,
      h: () => At
    });
    var Lt = ht(5653);
    async function Rt(tt, pt, ht) {
      let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const At = bt(await tt.getItem(Lt.f, pt));
      if (null === At || Rt()) return null;
      const Ut = await tt.getItem(Lt.h, pt);
      return Rt() ? null : (await async function(tt) {
        await Promise.all([tt.removeItem(Lt.f), tt.removeItem(Lt.h)])
      }(tt).catch(ht), {
        pack: At,
        source: "string" === typeof Ut ? Ut : null
      })
    }

    function At(tt) {
      return (0, Lt.s)() ? Promise.resolve(null) : Rt(tt, !1, (tt => {
        console.error("Error removing temporary texture pack: ", tt)
      }), Lt.s)
    }

    function bt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const pt = tt.metaData;
      return "object" !== typeof pt || null === pt || "string" !== typeof pt.id ? null : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);