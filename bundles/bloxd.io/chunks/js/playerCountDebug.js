export const id = 67;
export const ids = [67];
export const modules = {
  57164: (II, JI, iI) => {
    iI.d(JI, {
      startPlayerCountDebug: () => gI
    });
    var pI = iI(44530),
      rI = iI(1746);
    let mI = 0,
      EI = !1;

    function gI() {
      EI || (EI = !0, (0, pI.b)((II => {
        "reset" !== II.kind || II.resume || (mI = 0), wI()
      })), wI())
    }

    function wI() {
      const II = pI.e.ids().length;
      0 !== II && II !== mI && (mI = II, (0, rI.k)("playercount", `players ${II}`))
    }
  },
  44530: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      e: () => wI,
      i: () => uI
    });
    var pI = iI(2687),
      rI = iI(1683),
      mI = iI(44199),
      EI = iI(44207),
      gI = iI(44227);
    const wI = new class {
      constructor() {
        this.members = new Map
      }
      apply(II) {
        const JI = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pI of II.xJ) {
          let II = this.members.get(pI.kJ);
          if (II || (II = {
              name: null,
              settings: {}
            }, this.members.set(pI.kJ, II), JI.added.push(pI.kJ)), null !== pI.eJ && (II.name = pI.eJ), null !== pI.PJ || pI.DJ.length > 0) {
            const iI = null === pI.PJ ? {} : JSON.parse(pI.PJ);
            Object.assign(II.settings, iI);
            for (const JI of pI.DJ) delete II.settings[JI], iI[JI] = void 0;
            JI.settingChanges.push({
              playerId: pI.kJ,
              settings: iI
            })
          }
        }
        for (const pI of II.LJ) {
          const II = this.members.get(pI);
          var iI;
          if (II) this.members.delete(pI), JI.removed.push({
            playerId: pI,
            name: null !== (iI = II.name) && void 0 !== iI ? iI : void 0
          })
        }
        return JI
      }
      has(II) {
        return this.members.has(II)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(II) {
        var JI, iI;
        return null !== (JI = null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : void 0
      }
      getSettings(II) {
        var JI;
        return null === (JI = this.members.get(II)) || void 0 === JI ? void 0 : JI.settings
      }
      getSetting(II, JI) {
        var iI;
        return null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.settings[JI]
      }
      clear() {
        this.members.clear()
      }
    };
    let MI = {};

    function uI(II) {
      return MI[II]
    }
    const xI = new rI.b;

    function kI(II) {
      return xI.add(II)
    }

    function eI(II) {
      xI.callEach(II, "a roster listener")
    }(0, gI.g)(mI.cb, (II => {
      const JI = (0, EI.f)(mI.cb, II);
      if (void 0 === JI) return;
      const iI = JI.xJ.some((II => {
          let {
            kJ: JI,
            eJ: iI
          } = II;
          return null !== iI && wI.has(JI) && wI.getName(JI) !== iI
        })),
        {
          added: rI,
          removed: gI,
          settingChanges: MI
        } = wI.apply(JI),
        uI = new Set;
      for (const pI of MI)
        for (const II in pI.settings) uI.add(II);
      const xI = iI || rI.length > 0 || gI.length > 0;
      (xI || uI.has("hideNameSeed")) && function() {
        const II = new Map;
        for (const JI of wI.ids()) {
          const iI = wI.getName(JI),
            pI = wI.getSetting(JI, "hideNameSeed");
          void 0 !== iI && void 0 !== pI && null !== pI && II.set(iI, pI)
        }
        pI.b.replaceAll(II)
      }(), eI({
        kind: "roster",
        members: xI,
        settings: uI
      })
    })), (0, gI.g)(mI.Q, (II => {
      const JI = (0, EI.f)(mI.Q, II);
      if (void 0 !== JI) {
        for (const {
            mI: II,
            EI: iI,
            gI: pI
          }
          of JI) MI[II] = {
          ...MI[II],
          [iI]: pI
        };
        eI({
          kind: "cosmetics",
          updates: JI
        })
      }
    })), (0, gI.c)((() => {
      wI.clear(), MI = {}, pI.b.clear(), eI({
        kind: "reset",
        resume: !1
      })
    })), (0, gI.d)((() => {
      wI.clear(), eI({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);