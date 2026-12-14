export const id = 28;
export const ids = [28];
export const modules = {
  38720: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      D: () => GY,
      H: () => AY,
      J: () => fY,
      N: () => rY,
      d: () => eY,
      e: () => KY,
      h: () => FY,
      l: () => xY,
      p: () => VY,
      t: () => yY,
      x: () => pY,
      y: () => ZY
    });
    var lY = bY(64),
      HY = bY(4809),
      vY = bY(4293),
      qY = bY(18),
      BY = bY(6335);
    const VY = 8,
      yY = "InGameHeaderContainer",
      pY = "TopRightElements",
      ZY = "TopRightAlerts";

    function fY(YY) {
      const [QY] = (0, HY.c)(), [bY, vY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const QY = document.querySelector(`.${yY}`),
          bY = document.querySelector(`.${pY}`),
          lY = () => {
            const lY = YY.getBoundingClientRect(),
              HY = QY ? QY.getBoundingClientRect().right : 0,
              qY = bY ? bY.getBoundingClientRect().left : window.innerWidth,
              BY = lY.left < HY + VY,
              yY = lY.right > qY - VY;
            vY(BY || yY)
          };
        lY();
        const HY = new ResizeObserver(lY);
        return HY.observe(YY), QY && HY.observe(QY), bY && HY.observe(bY), () => {
          HY.disconnect()
        }
      }), [YY, QY]), bY
    }
    const CY = `.InGameUi .${yY}`,
      oY = [CY, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FY = `.InGameUi .${pY}`,
      xY = `${FY} .${BY.b}`,
      KY = "cornerPushed",
      eY = 1e3;

    function DY(YY, QY, bY) {
      for (const lY of bY) QY.includes(lY) || YY.observe(lY);
      for (const lY of QY) bY.includes(lY) || YY.unobserve(lY);
      return bY
    }

    function GY(YY, QY) {
      return LY(YY).some((YY => mY(YY, QY)))
    }

    function AY(YY, QY) {
      return LY(YY).some((YY => {
        var bY;
        return YY.getBoundingClientRect().bottom > QY.top && 0 !== (null === (bY = YY.closest(`.${BY.f}-exit`)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().height) && mY(YY, QY)
      }))
    }

    function LY(YY) {
      return Array.from(YY.querySelectorAll(`:scope > .${BY.f} .NotificationToast`))
    }

    function mY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = new DOMMatrixReadOnly(getComputedStyle(YY).transform).m41;
      return bY.width > 0 && QY.left < bY.right - lY + VY && QY.right > bY.left - lY - VY
    }
    const PY = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function rY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY,
        bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [BY, yY] = (0, lY.useState)(PY), pY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const lY = new ResizeObserver((() => {
          LY()
        }));
        lY.observe(YY), QY && QY !== YY && lY.observe(QY);
        let BY = [],
          fY = null;

        function KY(YY, QY, bY) {
          yY((lY => lY.top === YY && lY.bottom === QY && lY.belowToasts === bY ? lY : {
            top: YY,
            bottom: QY,
            belowToasts: bY
          }))
        }

        function AY(YY) {
          var bY, lY;
          const HY = null !== (bY = null === QY || void 0 === QY || null === (lY = QY.offsetParent) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== bY ? bY : 0;
          return Math.ceil(YY + VY / 2) - Math.round(HY)
        }

        function LY() {
          var QY;
          const vY = YY.getBoundingClientRect(),
            qY = Math.ceil(vY.bottom),
            yY = function() {
              var YY, QY;
              const bY = oY.map((YY => document.querySelector(YY))).filter((YY => null !== YY));
              fY = HY ? document.querySelector(xY) : null;
              const vY = null === (YY = fY) || void 0 === YY ? void 0 : YY.closest(FY),
                qY = null === (QY = fY) || void 0 === QY ? void 0 : QY.closest(`.${ZY}`);
              return BY = DY(lY, BY, fY && vY && qY ? [...bY, fY, vY, qY] : bY), bY
            }(),
            pY = function(YY) {
              if (!fY) return null;
              const QY = fY.getBoundingClientRect();
              return QY.height <= 0 ? null : GY(fY, YY) ? AY(QY.bottom) : null
            }(vY),
            eY = yY.filter((YY => {
              const QY = YY.getBoundingClientRect();
              return QY.width > 0 && QY.height > 0 && vY.left < QY.right + VY && vY.right > QY.left - VY
            }));
          if (0 === eY.length && !bY) return void KY(null, qY, pY);
          const LY = yY.find((YY => YY.matches(CY)));
          KY(AY(Math.max(null !== (QY = null === LY || void 0 === LY ? void 0 : LY.getBoundingClientRect().bottom) && void 0 !== QY ? QY : 0, ...eY.map((YY => YY.getBoundingClientRect().bottom)))), qY, pY)
        }
        pY.current = LY;
        const mY = setInterval(LY, eY);
        LY(), window.addEventListener("resize", LY);
        const PY = (0, qY.p)(vY.f, LY);
        return () => {
          pY.current = null, lY.disconnect(), clearInterval(mY), window.removeEventListener("resize", LY), PY()
        }
      }), [YY, QY, bY, HY]), (0, lY.useLayoutEffect)((() => {
        var YY;
        null === (YY = pY.current) || void 0 === YY || YY.call(pY)
      }), [BY.top, BY.belowToasts]), BY
    }
  },
  65589: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      d: () => qY,
      e: () => BY,
      i: () => yY,
      j: () => ZY,
      m: () => fY,
      n: () => pY
    });
    const lY = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      HY = [0, 1, 2, 0, 2, 3],
      vY = [4, 5];

    function qY(YY, QY, bY, lY, HY) {
      for (let qY = 0; qY < 6; qY++) vY.includes(qY) === HY && CY(YY, QY, bY, lY, qY)
    }

    function BY(YY, QY, bY, lY) {
      for (let HY = 0; HY < 6; HY++) CY(YY, QY, bY, lY, HY)
    }

    function VY(YY, QY, bY, lY, HY) {
      for (let vY = 0; vY < 3; vY++) {
        const [qY, VY] = [(vY + 1) % 3, (vY + 2) % 3];
        for (const yY of [-1, 1])
          for (const pY of [-1, 1]) {
            const ZY = [bY[0], bY[1], bY[2]];
            ZY[qY] += yY * lY[qY] / 2, ZY[VY] += pY * lY[VY] / 2;
            const fY = [HY, HY, HY];
            fY[vY] = lY[vY] + HY, BY(YY, QY, ZY, fY)
          }
      }
    }

    function yY(YY, QY, bY, vY, qY) {
      for (let BY = 0; BY < 6; BY++)
        for (const VY of [0, 1]) {
          const [yY, pY, ZY] = [VY + 2, VY + 1, (VY + 3) % 4], fY = YY.length / 3;
          for (const [QY, HY] of [
              [VY, pY],
              [yY, pY],
              [yY, ZY],
              [VY, ZY]
            ])
            for (let VY = 0; VY < 3; VY++) {
              const yY = lY[3 * (4 * BY + QY) + VY],
                pY = lY[3 * (4 * BY + HY) + VY];
              YY.push((yY + (pY - yY) * qY) * vY / 2 + bY[VY])
            }
          for (const YY of HY) QY.push(fY + YY)
        }
    }

    function pY(YY, QY, bY) {
      const lY = [QY[0] - YY[0], QY[1] - YY[1], QY[2] - YY[2]],
        HY = [(YY[0] + QY[0]) / 2, (YY[1] + QY[1]) / 2, (YY[2] + QY[2]) / 2],
        vY = [];
      for (let qY = 0; qY < 3; qY++) {
        const BY = (qY + 1) % 3,
          VY = (qY + 2) % 3;
        for (const yY of [YY[BY], QY[BY]])
          for (const pY of [YY[VY], QY[VY]]) {
            const YY = [0, 0, 0],
              QY = [bY, bY, bY];
            YY[qY] = HY[qY], QY[qY] = lY[qY] + bY, YY[BY] = yY, YY[VY] = pY, vY.push([YY, QY])
          }
      }
      return vY
    }

    function ZY(YY, QY, bY) {
      const lY = QY[0][0],
        HY = [],
        vY = [];
      for (const [qY, VY] of QY) BY(HY, vY, [qY[0] - lY[0], qY[1] - lY[1], qY[2] - lY[2]], VY);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function fY(YY, QY, bY, lY) {
      const HY = [],
        vY = [];
      for (const [qY, VY, yY, pY, ZY, fY] of QY) BY(HY, vY, [pY + .5, ZY + .5, fY + .5], [qY, VY, yY]);
      return YY.createGameMesh({
        positions: HY,
        indices: vY
      }, bY, lY)
    }

    function CY(YY, QY, bY, vY, qY) {
      let [BY, VY, yY] = bY, [pY, ZY, fY] = vY;
      const CY = YY.length / 3;
      for (let HY = 4 * qY; HY < 4 * qY + 4; HY++) YY.push(lY[3 * HY] * pY / 2 + BY, lY[3 * HY + 1] * ZY / 2 + VY, lY[3 * HY + 2] * fY / 2 + yY);
      for (const lY of HY) QY.push(CY + lY)
    }
  },
  66102: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => uY
    });
    var lY = bY(64),
      HY = bY(4196),
      vY = bY(66111);
    const qY = [1, .62, .05],
      BY = [.35, .45, .55, .65, .55, .45].map((YY => ({
        size: .85,
        alpha: YY,
        crossed: !1
      })));
    class VY {
      constructor(YY) {
        this.api = YY, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new vY.o(YY)
      }
      eZ(YY) {
        this.cells = YY, this.shown = "", 0 === YY.length && this.meshes.dispose()
      }
      afterRender(YY) {
        if (0 === this.cells.length) return;
        this.pulseMs += YY;
        const QY = BY[Math.floor(this.pulseMs / 160) % BY.length],
          bY = new vY.n,
          lY = [];
        for (let vY = 0; vY < this.cells.length; vY += 3) {
          const [YY, HY, BY] = [this.cells[vY], this.cells[vY + 1], this.cells[vY + 2]];
          this.api.isBlockInLoadedChunk(YY, HY, BY) && 0 === this.api.getBlockId(YY, HY, BY) && (bY.add(YY, HY, BY, qY, QY), lY.push(YY, HY, BY))
        }
        const HY = `${BY.indexOf(QY)}|${lY.join(",")}`;
        HY !== this.shown && (this.shown = HY, this.meshes.show(bY.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var yY = bY(18),
      pY = bY(65734);
    const ZY = "obQuestCardChanged",
      fY = "obBlockPop",
      CY = "obPhaseParty";
    class oY {
      constructor(YY) {
        this.getOneBlockPos = YY, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(YY) {
        null === this.holdTimeout ? (this.card = YY, yY.n.Rp(ZY, YY, !0), "task" === YY[0] && YY[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const YY = this.pending;
          this.pending = null, null !== YY && this.receiveCard(YY)
        }), 1e3))) : this.pending = YY
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(YY) {
        yY.n.Rp(fY, YY, !0)
      }
      receiveParty(YY) {
        yY.n.Rp(CY, YY, !0)
      }
      setPointer(YY) {
        this.pointer = YY
      }
      afterRender(YY) {
        const QY = this.pointer;
        if (null === QY) return;
        const bY = this.getOneBlockPos(),
          lY = null === bY ? null : YY.projectWorldPosToViewport([bY[0] + .5, bY[1] + 1.9, bY[2] + .5]),
          HY = null !== lY && lY.x >= 0 && lY.x <= 100 && lY.y >= 0 && lY.y <= 100;
        (0, pY.h)(QY, !HY), HY && (0, pY.e)(QY, Math.round(100 * lY.x) / 100, Math.round(100 * lY.y) / 100)
      }
    }
    var FY = bY(2676),
      xY = bY(1897),
      KY = bY(1517),
      eY = bY(1418);
    let DY = 1;

    function GY() {
      const [YY, QY] = (0, lY.useState)([]), [bY, HY] = (0, lY.useState)(null);
      return (0, xY.e)(fY, (() => {
        const YY = {
          id: DY++,
          driftRem: 6 * (Math.random() - .5)
        };
        QY((QY => [...QY.slice(-4), YY])), setTimeout((() => {
          QY((QY => QY.filter((QY => QY.id !== YY.id))))
        }), 900)
      })), (0, xY.e)(CY, (YY => {
        HY({
          id: DY++,
          wire: YY
        })
      })), (0, eY.jsxs)(eY.Fragment, {
        children: [(0, eY.jsx)("div", {
          className: "OBBlockPops",
          children: YY.map((YY => (0, eY.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${YY.driftRem}rem`
            },
            children: (0, eY.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, YY.id)))
        }), null !== bY && (0, eY.jsx)(LY, {
          wire: bY.wire,
          onDone: () => {
            HY((YY => (null === YY || void 0 === YY ? void 0 : YY.id) === bY.id ? null : YY))
          }
        }, bY.id)]
      })
    }
    const AY = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function LY(YY) {
      let {
        wire: QY,
        onDone: bY
      } = YY;
      const {
        t: HY
      } = (0, KY.B)(), [vY, qY, BY, VY] = QY, yY = Object.hasOwn(AY, vY) ? HY(AY[vY]) : vY, pY = (0, lY.useRef)(bY);
      return pY.current = bY, (0, lY.useEffect)((() => {
        const YY = setTimeout((() => {
          pY.current()
        }), 5200);
        return () => {
          clearTimeout(YY)
        }
      }), []), (0, eY.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, eY.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((YY, QY) => (0, eY.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * QY % 100 + "%",
              "--ob-confetti-delay": QY % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (QY % 2 === 0 ? 1 : -1)
            }
          }, QY)))
        }), (0, eY.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": qY
          },
          children: [(0, eY.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: HY("oneblockGame:obPartyUnlocked", {
              phase: yY
            })
          }), BY.length > 0 && (0, eY.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, eY.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: HY("oneblockGame:obPartyNewBlocks")
            }), BY.map((YY => (0, eY.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, eY.jsx)(FY.d, {
                itemName: YY,
                amount: 1
              })
            }, YY)))]
          }), VY && (0, eY.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, eY.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, eY.jsx)(FY.d, {
                itemName: "Chest",
                amount: 1
              })
            }), HY("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var mY = bY(1391),
      PY = bY.n(mY),
      rY = bY(38720);
    const jY = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function cY(YY) {
      let {
        hud: QY
      } = YY;
      const bY = (0, xY.f)(ZY, QY.getCard());
      if ("none" === bY[0] || void 0 === jY[bY[1]]) return null;
      const [, lY, HY, vY, qY, BY, VY, yY, pY, fY] = bY;
      return (0, eY.jsxs)(eY.Fragment, {
        children: [(0, eY.jsx)(hY, {
          task: jY[lY],
          progress: HY,
          goal: vY,
          completed: qY,
          mineFirst: BY,
          pickBlockKey: fY,
          plains: "reach_plains" === lY ? null : {
            blocksMined: VY,
            plainsAt: yY
          },
          touch: pY
        }, lY), "mine_1" === lY && 0 === HY && !qY && (0, eY.jsx)(dY, {
          hud: QY
        })]
      })
    }

    function hY(YY) {
      let {
        task: QY,
        progress: bY,
        goal: HY,
        completed: vY,
        mineFirst: qY,
        pickBlockKey: BY,
        plains: VY,
        touch: yY
      } = YY;
      const {
        t: pY
      } = (0, KY.B)(), [ZY, fY] = (0, lY.useState)(null), CY = (0, rY.J)(ZY);
      let oY = pY(yY && QY.touchKey ? QY.touchKey : QY.key);
      return null !== BY ? oY = pY("oneblockGame:obPickABlock", {
        key: BY
      }) : qY > 0 && (oY = pY("oneblockGame:obMineFirst", {
        count: qY
      })), (0, eY.jsx)("div", {
        className: PY()("OBQuestCardContainer", {
          Below: CY
        }),
        children: (0, eY.jsxs)("div", {
          ref: fY,
          className: PY()("OBQuestCard", {
            Completed: vY,
            Short: qY > 0 || null !== BY
          }),
          role: "status",
          children: [(0, eY.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, eY.jsx)(FY.d, {
              itemName: QY.icon,
              amount: 1
            }), vY && (0, eY.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, eY.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, eY.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: oY
            }), HY > 1 && (0, eY.jsx)(wY, {
              className: "OBQuestCardTaskBar",
              progress: bY,
              goal: HY
            }), null !== VY && VY.blocksMined < VY.plainsAt && (0, eY.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, eY.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: pY("oneblockGame:obCardPlainsIn", {
                  count: VY.plainsAt - VY.blocksMined
                })
              }), (0, eY.jsx)(wY, {
                className: "OBQuestCardPlainsBar",
                progress: VY.blocksMined,
                goal: VY.plainsAt,
                hideCount: !0
              })]
            })]
          }), vY && (0, eY.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function wY(YY) {
      let {
        className: QY,
        progress: bY,
        goal: lY,
        hideCount: HY = !1
      } = YY;
      const vY = Math.min(bY, lY);
      return (0, eY.jsxs)("div", {
        className: PY()("OBQuestCardBar", QY),
        children: [(0, eY.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": lY,
          "aria-valuenow": vY,
          children: (0, eY.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${lY>0?vY/lY:0})`
            }
          })
        }), !HY && (0, eY.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [vY, "/", lY]
        })]
      })
    }

    function dY(YY) {
      let {
        hud: QY
      } = YY;
      return (0, eY.jsx)("div", {
        ref: YY => {
          QY.setPointer(YY)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, eY.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const gY = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const zY = 6400;

    function iY(YY, QY) {
      const bY = Math.ceil((YY - 3200) / zY);
      if (bY !== Math.ceil((QY - 3200) / zY) || bY <= 0) return null;
      const lY = bY * zY + 6;
      return [lY, 10, lY]
    }
    const uY = function(YY, QY, bY, vY) {
      let qY, {
          localPlayerId: BY
        } = vY,
        yY = [],
        pY = null,
        ZY = null;
      const fY = new oY((() => {
        const YY = qY.getPositionView(BY);
        return null === YY ? null : iY(YY[0], YY[2])
      }));
      return {
        onCreate: YY => {
          qY = YY, pY = new VY(qY), ZY = (0, HY.X)((0, lY.createElement)(lY.Fragment, null, (0, lY.createElement)(cY, {
            hud: fY
          }), (0, lY.createElement)(GY)))
        },
        onClose: () => {
          var YY, QY;
          null === (YY = ZY) || void 0 === YY || YY(), fY.dispose(), null === (QY = pY) || void 0 === QY || QY.dispose(), pY = null
        },
        onReceivedMessageFromServer: (YY, QY) => {
          if ("oneBlockNextBlocks" === YY) yY = QY.blocks.map((YY => qY.blockNameToBlockId(YY)));
          else if ("obQuestCard" === YY) fY.receiveCard(QY);
          else if ("obGhostLedge" === YY) {
            var bY;
            null === (bY = pY) || void 0 === bY || bY.eZ(QY)
          } else "obBlockPop" === YY ? fY.receivePop(QY) : "obPhaseParty" === YY && fY.receiveParty(QY)
        },
        onAfterRender: (YY, QY) => {
          var bY;
          null === (bY = pY) || void 0 === bY || bY.afterRender(YY), fY.afterRender(QY)
        },
        AZ: () => {
          if (0 === yY.length) return;
          const YY = qY.getPositionView(BY),
            QY = iY(YY[0], YY[2]);
          if (!QY) return;
          const [bY, lY, HY] = QY;
          if (qY.isBlockInLoadedChunk(bY, lY, HY) && 0 === qY.getBlockId(bY, lY, HY)) {
            const YY = yY.shift();
            qY.setBlockId(bY, lY, HY, YY)
          }
        },
        onPlayerAltAction: (YY, QY, bY, lY, HY, vY) => {
          ! function(YY, QY, bY, lY) {
            if (!bY || "Mesh" !== YY.getEntityType(bY)) return !1;
            const HY = gY[YY.getEntityName(bY)];
            !!HY && YY.openShop(QY, lY, HY)
          }(qY, YY, vY, !1)
        }
      }
    }
  },
  66111: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      g: () => VY,
      k: () => qY,
      n: () => yY,
      o: () => pY
    });
    var lY = bY(66116),
      HY = bY(65589);
    const vY = .35,
      qY = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      BY = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      VY = [.95, .2, .15];
    class yY {
      constructor() {
        this.groups = []
      }
      add(YY, QY, bY, HY, vY) {
        let qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : lY.d;
        for (const lY of this.groups)
          if (fY(lY, HY, vY)) return lY.cells.push(YY, QY, bY), void lY.boxes.push(qY);
        this.groups.push({
          rgb: HY,
          look: vY,
          cells: [YY, QY, bY],
          boxes: [qY]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class pY {
      constructor(YY) {
        this.api = YY, this.shown = []
      }
      show(YY) {
        const QY = [];
        for (const bY of YY) {
          const YY = this.shown.findIndex((YY => {
            let {
              group: QY
            } = YY;
            return fY(QY, bY.rgb, bY.look) && CY(QY, bY)
          })); - 1 === YY ? QY.push(this.build(bY)) : (QY.push(this.shown[YY]), this.shown.splice(YY, 1))
        }
        this.dispose(), this.shown = QY
      }
      dispose() {
        for (const {
            meshes: YY
          }
          of this.shown)
          for (const QY of YY) this.api.disposeGameMesh(QY);
        this.shown = []
      }
      build(YY) {
        const {
          rgb: QY,
          look: bY,
          boxes: lY
        } = YY, qY = [QY[0] + (1 - QY[0]) * vY, QY[1] + (1 - QY[1]) * vY, QY[2] + (1 - QY[2]) * vY], BY = [this.buildMesh(YY.cells, QY, bY.alpha, ((YY, QY, HY, vY) => {
          ZY(YY, QY, HY, lY[vY], bY.size, !1)
        })), this.buildMesh(YY.cells, qY, bY.alpha, ((YY, QY, HY, vY) => {
          ZY(YY, QY, HY, lY[vY], bY.size, !0)
        }))];
        return bY.crossed && BY.push(this.buildMesh(YY.cells, QY, .9, ((YY, QY, lY) => {
          (0, HY.i)(YY, QY, lY, bY.size + .01, .12)
        }))), {
          group: YY,
          meshes: BY
        }
      }
      buildMesh(YY, QY, bY, lY) {
        const HY = [YY[0], YY[1], YY[2]],
          vY = [],
          qY = [];
        for (let BY = 0; BY < YY.length; BY += 3) lY(vY, qY, [YY[BY] - HY[0] + .5, YY[BY + 1] - HY[1] + .5, YY[BY + 2] - HY[2] + .5], BY / 3);
        return this.api.createGameMesh({
          positions: vY,
          indices: qY
        }, {
          rgb: [QY[0], QY[1], QY[2]],
          alpha: bY
        }, HY)
      }
    }

    function ZY(YY, QY, bY, lY, vY, qY) {
      for (let BY = 0; BY < lY.length; BY += 6) {
        const VY = [0, 0, 0],
          yY = [0, 0, 0];
        for (let YY = 0; YY < 3; YY++) VY[YY] = bY[YY] + ((lY[BY + YY] + lY[BY + YY + 3]) / 2 - .5) * vY, yY[YY] = (lY[BY + YY + 3] - lY[BY + YY]) * vY;
        (0, HY.d)(YY, QY, VY, yY, qY)
      }
    }

    function fY(YY, QY, bY) {
      return YY.rgb[0] === QY[0] && YY.rgb[1] === QY[1] && YY.rgb[2] === QY[2] && YY.look === bY
    }

    function CY(YY, QY) {
      if (YY.cells.length !== QY.cells.length) return !1;
      for (let bY = 0; bY < YY.cells.length; bY++)
        if (YY.cells[bY] !== QY.cells[bY]) return !1;
      return YY.boxes.every(((YY, bY) => YY === QY.boxes[bY]))
    }
  },
  65734: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    const lY = new WeakMap;

    function HY(YY) {
      let QY = lY.get(YY);
      return QY || (QY = {
        hidden: YY.hidden,
        x: NaN,
        y: NaN
      }, lY.set(YY, QY)), QY
    }

    function vY(YY, QY) {
      const bY = HY(YY);
      bY.hidden !== QY && (bY.hidden = QY, YY.hidden = QY)
    }

    function qY(YY, QY, bY) {
      const lY = HY(YY);
      lY.x === QY && lY.y === bY || (lY.x = QY, lY.y = bY, YY.style.translate = `${QY}vw ${bY}vh`)
    }
  },
  66116: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => ZY
    });
    var lY = bY(12541),
      HY = bY(12576),
      vY = bY(12597);
    const qY = [0, 0, 0, 1, 1, 1],
      BY = (0, HY.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      VY = (0, HY.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      yY = (0, HY.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      pY = [0, 1, 2, 3].map((YY => (0, HY.e)((0, HY.p)([
        [3, 2, 0, 5, 7, 3]
      ], YY))));

    function ZY(YY) {
      const {
        TF: QY,
        model: bY,
        blockModel: HY,
        meta: ZY
      } = lY.f[YY];
      return void 0 !== QY ? QY : "CentreCross" === bY ? BY : null !== HY && void 0 !== HY && HY.startsWith("torch") ? ZY.halfblockPlacement === vY.e.side ? pY[ZY.rot - 1] : ZY.halfblockPlacement === vY.e.top ? yY : VY : qY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);