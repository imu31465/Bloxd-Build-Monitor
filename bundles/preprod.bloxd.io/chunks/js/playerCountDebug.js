export const id = 67;
export const ids = [67];
export const modules = {
  56518: (OO, DO, MO) => {
    MO.d(DO, {
      startPlayerCountDebug: () => uO
    });
    var TO = MO(44133),
      SO = MO(1687);
    let HO = 0,
      IO = !1;

    function uO() {
      IO || (IO = !0, (0, TO.c)((OO => {
        "reset" !== OO.kind || OO.resume || (HO = 0), kO()
      })), kO())
    }

    function kO() {
      const OO = TO.g.ids().length;
      0 !== OO && OO !== HO && (HO = OO, (0, SO.f)("playercount", `players ${OO}`))
    }
  },
  44133: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      g: () => kO,
      j: () => QO
    });
    var TO = MO(2605),
      SO = MO(1615),
      HO = MO(43807),
      IO = MO(43813),
      uO = MO(43830);
    const kO = new class {
      constructor() {
        this.members = new Map
      }
      apply(OO) {
        const DO = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const TO of OO.FH) {
          let OO = this.members.get(TO.tH);
          if (OO || (OO = {
              name: null,
              settings: {}
            }, this.members.set(TO.tH, OO), DO.added.push(TO.tH)), null !== TO.oH && (OO.name = TO.oH), null !== TO.vH || TO.VH.length > 0) {
            const MO = null === TO.vH ? {} : JSON.parse(TO.vH);
            Object.assign(OO.settings, MO);
            for (const DO of TO.VH) delete OO.settings[DO], MO[DO] = void 0;
            DO.settingChanges.push({
              playerId: TO.tH,
              settings: MO
            })
          }
        }
        for (const TO of OO.bH) {
          const OO = this.members.get(TO);
          var MO;
          if (OO) this.members.delete(TO), DO.removed.push({
            playerId: TO,
            name: null !== (MO = OO.name) && void 0 !== MO ? MO : void 0
          })
        }
        return DO
      }
      has(OO) {
        return this.members.has(OO)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(OO) {
        var DO, MO;
        return null !== (DO = null === (MO = this.members.get(OO)) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : void 0
      }
      getSettings(OO) {
        var DO;
        return null === (DO = this.members.get(OO)) || void 0 === DO ? void 0 : DO.settings
      }
      getSetting(OO, DO) {
        var MO;
        return null === (MO = this.members.get(OO)) || void 0 === MO ? void 0 : MO.settings[DO]
      }
      clear() {
        this.members.clear()
      }
    };
    let aO = {};

    function QO(OO) {
      return aO[OO]
    }
    const LO = new SO.e;

    function gO(OO) {
      return LO.add(OO)
    }

    function zO(OO) {
      LO.callEach(OO, "a roster listener")
    }(0, uO.n)(HO.T, (OO => {
      const DO = (0, IO.d)(HO.T, OO);
      if (void 0 === DO) return;
      const MO = DO.FH.some((OO => {
          let {
            tH: DO,
            oH: MO
          } = OO;
          return null !== MO && kO.has(DO) && kO.getName(DO) !== MO
        })),
        {
          added: SO,
          removed: uO,
          settingChanges: aO
        } = kO.apply(DO),
        QO = new Set;
      for (const TO of aO)
        for (const OO in TO.settings) QO.add(OO);
      const LO = MO || SO.length > 0 || uO.length > 0;
      (LO || QO.has("hideNameSeed")) && function() {
        const OO = new Map;
        for (const DO of kO.ids()) {
          const MO = kO.getName(DO),
            TO = kO.getSetting(DO, "hideNameSeed");
          void 0 !== MO && void 0 !== TO && null !== TO && OO.set(MO, TO)
        }
        TO.d.replaceAll(OO)
      }(), zO({
        kind: "roster",
        members: LO,
        settings: QO
      })
    })), (0, uO.n)(HO.I, (OO => {
      const DO = (0, IO.d)(HO.I, OO);
      if (void 0 !== DO) {
        for (const {
            ND: OO,
            lD: MO,
            dD: TO
          }
          of DO) aO[OO] = {
          ...aO[OO],
          [MO]: TO
        };
        zO({
          kind: "cosmetics",
          updates: DO
        })
      }
    })), (0, uO.i)((() => {
      kO.clear(), aO = {}, TO.d.clear(), zO({
        kind: "reset",
        resume: !1
      })
    })), (0, uO.l)((() => {
      kO.clear(), zO({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);