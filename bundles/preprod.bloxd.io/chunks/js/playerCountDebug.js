export const id = 65;
export const ids = [65];
export const modules = {
  56474: (DD, JD, FD) => {
    FD.d(JD, {
      startPlayerCountDebug: () => dD
    });
    var kD = FD(44158),
      sD = FD(1633);
    let UD = 0,
      xD = !1;

    function dD() {
      xD || (xD = !0, (0, kD.d)((DD => {
        "reset" !== DD.kind || DD.resume || (UD = 0), uD()
      })), uD())
    }

    function uD() {
      const DD = kD.h.ids().length;
      0 !== DD && DD !== UD && (UD = DD, (0, sD.h)("playercount", `players ${DD}`))
    }
  },
  44158: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => uD,
      l: () => zD
    });
    var kD = FD(2719),
      sD = FD(1573),
      UD = FD(43852),
      xD = FD(43855),
      dD = FD(43873);
    const uD = new class {
      constructor() {
        this.members = new Map
      }
      apply(DD) {
        const JD = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kD of DD.kF) {
          let DD = this.members.get(kD.sF);
          if (DD || (DD = {
              name: null,
              settings: {}
            }, this.members.set(kD.sF, DD), JD.added.push(kD.sF)), null !== kD.UF && (DD.name = kD.UF), null !== kD.xF || kD.dF.length > 0) {
            const FD = null === kD.xF ? {} : JSON.parse(kD.xF);
            Object.assign(DD.settings, FD);
            for (const JD of kD.dF) delete DD.settings[JD], FD[JD] = void 0;
            JD.settingChanges.push({
              playerId: kD.sF,
              settings: FD
            })
          }
        }
        for (const kD of DD.uF) {
          const DD = this.members.get(kD);
          var FD;
          if (DD) this.members.delete(kD), JD.removed.push({
            playerId: kD,
            name: null !== (FD = DD.name) && void 0 !== FD ? FD : void 0
          })
        }
        return JD
      }
      has(DD) {
        return this.members.has(DD)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(DD) {
        var JD, FD;
        return null !== (JD = null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : void 0
      }
      getSettings(DD) {
        var JD;
        return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
      }
      getSetting(DD, JD) {
        var FD;
        return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
      }
      clear() {
        this.members.clear()
      }
    };
    let pD = {};

    function zD(DD) {
      return pD[DD]
    }
    const jD = new sD.c;

    function tD(DD) {
      return jD.add(DD)
    }

    function eD(DD) {
      jD.callEach(DD, "a roster listener")
    }(0, dD.l)(UD.bb, (DD => {
      const JD = (0, xD.d)(UD.bb, DD);
      if (void 0 === JD) return;
      const FD = JD.kF.some((DD => {
          let {
            sF: JD,
            UF: FD
          } = DD;
          return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
        })),
        {
          added: sD,
          removed: dD,
          settingChanges: pD
        } = uD.apply(JD),
        zD = new Set;
      for (const kD of pD)
        for (const DD in kD.settings) zD.add(DD);
      const jD = FD || sD.length > 0 || dD.length > 0;
      (jD || zD.has("hideNameSeed")) && function() {
        const DD = new Map;
        for (const JD of uD.ids()) {
          const FD = uD.getName(JD),
            kD = uD.getSetting(JD, "hideNameSeed");
          void 0 !== FD && void 0 !== kD && null !== kD && DD.set(FD, kD)
        }
        kD.b.replaceAll(DD)
      }(), eD({
        kind: "roster",
        members: jD,
        settings: zD
      })
    })), (0, dD.l)(UD.Q, (DD => {
      const JD = (0, xD.d)(UD.Q, DD);
      if (void 0 !== JD) {
        for (const {
            GD: DD,
            BD: FD,
            LD: kD
          }
          of JD) pD[DD] = {
          ...pD[DD],
          [FD]: kD
        };
        eD({
          kind: "cosmetics",
          updates: JD
        })
      }
    })), (0, dD.f)((() => {
      uD.clear(), pD = {}, kD.b.clear(), eD({
        kind: "reset",
        resume: !1
      })
    })), (0, dD.i)((() => {
      uD.clear(), eD({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);