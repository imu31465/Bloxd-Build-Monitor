export const id = 352;
export const ids = [352];
export const modules = {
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
  },
  57172: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      packetTapSource: () => kI
    });
    var pI = iI(2706),
      rI = iI(44180),
      mI = iI(7844),
      EI = iI(44530),
      gI = iI(41948),
      wI = iI(12),
      MI = (iI(1829), iI(42437), iI(7856));

    function uI(II) {
      const JI = II.host(),
        iI = [],
        pI = [NaN, NaN, NaN];
      let mI = Number.MAX_SAFE_INTEGER,
        EI = !1;
      if (null !== JI && void 0 !== JI && JI.isCoreRunning)
        if (JI.api.readPosition(JI.api.localId, pI)) {
          EI = JI.chunks.isLoaded(pI[0], pI[1], pI[2]);
          const II = JI.api.apiView;
          mI = Math.max(Math.abs(rI.v.localVel(II, 0, 0)), Math.abs(rI.v.localVel(II, 0, 1)), Math.abs(rI.v.localVel(II, 0, 2))), EI || iI.push("the player's chunk isn't stored")
        } else iI.push("the local player hasn't spawned");
      else iI.push("no game session");
      const gI = II.header();
      let uI = !0;
      if (II.rendererBound()) {
        var xI, kI;
        const II = null !== (xI = null === gI || void 0 === gI ? void 0 : gI.firstView) && void 0 !== xI ? xI : MI.R.NotYet,
          JI = null !== (kI = null === gI || void 0 === gI ? void 0 : gI.renderPending) && void 0 !== kI ? kI : 0;
        II === MI.R.NotYet && (uI = !1, iI.push("the first view hasn't drawn")), 0 !== JI && (uI = !1, iI.push(`${JI} renderer jobs pending`))
      }
      const eI = EI ? 0 : 1;
      return {
        gameState: wI.d.get("gameState"),
        playerChunkReady: EI,
        pendingChunks: eI,
        pendingByQueue: {
          playerChunk: eI
        },
        sceneReady: uI,
        notReady: iI,
        playerPosition: pI,
        playerSpeed: mI
      }
    }
    const xI = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kI(II) {
      const JI = () => {
          const II = (0, gI.i)();
          return null !== II && void 0 !== II && II.isCoreRunning ? II : null
        },
        iI = [0, 0, 0];
      return {
        loadState: () => {
          const iI = uI({
              host: gI.i,
              ...II
            }),
            pI = JI(),
            [mI, EI, wI] = iI.playerPosition;
          let MI = 0;
          if (pI && Number.isFinite(mI) && Number.isFinite(EI) && Number.isFinite(wI))
            for (const [II, JI, gI] of xI) pI.chunks.isLoaded(mI + II * rI.G, EI + JI * rI.G, wI + gI * rI.G) || MI++;
          else MI = 1;
          return {
            ...iI,
            pendingChunks: MI,
            pendingByQueue: {
              ...iI.pendingByQueue,
              toRequest: MI,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var JI, iI;
          return null !== (JI = null === (iI = II.header()) || void 0 === iI ? void 0 : iI.tickIndex) && void 0 !== JI ? JI : null
        },
        pose: () => {
          const II = JI();
          if (null === II || void 0 === II || !II.api.readPosition(II.api.localId, iI)) return null;
          const pI = II.api.apiView;
          return {
            p: [iI[0], iI[1], iI[2]],
            h: rI.v.heading(pI, 0),
            pi: rI.v.pitch(pI, 0)
          }
        },
        eye: () => {
          const II = JI();
          if (!II) return null;
          const iI = II.api.apiView;
          return [rI.v.UJI(iI, 0, 0), rI.v.UJI(iI, 0, 1), rI.v.UJI(iI, 0, 2)]
        },
        look: II => {
          const iI = JI();
          return !!iI && (iI.clientApi.turnCamera([II[0], II[1], II[2]], 0), !0)
        },
        move: II => {
          var iI;
          const pI = JI();
          return null !== (iI = null === pI || void 0 === pI ? void 0 : pI.padMove(II.x, II.y, II.speed, II.headingOffset, II.padBits, 0)) && void 0 !== iI && iI
        },
        blockAt: (II, iI, pI) => {
          const rI = JI();
          return rI ? rI.chunks.XE(II, iI, pI) : null
        },
        roomPlayers: () => EI.e.ids().length,
        otherPlayerNames: () => {
          var II;
          const iI = null === (II = JI()) || void 0 === II ? void 0 : II.api.localId;
          return EI.e.ids().filter((II => +II !== iI)).map((II => EI.e.getName(II))).filter((II => !!II))
        },
        clientOption: II => pI.d.values[II],
        onTicks: II => (0, mI.B)((JI => {
          JI > 0 && II()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);