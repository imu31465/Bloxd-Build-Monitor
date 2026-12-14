export const id = 62;
export const ids = [62];
export const modules = {
  54376: (TT, wT, NT) => {
    NT.d(wT, {
      startPlayerCountDebug: () => YT
    });
    var dT = NT(42177),
      yT = NT(1608);
    let rT = 0,
      xT = !1;

    function YT() {
      xT || (xT = !0, (0, dT.e)((TT => {
        "reset" !== TT.kind || TT.resume || (rT = 0), GT()
      })), GT())
    }

    function GT() {
      const TT = dT.g.ids().length;
      0 !== TT && TT !== rT && (rT = TT, (0, yT.h)("playercount", `players ${TT}`))
    }
  },
  42177: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => mT,
      g: () => GT,
      j: () => VT
    });
    var dT = NT(2499),
      yT = NT(1544),
      rT = NT(41860),
      xT = NT(41867),
      YT = NT(41879);
    const GT = new class {
      constructor() {
        this.members = new Map
      }
      apply(TT) {
        const wT = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const dT of TT.Zw) {
          let TT = this.members.get(dT.Iw);
          if (TT || (TT = {
              name: null,
              settings: {}
            }, this.members.set(dT.Iw, TT), wT.added.push(dT.Iw)), null !== dT.tw && (TT.name = dT.tw), null !== dT.Qw || dT.Hw.length > 0) {
            const NT = null === dT.Qw ? {} : JSON.parse(dT.Qw);
            Object.assign(TT.settings, NT);
            for (const wT of dT.Hw) delete TT.settings[wT], NT[wT] = void 0;
            wT.settingChanges.push({
              playerId: dT.Iw,
              settings: NT
            })
          }
        }
        for (const dT of TT.TN) {
          const TT = this.members.get(dT);
          var NT;
          if (TT) this.members.delete(dT), wT.removed.push({
            playerId: dT,
            name: null !== (NT = TT.name) && void 0 !== NT ? NT : void 0
          })
        }
        return wT
      }
      has(TT) {
        return this.members.has(TT)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(TT) {
        var wT, NT;
        return null !== (wT = null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : void 0
      }
      getSettings(TT) {
        var wT;
        return null === (wT = this.members.get(TT)) || void 0 === wT ? void 0 : wT.settings
      }
      getSetting(TT, wT) {
        var NT;
        return null === (NT = this.members.get(TT)) || void 0 === NT ? void 0 : NT.settings[wT]
      }
      clear() {
        this.members.clear()
      }
    };
    let oT = {};

    function VT(TT) {
      return oT[TT]
    }
    const hT = new yT.b;

    function mT(TT) {
      return hT.add(TT)
    }

    function WT(TT) {
      hT.callEach(TT, "a roster listener")
    }(0, YT.l)(rT.X, (TT => {
      const wT = (0, xT.d)(rT.X, TT);
      if (void 0 === wT) return;
      const NT = wT.Zw.some((TT => {
          let {
            Iw: wT,
            tw: NT
          } = TT;
          return null !== NT && GT.has(wT) && GT.getName(wT) !== NT
        })),
        {
          added: yT,
          removed: YT,
          settingChanges: oT
        } = GT.apply(wT),
        VT = new Set;
      for (const dT of oT)
        for (const TT in dT.settings) VT.add(TT);
      const hT = NT || yT.length > 0 || YT.length > 0;
      (hT || VT.has("hideNameSeed")) && function() {
        const TT = new Map;
        for (const wT of GT.ids()) {
          const NT = GT.getName(wT),
            dT = GT.getSetting(wT, "hideNameSeed");
          void 0 !== NT && void 0 !== dT && null !== dT && TT.set(NT, dT)
        }
        dT.c.replaceAll(TT)
      }(), WT({
        kind: "roster",
        members: hT,
        settings: VT
      })
    })), (0, YT.l)(rT.K, (TT => {
      const wT = (0, xT.d)(rT.K, TT);
      if (void 0 !== wT) {
        for (const {
            MN: TT,
            uN: NT,
            fN: dT
          }
          of wT) oT[TT] = {
          ...oT[TT],
          [NT]: dT
        };
        WT({
          kind: "cosmetics",
          updates: wT
        })
      }
    })), (0, YT.g)((() => {
      GT.clear(), oT = {}, dT.c.clear(), WT({
        kind: "reset",
        resume: !1
      })
    })), (0, YT.h)((() => {
      GT.clear(), WT({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);