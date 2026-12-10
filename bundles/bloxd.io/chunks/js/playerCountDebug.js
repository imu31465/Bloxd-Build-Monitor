export const id = 61;
export const ids = [61];
export const modules = {
  58466: (ss, ws, Gs) => {
    Gs.d(ws, {
      startPlayerCountDebug: () => Ks
    });
    var us = Gs(45299),
      ns = Gs(2745);
    let cs = 0,
      Es = !1;

    function Ks() {
      Es || (Es = !0, (0, us.c)((ss => {
        "reset" !== ss.kind || ss.resume || (cs = 0), bs()
      })), bs())
    }

    function bs() {
      const ss = us.d.ids().length;
      0 !== ss && ss !== cs && (cs = ss, (0, ns.l)("playercount", `players ${ss}`))
    }
  },
  45299: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => xs,
      d: () => os,
      e: () => Us
    });
    var us = Gs(43068),
      ns = Gs(2314),
      cs = Gs(1496),
      Es = Gs(45108),
      Ks = Gs(45112),
      bs = Gs(45123);
    const os = new us.b;
    let Zs = {};

    function Us(ss) {
      return Zs[ss]
    }
    const Ps = new cs.c;

    function xs(ss) {
      return Ps.add(ss)
    }

    function qs(ss) {
      Ps.callEach(ss, "a roster listener")
    }(0, bs.o)(Es.V, (ss => {
      const ws = (0, Ks.f)(Es.V, ss);
      if (void 0 === ws) return;
      const Gs = ws.dc.some((ss => {
          let {
            sE: ws,
            wE: Gs
          } = ss;
          return null !== Gs && os.has(ws) && os.getName(ws) !== Gs
        })),
        {
          added: us,
          removed: cs,
          settingChanges: bs
        } = os.apply(ws),
        Zs = new Set;
      for (const ns of bs)
        for (const ss in ns.settings) Zs.add(ss);
      const Us = Gs || us.length > 0 || cs.length > 0;
      (Us || Zs.has("hideNameSeed")) && function() {
        const ss = new Map;
        for (const ws of os.ids()) {
          const Gs = os.getName(ws),
            us = os.getSetting(ws, "hideNameSeed");
          void 0 !== Gs && void 0 !== us && null !== us && ss.set(Gs, us)
        }
        ns.b.replaceAll(ss)
      }(), qs({
        kind: "roster",
        members: Us,
        settings: Zs
      })
    })), (0, bs.o)(Es.M, (ss => {
      const ws = (0, Ks.f)(Es.M, ss);
      if (void 0 !== ws) {
        for (const {
            Yu: ss,
            au: Gs,
            fu: us
          }
          of ws) Zs[ss] = {
          ...Zs[ss],
          [Gs]: us
        };
        qs({
          kind: "cosmetics",
          updates: ws
        })
      }
    })), (0, bs.i)((() => {
      os.clear(), Zs = {}, ns.b.clear(), qs({
        kind: "reset",
        resume: !1
      })
    })), (0, bs.l)((() => {
      os.clear(), qs({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43068: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us
    });
    class us {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const ws = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const us of ss.dc) {
          let ss = this.members.get(us.sE);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(us.sE, ss), ws.added.push(us.sE)), null !== us.wE && (ss.name = us.wE), null !== us.GE || us.uE.length > 0) {
            const Gs = null === us.GE ? {} : JSON.parse(us.GE);
            Object.assign(ss.settings, Gs);
            for (const ws of us.uE) delete ss.settings[ws], Gs[ws] = void 0;
            ws.settingChanges.push({
              playerId: us.sE,
              settings: Gs
            })
          }
        }
        for (const us of ss.nE) {
          const ss = this.members.get(us);
          var Gs;
          if (ss) this.members.delete(us), ws.removed.push({
            playerId: us,
            name: null !== (Gs = ss.name) && void 0 !== Gs ? Gs : void 0
          })
        }
        return ws
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var ws, Gs;
        return null !== (ws = null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : void 0
      }
      getSettings(ss) {
        var ws;
        return null === (ws = this.members.get(ss)) || void 0 === ws ? void 0 : ws.settings
      }
      getSetting(ss, ws) {
        var Gs;
        return null === (Gs = this.members.get(ss)) || void 0 === Gs ? void 0 : Gs.settings[ws]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);