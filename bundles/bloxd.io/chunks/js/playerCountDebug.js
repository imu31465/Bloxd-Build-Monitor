export const id = 61;
export const ids = [61];
export const modules = {
  58821: (NN, nN, eN) => {
    eN.d(nN, {
      startPlayerCountDebug: () => KN
    });
    var tN = eN(45584),
      ON = eN(2892);
    let VN = 0,
      uN = !1;

    function KN() {
      uN || (uN = !0, (0, tN.c)((NN => {
        "reset" !== NN.kind || NN.resume || (VN = 0), HN()
      })), HN())
    }

    function HN() {
      const NN = tN.f.ids().length;
      0 !== NN && NN !== VN && (VN = NN, (0, ON.l)("playercount", `players ${NN}`))
    }
  },
  45584: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => LN,
      f: () => FN,
      i: () => rN
    });
    var tN = eN(43352),
      ON = eN(2435),
      VN = eN(1534),
      uN = eN(45358),
      KN = eN(45365),
      HN = eN(45381);
    const FN = new tN.e;
    let fN = {};

    function rN(NN) {
      return fN[NN]
    }
    const dN = new VN.d;

    function LN(NN) {
      return dN.add(NN)
    }

    function BN(NN) {
      dN.callEach(NN, "a roster listener")
    }(0, HN.l)(uN.W, (NN => {
      const nN = (0, KN.e)(uN.W, NN);
      if (void 0 === nN) return;
      const eN = nN.WV.some((NN => {
          let {
            zV: nN,
            qV: eN
          } = NN;
          return null !== eN && FN.has(nN) && FN.getName(nN) !== eN
        })),
        {
          added: tN,
          removed: VN,
          settingChanges: HN
        } = FN.apply(nN),
        fN = new Set;
      for (const ON of HN)
        for (const NN in ON.settings) fN.add(NN);
      const rN = eN || tN.length > 0 || VN.length > 0;
      (rN || fN.has("hideNameSeed")) && function() {
        const NN = new Map;
        for (const nN of FN.ids()) {
          const eN = FN.getName(nN),
            tN = FN.getSetting(nN, "hideNameSeed");
          void 0 !== eN && void 0 !== tN && null !== tN && NN.set(eN, tN)
        }
        ON.d.replaceAll(NN)
      }(), BN({
        kind: "roster",
        members: rN,
        settings: fN
      })
    })), (0, HN.l)(uN.P, (NN => {
      const nN = (0, KN.e)(uN.P, NN);
      if (void 0 !== nN) {
        for (const {
            nO: NN,
            eO: eN,
            tO: tN
          }
          of nN) fN[NN] = {
          ...fN[NN],
          [eN]: tN
        };
        BN({
          kind: "cosmetics",
          updates: nN
        })
      }
    })), (0, HN.f)((() => {
      FN.clear(), fN = {}, ON.d.clear(), BN({
        kind: "reset",
        resume: !1
      })
    })), (0, HN.h)((() => {
      FN.clear(), BN({
        kind: "reset",
        resume: !0
      })
    }))
  },
  43352: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    class tN {
      constructor() {
        this.members = new Map
      }
      apply(NN) {
        const nN = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const tN of NN.WV) {
          let NN = this.members.get(tN.zV);
          if (NN || (NN = {
              name: null,
              settings: {}
            }, this.members.set(tN.zV, NN), nN.added.push(tN.zV)), null !== tN.qV && (NN.name = tN.qV), null !== tN.AV || tN.nu.length > 0) {
            const eN = null === tN.AV ? {} : JSON.parse(tN.AV);
            Object.assign(NN.settings, eN);
            for (const nN of tN.nu) delete NN.settings[nN], eN[nN] = void 0;
            nN.settingChanges.push({
              playerId: tN.zV,
              settings: eN
            })
          }
        }
        for (const tN of NN.eu) {
          const NN = this.members.get(tN);
          var eN;
          if (NN) this.members.delete(tN), nN.removed.push({
            playerId: tN,
            name: null !== (eN = NN.name) && void 0 !== eN ? eN : void 0
          })
        }
        return nN
      }
      has(NN) {
        return this.members.has(NN)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(NN) {
        var nN, eN;
        return null !== (nN = null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : void 0
      }
      getSettings(NN) {
        var nN;
        return null === (nN = this.members.get(NN)) || void 0 === nN ? void 0 : nN.settings
      }
      getSetting(NN, nN) {
        var eN;
        return null === (eN = this.members.get(NN)) || void 0 === eN ? void 0 : eN.settings[nN]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);