export const id = 28;
export const ids = [28];
export const modules = {
  38415: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => cO,
      B: () => VO,
      F: () => ZO,
      d: () => UO,
      e: () => DO,
      h: () => wO,
      k: () => bO,
      n: () => BO,
      r: () => HO,
      s: () => QO,
      t: () => hO,
      w: () => RO,
      z: () => KO
    });
    var kO = EO(58),
      LO = EO(4692),
      zO = EO(4185),
      nO = EO(24),
      dO = EO(6173);
    const BO = 8,
      HO = "InGameHeaderContainer",
      QO = "TopRightElements",
      hO = "TopRightAlerts";

    function VO(OO) {
      const [yO] = (0, LO.c)(), [EO, zO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const yO = document.querySelector(`.${HO}`),
          EO = document.querySelector(`.${QO}`),
          kO = () => {
            const kO = OO.getBoundingClientRect(),
              LO = yO ? yO.getBoundingClientRect().right : 0,
              nO = EO ? EO.getBoundingClientRect().left : window.innerWidth,
              dO = kO.left < LO + BO,
              HO = kO.right > nO - BO;
            zO(dO || HO)
          };
        kO();
        const LO = new ResizeObserver(kO);
        return LO.observe(OO), yO && LO.observe(yO), EO && LO.observe(EO), () => {
          LO.disconnect()
        }
      }), [OO, yO]), EO
    }
    const tO = `.InGameUi .${HO}`,
      gO = [tO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      wO = `.InGameUi .${QO}`,
      bO = `${wO} .${dO.b}`,
      DO = "cornerPushed",
      UO = 1e3;

    function RO(OO, yO, EO) {
      for (const kO of EO) yO.includes(kO) || OO.observe(kO);
      for (const kO of yO) EO.includes(kO) || OO.unobserve(kO);
      return EO
    }

    function KO(OO, yO) {
      return FO(OO).some((OO => fO(OO, yO)))
    }

    function cO(OO, yO) {
      return FO(OO).some((OO => {
        var EO;
        return OO.getBoundingClientRect().bottom > yO.top && 0 !== (null === (EO = OO.closest(`.${dO.e}-exit`)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().height) && fO(OO, yO)
      }))
    }

    function FO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${dO.e} .NotificationToast`))
    }

    function fO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return EO.width > 0 && yO.left < EO.right - kO + BO && yO.right > EO.left - kO - BO
    }
    const GO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dO, HO] = (0, kO.useState)(GO), QO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const kO = new ResizeObserver((() => {
          FO()
        }));
        kO.observe(OO), yO && yO !== OO && kO.observe(yO);
        let dO = [],
          VO = null;

        function DO(OO, yO, EO) {
          HO((kO => kO.top === OO && kO.bottom === yO && kO.belowToasts === EO ? kO : {
            top: OO,
            bottom: yO,
            belowToasts: EO
          }))
        }

        function cO(OO) {
          var EO, kO;
          const LO = null !== (EO = null === yO || void 0 === yO || null === (kO = yO.offsetParent) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== EO ? EO : 0;
          return Math.ceil(OO + BO / 2) - Math.round(LO)
        }

        function FO() {
          var yO;
          const zO = OO.getBoundingClientRect(),
            nO = Math.ceil(zO.bottom),
            HO = function() {
              var OO, yO;
              const EO = gO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              VO = LO ? document.querySelector(bO) : null;
              const zO = null === (OO = VO) || void 0 === OO ? void 0 : OO.closest(wO),
                nO = null === (yO = VO) || void 0 === yO ? void 0 : yO.closest(`.${hO}`);
              return dO = RO(kO, dO, VO && zO && nO ? [...EO, VO, zO, nO] : EO), EO
            }(),
            QO = function(OO) {
              if (!VO) return null;
              const yO = VO.getBoundingClientRect();
              return yO.height <= 0 ? null : KO(VO, OO) ? cO(yO.bottom) : null
            }(zO),
            UO = HO.filter((OO => {
              const yO = OO.getBoundingClientRect();
              return yO.width > 0 && yO.height > 0 && zO.left < yO.right + BO && zO.right > yO.left - BO
            }));
          if (0 === UO.length && !EO) return void DO(null, nO, QO);
          const FO = HO.find((OO => OO.matches(tO)));
          DO(cO(Math.max(null !== (yO = null === FO || void 0 === FO ? void 0 : FO.getBoundingClientRect().bottom) && void 0 !== yO ? yO : 0, ...UO.map((OO => OO.getBoundingClientRect().bottom)))), nO, QO)
        }
        QO.current = FO;
        const fO = setInterval(FO, UO);
        FO(), window.addEventListener("resize", FO);
        const GO = (0, nO.n)(zO.c, FO);
        return () => {
          QO.current = null, kO.disconnect(), clearInterval(fO), window.removeEventListener("resize", FO), GO()
        }
      }), [OO, yO, EO, LO]), (0, kO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [dO.top, dO.belowToasts]), dO
    }
  },
  65138: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      g: () => nO,
      k: () => dO,
      n: () => HO,
      r: () => hO,
      t: () => VO,
      x: () => QO
    });
    const kO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      LO = [0, 1, 2, 0, 2, 3],
      zO = [4, 5];

    function nO(OO, yO, EO, kO, LO) {
      for (let nO = 0; nO < 6; nO++) zO.includes(nO) === LO && tO(OO, yO, EO, kO, nO)
    }

    function dO(OO, yO, EO, kO) {
      for (let LO = 0; LO < 6; LO++) tO(OO, yO, EO, kO, LO)
    }

    function BO(OO, yO, EO, kO, LO) {
      for (let zO = 0; zO < 3; zO++) {
        const [nO, BO] = [(zO + 1) % 3, (zO + 2) % 3];
        for (const HO of [-1, 1])
          for (const QO of [-1, 1]) {
            const hO = [EO[0], EO[1], EO[2]];
            hO[nO] += HO * kO[nO] / 2, hO[BO] += QO * kO[BO] / 2;
            const VO = [LO, LO, LO];
            VO[zO] = kO[zO] + LO, dO(OO, yO, hO, VO)
          }
      }
    }

    function HO(OO, yO, EO, zO, nO) {
      for (let dO = 0; dO < 6; dO++)
        for (const BO of [0, 1]) {
          const [HO, QO, hO] = [BO + 2, BO + 1, (BO + 3) % 4], VO = OO.length / 3;
          for (const [yO, LO] of [
              [BO, QO],
              [HO, QO],
              [HO, hO],
              [BO, hO]
            ])
            for (let BO = 0; BO < 3; BO++) {
              const HO = kO[3 * (4 * dO + yO) + BO],
                QO = kO[3 * (4 * dO + LO) + BO];
              OO.push((HO + (QO - HO) * nO) * zO / 2 + EO[BO])
            }
          for (const OO of LO) yO.push(VO + OO)
        }
    }

    function QO(OO, yO, EO) {
      const kO = [yO[0] - OO[0], yO[1] - OO[1], yO[2] - OO[2]],
        LO = [(OO[0] + yO[0]) / 2, (OO[1] + yO[1]) / 2, (OO[2] + yO[2]) / 2],
        zO = [];
      for (let nO = 0; nO < 3; nO++) {
        const dO = (nO + 1) % 3,
          BO = (nO + 2) % 3;
        for (const HO of [OO[dO], yO[dO]])
          for (const QO of [OO[BO], yO[BO]]) {
            const OO = [0, 0, 0],
              yO = [EO, EO, EO];
            OO[nO] = LO[nO], yO[nO] = kO[nO] + EO, OO[dO] = HO, OO[BO] = QO, zO.push([OO, yO])
          }
      }
      return zO
    }

    function hO(OO, yO, EO) {
      const kO = yO[0][0],
        LO = [],
        zO = [];
      for (const [nO, BO] of yO) dO(LO, zO, [nO[0] - kO[0], nO[1] - kO[1], nO[2] - kO[2]], BO);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function VO(OO, yO, EO, kO) {
      const LO = [],
        zO = [];
      for (const [nO, BO, HO, QO, hO, VO] of yO) dO(LO, zO, [QO + .5, hO + .5, VO + .5], [nO, BO, HO]);
      return OO.createGameMesh({
        positions: LO,
        indices: zO
      }, EO, kO)
    }

    function tO(OO, yO, EO, zO, nO) {
      let [dO, BO, HO] = EO, [QO, hO, VO] = zO;
      const tO = OO.length / 3;
      for (let LO = 4 * nO; LO < 4 * nO + 4; LO++) OO.push(kO[3 * LO] * QO / 2 + dO, kO[3 * LO + 1] * hO / 2 + BO, kO[3 * LO + 2] * VO / 2 + HO);
      for (const kO of LO) yO.push(tO + kO)
    }
  },
  65683: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => lO
    });
    var kO = EO(58),
      LO = EO(4114),
      zO = EO(65692);
    const nO = [1, .62, .05],
      dO = [.35, .45, .55, .65, .55, .45].map((OO => ({
        size: .85,
        alpha: OO,
        crossed: !1
      })));
    class BO {
      constructor(OO) {
        this.api = OO, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new zO.l(OO)
      }
      Th(OO) {
        this.cells = OO, this.shown = "", 0 === OO.length && this.meshes.dispose()
      }
      afterRender(OO) {
        if (0 === this.cells.length) return;
        this.pulseMs += OO;
        const yO = dO[Math.floor(this.pulseMs / 160) % dO.length],
          EO = new zO.k,
          kO = [];
        for (let zO = 0; zO < this.cells.length; zO += 3) {
          const [OO, LO, dO] = [this.cells[zO], this.cells[zO + 1], this.cells[zO + 2]];
          this.api.isBlockInLoadedChunk(OO, LO, dO) && 0 === this.api.getBlockId(OO, LO, dO) && (EO.add(OO, LO, dO, nO, yO), kO.push(OO, LO, dO))
        }
        const LO = `${dO.indexOf(yO)}|${kO.join(",")}`;
        LO !== this.shown && (this.shown = LO, this.meshes.show(EO.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var HO = EO(24),
      QO = EO(65316);
    const hO = "obQuestCardChanged",
      VO = "obBlockPop",
      tO = "obPhaseParty";
    class gO {
      constructor(OO) {
        this.getOneBlockPos = OO, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(OO) {
        null === this.holdTimeout ? (this.card = OO, HO.l.Bh(hO, OO, !0), "task" === OO[0] && OO[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const OO = this.pending;
          this.pending = null, null !== OO && this.receiveCard(OO)
        }), 1e3))) : this.pending = OO
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(OO) {
        HO.l.Bh(VO, OO, !0)
      }
      receiveParty(OO) {
        HO.l.Bh(tO, OO, !0)
      }
      setPointer(OO) {
        this.pointer = OO
      }
      afterRender(OO) {
        const yO = this.pointer;
        if (null === yO) return;
        const EO = this.getOneBlockPos(),
          kO = null === EO ? null : OO.projectWorldPosToViewport([EO[0] + .5, EO[1] + 1.9, EO[2] + .5]),
          LO = null !== kO && kO.x >= 0 && kO.x <= 100 && kO.y >= 0 && kO.y <= 100;
        (0, QO.g)(yO, !LO), LO && (0, QO.e)(yO, Math.round(100 * kO.x) / 100, Math.round(100 * kO.y) / 100)
      }
    }
    var wO = EO(2574),
      bO = EO(1759),
      DO = EO(1358),
      UO = EO(1265);
    let RO = 1;

    function KO() {
      const [OO, yO] = (0, kO.useState)([]), [EO, LO] = (0, kO.useState)(null);
      return (0, bO.g)(VO, (() => {
        const OO = {
          id: RO++,
          driftRem: 6 * (Math.random() - .5)
        };
        yO((yO => [...yO.slice(-4), OO])), setTimeout((() => {
          yO((yO => yO.filter((yO => yO.id !== OO.id))))
        }), 900)
      })), (0, bO.g)(tO, (OO => {
        LO({
          id: RO++,
          wire: OO
        })
      })), (0, UO.jsxs)(UO.Fragment, {
        children: [(0, UO.jsx)("div", {
          className: "OBBlockPops",
          children: OO.map((OO => (0, UO.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${OO.driftRem}rem`
            },
            children: (0, UO.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, OO.id)))
        }), null !== EO && (0, UO.jsx)(FO, {
          wire: EO.wire,
          onDone: () => {
            LO((OO => (null === OO || void 0 === OO ? void 0 : OO.id) === EO.id ? null : OO))
          }
        }, EO.id)]
      })
    }
    const cO = {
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

    function FO(OO) {
      let {
        wire: yO,
        onDone: EO
      } = OO;
      const {
        t: LO
      } = (0, DO.B)(), [zO, nO, dO, BO] = yO, HO = Object.hasOwn(cO, zO) ? LO(cO[zO]) : zO, QO = (0, kO.useRef)(EO);
      return QO.current = EO, (0, kO.useEffect)((() => {
        const OO = setTimeout((() => {
          QO.current()
        }), 5200);
        return () => {
          clearTimeout(OO)
        }
      }), []), (0, UO.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, UO.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((OO, yO) => (0, UO.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * yO % 100 + "%",
              "--ob-confetti-delay": yO % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (yO % 2 === 0 ? 1 : -1)
            }
          }, yO)))
        }), (0, UO.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": nO
          },
          children: [(0, UO.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: LO("oneblockGame:obPartyUnlocked", {
              phase: HO
            })
          }), dO.length > 0 && (0, UO.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, UO.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: LO("oneblockGame:obPartyNewBlocks")
            }), dO.map((OO => (0, UO.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, UO.jsx)(wO.c, {
                itemName: OO,
                amount: 1
              })
            }, OO)))]
          }), BO && (0, UO.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, UO.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, UO.jsx)(wO.c, {
                itemName: "Chest",
                amount: 1
              })
            }), LO("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var fO = EO(1230),
      GO = EO.n(fO),
      ZO = EO(38415);
    const vO = {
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

    function JO(OO) {
      let {
        hud: yO
      } = OO;
      const EO = (0, bO.k)(hO, yO.getCard());
      if ("none" === EO[0] || void 0 === vO[EO[1]]) return null;
      const [, kO, LO, zO, nO, dO, BO, HO, QO, VO] = EO;
      return (0, UO.jsxs)(UO.Fragment, {
        children: [(0, UO.jsx)(pO, {
          task: vO[kO],
          progress: LO,
          goal: zO,
          completed: nO,
          mineFirst: dO,
          pickBlockKey: VO,
          plains: "reach_plains" === kO ? null : {
            blocksMined: BO,
            plainsAt: HO
          },
          touch: QO
        }, kO), "mine_1" === kO && 0 === LO && !nO && (0, UO.jsx)(jO, {
          hud: yO
        })]
      })
    }

    function pO(OO) {
      let {
        task: yO,
        progress: EO,
        goal: LO,
        completed: zO,
        mineFirst: nO,
        pickBlockKey: dO,
        plains: BO,
        touch: HO
      } = OO;
      const {
        t: QO
      } = (0, DO.B)(), [hO, VO] = (0, kO.useState)(null), tO = (0, ZO.B)(hO);
      let gO = QO(HO && yO.touchKey ? yO.touchKey : yO.key);
      return null !== dO ? gO = QO("oneblockGame:obPickABlock", {
        key: dO
      }) : nO > 0 && (gO = QO("oneblockGame:obMineFirst", {
        count: nO
      })), (0, UO.jsx)("div", {
        className: GO()("OBQuestCardContainer", {
          Below: tO
        }),
        children: (0, UO.jsxs)("div", {
          ref: VO,
          className: GO()("OBQuestCard", {
            Completed: zO,
            Short: nO > 0 || null !== dO
          }),
          role: "status",
          children: [(0, UO.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, UO.jsx)(wO.c, {
              itemName: yO.icon,
              amount: 1
            }), zO && (0, UO.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, UO.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, UO.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: gO
            }), LO > 1 && (0, UO.jsx)(mO, {
              className: "OBQuestCardTaskBar",
              progress: EO,
              goal: LO
            }), null !== BO && BO.blocksMined < BO.plainsAt && (0, UO.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, UO.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: QO("oneblockGame:obCardPlainsIn", {
                  count: BO.plainsAt - BO.blocksMined
                })
              }), (0, UO.jsx)(mO, {
                className: "OBQuestCardPlainsBar",
                progress: BO.blocksMined,
                goal: BO.plainsAt,
                hideCount: !0
              })]
            })]
          }), zO && (0, UO.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function mO(OO) {
      let {
        className: yO,
        progress: EO,
        goal: kO,
        hideCount: LO = !1
      } = OO;
      const zO = Math.min(EO, kO);
      return (0, UO.jsxs)("div", {
        className: GO()("OBQuestCardBar", yO),
        children: [(0, UO.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": kO,
          "aria-valuenow": zO,
          children: (0, UO.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${kO>0?zO/kO:0})`
            }
          })
        }), !LO && (0, UO.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [zO, "/", kO]
        })]
      })
    }

    function jO(OO) {
      let {
        hud: yO
      } = OO;
      return (0, UO.jsx)("div", {
        ref: OO => {
          yO.setPointer(OO)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, UO.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const sO = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const oO = 6400;

    function iO(OO, yO) {
      const EO = Math.ceil((OO - 3200) / oO);
      if (EO !== Math.ceil((yO - 3200) / oO) || EO <= 0) return null;
      const kO = EO * oO + 6;
      return [kO, 10, kO]
    }
    const lO = function(OO, yO, EO, zO) {
      let nO, {
          localPlayerId: dO
        } = zO,
        HO = [],
        QO = null,
        hO = null;
      const VO = new gO((() => {
        const OO = nO.getPositionView(dO);
        return null === OO ? null : iO(OO[0], OO[2])
      }));
      return {
        onCreate: OO => {
          nO = OO, QO = new BO(nO), hO = (0, LO.S)((0, kO.createElement)(kO.Fragment, null, (0, kO.createElement)(JO, {
            hud: VO
          }), (0, kO.createElement)(KO)))
        },
        onClose: () => {
          var OO, yO;
          null === (OO = hO) || void 0 === OO || OO(), VO.dispose(), null === (yO = QO) || void 0 === yO || yO.dispose(), QO = null
        },
        onReceivedMessageFromServer: (OO, yO) => {
          if ("oneBlockNextBlocks" === OO) HO = yO.blocks.map((OO => nO.blockNameToBlockId(OO)));
          else if ("obQuestCard" === OO) VO.receiveCard(yO);
          else if ("obGhostLedge" === OO) {
            var EO;
            null === (EO = QO) || void 0 === EO || EO.Th(yO)
          } else "obBlockPop" === OO ? VO.receivePop(yO) : "obPhaseParty" === OO && VO.receiveParty(yO)
        },
        onAfterRender: (OO, yO) => {
          var EO;
          null === (EO = QO) || void 0 === EO || EO.afterRender(OO), VO.afterRender(yO)
        },
        xh: () => {
          if (0 === HO.length) return;
          const OO = nO.getPositionView(dO),
            yO = iO(OO[0], OO[2]);
          if (!yO) return;
          const [EO, kO, LO] = yO;
          if (nO.isBlockInLoadedChunk(EO, kO, LO) && 0 === nO.getBlockId(EO, kO, LO)) {
            const OO = HO.shift();
            nO.setBlockId(EO, kO, LO, OO)
          }
        },
        onPlayerAltAction: (OO, yO, EO, kO, LO, zO) => {
          ! function(OO, yO, EO, kO) {
            if (!EO || "Mesh" !== OO.getEntityType(EO)) return !1;
            const LO = sO[OO.getEntityName(EO)];
            !!LO && OO.openShop(yO, kO, LO)
          }(nO, OO, zO, !1)
        }
      }
    }
  },
  65692: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      g: () => BO,
      j: () => nO,
      k: () => HO,
      l: () => QO
    });
    var kO = EO(65699),
      LO = EO(65138);
    const zO = .35,
      nO = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      dO = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      BO = [.95, .2, .15];
    class HO {
      constructor() {
        this.groups = []
      }
      add(OO, yO, EO, LO, zO) {
        let nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kO.c;
        for (const kO of this.groups)
          if (VO(kO, LO, zO)) return kO.cells.push(OO, yO, EO), void kO.boxes.push(nO);
        this.groups.push({
          rgb: LO,
          look: zO,
          cells: [OO, yO, EO],
          boxes: [nO]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class QO {
      constructor(OO) {
        this.api = OO, this.shown = []
      }
      show(OO) {
        const yO = [];
        for (const EO of OO) {
          const OO = this.shown.findIndex((OO => {
            let {
              group: yO
            } = OO;
            return VO(yO, EO.rgb, EO.look) && tO(yO, EO)
          })); - 1 === OO ? yO.push(this.build(EO)) : (yO.push(this.shown[OO]), this.shown.splice(OO, 1))
        }
        this.dispose(), this.shown = yO
      }
      dispose() {
        for (const {
            meshes: OO
          }
          of this.shown)
          for (const yO of OO) this.api.disposeGameMesh(yO);
        this.shown = []
      }
      build(OO) {
        const {
          rgb: yO,
          look: EO,
          boxes: kO
        } = OO, nO = [yO[0] + (1 - yO[0]) * zO, yO[1] + (1 - yO[1]) * zO, yO[2] + (1 - yO[2]) * zO], dO = [this.buildMesh(OO.cells, yO, EO.alpha, ((OO, yO, LO, zO) => {
          hO(OO, yO, LO, kO[zO], EO.size, !1)
        })), this.buildMesh(OO.cells, nO, EO.alpha, ((OO, yO, LO, zO) => {
          hO(OO, yO, LO, kO[zO], EO.size, !0)
        }))];
        return EO.crossed && dO.push(this.buildMesh(OO.cells, yO, .9, ((OO, yO, kO) => {
          (0, LO.n)(OO, yO, kO, EO.size + .01, .12)
        }))), {
          group: OO,
          meshes: dO
        }
      }
      buildMesh(OO, yO, EO, kO) {
        const LO = [OO[0], OO[1], OO[2]],
          zO = [],
          nO = [];
        for (let dO = 0; dO < OO.length; dO += 3) kO(zO, nO, [OO[dO] - LO[0] + .5, OO[dO + 1] - LO[1] + .5, OO[dO + 2] - LO[2] + .5], dO / 3);
        return this.api.createGameMesh({
          positions: zO,
          indices: nO
        }, {
          rgb: [yO[0], yO[1], yO[2]],
          alpha: EO
        }, LO)
      }
    }

    function hO(OO, yO, EO, kO, zO, nO) {
      for (let dO = 0; dO < kO.length; dO += 6) {
        const BO = [0, 0, 0],
          HO = [0, 0, 0];
        for (let OO = 0; OO < 3; OO++) BO[OO] = EO[OO] + ((kO[dO + OO] + kO[dO + OO + 3]) / 2 - .5) * zO, HO[OO] = (kO[dO + OO + 3] - kO[dO + OO]) * zO;
        (0, LO.g)(OO, yO, BO, HO, nO)
      }
    }

    function VO(OO, yO, EO) {
      return OO.rgb[0] === yO[0] && OO.rgb[1] === yO[1] && OO.rgb[2] === yO[2] && OO.look === EO
    }

    function tO(OO, yO) {
      if (OO.cells.length !== yO.cells.length) return !1;
      for (let EO = 0; EO < OO.cells.length; EO++)
        if (OO.cells[EO] !== yO.cells[EO]) return !1;
      return OO.boxes.every(((OO, EO) => OO === yO.boxes[EO]))
    }
  },
  65316: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    const kO = new WeakMap;

    function LO(OO) {
      let yO = kO.get(OO);
      return yO || (yO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, kO.set(OO, yO)), yO
    }

    function zO(OO, yO) {
      const EO = LO(OO);
      EO.hidden !== yO && (EO.hidden = yO, OO.hidden = yO)
    }

    function nO(OO, yO, EO) {
      const kO = LO(OO);
      kO.x === yO && kO.y === EO || (kO.x = yO, kO.y = EO, OO.style.translate = `${yO}vw ${EO}vh`)
    }
  },
  65699: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      d: () => hO
    });
    var kO = EO(12305),
      LO = EO(12322),
      zO = EO(12338);
    const nO = [0, 0, 0, 1, 1, 1],
      dO = (0, LO.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      BO = (0, LO.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      HO = (0, LO.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      QO = [0, 1, 2, 3].map((OO => (0, LO.c)((0, LO.r)([
        [3, 2, 0, 5, 7, 3]
      ], OO))));

    function hO(OO) {
      const {
        Mw: yO,
        model: EO,
        blockModel: LO,
        meta: hO
      } = kO.h[OO];
      return void 0 !== yO ? yO : "CentreCross" === EO ? dO : null !== LO && void 0 !== LO && LO.startsWith("torch") ? hO.halfblockPlacement === zO.e.side ? QO[hO.rot - 1] : hO.halfblockPlacement === zO.e.top ? HO : BO : nO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);