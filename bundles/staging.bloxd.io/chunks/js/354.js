export const id = 354;
export const ids = [354];
export const modules = {
  44133: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      g: () => kO,
      j: () => QO
    });
    var TO = MO(2605),
      SO = MO(1615),
      HO = MO(43807),
      IO = MO(43813),
      uO = MO(43830);
    const kO = new class {
      constructor() {
        this.members = new Map
      }
      apply(OO) {
        const DO = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const TO of OO.FH) {
          let OO = this.members.get(TO.tH);
          if (OO || (OO = {
              name: null,
              settings: {}
            }, this.members.set(TO.tH, OO), DO.added.push(TO.tH)), null !== TO.oH && (OO.name = TO.oH), null !== TO.vH || TO.VH.length > 0) {
            const MO = null === TO.vH ? {} : JSON.parse(TO.vH);
            Object.assign(OO.settings, MO);
            for (const DO of TO.VH) delete OO.settings[DO], MO[DO] = void 0;
            DO.settingChanges.push({
              playerId: TO.tH,
              settings: MO
            })
          }
        }
        for (const TO of OO.bH) {
          const OO = this.members.get(TO);
          var MO;
          if (OO) this.members.delete(TO), DO.removed.push({
            playerId: TO,
            name: null !== (MO = OO.name) && void 0 !== MO ? MO : void 0
          })
        }
        return DO
      }
      has(OO) {
        return this.members.has(OO)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(OO) {
        var DO, MO;
        return null !== (DO = null === (MO = this.members.get(OO)) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : void 0
      }
      getSettings(OO) {
        var DO;
        return null === (DO = this.members.get(OO)) || void 0 === DO ? void 0 : DO.settings
      }
      getSetting(OO, DO) {
        var MO;
        return null === (MO = this.members.get(OO)) || void 0 === MO ? void 0 : MO.settings[DO]
      }
      clear() {
        this.members.clear()
      }
    };
    let aO = {};

    function QO(OO) {
      return aO[OO]
    }
    const LO = new SO.e;

    function gO(OO) {
      return LO.add(OO)
    }

    function zO(OO) {
      LO.callEach(OO, "a roster listener")
    }(0, uO.n)(HO.T, (OO => {
      const DO = (0, IO.d)(HO.T, OO);
      if (void 0 === DO) return;
      const MO = DO.FH.some((OO => {
          let {
            tH: DO,
            oH: MO
          } = OO;
          return null !== MO && kO.has(DO) && kO.getName(DO) !== MO
        })),
        {
          added: SO,
          removed: uO,
          settingChanges: aO
        } = kO.apply(DO),
        QO = new Set;
      for (const TO of aO)
        for (const OO in TO.settings) QO.add(OO);
      const LO = MO || SO.length > 0 || uO.length > 0;
      (LO || QO.has("hideNameSeed")) && function() {
        const OO = new Map;
        for (const DO of kO.ids()) {
          const MO = kO.getName(DO),
            TO = kO.getSetting(DO, "hideNameSeed");
          void 0 !== MO && void 0 !== TO && null !== TO && OO.set(MO, TO)
        }
        TO.d.replaceAll(OO)
      }(), zO({
        kind: "roster",
        members: LO,
        settings: QO
      })
    })), (0, uO.n)(HO.I, (OO => {
      const DO = (0, IO.d)(HO.I, OO);
      if (void 0 !== DO) {
        for (const {
            ND: OO,
            lD: MO,
            dD: TO
          }
          of DO) aO[OO] = {
          ...aO[OO],
          [MO]: TO
        };
        zO({
          kind: "cosmetics",
          updates: DO
        })
      }
    })), (0, uO.i)((() => {
      kO.clear(), aO = {}, TO.d.clear(), zO({
        kind: "reset",
        resume: !1
      })
    })), (0, uO.l)((() => {
      kO.clear(), zO({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56526: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      packetTapSource: () => gO
    });
    var TO = MO(2627),
      SO = MO(43782),
      HO = MO(7725),
      IO = MO(44133),
      uO = MO(41535),
      kO = MO(13),
      aO = (MO(1779), MO(42042), MO(7734));

    function QO(OO) {
      const DO = OO.host(),
        MO = [],
        TO = [NaN, NaN, NaN];
      let HO = Number.MAX_SAFE_INTEGER,
        IO = !1;
      if (null !== DO && void 0 !== DO && DO.isCoreRunning)
        if (DO.api.readPosition(DO.api.localId, TO)) {
          IO = DO.chunks.isLoaded(TO[0], TO[1], TO[2]);
          const OO = DO.api.apiView;
          HO = Math.max(Math.abs(SO.q.localVel(OO, 0, 0)), Math.abs(SO.q.localVel(OO, 0, 1)), Math.abs(SO.q.localVel(OO, 0, 2))), IO || MO.push("the player's chunk isn't stored")
        } else MO.push("the local player hasn't spawned");
      else MO.push("no game session");
      const uO = OO.header();
      let QO = !0;
      if (OO.rendererBound()) {
        var LO, gO;
        const OO = null !== (LO = null === uO || void 0 === uO ? void 0 : uO.firstView) && void 0 !== LO ? LO : aO.Z.NotYet,
          DO = null !== (gO = null === uO || void 0 === uO ? void 0 : uO.renderPending) && void 0 !== gO ? gO : 0;
        OO === aO.Z.NotYet && (QO = !1, MO.push("the first view hasn't drawn")), 0 !== DO && (QO = !1, MO.push(`${DO} renderer jobs pending`))
      }
      const zO = IO ? 0 : 1;
      return {
        gameState: kO.e.get("gameState"),
        playerChunkReady: IO,
        pendingChunks: zO,
        pendingByQueue: {
          playerChunk: zO
        },
        sceneReady: QO,
        notReady: MO,
        playerPosition: TO,
        playerSpeed: HO
      }
    }
    const LO = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function gO(OO) {
      const DO = () => {
          const OO = (0, uO.l)();
          return null !== OO && void 0 !== OO && OO.isCoreRunning ? OO : null
        },
        MO = [0, 0, 0];
      return {
        loadState: () => {
          const MO = QO({
              host: uO.l,
              ...OO
            }),
            TO = DO(),
            [HO, IO, kO] = MO.playerPosition;
          let aO = 0;
          if (TO && Number.isFinite(HO) && Number.isFinite(IO) && Number.isFinite(kO))
            for (const [OO, DO, uO] of LO) TO.chunks.isLoaded(HO + OO * SO.A, IO + DO * SO.A, kO + uO * SO.A) || aO++;
          else aO = 1;
          return {
            ...MO,
            pendingChunks: aO,
            pendingByQueue: {
              ...MO.pendingByQueue,
              toRequest: aO,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var DO, MO;
          return null !== (DO = null === (MO = OO.header()) || void 0 === MO ? void 0 : MO.tickIndex) && void 0 !== DO ? DO : null
        },
        pose: () => {
          const OO = DO();
          if (null === OO || void 0 === OO || !OO.api.readPosition(OO.api.localId, MO)) return null;
          const TO = OO.api.apiView;
          return {
            p: [MO[0], MO[1], MO[2]],
            h: SO.q.heading(TO, 0),
            pi: SO.q.pitch(TO, 0)
          }
        },
        eye: () => {
          const OO = DO();
          if (!OO) return null;
          const MO = OO.api.apiView;
          return [SO.q.jDO(MO, 0, 0), SO.q.jDO(MO, 0, 1), SO.q.jDO(MO, 0, 2)]
        },
        look: OO => {
          const MO = DO();
          return !!MO && (MO.clientApi.turnCamera([OO[0], OO[1], OO[2]], 0), !0)
        },
        move: OO => {
          var MO;
          const TO = DO();
          return null !== (MO = null === TO || void 0 === TO ? void 0 : TO.padMove(OO.x, OO.y, OO.speed, OO.headingOffset, OO.padBits, 0)) && void 0 !== MO && MO
        },
        blockAt: (OO, MO, TO) => {
          const SO = DO();
          return SO ? SO.chunks.dQ(OO, MO, TO) : null
        },
        roomPlayers: () => IO.g.ids().length,
        otherPlayerNames: () => {
          var OO;
          const MO = null === (OO = DO()) || void 0 === OO ? void 0 : OO.api.localId;
          return IO.g.ids().filter((OO => +OO !== MO)).map((OO => IO.g.getName(OO))).filter((OO => !!OO))
        },
        clientOption: OO => TO.c.values[OO],
        onTicks: OO => (0, HO.v)((DO => {
          DO > 0 && OO()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);