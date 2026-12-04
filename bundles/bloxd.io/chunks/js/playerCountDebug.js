export const id = 61;
export const ids = [61];
export const modules = {
  57436: (FF, cF, IF) => {
    IF.d(cF, {
      startPlayerCountDebug: () => iF
    });
    var KF = IF(44257),
      sF = IF(4290);
    let AF = 0,
      uF = !1;

    function iF() {
      uF || (uF = !0, (0, KF.d)((FF => {
        "reset" !== FF.kind || FF.resume || (AF = 0), bF()
      })), bF())
    }

    function bF() {
      const FF = KF.f.ids().length;
      0 !== FF && FF !== AF && (AF = FF, (0, sF.i)("playercount", `players ${FF}`))
    }
  },
  44257: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => QF,
      f: () => oF,
      g: () => GF
    });
    var KF = IF(42025),
      sF = IF(2306),
      AF = IF(1502),
      uF = IF(44055),
      iF = IF(44058),
      bF = IF(44073);
    const oF = new KF.b;
    let rF = {};

    function GF(FF) {
      return rF[FF]
    }
    const kF = new AF.b;

    function QF(FF) {
      return kF.add(FF)
    }

    function YF(FF) {
      kF.callEach(FF, "a roster listener")
    }(0, bF.l)(uF.U, (FF => {
      const cF = (0, iF.f)(uF.U, FF);
      if (void 0 === cF) return;
      const IF = cF.Jc.some((FF => {
          let {
            Sc: cF,
            Vc: IF
          } = FF;
          return null !== IF && oF.has(cF) && oF.getName(cF) !== IF
        })),
        {
          added: KF,
          removed: AF,
          settingChanges: bF
        } = oF.apply(cF),
        rF = new Set;
      for (const sF of bF)
        for (const FF in sF.settings) rF.add(FF);
      const GF = IF || KF.length > 0 || AF.length > 0;
      (GF || rF.has("hideNameSeed")) && function() {
        const FF = new Map;
        for (const cF of oF.ids()) {
          const IF = oF.getName(cF),
            KF = oF.getSetting(cF, "hideNameSeed");
          void 0 !== IF && void 0 !== KF && null !== KF && FF.set(IF, KF)
        }
        sF.c.replaceAll(FF)
      }(), YF({
        kind: "roster",
        members: GF,
        settings: rF
      })
    })), (0, bF.l)(uF.O, (FF => {
      const cF = (0, iF.f)(uF.O, FF);
      if (void 0 !== cF) {
        for (const {
            lI: FF,
            HI: IF,
            OI: KF
          }
          of cF) rF[FF] = {
          ...rF[FF],
          [IF]: KF
        };
        YF({
          kind: "cosmetics",
          updates: cF
        })
      }
    })), (0, bF.g)((() => {
      oF.clear(), rF = {}, sF.c.clear(), YF({
        kind: "reset",
        resume: !1
      })
    })), (0, bF.h)((() => {
      oF.clear(), YF({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42025: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    class KF {
      constructor() {
        this.members = new Map
      }
      apply(FF) {
        const cF = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const KF of FF.Jc) {
          let FF = this.members.get(KF.Sc);
          if (FF || (FF = {
              name: null,
              settings: {}
            }, this.members.set(KF.Sc, FF), cF.added.push(KF.Sc)), null !== KF.Vc && (FF.name = KF.Vc), null !== KF.tc || KF.Rc.length > 0) {
            const IF = null === KF.tc ? {} : JSON.parse(KF.tc);
            Object.assign(FF.settings, IF);
            for (const cF of KF.Rc) delete FF.settings[cF], IF[cF] = void 0;
            cF.settingChanges.push({
              playerId: KF.Sc,
              settings: IF
            })
          }
        }
        for (const KF of FF.fc) {
          const FF = this.members.get(KF);
          var IF;
          if (FF) this.members.delete(KF), cF.removed.push({
            playerId: KF,
            name: null !== (IF = FF.name) && void 0 !== IF ? IF : void 0
          })
        }
        return cF
      }
      has(FF) {
        return this.members.has(FF)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = this.members.get(FF)) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : void 0
      }
      getSettings(FF) {
        var cF;
        return null === (cF = this.members.get(FF)) || void 0 === cF ? void 0 : cF.settings
      }
      getSetting(FF, cF) {
        var IF;
        return null === (IF = this.members.get(FF)) || void 0 === IF ? void 0 : IF.settings[cF]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);