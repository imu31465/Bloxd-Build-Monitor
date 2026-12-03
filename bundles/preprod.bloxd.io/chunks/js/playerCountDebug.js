export const id = 61;
export const ids = [61];
export const modules = {
  57477: (II, RI, sI) => {
    sI.d(RI, {
      startPlayerCountDebug: () => gI
    });
    var WI = sI(44463),
      QI = sI(4371);
    let TI = 0,
      eI = !1;

    function gI() {
      eI || (eI = !0, (0, WI.e)((II => {
        "reset" !== II.kind || II.resume || (TI = 0), MI()
      })), MI())
    }

    function MI() {
      const II = WI.i.ids().length;
      0 !== II && II !== TI && (TI = II, (0, QI.o)("playercount", `players ${II}`))
    }
  },
  44463: (II, RI, sI) => {
    sI.d(RI, {
      e: () => zI,
      i: () => OI,
      m: () => AI
    });
    var WI = sI(42231),
      QI = sI(2456),
      TI = sI(1596),
      eI = sI(44234),
      gI = sI(44239),
      MI = sI(44254);
    const OI = new WI.b;
    let lI = {};

    function AI(II) {
      return lI[II]
    }
    const cI = new TI.d;

    function zI(II) {
      return cI.add(II)
    }

    function JI(II) {
      cI.callEach(II, "a roster listener")
    }(0, MI.j)(eI.cb, (II => {
      const RI = (0, gI.d)(eI.cb, II);
      if (void 0 === RI) return;
      const sI = RI.pW.some((II => {
          let {
            vW: RI,
            KW: sI
          } = II;
          return null !== sI && OI.has(RI) && OI.getName(RI) !== sI
        })),
        {
          added: WI,
          removed: TI,
          settingChanges: MI
        } = OI.apply(RI),
        lI = new Set;
      for (const QI of MI)
        for (const II in QI.settings) lI.add(II);
      const AI = sI || WI.length > 0 || TI.length > 0;
      (AI || lI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const RI of OI.ids()) {
          const sI = OI.getName(RI),
            WI = OI.getSetting(RI, "hideNameSeed");
          void 0 !== sI && void 0 !== WI && null !== WI && II.set(sI, WI)
        }
        QI.e.replaceAll(II)
      }(), JI({
        kind: "roster",
        members: AI,
        settings: lI
      })
    })), (0, MI.j)(eI.P, (II => {
      const RI = (0, gI.d)(eI.P, II);
      if (void 0 !== RI) {
        for (const {
            pI: II,
            vI: sI,
            KI: WI
          }
          of RI) lI[II] = {
          ...lI[II],
          [sI]: WI
        };
        JI({
          kind: "cosmetics",
          updates: RI
        })
      }
    })), (0, MI.f)((() => {
      OI.clear(), lI = {}, QI.e.clear(), JI({
        kind: "reset",
        resume: !1
      })
    })), (0, MI.h)((() => {
      OI.clear(), JI({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42231: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const RI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const WI of II.pW) {
          let II = this.members.get(WI.vW);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(WI.vW, II), RI.added.push(WI.vW)), null !== WI.KW && (II.name = WI.KW), null !== WI.rW || WI.dW.length > 0) {
            const sI = null === WI.rW ? {} : JSON.parse(WI.rW);
            Object.assign(II.settings, sI);
            for (const RI of WI.dW) delete II.settings[RI], sI[RI] = void 0;
            RI.settingChanges.push({
              playerId: WI.vW,
              settings: sI
            })
          }
        }
        for (const WI of II.jW) {
          const II = this.members.get(WI);
          var sI;
          if (II) this.members.delete(WI), RI.removed.push({
            playerId: WI,
            name: null !== (sI = II.name) && void 0 !== sI ? sI : void 0
          })
        }
        return RI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var RI, sI;
        return null !== (RI = null === (sI = this.members.get(II)) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : void 0
      }
      getSettings(II) {
        var RI;
        return null === (RI = this.members.get(II)) || void 0 === RI ? void 0 : RI.settings
      }
      getSetting(II, RI) {
        var sI;
        return null === (sI = this.members.get(II)) || void 0 === sI ? void 0 : sI.settings[RI]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);