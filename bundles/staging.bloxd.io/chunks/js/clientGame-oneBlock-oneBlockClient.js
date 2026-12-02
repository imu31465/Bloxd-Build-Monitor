export const id = 27;
export const ids = [27];
export const modules = {
  36608: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      e: () => MU,
      h: () => ZU,
      l: () => nU,
      n: () => pU
    });
    var qU = yU(68),
      RU = yU(4929),
      DU = yU(3884),
      VU = yU(28);
    const kU = 8,
      MU = "InGameHeaderContainer",
      ZU = "TopRightElements";

    function nU(UU) {
      const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const oU = document.querySelector(`.${MU}`),
          yU = document.querySelector(`.${ZU}`),
          qU = () => {
            const qU = UU.getBoundingClientRect(),
              RU = oU ? oU.getBoundingClientRect().right : 0,
              VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
              MU = qU.left < RU + kU,
              ZU = qU.right > VU - kU;
            DU(MU || ZU)
          };
        qU();
        const RU = new ResizeObserver(qU);
        return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
          RU.disconnect()
        }
      }), [UU, oU]), yU
    }
    const TU = `.InGameUi .${MU}`,
      hU = [TU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PU = 1e3;

    function pU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [RU, MU] = (0, qU.useState)(null);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const qU = new ResizeObserver((() => {
          ZU()
        }));
        qU.observe(UU), oU && oU !== UU && qU.observe(oU);
        let RU = [];

        function ZU() {
          var DU, VU, ZU;
          const nU = UU.getBoundingClientRect(),
            PU = function() {
              const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const oU of UU) RU.includes(oU) || qU.observe(oU);
              for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
              return RU = UU, UU
            }(),
            pU = PU.filter((UU => {
              const oU = UU.getBoundingClientRect();
              return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
            }));
          if (0 === pU.length && !yU) return void MU(null);
          const mU = PU.find((UU => UU.matches(TU))),
            CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
            wU = null !== (VU = null === oU || void 0 === oU || null === (ZU = oU.offsetParent) || void 0 === ZU ? void 0 : ZU.getBoundingClientRect().top) && void 0 !== VU ? VU : 0;
          MU(Math.ceil(CU + kU / 2) - Math.round(wU))
        }
        const nU = setInterval(ZU, PU);
        ZU(), window.addEventListener("resize", ZU);
        const pU = (0, VU.o)(DU.h, ZU);
        return () => {
          qU.disconnect(), clearInterval(nU), window.removeEventListener("resize", ZU), pU()
        }
      }), [UU, oU, yU]), RU
    }
  },
  41451: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      e: () => kU,
      f: () => MU,
      i: () => nU,
      j: () => TU,
      n: () => ZU
    });
    const qU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      RU = [0, 1, 2, 0, 2, 3],
      DU = [4, 5];

    function VU(UU, oU, yU, qU, RU) {
      for (let VU = 0; VU < 6; VU++) DU.includes(VU) === RU && hU(UU, oU, yU, qU, VU)
    }

    function kU(UU, oU, yU, qU) {
      for (let RU = 0; RU < 6; RU++) hU(UU, oU, yU, qU, RU)
    }

    function MU(UU, oU, yU, DU, VU) {
      for (let kU = 0; kU < 6; kU++)
        for (const MU of [0, 1]) {
          const [ZU, nU, TU] = [MU + 2, MU + 1, (MU + 3) % 4], hU = UU.length / 3;
          for (const [oU, RU] of [
              [MU, nU],
              [ZU, nU],
              [ZU, TU],
              [MU, TU]
            ])
            for (let MU = 0; MU < 3; MU++) {
              const ZU = qU[3 * (4 * kU + oU) + MU],
                nU = qU[3 * (4 * kU + RU) + MU];
              UU.push((ZU + (nU - ZU) * VU) * DU / 2 + yU[MU])
            }
          for (const UU of RU) oU.push(hU + UU)
        }
    }

    function ZU(UU, oU, yU) {
      const qU = [oU[0] - UU[0], oU[1] - UU[1], oU[2] - UU[2]],
        RU = [(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2],
        DU = [];
      for (let VU = 0; VU < 3; VU++) {
        const kU = (VU + 1) % 3,
          MU = (VU + 2) % 3;
        for (const ZU of [UU[kU], oU[kU]])
          for (const nU of [UU[MU], oU[MU]]) {
            const UU = [0, 0, 0],
              oU = [yU, yU, yU];
            UU[VU] = RU[VU], oU[VU] = qU[VU] + yU, UU[kU] = ZU, UU[MU] = nU, DU.push([UU, oU])
          }
      }
      return DU
    }

    function nU(UU, oU, yU) {
      const qU = oU[0][0],
        RU = [],
        DU = [];
      for (const [VU, MU] of oU) kU(RU, DU, [VU[0] - qU[0], VU[1] - qU[1], VU[2] - qU[2]], MU);
      return UU.createGameMesh({
        positions: RU,
        indices: DU
      }, yU, qU)
    }

    function TU(UU, oU, yU, qU) {
      const RU = [],
        DU = [];
      for (const [VU, MU, ZU, nU, TU, hU] of oU) kU(RU, DU, [nU + .5, TU + .5, hU + .5], [VU, MU, ZU]);
      return UU.createGameMesh({
        positions: RU,
        indices: DU
      }, yU, qU)
    }

    function hU(UU, oU, yU, DU, VU) {
      let [kU, MU, ZU] = yU, [nU, TU, hU] = DU;
      const PU = UU.length / 3;
      for (let RU = 4 * VU; RU < 4 * VU + 4; RU++) UU.push(qU[3 * RU] * nU / 2 + kU, qU[3 * RU + 1] * TU / 2 + MU, qU[3 * RU + 2] * hU / 2 + ZU);
      for (const qU of RU) oU.push(PU + qU)
    }
  },
  42611: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => NU
    });
    var qU = yU(68),
      RU = yU(3796),
      DU = yU(42617);
    const VU = [1, .62, .05],
      kU = [.35, .45, .55, .65, .55, .45].map((UU => ({
        size: .85,
        alpha: UU,
        crossed: !1
      })));
    class MU {
      constructor(UU) {
        this.api = UU, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new DU.k(UU)
      }
      HT(UU) {
        this.cells = UU, this.shown = "", 0 === UU.length && this.meshes.dispose()
      }
      afterRender(UU) {
        if (0 === this.cells.length) return;
        this.pulseMs += UU;
        const oU = kU[Math.floor(this.pulseMs / 160) % kU.length],
          yU = new DU.h,
          qU = [];
        for (let DU = 0; DU < this.cells.length; DU += 3) {
          const [UU, RU, kU] = [this.cells[DU], this.cells[DU + 1], this.cells[DU + 2]];
          this.api.isBlockInLoadedChunk(UU, RU, kU) && 0 === this.api.getBlockId(UU, RU, kU) && (yU.add(UU, RU, kU, VU, oU), qU.push(UU, RU, kU))
        }
        const RU = `${kU.indexOf(oU)}|${qU.join(",")}`;
        RU !== this.shown && (this.shown = RU, this.meshes.show(yU.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var ZU = yU(28),
      nU = yU(41426);
    const TU = "obQuestCardChanged",
      hU = "obBlockPop",
      PU = "obPhaseParty";
    class pU {
      constructor(UU) {
        this.getOneBlockPos = UU, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(UU) {
        null === this.holdTimeout ? (this.card = UU, ZU.m.MT(TU, UU, !0), "task" === UU[0] && UU[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const UU = this.pending;
          this.pending = null, null !== UU && this.receiveCard(UU)
        }), 1e3))) : this.pending = UU
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(UU) {
        ZU.m.MT(hU, UU, !0)
      }
      receiveParty(UU) {
        ZU.m.MT(PU, UU, !0)
      }
      setPointer(UU) {
        this.pointer = UU
      }
      afterRender(UU) {
        const oU = this.pointer;
        if (null === oU) return;
        const yU = this.getOneBlockPos(),
          qU = null === yU ? null : UU.projectWorldPosToViewport([yU[0] + .5, yU[1] + 1.9, yU[2] + .5]),
          RU = null !== qU && qU.x >= 0 && qU.x <= 100 && qU.y >= 0 && qU.y <= 100;
        (0, nU.d)(oU, !RU), RU && (0, nU.c)(oU, Math.round(100 * qU.x) / 100, Math.round(100 * qU.y) / 100)
      }
    }
    var mU = yU(2325),
      CU = yU(1793),
      wU = yU(1440),
      KU = yU(1548);
    let FU = 1;

    function eU() {
      const [UU, oU] = (0, qU.useState)([]), [yU, RU] = (0, qU.useState)(null);
      return (0, CU.i)(hU, (() => {
        const UU = {
          id: FU++,
          driftRem: 6 * (Math.random() - .5)
        };
        oU((oU => [...oU.slice(-4), UU])), setTimeout((() => {
          oU((oU => oU.filter((oU => oU.id !== UU.id))))
        }), 900)
      })), (0, CU.i)(PU, (UU => {
        RU({
          id: FU++,
          wire: UU
        })
      })), (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsx)("div", {
          className: "OBBlockPops",
          children: UU.map((UU => (0, KU.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${UU.driftRem}rem`
            },
            children: (0, KU.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, UU.id)))
        }), null !== yU && (0, KU.jsx)(sU, {
          wire: yU.wire,
          onDone: () => {
            RU((UU => (null === UU || void 0 === UU ? void 0 : UU.id) === yU.id ? null : UU))
          }
        }, yU.id)]
      })
    }
    const lU = {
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

    function sU(UU) {
      let {
        wire: oU,
        onDone: yU
      } = UU;
      const {
        t: RU
      } = (0, wU.J)(), [DU, VU, kU, MU] = oU, ZU = Object.hasOwn(lU, DU) ? RU(lU[DU]) : DU, nU = (0, qU.useRef)(yU);
      return nU.current = yU, (0, qU.useEffect)((() => {
        const UU = setTimeout((() => {
          nU.current()
        }), 5200);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, KU.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, KU.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((UU, oU) => (0, KU.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * oU % 100 + "%",
              "--ob-confetti-delay": oU % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (oU % 2 === 0 ? 1 : -1)
            }
          }, oU)))
        }), (0, KU.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": VU
          },
          children: [(0, KU.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: RU("oneblockGame:obPartyUnlocked", {
              phase: ZU
            })
          }), kU.length > 0 && (0, KU.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, KU.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: RU("oneblockGame:obPartyNewBlocks")
            }), kU.map((UU => (0, KU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, KU.jsx)(mU.d, {
                itemName: UU,
                amount: 1
              })
            }, UU)))]
          }), MU && (0, KU.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, KU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, KU.jsx)(mU.d, {
                itemName: "Chest",
                amount: 1
              })
            }), RU("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var rU = yU(1350),
      aU = yU.n(rU),
      OU = yU(36608);
    const JU = {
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

    function GU(UU) {
      let {
        hud: oU
      } = UU;
      const yU = (0, CU.l)(TU, oU.getCard());
      if ("none" === yU[0] || void 0 === JU[yU[1]]) return null;
      const [, qU, RU, DU, VU, kU, MU, ZU, nU, hU] = yU;
      return (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsx)(YU, {
          task: JU[qU],
          progress: RU,
          goal: DU,
          completed: VU,
          mineFirst: kU,
          pickBlockKey: hU,
          plains: "reach_plains" === qU ? null : {
            blocksMined: MU,
            plainsAt: ZU
          },
          touch: nU
        }, qU), "mine_1" === qU && 0 === RU && !VU && (0, KU.jsx)(AU, {
          hud: oU
        })]
      })
    }

    function YU(UU) {
      let {
        task: oU,
        progress: yU,
        goal: RU,
        completed: DU,
        mineFirst: VU,
        pickBlockKey: kU,
        plains: MU,
        touch: ZU
      } = UU;
      const {
        t: nU
      } = (0, wU.J)(), [TU, hU] = (0, qU.useState)(null), PU = (0, OU.l)(TU);
      let pU = nU(ZU && oU.touchKey ? oU.touchKey : oU.key);
      return null !== kU ? pU = nU("oneblockGame:obPickABlock", {
        key: kU
      }) : VU > 0 && (pU = nU("oneblockGame:obMineFirst", {
        count: VU
      })), (0, KU.jsx)("div", {
        className: aU()("OBQuestCardContainer", {
          Below: PU
        }),
        children: (0, KU.jsxs)("div", {
          ref: hU,
          className: aU()("OBQuestCard", {
            Completed: DU,
            Short: VU > 0 || null !== kU
          }),
          role: "status",
          children: [(0, KU.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, KU.jsx)(mU.d, {
              itemName: oU.icon,
              amount: 1
            }), DU && (0, KU.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, KU.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, KU.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: pU
            }), RU > 1 && (0, KU.jsx)(QU, {
              className: "OBQuestCardTaskBar",
              progress: yU,
              goal: RU
            }), null !== MU && MU.blocksMined < MU.plainsAt && (0, KU.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, KU.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: nU("oneblockGame:obCardPlainsIn", {
                  count: MU.plainsAt - MU.blocksMined
                })
              }), (0, KU.jsx)(QU, {
                className: "OBQuestCardPlainsBar",
                progress: MU.blocksMined,
                goal: MU.plainsAt,
                hideCount: !0
              })]
            })]
          }), DU && (0, KU.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function QU(UU) {
      let {
        className: oU,
        progress: yU,
        goal: qU,
        hideCount: RU = !1
      } = UU;
      const DU = Math.min(yU, qU);
      return (0, KU.jsxs)("div", {
        className: aU()("OBQuestCardBar", oU),
        children: [(0, KU.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": qU,
          "aria-valuenow": DU,
          children: (0, KU.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${qU>0?DU/qU:0})`
            }
          })
        }), !RU && (0, KU.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [DU, "/", qU]
        })]
      })
    }

    function AU(UU) {
      let {
        hud: oU
      } = UU;
      return (0, KU.jsx)("div", {
        ref: UU => {
          oU.setPointer(UU)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, KU.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const HU = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const bU = 6400;

    function xU(UU, oU) {
      const yU = Math.ceil((UU - 3200) / bU);
      if (yU !== Math.ceil((oU - 3200) / bU) || yU <= 0) return null;
      const qU = yU * bU + 6;
      return [qU, 10, qU]
    }
    const NU = function(UU, oU, yU, DU) {
      let VU, {
          localPlayerId: kU
        } = DU,
        ZU = [],
        nU = null,
        TU = null;
      const hU = new pU((() => {
        const UU = VU.getPositionView(kU);
        return null === UU ? null : xU(UU[0], UU[2])
      }));
      return {
        onCreate: UU => {
          VU = UU, nU = new MU(VU), TU = (0, RU.T)((0, qU.createElement)(qU.Fragment, null, (0, qU.createElement)(GU, {
            hud: hU
          }), (0, qU.createElement)(eU)))
        },
        onClose: () => {
          var UU, oU;
          null === (UU = TU) || void 0 === UU || UU(), hU.dispose(), null === (oU = nU) || void 0 === oU || oU.dispose(), nU = null
        },
        onReceivedMessageFromServer: (UU, oU) => {
          if ("oneBlockNextBlocks" === UU) ZU = oU.blocks.map((UU => VU.blockNameToBlockId(UU)));
          else if ("obQuestCard" === UU) hU.receiveCard(oU);
          else if ("obGhostLedge" === UU) {
            var yU;
            null === (yU = nU) || void 0 === yU || yU.HT(oU)
          } else "obBlockPop" === UU ? hU.receivePop(oU) : "obPhaseParty" === UU && hU.receiveParty(oU)
        },
        onAfterRender: (UU, oU) => {
          var yU;
          null === (yU = nU) || void 0 === yU || yU.afterRender(UU), hU.afterRender(oU)
        },
        NT: () => {
          if (0 === ZU.length) return;
          const UU = VU.getPositionView(kU),
            oU = xU(UU[0], UU[2]);
          if (!oU) return;
          const [yU, qU, RU] = oU;
          if (VU.isBlockInLoadedChunk(yU, qU, RU) && 0 === VU.getBlockId(yU, qU, RU)) {
            const UU = ZU.shift();
            VU.setBlockId(yU, qU, RU, UU)
          }
        },
        onPlayerAltAction: (UU, oU, yU, qU, RU, DU) => {
          ! function(UU, oU, yU, qU) {
            if (!yU || "Mesh" !== UU.getEntityType(yU)) return !1;
            const RU = HU[UU.getEntityName(yU)];
            !!RU && UU.openShop(oU, qU, RU)
          }(VU, UU, DU, !1)
        }
      }
    }
  },
  42617: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU,
      c: () => MU,
      g: () => VU,
      h: () => ZU,
      k: () => nU
    });
    var qU = yU(42621),
      RU = yU(41451);
    const DU = .35,
      VU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      kU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      MU = [.95, .2, .15];
    class ZU {
      constructor() {
        this.groups = []
      }
      add(UU, oU, yU, RU, DU) {
        let VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qU.d;
        for (const qU of this.groups)
          if (hU(qU, RU, DU)) return qU.cells.push(UU, oU, yU), void qU.boxes.push(VU);
        this.groups.push({
          rgb: RU,
          look: DU,
          cells: [UU, oU, yU],
          boxes: [VU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class nU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const oU = [];
        for (const yU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: oU
            } = UU;
            return hU(oU, yU.rgb, yU.look) && PU(oU, yU)
          })); - 1 === UU ? oU.push(this.build(yU)) : (oU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = oU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const oU of UU) this.api.disposeGameMesh(oU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: oU,
          look: yU,
          boxes: qU
        } = UU, VU = [oU[0] + (1 - oU[0]) * DU, oU[1] + (1 - oU[1]) * DU, oU[2] + (1 - oU[2]) * DU], kU = [this.buildMesh(UU.cells, oU, yU.alpha, ((UU, oU, RU, DU) => {
          TU(UU, oU, RU, qU[DU], yU.size, !1)
        })), this.buildMesh(UU.cells, VU, yU.alpha, ((UU, oU, RU, DU) => {
          TU(UU, oU, RU, qU[DU], yU.size, !0)
        }))];
        return yU.crossed && kU.push(this.buildMesh(UU.cells, oU, .9, ((UU, oU, qU) => {
          (0, RU.f)(UU, oU, qU, yU.size + .01, .12)
        }))), {
          group: UU,
          meshes: kU
        }
      }
      buildMesh(UU, oU, yU, qU) {
        const RU = [UU[0], UU[1], UU[2]],
          DU = [],
          VU = [];
        for (let kU = 0; kU < UU.length; kU += 3) qU(DU, VU, [UU[kU] - RU[0] + .5, UU[kU + 1] - RU[1] + .5, UU[kU + 2] - RU[2] + .5], kU / 3);
        return this.api.createGameMesh({
          positions: DU,
          indices: VU
        }, {
          rgb: [oU[0], oU[1], oU[2]],
          alpha: yU
        }, RU)
      }
    }

    function TU(UU, oU, yU, qU, DU, VU) {
      for (let kU = 0; kU < qU.length; kU += 6) {
        const MU = [0, 0, 0],
          ZU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) MU[UU] = yU[UU] + ((qU[kU + UU] + qU[kU + UU + 3]) / 2 - .5) * DU, ZU[UU] = (qU[kU + UU + 3] - qU[kU + UU]) * DU;
        (0, RU.d)(UU, oU, MU, ZU, VU)
      }
    }

    function hU(UU, oU, yU) {
      return UU.rgb[0] === oU[0] && UU.rgb[1] === oU[1] && UU.rgb[2] === oU[2] && UU.look === yU
    }

    function PU(UU, oU) {
      if (UU.cells.length !== oU.cells.length) return !1;
      for (let yU = 0; yU < UU.cells.length; yU++)
        if (UU.cells[yU] !== oU.cells[yU]) return !1;
      return UU.boxes.every(((UU, yU) => UU === oU.boxes[yU]))
    }
  },
  41426: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      d: () => DU
    });
    const qU = new WeakMap;

    function RU(UU) {
      let oU = qU.get(UU);
      return oU || (oU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, qU.set(UU, oU)), oU
    }

    function DU(UU, oU) {
      const yU = RU(UU);
      yU.hidden !== oU && (yU.hidden = oU, UU.hidden = oU)
    }

    function VU(UU, oU, yU) {
      const qU = RU(UU);
      qU.x === oU && qU.y === yU || (qU.x = oU, qU.y = yU, UU.style.translate = `${oU}vw ${yU}vh`)
    }
  },
  42621: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      g: () => TU
    });
    var qU = yU(11120),
      RU = yU(11148),
      DU = yU(11155);
    const VU = [0, 0, 0, 1, 1, 1],
      kU = (0, RU.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      MU = (0, RU.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      ZU = (0, RU.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      nU = [0, 1, 2, 3].map((UU => (0, RU.e)((0, RU.p)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function TU(UU) {
      const {
        YC: oU,
        model: yU,
        blockModel: RU,
        meta: TU
      } = qU.i[UU];
      return void 0 !== oU ? oU : "CentreCross" === yU ? kU : null !== RU && void 0 !== RU && RU.startsWith("torch") ? TU.halfblockPlacement === DU.b.side ? nU[TU.rot - 1] : TU.halfblockPlacement === DU.b.top ? ZU : MU : VU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);