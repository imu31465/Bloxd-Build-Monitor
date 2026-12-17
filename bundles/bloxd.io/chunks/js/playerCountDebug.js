export const id = 67;
export const ids = [67];
export const modules = {
  56729: (UU, jU, eU) => {
    eU.d(jU, {
      startPlayerCountDebug: () => KU
    });
    var nU = eU(44465),
      FU = eU(1731);
    let OU = 0,
      pU = !1;

    function KU() {
      pU || (pU = !0, (0, nU.e)((UU => {
        "reset" !== UU.kind || UU.resume || (OU = 0), TU()
      })), TU())
    }

    function TU() {
      const UU = nU.f.ids().length;
      0 !== UU && UU !== OU && (OU = UU, (0, FU.h)("playercount", `players ${UU}`))
    }
  },
  44465: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      f: () => TU,
      g: () => qU
    });
    var nU = eU(2698),
      FU = eU(1670),
      OU = eU(44153),
      pU = eU(44155),
      KU = eU(44174);
    const TU = new class {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const jU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const nU of UU.bO) {
          let UU = this.members.get(nU.MO);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(nU.MO, UU), jU.added.push(nU.MO)), null !== nU.xO && (UU.name = nU.xO), null !== nU.vO || nU.PO.length > 0) {
            const eU = null === nU.vO ? {} : JSON.parse(nU.vO);
            Object.assign(UU.settings, eU);
            for (const jU of nU.PO) delete UU.settings[jU], eU[jU] = void 0;
            jU.settingChanges.push({
              playerId: nU.MO,
              settings: eU
            })
          }
        }
        for (const nU of UU.dO) {
          const UU = this.members.get(nU);
          var eU;
          if (UU) this.members.delete(nU), jU.removed.push({
            playerId: nU,
            name: null !== (eU = UU.name) && void 0 !== eU ? eU : void 0
          })
        }
        return jU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var jU, eU;
        return null !== (jU = null === (eU = this.members.get(UU)) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : void 0
      }
      getSettings(UU) {
        var jU;
        return null === (jU = this.members.get(UU)) || void 0 === jU ? void 0 : jU.settings
      }
      getSetting(UU, jU) {
        var eU;
        return null === (eU = this.members.get(UU)) || void 0 === eU ? void 0 : eU.settings[jU]
      }
      clear() {
        this.members.clear()
      }
    };
    let wU = {};

    function qU(UU) {
      return wU[UU]
    }
    const uU = new FU.e;

    function AU(UU) {
      return uU.add(UU)
    }

    function lU(UU) {
      uU.callEach(UU, "a roster listener")
    }(0, KU.k)(OU.V, (UU => {
      const jU = (0, pU.f)(OU.V, UU);
      if (void 0 === jU) return;
      const eU = jU.bO.some((UU => {
          let {
            MO: jU,
            xO: eU
          } = UU;
          return null !== eU && TU.has(jU) && TU.getName(jU) !== eU
        })),
        {
          added: FU,
          removed: KU,
          settingChanges: wU
        } = TU.apply(jU),
        qU = new Set;
      for (const nU of wU)
        for (const UU in nU.settings) qU.add(UU);
      const uU = eU || FU.length > 0 || KU.length > 0;
      (uU || qU.has("hideNameSeed")) && function() {
        const UU = new Map;
        for (const jU of TU.ids()) {
          const eU = TU.getName(jU),
            nU = TU.getSetting(jU, "hideNameSeed");
          void 0 !== eU && void 0 !== nU && null !== nU && UU.set(eU, nU)
        }
        nU.e.replaceAll(UU)
      }(), lU({
        kind: "roster",
        members: uU,
        settings: qU
      })
    })), (0, KU.k)(OU.I, (UU => {
      const jU = (0, pU.f)(OU.I, UU);
      if (void 0 !== jU) {
        for (const {
            Bj: UU,
            Zj: eU,
            rj: nU
          }
          of jU) wU[UU] = {
          ...wU[UU],
          [eU]: nU
        };
        lU({
          kind: "cosmetics",
          updates: jU
        })
      }
    })), (0, KU.f)((() => {
      TU.clear(), wU = {}, nU.e.clear(), lU({
        kind: "reset",
        resume: !1
      })
    })), (0, KU.h)((() => {
      TU.clear(), lU({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);