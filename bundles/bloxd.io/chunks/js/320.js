export const id = 320;
export const ids = [320];
export const modules = {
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
  58827: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      packetTapSource: () => dN
    });
    var tN = eN(2468),
      ON = eN(45324),
      VN = eN(7204),
      uN = eN(45584),
      KN = eN(40084),
      HN = eN(21),
      FN = eN(7215);

    function fN(NN) {
      const nN = NN.host(),
        eN = [],
        tN = [NaN, NaN, NaN];
      let VN = Number.MAX_SAFE_INTEGER,
        uN = !1;
      if (null !== nN && void 0 !== nN && nN.isCoreRunning)
        if (nN.api.readPosition(nN.api.localId, tN)) {
          uN = nN.chunks.isLoaded(tN[0], tN[1], tN[2]);
          const NN = nN.api.apiView;
          VN = Math.max(Math.abs(ON.v.localVel(NN, 0, 0)), Math.abs(ON.v.localVel(NN, 0, 1)), Math.abs(ON.v.localVel(NN, 0, 2))), uN || eN.push("the player's chunk isn't stored")
        } else eN.push("the local player hasn't spawned");
      else eN.push("no game session");
      const KN = NN.header();
      let fN = !0;
      if (NN.rendererBound()) {
        var rN, dN;
        const NN = null !== (rN = null === KN || void 0 === KN ? void 0 : KN.firstView) && void 0 !== rN ? rN : FN.Y.NotYet,
          nN = null !== (dN = null === KN || void 0 === KN ? void 0 : KN.renderPending) && void 0 !== dN ? dN : 0;
        NN === FN.Y.NotYet && (fN = !1, eN.push("the first view hasn't drawn")), 0 !== nN && (fN = !1, eN.push(`${nN} renderer jobs pending`))
      }
      const LN = uN ? 0 : 1;
      return {
        gameState: HN.d.get("gameState"),
        playerChunkReady: uN,
        pendingChunks: LN,
        pendingByQueue: {
          playerChunk: LN
        },
        sceneReady: fN,
        notReady: eN,
        playerPosition: tN,
        playerSpeed: VN
      }
    }
    const rN = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function dN(NN) {
      const nN = () => {
          const NN = (0, KN.i)();
          return null !== NN && void 0 !== NN && NN.isCoreRunning ? NN : null
        },
        eN = [0, 0, 0];
      return {
        loadState: () => {
          const eN = fN({
              host: KN.i,
              ...NN
            }),
            tN = nN(),
            [VN, uN, HN] = eN.playerPosition;
          let FN = 0;
          if (tN && Number.isFinite(VN) && Number.isFinite(uN) && Number.isFinite(HN))
            for (const [NN, nN, KN] of rN) tN.chunks.isLoaded(VN + NN * ON.D, uN + nN * ON.D, HN + KN * ON.D) || FN++;
          else FN = 1;
          return {
            ...eN,
            pendingChunks: FN,
            pendingByQueue: {
              ...eN.pendingByQueue,
              toRequest: FN,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var nN, eN;
          return null !== (nN = null === (eN = NN.header()) || void 0 === eN ? void 0 : eN.tickIndex) && void 0 !== nN ? nN : null
        },
        pose: () => {
          const NN = nN();
          if (null === NN || void 0 === NN || !NN.api.readPosition(NN.api.localId, eN)) return null;
          const tN = NN.api.apiView;
          return {
            p: [eN[0], eN[1], eN[2]],
            h: ON.v.heading(tN, 0),
            pi: ON.v.pitch(tN, 0)
          }
        },
        eye: () => {
          const NN = nN();
          if (!NN) return null;
          const eN = NN.api.apiView;
          return [ON.v.FON(eN, 0, 0), ON.v.FON(eN, 0, 1), ON.v.FON(eN, 0, 2)]
        },
        look: NN => {
          const eN = nN();
          return !!eN && (eN.clientApi.turnCamera([NN[0], NN[1], NN[2]], 0), !0)
        },
        move: NN => {
          var eN;
          const tN = nN();
          return null !== (eN = null === tN || void 0 === tN ? void 0 : tN.padMove(NN.x, NN.y, NN.speed, NN.headingOffset, NN.padBits, 0)) && void 0 !== eN && eN
        },
        blockAt: (NN, eN, tN) => {
          const ON = nN();
          return ON ? ON.chunks.zf(NN, eN, tN) : null
        },
        roomPlayers: () => uN.f.ids().length,
        otherPlayerNames: () => {
          var NN;
          const eN = null === (NN = nN()) || void 0 === NN ? void 0 : NN.api.localId;
          return uN.f.ids().filter((NN => +NN !== eN)).map((NN => uN.f.getName(NN))).filter((NN => !!NN))
        },
        clientOption: NN => tN.e.values[NN],
        onTicks: NN => (0, VN.w)((nN => {
          nN > 0 && NN()
        }))
      }
    }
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