export const id = 316;
export const ids = [316];
export const modules = {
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
  58631: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      packetTapSource: () => jP
    });
    var AP = RP(2437),
      fP = RP(45122),
      sP = RP(6833),
      SP = RP(45387),
      GP = RP(39781),
      lP = RP(16),
      wP = RP(6846);

    function IP(PP) {
      const JP = PP.host(),
        RP = [],
        AP = [NaN, NaN, NaN];
      let sP = Number.MAX_SAFE_INTEGER,
        SP = !1;
      if (null !== JP && void 0 !== JP && JP.isCoreRunning)
        if (JP.api.readPosition(JP.api.localId, AP)) {
          SP = JP.chunks.isLoaded(AP[0], AP[1], AP[2]);
          const PP = JP.api.apiView;
          sP = Math.max(Math.abs(fP.t.localVel(PP, 0, 0)), Math.abs(fP.t.localVel(PP, 0, 1)), Math.abs(fP.t.localVel(PP, 0, 2))), SP || RP.push("the player's chunk isn't stored")
        } else RP.push("the local player hasn't spawned");
      else RP.push("no game session");
      const GP = PP.header();
      let IP = !0;
      if (PP.rendererBound()) {
        var gP, jP;
        const PP = null !== (gP = null === GP || void 0 === GP ? void 0 : GP.firstView) && void 0 !== gP ? gP : wP.T.NotYet,
          JP = null !== (jP = null === GP || void 0 === GP ? void 0 : GP.renderPending) && void 0 !== jP ? jP : 0;
        PP === wP.T.NotYet && (IP = !1, RP.push("the first view hasn't drawn")), 0 !== JP && (IP = !1, RP.push(`${JP} renderer jobs pending`))
      }
      const vP = SP ? 0 : 1;
      return {
        gameState: lP.e.get("gameState"),
        playerChunkReady: SP,
        pendingChunks: vP,
        pendingByQueue: {
          playerChunk: vP
        },
        sceneReady: IP,
        notReady: RP,
        playerPosition: AP,
        playerSpeed: sP
      }
    }
    const gP = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function jP(PP) {
      const JP = () => {
          const PP = (0, GP.h)();
          return null !== PP && void 0 !== PP && PP.isCoreRunning ? PP : null
        },
        RP = [0, 0, 0];
      return {
        loadState: () => {
          const RP = IP({
              host: GP.h,
              ...PP
            }),
            AP = JP(),
            [sP, SP, lP] = RP.playerPosition;
          let wP = 0;
          if (AP && Number.isFinite(sP) && Number.isFinite(SP) && Number.isFinite(lP))
            for (const [PP, JP, GP] of gP) AP.chunks.isLoaded(sP + PP * fP.C, SP + JP * fP.C, lP + GP * fP.C) || wP++;
          else wP = 1;
          return {
            ...RP,
            pendingChunks: wP,
            pendingByQueue: {
              ...RP.pendingByQueue,
              toRequest: wP,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var JP, RP;
          return null !== (JP = null === (RP = PP.header()) || void 0 === RP ? void 0 : RP.tickIndex) && void 0 !== JP ? JP : null
        },
        pose: () => {
          const PP = JP();
          if (null === PP || void 0 === PP || !PP.api.readPosition(PP.api.localId, RP)) return null;
          const AP = PP.api.apiView;
          return {
            p: [RP[0], RP[1], RP[2]],
            h: fP.t.heading(AP, 0),
            pi: fP.t.pitch(AP, 0)
          }
        },
        eye: () => {
          const PP = JP();
          if (!PP) return null;
          const RP = PP.api.apiView;
          return [fP.t.ZfP(RP, 0, 0), fP.t.ZfP(RP, 0, 1), fP.t.ZfP(RP, 0, 2)]
        },
        look: PP => {
          const RP = JP();
          return !!RP && (RP.clientApi.turnCamera([PP[0], PP[1], PP[2]], 0), !0)
        },
        move: PP => {
          var RP;
          const AP = JP();
          return null !== (RP = null === AP || void 0 === AP ? void 0 : AP.padMove(PP.x, PP.y, PP.speed, PP.headingOffset, PP.padBits, 0)) && void 0 !== RP && RP
        },
        blockAt: (PP, RP, AP) => {
          const fP = JP();
          return fP ? fP.chunks.lG(PP, RP, AP) : null
        },
        roomPlayers: () => SP.i.ids().length,
        otherPlayerNames: () => {
          var PP;
          const RP = null === (PP = JP()) || void 0 === PP ? void 0 : PP.api.localId;
          return SP.i.ids().filter((PP => +PP !== RP)).map((PP => SP.i.getName(PP))).filter((PP => !!PP))
        },
        clientOption: PP => AP.b.values[PP],
        onTicks: PP => (0, sP.y)((JP => {
          JP > 0 && PP()
        }))
      }
    }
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