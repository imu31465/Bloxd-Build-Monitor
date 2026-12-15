export const id = 346;
export const ids = [346];
export const modules = {
  44158: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => uD,
      l: () => zD
    });
    var kD = FD(2719),
      sD = FD(1573),
      UD = FD(43852),
      xD = FD(43855),
      dD = FD(43873);
    const uD = new class {
      constructor() {
        this.members = new Map
      }
      apply(DD) {
        const JD = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kD of DD.kF) {
          let DD = this.members.get(kD.sF);
          if (DD || (DD = {
              name: null,
              settings: {}
            }, this.members.set(kD.sF, DD), JD.added.push(kD.sF)), null !== kD.UF && (DD.name = kD.UF), null !== kD.xF || kD.dF.length > 0) {
            const FD = null === kD.xF ? {} : JSON.parse(kD.xF);
            Object.assign(DD.settings, FD);
            for (const JD of kD.dF) delete DD.settings[JD], FD[JD] = void 0;
            JD.settingChanges.push({
              playerId: kD.sF,
              settings: FD
            })
          }
        }
        for (const kD of DD.uF) {
          const DD = this.members.get(kD);
          var FD;
          if (DD) this.members.delete(kD), JD.removed.push({
            playerId: kD,
            name: null !== (FD = DD.name) && void 0 !== FD ? FD : void 0
          })
        }
        return JD
      }
      has(DD) {
        return this.members.has(DD)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(DD) {
        var JD, FD;
        return null !== (JD = null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : void 0
      }
      getSettings(DD) {
        var JD;
        return null === (JD = this.members.get(DD)) || void 0 === JD ? void 0 : JD.settings
      }
      getSetting(DD, JD) {
        var FD;
        return null === (FD = this.members.get(DD)) || void 0 === FD ? void 0 : FD.settings[JD]
      }
      clear() {
        this.members.clear()
      }
    };
    let pD = {};

    function zD(DD) {
      return pD[DD]
    }
    const jD = new sD.c;

    function tD(DD) {
      return jD.add(DD)
    }

    function eD(DD) {
      jD.callEach(DD, "a roster listener")
    }(0, dD.l)(UD.bb, (DD => {
      const JD = (0, xD.d)(UD.bb, DD);
      if (void 0 === JD) return;
      const FD = JD.kF.some((DD => {
          let {
            sF: JD,
            UF: FD
          } = DD;
          return null !== FD && uD.has(JD) && uD.getName(JD) !== FD
        })),
        {
          added: sD,
          removed: dD,
          settingChanges: pD
        } = uD.apply(JD),
        zD = new Set;
      for (const kD of pD)
        for (const DD in kD.settings) zD.add(DD);
      const jD = FD || sD.length > 0 || dD.length > 0;
      (jD || zD.has("hideNameSeed")) && function() {
        const DD = new Map;
        for (const JD of uD.ids()) {
          const FD = uD.getName(JD),
            kD = uD.getSetting(JD, "hideNameSeed");
          void 0 !== FD && void 0 !== kD && null !== kD && DD.set(FD, kD)
        }
        kD.b.replaceAll(DD)
      }(), eD({
        kind: "roster",
        members: jD,
        settings: zD
      })
    })), (0, dD.l)(UD.Q, (DD => {
      const JD = (0, xD.d)(UD.Q, DD);
      if (void 0 !== JD) {
        for (const {
            GD: DD,
            BD: FD,
            LD: kD
          }
          of JD) pD[DD] = {
          ...pD[DD],
          [FD]: kD
        };
        eD({
          kind: "cosmetics",
          updates: JD
        })
      }
    })), (0, dD.f)((() => {
      uD.clear(), pD = {}, kD.b.clear(), eD({
        kind: "reset",
        resume: !1
      })
    })), (0, dD.i)((() => {
      uD.clear(), eD({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56485: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      packetTapSource: () => tD
    });
    var kD = FD(2742),
      sD = FD(43822),
      UD = FD(7532),
      xD = FD(44158),
      dD = FD(41551),
      uD = FD(18),
      pD = (FD(1725), FD(42108), FD(7543));

    function zD(DD) {
      const JD = DD.host(),
        FD = [],
        kD = [NaN, NaN, NaN];
      let UD = Number.MAX_SAFE_INTEGER,
        xD = !1;
      if (null !== JD && void 0 !== JD && JD.isCoreRunning)
        if (JD.api.readPosition(JD.api.localId, kD)) {
          xD = JD.chunks.isLoaded(kD[0], kD[1], kD[2]);
          const DD = JD.api.apiView;
          UD = Math.max(Math.abs(sD.y.localVel(DD, 0, 0)), Math.abs(sD.y.localVel(DD, 0, 1)), Math.abs(sD.y.localVel(DD, 0, 2))), xD || FD.push("the player's chunk isn't stored")
        } else FD.push("the local player hasn't spawned");
      else FD.push("no game session");
      const dD = DD.header();
      let zD = !0;
      if (DD.rendererBound()) {
        var jD, tD;
        const DD = null !== (jD = null === dD || void 0 === dD ? void 0 : dD.firstView) && void 0 !== jD ? jD : pD.fb.NotYet,
          JD = null !== (tD = null === dD || void 0 === dD ? void 0 : dD.renderPending) && void 0 !== tD ? tD : 0;
        DD === pD.fb.NotYet && (zD = !1, FD.push("the first view hasn't drawn")), 0 !== JD && (zD = !1, FD.push(`${JD} renderer jobs pending`))
      }
      const eD = xD ? 0 : 1;
      return {
        gameState: uD.e.get("gameState"),
        playerChunkReady: xD,
        pendingChunks: eD,
        pendingByQueue: {
          playerChunk: eD
        },
        sceneReady: zD,
        notReady: FD,
        playerPosition: kD,
        playerSpeed: UD
      }
    }
    const jD = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function tD(DD) {
      const JD = () => {
          const DD = (0, dD.h)();
          return null !== DD && void 0 !== DD && DD.isCoreRunning ? DD : null
        },
        FD = [0, 0, 0];
      return {
        loadState: () => {
          const FD = zD({
              host: dD.h,
              ...DD
            }),
            kD = JD(),
            [UD, xD, uD] = FD.playerPosition;
          let pD = 0;
          if (kD && Number.isFinite(UD) && Number.isFinite(xD) && Number.isFinite(uD))
            for (const [DD, JD, dD] of jD) kD.chunks.isLoaded(UD + DD * sD.L, xD + JD * sD.L, uD + dD * sD.L) || pD++;
          else pD = 1;
          return {
            ...FD,
            pendingChunks: pD,
            pendingByQueue: {
              ...FD.pendingByQueue,
              toRequest: pD,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var JD, FD;
          return null !== (JD = null === (FD = DD.header()) || void 0 === FD ? void 0 : FD.tickIndex) && void 0 !== JD ? JD : null
        },
        pose: () => {
          const DD = JD();
          if (null === DD || void 0 === DD || !DD.api.readPosition(DD.api.localId, FD)) return null;
          const kD = DD.api.apiView;
          return {
            p: [FD[0], FD[1], FD[2]],
            h: sD.y.heading(kD, 0),
            pi: sD.y.pitch(kD, 0)
          }
        },
        eye: () => {
          const DD = JD();
          if (!DD) return null;
          const FD = DD.api.apiView;
          return [sD.y.KJD(FD, 0, 0), sD.y.KJD(FD, 0, 1), sD.y.KJD(FD, 0, 2)]
        },
        look: DD => {
          const FD = JD();
          return !!FD && (FD.clientApi.turnCamera([DD[0], DD[1], DD[2]], 0), !0)
        },
        move: DD => {
          var FD;
          const kD = JD();
          return null !== (FD = null === kD || void 0 === kD ? void 0 : kD.padMove(DD.x, DD.y, DD.speed, DD.headingOffset, DD.padBits, 0)) && void 0 !== FD && FD
        },
        blockAt: (DD, FD, kD) => {
          const sD = JD();
          return sD ? sD.chunks.az(DD, FD, kD) : null
        },
        roomPlayers: () => xD.h.ids().length,
        otherPlayerNames: () => {
          var DD;
          const FD = null === (DD = JD()) || void 0 === DD ? void 0 : DD.api.localId;
          return xD.h.ids().filter((DD => +DD !== FD)).map((DD => xD.h.getName(DD))).filter((DD => !!DD))
        },
        clientOption: DD => kD.e.values[DD],
        onTicks: DD => (0, UD.y)((JD => {
          JD > 0 && DD()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);