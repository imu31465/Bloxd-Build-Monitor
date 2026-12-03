export const id = 61;
export const ids = [61];
export const modules = {
  57659: (UU, uU, FU) => {
    FU.d(uU, {
      startPlayerCountDebug: () => nU
    });
    var tU = FU(44658),
      aU = FU(4437);
    let gU = 0,
      pU = !1;

    function nU() {
      pU || (pU = !0, (0, tU.d)((UU => {
        "reset" !== UU.kind || UU.resume || (gU = 0), NU()
      })), NU())
    }

    function NU() {
      const UU = tU.g.ids().length;
      0 !== UU && UU !== gU && (gU = UU, (0, aU.l)("playercount", `players ${UU}`))
    }
  },
  44658: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => KU,
      g: () => dU,
      j: () => oU
    });
    var tU = FU(42374),
      aU = FU(2406),
      gU = FU(1567),
      pU = FU(44406),
      nU = FU(44411),
      NU = FU(44438);
    const dU = new tU.b;
    let AU = {};

    function oU(UU) {
      return AU[UU]
    }
    const WU = new gU.d;

    function KU(UU) {
      return WU.add(UU)
    }

    function xU(UU) {
      WU.callEach(UU, "a roster listener")
    }(0, NU.m)(pU.R, (UU => {
      const uU = (0, nU.f)(pU.R, UU);
      if (void 0 === uU) return;
      const FU = uU.Lt.some((UU => {
          let {
            et: uU,
            bt: FU
          } = UU;
          return null !== FU && dU.has(uU) && dU.getName(uU) !== FU
        })),
        {
          added: tU,
          removed: gU,
          settingChanges: NU
        } = dU.apply(uU),
        AU = new Set;
      for (const aU of NU)
        for (const UU in aU.settings) AU.add(UU);
      const oU = FU || tU.length > 0 || gU.length > 0;
      (oU || AU.has("hideNameSeed")) && function() {
        const UU = new Map;
        for (const uU of dU.ids()) {
          const FU = dU.getName(uU),
            tU = dU.getSetting(uU, "hideNameSeed");
          void 0 !== FU && void 0 !== tU && null !== tU && UU.set(FU, tU)
        }
        aU.b.replaceAll(UU)
      }(), xU({
        kind: "roster",
        members: oU,
        settings: AU
      })
    })), (0, NU.m)(pU.G, (UU => {
      const uU = (0, nU.f)(pU.G, UU);
      if (void 0 !== uU) {
        for (const {
            PU: UU,
            hU: FU,
            EU: tU
          }
          of uU) AU[UU] = {
          ...AU[UU],
          [FU]: tU
        };
        xU({
          kind: "cosmetics",
          updates: uU
        })
      }
    })), (0, NU.h)((() => {
      dU.clear(), AU = {}, aU.b.clear(), xU({
        kind: "reset",
        resume: !1
      })
    })), (0, NU.l)((() => {
      dU.clear(), xU({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42374: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => tU
    });
    class tU {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const uU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tU of UU.Lt) {
          let UU = this.members.get(tU.et);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(tU.et, UU), uU.added.push(tU.et)), null !== tU.bt && (UU.name = tU.bt), null !== tU.Ct || tU.vt.length > 0) {
            const FU = null === tU.Ct ? {} : JSON.parse(tU.Ct);
            Object.assign(UU.settings, FU);
            for (const uU of tU.vt) delete UU.settings[uU], FU[uU] = void 0;
            uU.settingChanges.push({
              playerId: tU.et,
              settings: FU
            })
          }
        }
        for (const tU of UU.st) {
          const UU = this.members.get(tU);
          var FU;
          if (UU) this.members.delete(tU), uU.removed.push({
            playerId: tU,
            name: null !== (FU = UU.name) && void 0 !== FU ? FU : void 0
          })
        }
        return uU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : void 0
      }
      getSettings(UU) {
        var uU;
        return null === (uU = this.members.get(UU)) || void 0 === uU ? void 0 : uU.settings
      }
      getSetting(UU, uU) {
        var FU;
        return null === (FU = this.members.get(UU)) || void 0 === FU ? void 0 : FU.settings[uU]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);