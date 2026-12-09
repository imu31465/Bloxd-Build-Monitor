export const id = 61;
export const ids = [61];
export const modules = {
  58369: (ee, Qe, je) => {
    je.d(Qe, {
      startPlayerCountDebug: () => ne
    });
    var le = je(45284),
      Me = je(4462);
    let ae = 0,
      Re = !1;

    function ne() {
      Re || (Re = !0, (0, le.e)((ee => {
        "reset" !== ee.kind || ee.resume || (ae = 0), Ye()
      })), Ye())
    }

    function Ye() {
      const ee = le.g.ids().length;
      0 !== ee && ee !== ae && (ae = ee, (0, Me.p)("playercount", `players ${ee}`))
    }
  },
  45284: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ae,
      g: () => re,
      i: () => Ke
    });
    var le = je(43018),
      Me = je(2388),
      ae = je(1529),
      Re = je(45057),
      ne = je(45066),
      Ye = je(45080);
    const re = new le.b;
    let oe = {};

    function Ke(ee) {
      return oe[ee]
    }
    const ie = new ae.b;

    function Ae(ee) {
      return ie.add(ee)
    }

    function we(ee) {
      ie.callEach(ee, "a roster listener")
    }(0, Ye.g)(Re.bb, (ee => {
      const Qe = (0, ne.c)(Re.bb, ee);
      if (void 0 === Qe) return;
      const je = Qe.Ye.some((ee => {
          let {
            oe: Qe,
            Ke: je
          } = ee;
          return null !== je && re.has(Qe) && re.getName(Qe) !== je
        })),
        {
          added: le,
          removed: ae,
          settingChanges: Ye
        } = re.apply(Qe),
        oe = new Set;
      for (const Me of Ye)
        for (const ee in Me.settings) oe.add(ee);
      const Ke = je || le.length > 0 || ae.length > 0;
      (Ke || oe.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Qe of re.ids()) {
          const je = re.getName(Qe),
            le = re.getSetting(Qe, "hideNameSeed");
          void 0 !== je && void 0 !== le && null !== le && ee.set(je, le)
        }
        Me.e.replaceAll(ee)
      }(), we({
        kind: "roster",
        members: Ke,
        settings: oe
      })
    })), (0, Ye.g)(Re.R, (ee => {
      const Qe = (0, ne.c)(Re.R, ee);
      if (void 0 !== Qe) {
        for (const {
            Tl: ee,
            Ul: je,
            ql: le
          }
          of Qe) oe[ee] = {
          ...oe[ee],
          [je]: le
        };
        we({
          kind: "cosmetics",
          updates: Qe
        })
      }
    })), (0, Ye.c)((() => {
      re.clear(), oe = {}, Me.e.clear(), we({
        kind: "reset",
        resume: !1
      })
    })), (0, Ye.f)((() => {
      re.clear(), we({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43018: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le
    });
    class le {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Qe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const le of ee.Ye) {
          let ee = this.members.get(le.oe);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(le.oe, ee), Qe.added.push(le.oe)), null !== le.Ke && (ee.name = le.Ke), null !== le.ie || le.Ae.length > 0) {
            const je = null === le.ie ? {} : JSON.parse(le.ie);
            Object.assign(ee.settings, je);
            for (const Qe of le.Ae) delete ee.settings[Qe], je[Qe] = void 0;
            Qe.settingChanges.push({
              playerId: le.oe,
              settings: je
            })
          }
        }
        for (const le of ee.fe) {
          const ee = this.members.get(le);
          var je;
          if (ee) this.members.delete(le), Qe.removed.push({
            playerId: le,
            name: null !== (je = ee.name) && void 0 !== je ? je : void 0
          })
        }
        return Qe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : void 0
      }
      getSettings(ee) {
        var Qe;
        return null === (Qe = this.members.get(ee)) || void 0 === Qe ? void 0 : Qe.settings
      }
      getSetting(ee, Qe) {
        var je;
        return null === (je = this.members.get(ee)) || void 0 === je ? void 0 : je.settings[Qe]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);