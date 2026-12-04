export const id = 61;
export const ids = [61];
export const modules = {
  57497: (ss, ds, xs) => {
    xs.d(ds, {
      startPlayerCountDebug: () => Xs
    });
    var fs = xs(44615),
      Bs = xs(4348);
    let Gs = 0,
      Ys = !1;

    function Xs() {
      Ys || (Ys = !0, (0, fs.b)((ss => {
        "reset" !== ss.kind || ss.resume || (Gs = 0), rs()
      })), rs())
    }

    function rs() {
      const ss = fs.d.ids().length;
      0 !== ss && ss !== Gs && (Gs = ss, (0, Bs.k)("playercount", `players ${ss}`))
    }
  },
  44615: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ws,
      d: () => Es,
      h: () => Ns
    });
    var fs = xs(42338),
      Bs = xs(2371),
      Gs = xs(1533),
      Ys = xs(44367),
      Xs = xs(44376),
      rs = xs(44394);
    const Es = new fs.b;
    let qs = {};

    function Ns(ss) {
      return qs[ss]
    }
    const Ks = new Gs.e;

    function ws(ss) {
      return Ks.add(ss)
    }

    function Ls(ss) {
      Ks.callEach(ss, "a roster listener")
    }(0, rs.m)(Ys.X, (ss => {
      const ds = (0, Xs.f)(Ys.X, ss);
      if (void 0 === ds) return;
      const xs = ds.XJ.some((ss => {
          let {
            rJ: ds,
            EJ: xs
          } = ss;
          return null !== xs && Es.has(ds) && Es.getName(ds) !== xs
        })),
        {
          added: fs,
          removed: Gs,
          settingChanges: rs
        } = Es.apply(ds),
        qs = new Set;
      for (const Bs of rs)
        for (const ss in Bs.settings) qs.add(ss);
      const Ns = xs || fs.length > 0 || Gs.length > 0;
      (Ns || qs.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const ds of Es.ids()) {
          const xs = Es.getName(ds),
            fs = Es.getSetting(ds, "hideNameSeed");
          void 0 !== xs && void 0 !== fs && null !== fs && ss.set(xs, fs)
        }
        Bs.e.replaceAll(ss)
      }(), Ls({
        kind: "roster",
        members: Ns,
        settings: qs
      })
    })), (0, rs.m)(Ys.J, (ss => {
      const ds = (0, Xs.f)(Ys.J, ss);
      if (void 0 !== ds) {
        for (const {
            Oj: ss,
            pj: xs,
            uj: fs
          }
          of ds) qs[ss] = {
          ...qs[ss],
          [xs]: fs
        };
        Ls({
          kind: "cosmetics",
          updates: ds
        })
      }
    })), (0, rs.g)((() => {
      Es.clear(), qs = {}, Bs.e.clear(), Ls({
        kind: "reset",
        resume: !1
      })
    })), (0, rs.k)((() => {
      Es.clear(), Ls({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42338: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    class fs {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const ds = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const fs of ss.XJ) {
          let ss = this.members.get(fs.rJ);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(fs.rJ, ss), ds.added.push(fs.rJ)), null !== fs.EJ && (ss.name = fs.EJ), null !== fs.qJ || fs.NJ.length > 0) {
            const xs = null === fs.qJ ? {} : JSON.parse(fs.qJ);
            Object.assign(ss.settings, xs);
            for (const ds of fs.NJ) delete ss.settings[ds], xs[ds] = void 0;
            ds.settingChanges.push({
              playerId: fs.rJ,
              settings: xs
            })
          }
        }
        for (const fs of ss.KJ) {
          const ss = this.members.get(fs);
          var xs;
          if (ss) this.members.delete(fs), ds.removed.push({
            playerId: fs,
            name: null !== (xs = ss.name) && void 0 !== xs ? xs : void 0
          })
        }
        return ds
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var ds, xs;
        return null !== (ds = null === (xs = this.members.get(ss)) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : void 0
      }
      getSettings(ss) {
        var ds;
        return null === (ds = this.members.get(ss)) || void 0 === ds ? void 0 : ds.settings
      }
      getSetting(ss, ds) {
        var xs;
        return null === (xs = this.members.get(ss)) || void 0 === xs ? void 0 : xs.settings[ds]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);