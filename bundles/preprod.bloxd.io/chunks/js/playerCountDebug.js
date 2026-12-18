export const id = 67;
export const ids = [67];
export const modules = {
  56037: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      startPlayerCountDebug: () => te
    });
    var Me = Ne(44052),
      qe = Ne(1723);
    let ye = 0,
      Ye = !1;

    function te() {
      Ye || (Ye = !0, (0, Me.e)((ee => {
        "reset" !== ee.kind || ee.resume || (ye = 0), le()
      })), le())
    }

    function le() {
      const ee = Me.f.ids().length;
      0 !== ee && ee !== ye && (ye = ee, (0, qe.l)("playercount", `players ${ee}`))
    }
  },
  44052: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      f: () => le,
      g: () => Qe
    });
    var Me = Ne(2645),
      qe = Ne(1665),
      ye = Ne(43694),
      Ye = Ne(43698),
      te = Ne(43713);
    const le = new class {
      constructor() {
        this.members = new Map
      }
      apply(ee) {
        const Pe = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Me of ee.ge) {
          let ee = this.members.get(Me.Ge);
          if (ee || (ee = {
              name: null,
              settings: {}
            }, this.members.set(Me.Ge, ee), Pe.added.push(Me.Ge)), null !== Me.Be && (ee.name = Me.Be), null !== Me.Ce || Me.fe.length > 0) {
            const Ne = null === Me.Ce ? {} : JSON.parse(Me.Ce);
            Object.assign(ee.settings, Ne);
            for (const Pe of Me.fe) delete ee.settings[Pe], Ne[Pe] = void 0;
            Pe.settingChanges.push({
              playerId: Me.Ge,
              settings: Ne
            })
          }
        }
        for (const Me of ee.Ie) {
          const ee = this.members.get(Me);
          var Ne;
          if (ee) this.members.delete(Me), Pe.removed.push({
            playerId: Me,
            name: null !== (Ne = ee.name) && void 0 !== Ne ? Ne : void 0
          })
        }
        return Pe
      }
      has(ee) {
        return this.members.has(ee)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ee) {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = this.members.get(ee)) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : void 0
      }
      getSettings(ee) {
        var Pe;
        return null === (Pe = this.members.get(ee)) || void 0 === Pe ? void 0 : Pe.settings
      }
      getSetting(ee, Pe) {
        var Ne;
        return null === (Ne = this.members.get(ee)) || void 0 === Ne ? void 0 : Ne.settings[Pe]
      }
      clear() {
        this.members.clear()
      }
    };
    let se = {};

    function Qe(ee) {
      return se[ee]
    }
    const xe = new qe.e;

    function Re(ee) {
      return xe.add(ee)
    }

    function Le(ee) {
      xe.callEach(ee, "a roster listener")
    }(0, te.o)(ye.bb, (ee => {
      const Pe = (0, Ye.g)(ye.bb, ee);
      if (void 0 === Pe) return;
      const Ne = Pe.ge.some((ee => {
          let {
            Ge: Pe,
            Be: Ne
          } = ee;
          return null !== Ne && le.has(Pe) && le.getName(Pe) !== Ne
        })),
        {
          added: qe,
          removed: te,
          settingChanges: se
        } = le.apply(Pe),
        Qe = new Set;
      for (const Me of se)
        for (const ee in Me.settings) Qe.add(ee);
      const xe = Ne || qe.length > 0 || te.length > 0;
      (xe || Qe.has("hideNameSeed")) && function() {
        const ee = new Map;
        for (const Pe of le.ids()) {
          const Ne = le.getName(Pe),
            Me = le.getSetting(Pe, "hideNameSeed");
          void 0 !== Ne && void 0 !== Me && null !== Me && ee.set(Ne, Me)
        }
        Me.d.replaceAll(ee)
      }(), Le({
        kind: "roster",
        members: xe,
        settings: Qe
      })
    })), (0, te.o)(ye.U, (ee => {
      const Pe = (0, Ye.g)(ye.U, ee);
      if (void 0 !== Pe) {
        for (const {
            jN: ee,
            KN: Ne,
            zN: Me
          }
          of Pe) se[ee] = {
          ...se[ee],
          [Ne]: Me
        };
        Le({
          kind: "cosmetics",
          updates: Pe
        })
      }
    })), (0, te.h)((() => {
      le.clear(), se = {}, Me.d.clear(), Le({
        kind: "reset",
        resume: !1
      })
    })), (0, te.k)((() => {
      le.clear(), Le({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);