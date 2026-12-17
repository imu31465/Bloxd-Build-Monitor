export const id = 354;
export const ids = [354];
export const modules = {
  44465: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => AU,
      f: () => TU,
      g: () => qU
    });
    var nU = eU(2698),
      FU = eU(1670),
      OU = eU(44153),
      pU = eU(44155),
      KU = eU(44174);
    const TU = new class {
      constructor() {
        this.members = new Map
      }
      apply(UU) {
        const jU = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const nU of UU.bO) {
          let UU = this.members.get(nU.MO);
          if (UU || (UU = {
              name: null,
              settings: {}
            }, this.members.set(nU.MO, UU), jU.added.push(nU.MO)), null !== nU.xO && (UU.name = nU.xO), null !== nU.vO || nU.PO.length > 0) {
            const eU = null === nU.vO ? {} : JSON.parse(nU.vO);
            Object.assign(UU.settings, eU);
            for (const jU of nU.PO) delete UU.settings[jU], eU[jU] = void 0;
            jU.settingChanges.push({
              playerId: nU.MO,
              settings: eU
            })
          }
        }
        for (const nU of UU.dO) {
          const UU = this.members.get(nU);
          var eU;
          if (UU) this.members.delete(nU), jU.removed.push({
            playerId: nU,
            name: null !== (eU = UU.name) && void 0 !== eU ? eU : void 0
          })
        }
        return jU
      }
      has(UU) {
        return this.members.has(UU)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(UU) {
        var jU, eU;
        return null !== (jU = null === (eU = this.members.get(UU)) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : void 0
      }
      getSettings(UU) {
        var jU;
        return null === (jU = this.members.get(UU)) || void 0 === jU ? void 0 : jU.settings
      }
      getSetting(UU, jU) {
        var eU;
        return null === (eU = this.members.get(UU)) || void 0 === eU ? void 0 : eU.settings[jU]
      }
      clear() {
        this.members.clear()
      }
    };
    let wU = {};

    function qU(UU) {
      return wU[UU]
    }
    const uU = new FU.e;

    function AU(UU) {
      return uU.add(UU)
    }

    function lU(UU) {
      uU.callEach(UU, "a roster listener")
    }(0, KU.k)(OU.V, (UU => {
      const jU = (0, pU.f)(OU.V, UU);
      if (void 0 === jU) return;
      const eU = jU.bO.some((UU => {
          let {
            MO: jU,
            xO: eU
          } = UU;
          return null !== eU && TU.has(jU) && TU.getName(jU) !== eU
        })),
        {
          added: FU,
          removed: KU,
          settingChanges: wU
        } = TU.apply(jU),
        qU = new Set;
      for (const nU of wU)
        for (const UU in nU.settings) qU.add(UU);
      const uU = eU || FU.length > 0 || KU.length > 0;
      (uU || qU.has("hideNameSeed")) && function() {
        const UU = new Map;
        for (const jU of TU.ids()) {
          const eU = TU.getName(jU),
            nU = TU.getSetting(jU, "hideNameSeed");
          void 0 !== eU && void 0 !== nU && null !== nU && UU.set(eU, nU)
        }
        nU.e.replaceAll(UU)
      }(), lU({
        kind: "roster",
        members: uU,
        settings: qU
      })
    })), (0, KU.k)(OU.I, (UU => {
      const jU = (0, pU.f)(OU.I, UU);
      if (void 0 !== jU) {
        for (const {
            Bj: UU,
            Zj: eU,
            rj: nU
          }
          of jU) wU[UU] = {
          ...wU[UU],
          [eU]: nU
        };
        lU({
          kind: "cosmetics",
          updates: jU
        })
      }
    })), (0, KU.f)((() => {
      TU.clear(), wU = {}, nU.e.clear(), lU({
        kind: "reset",
        resume: !1
      })
    })), (0, KU.h)((() => {
      TU.clear(), lU({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56746: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      packetTapSource: () => AU
    });
    var nU = eU(2719),
      FU = eU(44134),
      OU = eU(7950),
      pU = eU(44465),
      KU = eU(41950),
      TU = eU(15),
      wU = (eU(1827), eU(42421), eU(7964));

    function qU(UU) {
      const jU = UU.host(),
        eU = [],
        nU = [NaN, NaN, NaN];
      let OU = Number.MAX_SAFE_INTEGER,
        pU = !1;
      if (null !== jU && void 0 !== jU && jU.isCoreRunning)
        if (jU.api.readPosition(jU.api.localId, nU)) {
          pU = jU.chunks.isLoaded(nU[0], nU[1], nU[2]);
          const UU = jU.api.apiView;
          OU = Math.max(Math.abs(FU.u.localVel(UU, 0, 0)), Math.abs(FU.u.localVel(UU, 0, 1)), Math.abs(FU.u.localVel(UU, 0, 2))), pU || eU.push("the player's chunk isn't stored")
        } else eU.push("the local player hasn't spawned");
      else eU.push("no game session");
      const KU = UU.header();
      let qU = !0;
      if (UU.rendererBound()) {
        var uU, AU;
        const UU = null !== (uU = null === KU || void 0 === KU ? void 0 : KU.firstView) && void 0 !== uU ? uU : wU.cb.NotYet,
          jU = null !== (AU = null === KU || void 0 === KU ? void 0 : KU.renderPending) && void 0 !== AU ? AU : 0;
        UU === wU.cb.NotYet && (qU = !1, eU.push("the first view hasn't drawn")), 0 !== jU && (qU = !1, eU.push(`${jU} renderer jobs pending`))
      }
      const lU = pU ? 0 : 1;
      return {
        gameState: TU.e.get("gameState"),
        playerChunkReady: pU,
        pendingChunks: lU,
        pendingByQueue: {
          playerChunk: lU
        },
        sceneReady: qU,
        notReady: eU,
        playerPosition: nU,
        playerSpeed: OU
      }
    }
    const uU = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function AU(UU) {
      const jU = () => {
          const UU = (0, KU.i)();
          return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
        },
        eU = [0, 0, 0];
      return {
        loadState: () => {
          const eU = qU({
              host: KU.i,
              ...UU
            }),
            nU = jU(),
            [OU, pU, TU] = eU.playerPosition;
          let wU = 0;
          if (nU && Number.isFinite(OU) && Number.isFinite(pU) && Number.isFinite(TU))
            for (const [UU, jU, KU] of uU) nU.chunks.isLoaded(OU + UU * FU.C, pU + jU * FU.C, TU + KU * FU.C) || wU++;
          else wU = 1;
          return {
            ...eU,
            pendingChunks: wU,
            pendingByQueue: {
              ...eU.pendingByQueue,
              toRequest: wU,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var jU, eU;
          return null !== (jU = null === (eU = UU.header()) || void 0 === eU ? void 0 : eU.tickIndex) && void 0 !== jU ? jU : null
        },
        pose: () => {
          const UU = jU();
          if (null === UU || void 0 === UU || !UU.api.readPosition(UU.api.localId, eU)) return null;
          const nU = UU.api.apiView;
          return {
            p: [eU[0], eU[1], eU[2]],
            h: FU.u.heading(nU, 0),
            pi: FU.u.pitch(nU, 0)
          }
        },
        eye: () => {
          const UU = jU();
          if (!UU) return null;
          const eU = UU.api.apiView;
          return [FU.u.ijU(eU, 0, 0), FU.u.ijU(eU, 0, 1), FU.u.ijU(eU, 0, 2)]
        },
        look: UU => {
          const eU = jU();
          return !!eU && (eU.clientApi.turnCamera([UU[0], UU[1], UU[2]], 0), !0)
        },
        move: UU => {
          var eU;
          const nU = jU();
          return null !== (eU = null === nU || void 0 === nU ? void 0 : nU.padMove(UU.x, UU.y, UU.speed, UU.headingOffset, UU.padBits, 0)) && void 0 !== eU && eU
        },
        blockAt: (UU, eU, nU) => {
          const FU = jU();
          return FU ? FU.chunks.Qq(UU, eU, nU) : null
        },
        roomPlayers: () => pU.f.ids().length,
        otherPlayerNames: () => {
          var UU;
          const eU = null === (UU = jU()) || void 0 === UU ? void 0 : UU.api.localId;
          return pU.f.ids().filter((UU => +UU !== eU)).map((UU => pU.f.getName(UU))).filter((UU => !!UU))
        },
        clientOption: UU => nU.e.values[UU],
        onTicks: UU => (0, OU.z)((jU => {
          jU > 0 && UU()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);