export const id = 61;
export const ids = [61];
export const modules = {
  57463: (ss, Cs, ts) => {
    ts.d(Cs, {
      startPlayerCountDebug: () => Os
    });
    var ks = ts(44405),
      os = ts(4391);
    let Es = 0,
      Ps = !1;

    function Os() {
      Ps || (Ps = !0, (0, ks.b)((ss => {
        "reset" !== ss.kind || ss.resume || (Es = 0), zs()
      })), zs())
    }

    function zs() {
      const ss = ks.f.ids().length;
      0 !== ss && ss !== Es && (Es = ss, (0, os.k)("playercount", `players ${ss}`))
    }
  },
  44405: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => qs,
      f: () => hs,
      j: () => xs
    });
    var ks = ts(42179),
      os = ts(2354),
      Es = ts(1531),
      Ps = ts(44166),
      Os = ts(44172),
      zs = ts(44191);
    const hs = new ks.d;
    let ps = {};

    function xs(ss) {
      return ps[ss]
    }
    const Ds = new Es.b;

    function qs(ss) {
      return Ds.add(ss)
    }

    function fs(ss) {
      Ds.callEach(ss, "a roster listener")
    }(0, zs.j)(Ps.S, (ss => {
      const Cs = (0, Os.e)(Ps.S, ss);
      if (void 0 === Cs) return;
      const ts = Cs.VC.some((ss => {
          let {
            aC: Cs,
            FC: ts
          } = ss;
          return null !== ts && hs.has(Cs) && hs.getName(Cs) !== ts
        })),
        {
          added: ks,
          removed: Es,
          settingChanges: zs
        } = hs.apply(Cs),
        ps = new Set;
      for (const os of zs)
        for (const ss in os.settings) ps.add(ss);
      const xs = ts || ks.length > 0 || Es.length > 0;
      (xs || ps.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const Cs of hs.ids()) {
          const ts = hs.getName(Cs),
            ks = hs.getSetting(Cs, "hideNameSeed");
          void 0 !== ts && void 0 !== ks && null !== ks && ss.set(ts, ks)
        }
        os.c.replaceAll(ss)
      }(), fs({
        kind: "roster",
        members: xs,
        settings: ps
      })
    })), (0, zs.j)(Ps.I, (ss => {
      const Cs = (0, Os.e)(Ps.I, ss);
      if (void 0 !== Cs) {
        for (const {
            jt: ss,
            sk: ts,
            Ck: ks
          }
          of Cs) ps[ss] = {
          ...ps[ss],
          [ts]: ks
        };
        fs({
          kind: "cosmetics",
          updates: Cs
        })
      }
    })), (0, zs.f)((() => {
      hs.clear(), ps = {}, os.c.clear(), fs({
        kind: "reset",
        resume: !1
      })
    })), (0, zs.g)((() => {
      hs.clear(), fs({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42179: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks
    });
    class ks {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Cs = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const ks of ss.VC) {
          let ss = this.members.get(ks.aC);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(ks.aC, ss), Cs.added.push(ks.aC)), null !== ks.FC && (ss.name = ks.FC), null !== ks.BC || ks.bC.length > 0) {
            const ts = null === ks.BC ? {} : JSON.parse(ks.BC);
            Object.assign(ss.settings, ts);
            for (const Cs of ks.bC) delete ss.settings[Cs], ts[Cs] = void 0;
            Cs.settingChanges.push({
              playerId: ks.aC,
              settings: ts
            })
          }
        }
        for (const ks of ss.cC) {
          const ss = this.members.get(ks);
          var ts;
          if (ss) this.members.delete(ks), Cs.removed.push({
            playerId: ks,
            name: null !== (ts = ss.name) && void 0 !== ts ? ts : void 0
          })
        }
        return Cs
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Cs, ts;
        return null !== (Cs = null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : void 0
      }
      getSettings(ss) {
        var Cs;
        return null === (Cs = this.members.get(ss)) || void 0 === Cs ? void 0 : Cs.settings
      }
      getSetting(ss, Cs) {
        var ts;
        return null === (ts = this.members.get(ss)) || void 0 === ts ? void 0 : ts.settings[Cs]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);