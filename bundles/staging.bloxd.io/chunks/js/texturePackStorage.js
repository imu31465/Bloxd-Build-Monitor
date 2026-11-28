export const id = 68;
export const ids = [68];
export const modules = {
  35537: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      announceStoredTexturePack: () => qt.c,
      takeOneShotTexturePack: () => dt.m
    });
    var dt = bt(35546),
      qt = bt(35553)
  },
  35553: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      e: () => Kt
    });
    var dt = bt(4472);

    function qt() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const jt = new BroadcastChannel(dt.n);
        jt.postMessage({
          stored: tt
        }), jt.close()
      } catch {
        return null
      }
      return tt
    }

    function Kt(tt) {
      const jt = "object" === typeof tt && null !== tt ? tt.stored : null;
      return "string" === typeof jt ? jt : null
    }
  },
  35546: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => qt,
      m: () => Kt
    });
    var dt = bt(4472);
    async function qt(tt, jt, bt) {
      let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Kt = Wt(await tt.getItem(dt.h, jt));
      if (null === Kt || qt()) return null;
      const Dt = await tt.getItem(dt.j, jt);
      return qt() ? null : (await async function(tt) {
        await Promise.all([tt.removeItem(dt.h), tt.removeItem(dt.j)])
      }(tt).catch(bt), {
        pack: Kt,
        source: "string" === typeof Dt ? Dt : null
      })
    }

    function Kt(tt) {
      return (0, dt.v)() ? Promise.resolve(null) : qt(tt, !1, (tt => {
        console.error("Error removing temporary texture pack: ", tt)
      }), dt.v)
    }

    function Wt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const jt = tt.metaData;
      return "object" !== typeof jt || null === jt || "string" !== typeof jt.id ? null : tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);