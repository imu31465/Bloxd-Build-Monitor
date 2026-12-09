export const id = 61;
export const ids = [61];
export const modules = {
  58758: (tt, pt, ht) => {
    ht.d(pt, {
      startPlayerCountDebug: () => Ut
    });
    var Lt = ht(45667),
      Rt = ht(2792);
    let At = 0,
      bt = !1;

    function Ut() {
      bt || (bt = !0, (0, Lt.b)((tt => {
        "reset" !== tt.kind || tt.resume || (At = 0), Gt()
      })), Gt())
    }

    function Gt() {
      const tt = Lt.c.ids().length;
      0 !== tt && tt !== At && (At = tt, (0, Rt.j)("playercount", `players ${tt}`))
    }
  },
  45667: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ot,
      c: () => et,
      g: () => mt
    });
    var Lt = ht(43344),
      Rt = ht(2395),
      At = ht(1518),
      bt = ht(45445),
      Ut = ht(45451),
      Gt = ht(45463);
    const et = new Lt.e;
    let kt = {};

    function mt(tt) {
      return kt[tt]
    }
    const Tt = new At.e;

    function Ot(tt) {
      return Tt.add(tt)
    }

    function rt(tt) {
      Tt.callEach(tt, "a roster listener")
    }(0, Gt.m)(bt.W, (tt => {
      const pt = (0, Ut.h)(bt.W, tt);
      if (void 0 === pt) return;
      const ht = pt.NA.some((tt => {
          let {
            wA: pt,
            xA: ht
          } = tt;
          return null !== ht && et.has(pt) && et.getName(pt) !== ht
        })),
        {
          added: Lt,
          removed: At,
          settingChanges: Gt
        } = et.apply(pt),
        kt = new Set;
      for (const Rt of Gt)
        for (const tt in Rt.settings) kt.add(tt);
      const mt = ht || Lt.length > 0 || At.length > 0;
      (mt || kt.has("hideNameSeed")) && function() {
        const tt = new Map;
        for (const pt of et.ids()) {
          const ht = et.getName(pt),
            Lt = et.getSetting(pt, "hideNameSeed");
          void 0 !== ht && void 0 !== Lt && null !== Lt && tt.set(ht, Lt)
        }
        Rt.e.replaceAll(tt)
      }(), rt({
        kind: "roster",
        members: mt,
        settings: kt
      })
    })), (0, Gt.m)(bt.K, (tt => {
      const pt = (0, Ut.h)(bt.K, tt);
      if (void 0 !== pt) {
        for (const {
            xL: tt,
            HL: ht,
            VL: Lt
          }
          of pt) kt[tt] = {
          ...kt[tt],
          [ht]: Lt
        };
        rt({
          kind: "cosmetics",
          updates: pt
        })
      }
    })), (0, Gt.f)((() => {
      et.clear(), kt = {}, Rt.e.clear(), rt({
        kind: "reset",
        resume: !1
      })
    })), (0, Gt.i)((() => {
      et.clear(), rt({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43344: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const pt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Lt of tt.NA) {
          let tt = this.members.get(Lt.wA);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
            const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
            Object.assign(tt.settings, ht);
            for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
            pt.settingChanges.push({
              playerId: Lt.wA,
              settings: ht
            })
          }
        }
        for (const Lt of tt.cA) {
          const tt = this.members.get(Lt);
          var ht;
          if (tt) this.members.delete(Lt), pt.removed.push({
            playerId: Lt,
            name: null !== (ht = tt.name) && void 0 !== ht ? ht : void 0
          })
        }
        return pt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : void 0
      }
      getSettings(tt) {
        var pt;
        return null === (pt = this.members.get(tt)) || void 0 === pt ? void 0 : pt.settings
      }
      getSetting(tt, pt) {
        var ht;
        return null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.settings[pt]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);