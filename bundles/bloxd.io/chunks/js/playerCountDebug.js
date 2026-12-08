export const id = 61;
export const ids = [61];
export const modules = {
  58626: (PP, JP, RP) => {
    RP.d(JP, {
      startPlayerCountDebug: () => GP
    });
    var AP = RP(45387),
      fP = RP(4492);
    let sP = 0,
      SP = !1;

    function GP() {
      SP || (SP = !0, (0, AP.e)((PP => {
        "reset" !== PP.kind || PP.resume || (sP = 0), lP()
      })), lP())
    }

    function lP() {
      const PP = AP.i.ids().length;
      0 !== PP && PP !== sP && (sP = PP, (0, fP.e)("playercount", `players ${PP}`))
    }
  },
  45387: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => vP,
      i: () => wP,
      m: () => gP
    });
    var AP = RP(43070),
      fP = RP(2412),
      sP = RP(1551),
      SP = RP(45149),
      GP = RP(45156),
      lP = RP(45168);
    const wP = new AP.e;
    let IP = {};

    function gP(PP) {
      return IP[PP]
    }
    const jP = new sP.e;

    function vP(PP) {
      return jP.add(PP)
    }

    function yP(PP) {
      jP.callEach(PP, "a roster listener")
    }(0, lP.k)(SP.S, (PP => {
      const JP = (0, GP.d)(SP.S, PP);
      if (void 0 === JP) return;
      const RP = JP.GP.some((PP => {
          let {
            lP: JP,
            wP: RP
          } = PP;
          return null !== RP && wP.has(JP) && wP.getName(JP) !== RP
        })),
        {
          added: AP,
          removed: sP,
          settingChanges: lP
        } = wP.apply(JP),
        IP = new Set;
      for (const fP of lP)
        for (const PP in fP.settings) IP.add(PP);
      const gP = RP || AP.length > 0 || sP.length > 0;
      (gP || IP.has("hideNameSeed")) && function() {
        const PP = new Map;
        for (const JP of wP.ids()) {
          const RP = wP.getName(JP),
            AP = wP.getSetting(JP, "hideNameSeed");
          void 0 !== RP && void 0 !== AP && null !== AP && PP.set(RP, AP)
        }
        fP.b.replaceAll(PP)
      }(), yP({
        kind: "roster",
        members: gP,
        settings: IP
      })
    })), (0, lP.k)(SP.K, (PP => {
      const JP = (0, GP.d)(SP.K, PP);
      if (void 0 !== JP) {
        for (const {
            aA: PP,
            YA: RP,
            iA: AP
          }
          of JP) IP[PP] = {
          ...IP[PP],
          [RP]: AP
        };
        yP({
          kind: "cosmetics",
          updates: JP
        })
      }
    })), (0, lP.f)((() => {
      wP.clear(), IP = {}, fP.b.clear(), yP({
        kind: "reset",
        resume: !1
      })
    })), (0, lP.j)((() => {
      wP.clear(), yP({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43070: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      constructor() {
        this.members = new Map
      }
      apply(PP) {
        const JP = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const AP of PP.GP) {
          let PP = this.members.get(AP.lP);
          if (PP || (PP = {
              name: null,
              settings: {}
            }, this.members.set(AP.lP, PP), JP.added.push(AP.lP)), null !== AP.wP && (PP.name = AP.wP), null !== AP.IP || AP.gP.length > 0) {
            const RP = null === AP.IP ? {} : JSON.parse(AP.IP);
            Object.assign(PP.settings, RP);
            for (const JP of AP.gP) delete PP.settings[JP], RP[JP] = void 0;
            JP.settingChanges.push({
              playerId: AP.lP,
              settings: RP
            })
          }
        }
        for (const AP of PP.jP) {
          const PP = this.members.get(AP);
          var RP;
          if (PP) this.members.delete(AP), JP.removed.push({
            playerId: AP,
            name: null !== (RP = PP.name) && void 0 !== RP ? RP : void 0
          })
        }
        return JP
      }
      has(PP) {
        return this.members.has(PP)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : void 0
      }
      getSettings(PP) {
        var JP;
        return null === (JP = this.members.get(PP)) || void 0 === JP ? void 0 : JP.settings
      }
      getSetting(PP, JP) {
        var RP;
        return null === (RP = this.members.get(PP)) || void 0 === RP ? void 0 : RP.settings[JP]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);