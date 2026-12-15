export const id = 332;
export const ids = [332];
export const modules = {
  43171: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      f: () => BO,
      g: () => QO
    });
    var kO = EO(2441),
      LO = EO(1475),
      zO = EO(42822),
      nO = EO(42824),
      dO = EO(42847);
    const BO = new class {
      constructor() {
        this.members = new Map
      }
      apply(OO) {
        const yO = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const kO of OO.UO) {
          let OO = this.members.get(kO.RO);
          if (OO || (OO = {
              name: null,
              settings: {}
            }, this.members.set(kO.RO, OO), yO.added.push(kO.RO)), null !== kO.KO && (OO.name = kO.KO), null !== kO.cO || kO.FO.length > 0) {
            const EO = null === kO.cO ? {} : JSON.parse(kO.cO);
            Object.assign(OO.settings, EO);
            for (const yO of kO.FO) delete OO.settings[yO], EO[yO] = void 0;
            yO.settingChanges.push({
              playerId: kO.RO,
              settings: EO
            })
          }
        }
        for (const kO of OO.fO) {
          const OO = this.members.get(kO);
          var EO;
          if (OO) this.members.delete(kO), yO.removed.push({
            playerId: kO,
            name: null !== (EO = OO.name) && void 0 !== EO ? EO : void 0
          })
        }
        return yO
      }
      has(OO) {
        return this.members.has(OO)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(OO) {
        var yO, EO;
        return null !== (yO = null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : void 0
      }
      getSettings(OO) {
        var yO;
        return null === (yO = this.members.get(OO)) || void 0 === yO ? void 0 : yO.settings
      }
      getSetting(OO, yO) {
        var EO;
        return null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.settings[yO]
      }
      clear() {
        this.members.clear()
      }
    };
    let HO = {};

    function QO(OO) {
      return HO[OO]
    }
    const hO = new LO.d;

    function VO(OO) {
      return hO.add(OO)
    }

    function tO(OO) {
      hO.callEach(OO, "a roster listener")
    }(0, dO.j)(zO.$, (OO => {
      const yO = (0, nO.f)(zO.$, OO);
      if (void 0 === yO) return;
      const EO = yO.UO.some((OO => {
          let {
            RO: yO,
            KO: EO
          } = OO;
          return null !== EO && BO.has(yO) && BO.getName(yO) !== EO
        })),
        {
          added: LO,
          removed: dO,
          settingChanges: HO
        } = BO.apply(yO),
        QO = new Set;
      for (const kO of HO)
        for (const OO in kO.settings) QO.add(OO);
      const hO = EO || LO.length > 0 || dO.length > 0;
      (hO || QO.has("hideNameSeed")) && function() {
        const OO = new Map;
        for (const yO of BO.ids()) {
          const EO = BO.getName(yO),
            kO = BO.getSetting(yO, "hideNameSeed");
          void 0 !== EO && void 0 !== kO && null !== kO && OO.set(EO, kO)
        }
        kO.c.replaceAll(OO)
      }(), tO({
        kind: "roster",
        members: hO,
        settings: QO
      })
    })), (0, dO.j)(zO.T, (OO => {
      const yO = (0, nO.f)(zO.T, OO);
      if (void 0 !== yO) {
        for (const {
            zk: OO,
            nk: EO,
            dk: kO
          }
          of yO) HO[OO] = {
          ...HO[OO],
          [EO]: kO
        };
        tO({
          kind: "cosmetics",
          updates: yO
        })
      }
    })), (0, dO.g)((() => {
      BO.clear(), HO = {}, kO.c.clear(), tO({
        kind: "reset",
        resume: !1
      })
    })), (0, dO.i)((() => {
      BO.clear(), tO({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55455: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      packetTapSource: () => VO
    });
    var kO = EO(2463),
      LO = EO(42791),
      zO = EO(7253),
      nO = EO(43171),
      dO = EO(40807),
      BO = EO(21),
      HO = (EO(1611), EO(41350), EO(7266));

    function QO(OO) {
      const yO = OO.host(),
        EO = [],
        kO = [NaN, NaN, NaN];
      let zO = Number.MAX_SAFE_INTEGER,
        nO = !1;
      if (null !== yO && void 0 !== yO && yO.isCoreRunning)
        if (yO.api.readPosition(yO.api.localId, kO)) {
          nO = yO.chunks.isLoaded(kO[0], kO[1], kO[2]);
          const OO = yO.api.apiView;
          zO = Math.max(Math.abs(LO.r.localVel(OO, 0, 0)), Math.abs(LO.r.localVel(OO, 0, 1)), Math.abs(LO.r.localVel(OO, 0, 2))), nO || EO.push("the player's chunk isn't stored")
        } else EO.push("the local player hasn't spawned");
      else EO.push("no game session");
      const dO = OO.header();
      let QO = !0;
      if (OO.rendererBound()) {
        var hO, VO;
        const OO = null !== (hO = null === dO || void 0 === dO ? void 0 : dO.firstView) && void 0 !== hO ? hO : HO.Z.NotYet,
          yO = null !== (VO = null === dO || void 0 === dO ? void 0 : dO.renderPending) && void 0 !== VO ? VO : 0;
        OO === HO.Z.NotYet && (QO = !1, EO.push("the first view hasn't drawn")), 0 !== yO && (QO = !1, EO.push(`${yO} renderer jobs pending`))
      }
      const tO = nO ? 0 : 1;
      return {
        gameState: BO.e.get("gameState"),
        playerChunkReady: nO,
        pendingChunks: tO,
        pendingByQueue: {
          playerChunk: tO
        },
        sceneReady: QO,
        notReady: EO,
        playerPosition: kO,
        playerSpeed: zO
      }
    }
    const hO = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function VO(OO) {
      const yO = () => {
          const OO = (0, dO.i)();
          return null !== OO && void 0 !== OO && OO.isCoreRunning ? OO : null
        },
        EO = [0, 0, 0];
      return {
        loadState: () => {
          const EO = QO({
              host: dO.i,
              ...OO
            }),
            kO = yO(),
            [zO, nO, BO] = EO.playerPosition;
          let HO = 0;
          if (kO && Number.isFinite(zO) && Number.isFinite(nO) && Number.isFinite(BO))
            for (const [OO, yO, dO] of hO) kO.chunks.isLoaded(zO + OO * LO.x, nO + yO * LO.x, BO + dO * LO.x) || HO++;
          else HO = 1;
          return {
            ...EO,
            pendingChunks: HO,
            pendingByQueue: {
              ...EO.pendingByQueue,
              toRequest: HO,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var yO, EO;
          return null !== (yO = null === (EO = OO.header()) || void 0 === EO ? void 0 : EO.tickIndex) && void 0 !== yO ? yO : null
        },
        pose: () => {
          const OO = yO();
          if (null === OO || void 0 === OO || !OO.api.readPosition(OO.api.localId, EO)) return null;
          const kO = OO.api.apiView;
          return {
            p: [EO[0], EO[1], EO[2]],
            h: LO.r.heading(kO, 0),
            pi: LO.r.pitch(kO, 0)
          }
        },
        eye: () => {
          const OO = yO();
          if (!OO) return null;
          const EO = OO.api.apiView;
          return [LO.r.yEO(EO, 0, 0), LO.r.yEO(EO, 0, 1), LO.r.yEO(EO, 0, 2)]
        },
        look: OO => {
          const EO = yO();
          return !!EO && (EO.clientApi.turnCamera([OO[0], OO[1], OO[2]], 0), !0)
        },
        move: OO => {
          var EO;
          const kO = yO();
          return null !== (EO = null === kO || void 0 === kO ? void 0 : kO.padMove(OO.x, OO.y, OO.speed, OO.headingOffset, OO.padBits, 0)) && void 0 !== EO && EO
        },
        blockAt: (OO, EO, kO) => {
          const LO = yO();
          return LO ? LO.chunks.bn(OO, EO, kO) : null
        },
        roomPlayers: () => nO.f.ids().length,
        otherPlayerNames: () => {
          var OO;
          const EO = null === (OO = yO()) || void 0 === OO ? void 0 : OO.api.localId;
          return nO.f.ids().filter((OO => +OO !== EO)).map((OO => nO.f.getName(OO))).filter((OO => !!OO))
        },
        clientOption: OO => kO.e.values[OO],
        onTicks: OO => (0, zO.D)((yO => {
          yO > 0 && OO()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);