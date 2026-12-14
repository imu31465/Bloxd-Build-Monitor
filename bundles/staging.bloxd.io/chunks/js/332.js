export const id = 332;
export const ids = [332];
export const modules = {
  43477: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      f: () => VY,
      i: () => pY
    });
    var lY = bY(2553),
      HY = bY(1628),
      vY = bY(43171),
      qY = bY(43175),
      BY = bY(43187);
    const VY = new class {
      constructor() {
        this.members = new Map
      }
      apply(YY) {
        const QY = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const lY of YY.eY) {
          let YY = this.members.get(lY.DY);
          if (YY || (YY = {
              name: null,
              settings: {}
            }, this.members.set(lY.DY, YY), QY.added.push(lY.DY)), null !== lY.GY && (YY.name = lY.GY), null !== lY.AY || lY.LY.length > 0) {
            const bY = null === lY.AY ? {} : JSON.parse(lY.AY);
            Object.assign(YY.settings, bY);
            for (const QY of lY.LY) delete YY.settings[QY], bY[QY] = void 0;
            QY.settingChanges.push({
              playerId: lY.DY,
              settings: bY
            })
          }
        }
        for (const lY of YY.mY) {
          const YY = this.members.get(lY);
          var bY;
          if (YY) this.members.delete(lY), QY.removed.push({
            playerId: lY,
            name: null !== (bY = YY.name) && void 0 !== bY ? bY : void 0
          })
        }
        return QY
      }
      has(YY) {
        return this.members.has(YY)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(YY) {
        var QY, bY;
        return null !== (QY = null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : void 0
      }
      getSettings(YY) {
        var QY;
        return null === (QY = this.members.get(YY)) || void 0 === QY ? void 0 : QY.settings
      }
      getSetting(YY, QY) {
        var bY;
        return null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.settings[QY]
      }
      clear() {
        this.members.clear()
      }
    };
    let yY = {};

    function pY(YY) {
      return yY[YY]
    }
    const ZY = new HY.d;

    function fY(YY) {
      return ZY.add(YY)
    }

    function CY(YY) {
      ZY.callEach(YY, "a roster listener")
    }(0, BY.k)(vY.Z, (YY => {
      const QY = (0, qY.d)(vY.Z, YY);
      if (void 0 === QY) return;
      const bY = QY.eY.some((YY => {
          let {
            DY: QY,
            GY: bY
          } = YY;
          return null !== bY && VY.has(QY) && VY.getName(QY) !== bY
        })),
        {
          added: HY,
          removed: BY,
          settingChanges: yY
        } = VY.apply(QY),
        pY = new Set;
      for (const lY of yY)
        for (const YY in lY.settings) pY.add(YY);
      const ZY = bY || HY.length > 0 || BY.length > 0;
      (ZY || pY.has("hideNameSeed")) && function() {
        const YY = new Map;
        for (const QY of VY.ids()) {
          const bY = VY.getName(QY),
            lY = VY.getSetting(QY, "hideNameSeed");
          void 0 !== bY && void 0 !== lY && null !== lY && YY.set(bY, lY)
        }
        lY.d.replaceAll(YY)
      }(), CY({
        kind: "roster",
        members: ZY,
        settings: pY
      })
    })), (0, BY.k)(vY.L, (YY => {
      const QY = (0, qY.d)(vY.L, YY);
      if (void 0 !== QY) {
        for (const {
            kb: YY,
            Yl: bY,
            Ql: lY
          }
          of QY) yY[YY] = {
          ...yY[YY],
          [bY]: lY
        };
        CY({
          kind: "cosmetics",
          updates: QY
        })
      }
    })), (0, BY.f)((() => {
      VY.clear(), yY = {}, lY.d.clear(), CY({
        kind: "reset",
        resume: !1
      })
    })), (0, BY.i)((() => {
      VY.clear(), CY({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55789: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      packetTapSource: () => fY
    });
    var lY = bY(2569),
      HY = bY(43147),
      vY = bY(7443),
      qY = bY(43477),
      BY = bY(41137),
      VY = bY(16),
      yY = (bY(1765), bY(41691), bY(7455));

    function pY(YY) {
      const QY = YY.host(),
        bY = [],
        lY = [NaN, NaN, NaN];
      let vY = Number.MAX_SAFE_INTEGER,
        qY = !1;
      if (null !== QY && void 0 !== QY && QY.isCoreRunning)
        if (QY.api.readPosition(QY.api.localId, lY)) {
          qY = QY.chunks.isLoaded(lY[0], lY[1], lY[2]);
          const YY = QY.api.apiView;
          vY = Math.max(Math.abs(HY.v.localVel(YY, 0, 0)), Math.abs(HY.v.localVel(YY, 0, 1)), Math.abs(HY.v.localVel(YY, 0, 2))), qY || bY.push("the player's chunk isn't stored")
        } else bY.push("the local player hasn't spawned");
      else bY.push("no game session");
      const BY = YY.header();
      let pY = !0;
      if (YY.rendererBound()) {
        var ZY, fY;
        const YY = null !== (ZY = null === BY || void 0 === BY ? void 0 : BY.firstView) && void 0 !== ZY ? ZY : yY.R.NotYet,
          QY = null !== (fY = null === BY || void 0 === BY ? void 0 : BY.renderPending) && void 0 !== fY ? fY : 0;
        YY === yY.R.NotYet && (pY = !1, bY.push("the first view hasn't drawn")), 0 !== QY && (pY = !1, bY.push(`${QY} renderer jobs pending`))
      }
      const CY = qY ? 0 : 1;
      return {
        gameState: VY.d.get("gameState"),
        playerChunkReady: qY,
        pendingChunks: CY,
        pendingByQueue: {
          playerChunk: CY
        },
        sceneReady: pY,
        notReady: bY,
        playerPosition: lY,
        playerSpeed: vY
      }
    }
    const ZY = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fY(YY) {
      const QY = () => {
          const YY = (0, BY.i)();
          return null !== YY && void 0 !== YY && YY.isCoreRunning ? YY : null
        },
        bY = [0, 0, 0];
      return {
        loadState: () => {
          const bY = pY({
              host: BY.i,
              ...YY
            }),
            lY = QY(),
            [vY, qY, VY] = bY.playerPosition;
          let yY = 0;
          if (lY && Number.isFinite(vY) && Number.isFinite(qY) && Number.isFinite(VY))
            for (const [YY, QY, BY] of ZY) lY.chunks.isLoaded(vY + YY * HY.F, qY + QY * HY.F, VY + BY * HY.F) || yY++;
          else yY = 1;
          return {
            ...bY,
            pendingChunks: yY,
            pendingByQueue: {
              ...bY.pendingByQueue,
              toRequest: yY,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var QY, bY;
          return null !== (QY = null === (bY = YY.header()) || void 0 === bY ? void 0 : bY.tickIndex) && void 0 !== QY ? QY : null
        },
        pose: () => {
          const YY = QY();
          if (null === YY || void 0 === YY || !YY.api.readPosition(YY.api.localId, bY)) return null;
          const lY = YY.api.apiView;
          return {
            p: [bY[0], bY[1], bY[2]],
            h: HY.v.heading(lY, 0),
            pi: HY.v.pitch(lY, 0)
          }
        },
        eye: () => {
          const YY = QY();
          if (!YY) return null;
          const bY = YY.api.apiView;
          return [HY.v.ZbY(bY, 0, 0), HY.v.ZbY(bY, 0, 1), HY.v.ZbY(bY, 0, 2)]
        },
        look: YY => {
          const bY = QY();
          return !!bY && (bY.clientApi.turnCamera([YY[0], YY[1], YY[2]], 0), !0)
        },
        move: YY => {
          var bY;
          const lY = QY();
          return null !== (bY = null === lY || void 0 === lY ? void 0 : lY.padMove(YY.x, YY.y, YY.speed, YY.headingOffset, YY.padBits, 0)) && void 0 !== bY && bY
        },
        blockAt: (YY, bY, lY) => {
          const HY = QY();
          return HY ? HY.chunks.yq(YY, bY, lY) : null
        },
        roomPlayers: () => qY.f.ids().length,
        otherPlayerNames: () => {
          var YY;
          const bY = null === (YY = QY()) || void 0 === YY ? void 0 : YY.api.localId;
          return qY.f.ids().filter((YY => +YY !== bY)).map((YY => qY.f.getName(YY))).filter((YY => !!YY))
        },
        clientOption: YY => lY.c.values[YY],
        onTicks: YY => (0, vY.A)((QY => {
          QY > 0 && YY()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);