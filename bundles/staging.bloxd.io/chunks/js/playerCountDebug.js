export const id = 61;
export const ids = [61];
export const modules = {
  57486: (ss, Ms, qs) => {
    qs.d(Ms, {
      startPlayerCountDebug: () => gs
    });
    var Ps = qs(44354),
      as = qs(4321);
    let Ys = 0,
      bs = !1;

    function gs() {
      bs || (bs = !0, (0, Ps.d)((ss => {
        "reset" !== ss.kind || ss.resume || (Ys = 0), vs()
      })), vs())
    }

    function vs() {
      const ss = Ps.g.ids().length;
      0 !== ss && ss !== Ys && (Ys = ss, (0, as.k)("playercount", `players ${ss}`))
    }
  },
  44354: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => os,
      g: () => Fs,
      i: () => Xs
    });
    var Ps = qs(42112),
      as = qs(2380),
      Ys = qs(1572),
      bs = qs(44153),
      gs = qs(44156),
      vs = qs(44171);
    const Fs = new Ps.e;
    let zs = {};

    function Xs(ss) {
      return zs[ss]
    }
    const ds = new Ys.c;

    function os(ss) {
      return ds.add(ss)
    }

    function Bs(ss) {
      ds.callEach(ss, "a roster listener")
    }(0, vs.j)(bs.Z, (ss => {
      const Ms = (0, gs.f)(bs.Z, ss);
      if (void 0 === Ms) return;
      const qs = Ms.WM.some((ss => {
          let {
            EM: Ms,
            cM: qs
          } = ss;
          return null !== qs && Fs.has(Ms) && Fs.getName(Ms) !== qs
        })),
        {
          added: Ps,
          removed: Ys,
          settingChanges: vs
        } = Fs.apply(Ms),
        zs = new Set;
      for (const as of vs)
        for (const ss in as.settings) zs.add(ss);
      const Xs = qs || Ps.length > 0 || Ys.length > 0;
      (Xs || zs.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const Ms of Fs.ids()) {
          const qs = Fs.getName(Ms),
            Ps = Fs.getSetting(Ms, "hideNameSeed");
          void 0 !== qs && void 0 !== Ps && null !== Ps && ss.set(qs, Ps)
        }
        as.c.replaceAll(ss)
      }(), Bs({
        kind: "roster",
        members: Xs,
        settings: zs
      })
    })), (0, vs.j)(bs.O, (ss => {
      const Ms = (0, gs.f)(bs.O, ss);
      if (void 0 !== Ms) {
        for (const {
            yq: ss,
            Cq: qs,
            eq: Ps
          }
          of Ms) zs[ss] = {
          ...zs[ss],
          [qs]: Ps
        };
        Bs({
          kind: "cosmetics",
          updates: Ms
        })
      }
    })), (0, vs.e)((() => {
      Fs.clear(), zs = {}, as.c.clear(), Bs({
        kind: "reset",
        resume: !1
      })
    })), (0, vs.h)((() => {
      Fs.clear(), Bs({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42112: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Ms = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Ps of ss.WM) {
          let ss = this.members.get(Ps.EM);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(Ps.EM, ss), Ms.added.push(Ps.EM)), null !== Ps.cM && (ss.name = Ps.cM), null !== Ps.SM || Ps.pM.length > 0) {
            const qs = null === Ps.SM ? {} : JSON.parse(Ps.SM);
            Object.assign(ss.settings, qs);
            for (const Ms of Ps.pM) delete ss.settings[Ms], qs[Ms] = void 0;
            Ms.settingChanges.push({
              playerId: Ps.EM,
              settings: qs
            })
          }
        }
        for (const Ps of ss.HM) {
          const ss = this.members.get(Ps);
          var qs;
          if (ss) this.members.delete(Ps), Ms.removed.push({
            playerId: Ps,
            name: null !== (qs = ss.name) && void 0 !== qs ? qs : void 0
          })
        }
        return Ms
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Ms, qs;
        return null !== (Ms = null === (qs = this.members.get(ss)) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : void 0
      }
      getSettings(ss) {
        var Ms;
        return null === (Ms = this.members.get(ss)) || void 0 === Ms ? void 0 : Ms.settings
      }
      getSetting(ss, Ms) {
        var qs;
        return null === (qs = this.members.get(ss)) || void 0 === qs ? void 0 : qs.settings[Ms]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);