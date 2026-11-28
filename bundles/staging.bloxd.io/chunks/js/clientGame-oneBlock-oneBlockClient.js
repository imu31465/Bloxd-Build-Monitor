export const id = 25;
export const ids = [25];
export const modules = {
  38239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => xJ,
      i: () => FJ,
      k: () => iJ,
      o: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(4417),
      nJ = cJ(3608),
      WJ = cJ(18);
    const PJ = 8,
      xJ = "InGameHeaderContainer",
      FJ = "TopRightElements";

    function iJ(JJ) {
      const [ZJ] = (0, sJ.b)(), [cJ, nJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const ZJ = document.querySelector(`.${xJ}`),
          cJ = document.querySelector(`.${FJ}`),
          eJ = () => {
            const eJ = JJ.getBoundingClientRect(),
              sJ = ZJ ? ZJ.getBoundingClientRect().right : 0,
              WJ = cJ ? cJ.getBoundingClientRect().left : window.innerWidth,
              xJ = eJ.left < sJ + PJ,
              FJ = eJ.right > WJ - PJ;
            nJ(xJ || FJ)
          };
        eJ();
        const sJ = new ResizeObserver(eJ);
        return sJ.observe(JJ), ZJ && sJ.observe(ZJ), cJ && sJ.observe(cJ), () => {
          sJ.disconnect()
        }
      }), [JJ, ZJ]), cJ
    }
    const hJ = `.InGameUi .${xJ}`,
      SJ = [hJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RJ = 1e3;

    function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ,
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sJ, xJ] = (0, eJ.useState)(null);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const eJ = new ResizeObserver((() => {
          FJ()
        }));
        eJ.observe(JJ), ZJ && ZJ !== JJ && eJ.observe(ZJ);
        let sJ = [];

        function FJ() {
          var nJ, WJ, FJ;
          const iJ = JJ.getBoundingClientRect(),
            RJ = function() {
              const JJ = SJ.map((JJ => document.querySelector(JJ))).filter((JJ => null !== JJ));
              for (const ZJ of JJ) sJ.includes(ZJ) || eJ.observe(ZJ);
              for (const ZJ of sJ) JJ.includes(ZJ) || eJ.unobserve(ZJ);
              return sJ = JJ, JJ
            }(),
            CJ = RJ.filter((JJ => {
              const ZJ = JJ.getBoundingClientRect();
              return ZJ.width > 0 && ZJ.height > 0 && iJ.left < ZJ.right + PJ && iJ.right > ZJ.left - PJ
            }));
          if (0 === CJ.length && !cJ) return void xJ(null);
          const tJ = RJ.find((JJ => JJ.matches(hJ))),
            gJ = Math.max(null !== (nJ = null === tJ || void 0 === tJ ? void 0 : tJ.getBoundingClientRect().bottom) && void 0 !== nJ ? nJ : 0, ...CJ.map((JJ => JJ.getBoundingClientRect().bottom))),
            pJ = null !== (WJ = null === ZJ || void 0 === ZJ || null === (FJ = ZJ.offsetParent) || void 0 === FJ ? void 0 : FJ.getBoundingClientRect().top) && void 0 !== WJ ? WJ : 0;
          xJ(Math.ceil(gJ + PJ / 2) - Math.round(pJ))
        }
        const iJ = setInterval(FJ, RJ);
        FJ(), window.addEventListener("resize", FJ);
        const CJ = (0, WJ.k)(nJ.f, FJ);
        return () => {
          eJ.disconnect(), clearInterval(iJ), window.removeEventListener("resize", FJ), CJ()
        }
      }), [JJ, ZJ, cJ]), sJ
    }
  },
  40025: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      e: () => PJ,
      f: () => xJ
    });
    const eJ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sJ = [0, 1, 2, 0, 2, 3],
      nJ = [4, 5];

    function WJ(JJ, ZJ, cJ, eJ, sJ) {
      for (let WJ = 0; WJ < 6; WJ++) nJ.includes(WJ) === sJ && FJ(JJ, ZJ, cJ, eJ, WJ)
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      for (let sJ = 0; sJ < 6; sJ++) FJ(JJ, ZJ, cJ, eJ, sJ)
    }

    function xJ(JJ, ZJ, cJ, nJ, WJ) {
      for (let PJ = 0; PJ < 6; PJ++)
        for (const xJ of [0, 1]) {
          const [FJ, iJ, hJ] = [xJ + 2, xJ + 1, (xJ + 3) % 4], SJ = JJ.length / 3;
          for (const [ZJ, sJ] of [
              [xJ, iJ],
              [FJ, iJ],
              [FJ, hJ],
              [xJ, hJ]
            ])
            for (let xJ = 0; xJ < 3; xJ++) {
              const FJ = eJ[3 * (4 * PJ + ZJ) + xJ],
                iJ = eJ[3 * (4 * PJ + sJ) + xJ];
              JJ.push((FJ + (iJ - FJ) * WJ) * nJ / 2 + cJ[xJ])
            }
          for (const JJ of sJ) ZJ.push(SJ + JJ)
        }
    }

    function FJ(JJ, ZJ, cJ, nJ, WJ) {
      let [PJ, xJ, FJ] = cJ, [iJ, hJ, SJ] = nJ;
      const RJ = JJ.length / 3;
      for (let sJ = 4 * WJ; sJ < 4 * WJ + 4; sJ++) JJ.push(eJ[3 * sJ] * iJ / 2 + PJ, eJ[3 * sJ + 1] * hJ / 2 + xJ, eJ[3 * sJ + 2] * SJ / 2 + FJ);
      for (const eJ of sJ) ZJ.push(RJ + eJ)
    }
  },
  41163: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => dJ
    });
    var eJ = cJ(45),
      sJ = cJ(3511),
      nJ = cJ(41168);
    const WJ = [1, .62, .05],
      PJ = [.35, .45, .55, .65, .55, .45].map((JJ => ({
        size: .85,
        alpha: JJ,
        crossed: !1
      })));
    class xJ {
      constructor(JJ) {
        this.api = JJ, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new nJ.n(JJ)
      }
      yh(JJ) {
        this.cells = JJ, this.shown = "", 0 === JJ.length && this.meshes.dispose()
      }
      afterRender(JJ) {
        if (0 === this.cells.length) return;
        this.pulseMs += JJ;
        const ZJ = PJ[Math.floor(this.pulseMs / 160) % PJ.length],
          cJ = new nJ.k,
          eJ = [];
        for (let nJ = 0; nJ < this.cells.length; nJ += 3) {
          const [JJ, sJ, PJ] = [this.cells[nJ], this.cells[nJ + 1], this.cells[nJ + 2]];
          this.api.isBlockInLoadedChunk(JJ, sJ, PJ) && 0 === this.api.getBlockId(JJ, sJ, PJ) && (cJ.add(JJ, sJ, PJ, WJ, ZJ), eJ.push(JJ, sJ, PJ))
        }
        const sJ = `${PJ.indexOf(ZJ)}|${eJ.join(",")}`;
        sJ !== this.shown && (this.shown = sJ, this.meshes.show(cJ.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var FJ = cJ(18),
      iJ = cJ(39994);
    const hJ = "obQuestCardChanged",
      SJ = "obBlockPop",
      RJ = "obPhaseParty";
    class CJ {
      constructor(JJ) {
        this.getOneBlockPos = JJ, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(JJ) {
        null === this.holdTimeout ? (this.card = JJ, FJ.j.ph(hJ, JJ, !0), "task" === JJ[0] && JJ[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const JJ = this.pending;
          this.pending = null, null !== JJ && this.receiveCard(JJ)
        }), 1e3))) : this.pending = JJ
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(JJ) {
        FJ.j.ph(SJ, JJ, !0)
      }
      receiveParty(JJ) {
        FJ.j.ph(RJ, JJ, !0)
      }
      setPointer(JJ) {
        this.pointer = JJ
      }
      afterRender(JJ) {
        const ZJ = this.pointer;
        if (null === ZJ) return;
        const cJ = this.getOneBlockPos(),
          eJ = null === cJ ? null : JJ.projectWorldPosToViewport([cJ[0] + .5, cJ[1] + 1.9, cJ[2] + .5]),
          sJ = null !== eJ && eJ.x >= 0 && eJ.x <= 100 && eJ.y >= 0 && eJ.y <= 100;
        (0, iJ.d)(ZJ, !sJ), sJ && (0, iJ.b)(ZJ, Math.round(100 * eJ.x) / 100, Math.round(100 * eJ.y) / 100)
      }
    }
    var tJ = cJ(2072),
      gJ = cJ(1532),
      pJ = cJ(1201),
      qJ = cJ(1317);
    let jJ = 1;

    function IJ() {
      const [JJ, ZJ] = (0, eJ.useState)([]), [cJ, sJ] = (0, eJ.useState)(null);
      return (0, gJ.f)(SJ, (() => {
        const JJ = {
          id: jJ++,
          driftRem: 6 * (Math.random() - .5)
        };
        ZJ((ZJ => [...ZJ.slice(-4), JJ])), setTimeout((() => {
          ZJ((ZJ => ZJ.filter((ZJ => ZJ.id !== JJ.id))))
        }), 900)
      })), (0, gJ.f)(RJ, (JJ => {
        sJ({
          id: jJ++,
          wire: JJ
        })
      })), (0, qJ.jsxs)(qJ.Fragment, {
        children: [(0, qJ.jsx)("div", {
          className: "OBBlockPops",
          children: JJ.map((JJ => (0, qJ.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${JJ.driftRem}rem`
            },
            children: (0, qJ.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, JJ.id)))
        }), null !== cJ && (0, qJ.jsx)(LJ, {
          wire: cJ.wire,
          onDone: () => {
            sJ((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.id) === cJ.id ? null : JJ))
          }
        }, cJ.id)]
      })
    }
    const wJ = {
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
      Moon: "oneblockGame:phaseMoon"
    };

    function LJ(JJ) {
      let {
        wire: ZJ,
        onDone: cJ
      } = JJ;
      const {
        t: sJ
      } = (0, pJ.y)(), [nJ, WJ, PJ, xJ] = ZJ, FJ = Object.hasOwn(wJ, nJ) ? sJ(wJ[nJ]) : nJ, iJ = (0, eJ.useRef)(cJ);
      return iJ.current = cJ, (0, eJ.useEffect)((() => {
        const JJ = setTimeout((() => {
          iJ.current()
        }), 5200);
        return () => {
          clearTimeout(JJ)
        }
      }), []), (0, qJ.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, qJ.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((JJ, ZJ) => (0, qJ.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * ZJ % 100 + "%",
              "--ob-confetti-delay": ZJ % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (ZJ % 2 === 0 ? 1 : -1)
            }
          }, ZJ)))
        }), (0, qJ.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": WJ
          },
          children: [(0, qJ.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: sJ("oneblockGame:obPartyUnlocked", {
              phase: FJ
            })
          }), PJ.length > 0 && (0, qJ.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, qJ.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: sJ("oneblockGame:obPartyNewBlocks")
            }), PJ.map((JJ => (0, qJ.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, qJ.jsx)(tJ.b, {
                itemName: JJ,
                amount: 1
              })
            }, JJ)))]
          }), xJ && (0, qJ.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, qJ.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, qJ.jsx)(tJ.b, {
                itemName: "Chest",
                amount: 1
              })
            }), sJ("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var AJ = cJ(1116),
      bJ = cJ.n(AJ),
      EJ = cJ(38239);
    const HJ = {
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

    function aJ(JJ) {
      let {
        hud: ZJ
      } = JJ;
      const cJ = (0, gJ.h)(hJ, ZJ.getCard());
      if ("none" === cJ[0] || void 0 === HJ[cJ[1]]) return null;
      const [, eJ, sJ, nJ, WJ, PJ, xJ, FJ, iJ, SJ] = cJ;
      return (0, qJ.jsxs)(qJ.Fragment, {
        children: [(0, qJ.jsx)(vJ, {
          task: HJ[eJ],
          progress: sJ,
          goal: nJ,
          completed: WJ,
          mineFirst: PJ,
          pickBlockKey: SJ,
          plains: "reach_plains" === eJ ? null : {
            blocksMined: xJ,
            plainsAt: FJ
          },
          touch: iJ
        }, eJ), "mine_1" === eJ && 0 === sJ && !WJ && (0, qJ.jsx)(QJ, {
          hud: ZJ
        })]
      })
    }

    function vJ(JJ) {
      let {
        task: ZJ,
        progress: cJ,
        goal: sJ,
        completed: nJ,
        mineFirst: WJ,
        pickBlockKey: PJ,
        plains: xJ,
        touch: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, pJ.y)(), [hJ, SJ] = (0, eJ.useState)(null), RJ = (0, EJ.k)(hJ);
      let CJ = iJ(FJ && ZJ.touchKey ? ZJ.touchKey : ZJ.key);
      return null !== PJ ? CJ = iJ("oneblockGame:obPickABlock", {
        key: PJ
      }) : WJ > 0 && (CJ = iJ("oneblockGame:obMineFirst", {
        count: WJ
      })), (0, qJ.jsx)("div", {
        className: bJ()("OBQuestCardContainer", {
          Below: RJ
        }),
        children: (0, qJ.jsxs)("div", {
          ref: SJ,
          className: bJ()("OBQuestCard", {
            Completed: nJ,
            Short: WJ > 0 || null !== PJ
          }),
          role: "status",
          children: [(0, qJ.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, qJ.jsx)(tJ.b, {
              itemName: ZJ.icon,
              amount: 1
            }), nJ && (0, qJ.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, qJ.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, qJ.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: CJ
            }), sJ > 1 && (0, qJ.jsx)(zJ, {
              className: "OBQuestCardTaskBar",
              progress: cJ,
              goal: sJ
            }), null !== xJ && xJ.blocksMined < xJ.plainsAt && (0, qJ.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, qJ.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: iJ("oneblockGame:obCardPlainsIn", {
                  count: xJ.plainsAt - xJ.blocksMined
                })
              }), (0, qJ.jsx)(zJ, {
                className: "OBQuestCardPlainsBar",
                progress: xJ.blocksMined,
                goal: xJ.plainsAt,
                hideCount: !0
              })]
            })]
          }), nJ && (0, qJ.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function zJ(JJ) {
      let {
        className: ZJ,
        progress: cJ,
        goal: eJ,
        hideCount: sJ = !1
      } = JJ;
      const nJ = Math.min(cJ, eJ);
      return (0, qJ.jsxs)("div", {
        className: bJ()("OBQuestCardBar", ZJ),
        children: [(0, qJ.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eJ,
          "aria-valuenow": nJ,
          children: (0, qJ.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${eJ>0?nJ/eJ:0})`
            }
          })
        }), !sJ && (0, qJ.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [nJ, "/", eJ]
        })]
      })
    }

    function QJ(JJ) {
      let {
        hud: ZJ
      } = JJ;
      return (0, qJ.jsx)("div", {
        ref: JJ => {
          ZJ.setPointer(JJ)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, qJ.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const VJ = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const GJ = 6400;

    function kJ(JJ, ZJ) {
      const cJ = Math.ceil((JJ - 3200) / GJ);
      if (cJ !== Math.ceil((ZJ - 3200) / GJ) || cJ <= 0) return null;
      const eJ = cJ * GJ + 6;
      return [eJ, 10, eJ]
    }
    const dJ = function(JJ, ZJ, cJ, nJ) {
      let WJ, {
          localPlayerId: PJ
        } = nJ,
        FJ = [],
        iJ = null,
        hJ = null;
      const SJ = new CJ((() => {
        const JJ = WJ.getPositionView(PJ);
        return null === JJ ? null : kJ(JJ[0], JJ[2])
      }));
      return {
        onCreate: JJ => {
          WJ = JJ, iJ = new xJ(WJ), hJ = (0, sJ.P)((0, eJ.createElement)(eJ.Fragment, null, (0, eJ.createElement)(aJ, {
            hud: SJ
          }), (0, eJ.createElement)(IJ)))
        },
        onClose: () => {
          var JJ, ZJ;
          null === (JJ = hJ) || void 0 === JJ || JJ(), SJ.dispose(), null === (ZJ = iJ) || void 0 === ZJ || ZJ.dispose(), iJ = null
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          if ("oneBlockNextBlocks" === JJ) FJ = ZJ.blocks.map((JJ => WJ.blockNameToBlockId(JJ)));
          else if ("obQuestCard" === JJ) SJ.receiveCard(ZJ);
          else if ("obGhostLedge" === JJ) {
            var cJ;
            null === (cJ = iJ) || void 0 === cJ || cJ.yh(ZJ)
          } else "obBlockPop" === JJ ? SJ.receivePop(ZJ) : "obPhaseParty" === JJ && SJ.receiveParty(ZJ)
        },
        onAfterRender: (JJ, ZJ) => {
          var cJ;
          null === (cJ = iJ) || void 0 === cJ || cJ.afterRender(JJ), SJ.afterRender(ZJ)
        },
        rh: () => {
          if (0 === FJ.length) return;
          const JJ = WJ.getPositionView(PJ),
            ZJ = kJ(JJ[0], JJ[2]);
          if (!ZJ) return;
          const [cJ, eJ, sJ] = ZJ;
          if (WJ.isBlockInLoadedChunk(cJ, eJ, sJ) && 0 === WJ.getBlockId(cJ, eJ, sJ)) {
            const JJ = FJ.shift();
            WJ.setBlockId(cJ, eJ, sJ, JJ)
          }
        },
        onPlayerAltAction: (JJ, ZJ, cJ, eJ, sJ, nJ) => {
          ! function(JJ, ZJ, cJ, eJ) {
            if (!cJ || "Mesh" !== JJ.getEntityType(cJ)) return !1;
            const sJ = VJ[JJ.getEntityName(cJ)];
            !!sJ && JJ.openShop(ZJ, eJ, sJ)
          }(WJ, JJ, nJ, !1)
        }
      }
    }
  },
  41168: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      f: () => xJ,
      j: () => WJ,
      k: () => FJ,
      n: () => iJ
    });
    var eJ = cJ(41170),
      sJ = cJ(40025);
    const nJ = .35,
      WJ = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      PJ = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      xJ = [.95, .2, .15];
    class FJ {
      constructor() {
        this.groups = []
      }
      add(JJ, ZJ, cJ, sJ, nJ) {
        let WJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : eJ.b;
        for (const eJ of this.groups)
          if (SJ(eJ, sJ, nJ)) return eJ.cells.push(JJ, ZJ, cJ), void eJ.boxes.push(WJ);
        this.groups.push({
          rgb: sJ,
          look: nJ,
          cells: [JJ, ZJ, cJ],
          boxes: [WJ]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class iJ {
      constructor(JJ) {
        this.api = JJ, this.shown = []
      }
      show(JJ) {
        const ZJ = [];
        for (const cJ of JJ) {
          const JJ = this.shown.findIndex((JJ => {
            let {
              group: ZJ
            } = JJ;
            return SJ(ZJ, cJ.rgb, cJ.look) && RJ(ZJ, cJ)
          })); - 1 === JJ ? ZJ.push(this.build(cJ)) : (ZJ.push(this.shown[JJ]), this.shown.splice(JJ, 1))
        }
        this.dispose(), this.shown = ZJ
      }
      dispose() {
        for (const {
            meshes: JJ
          }
          of this.shown)
          for (const ZJ of JJ) this.api.disposeGameMesh(ZJ);
        this.shown = []
      }
      build(JJ) {
        const {
          rgb: ZJ,
          look: cJ,
          boxes: eJ
        } = JJ, WJ = [ZJ[0] + (1 - ZJ[0]) * nJ, ZJ[1] + (1 - ZJ[1]) * nJ, ZJ[2] + (1 - ZJ[2]) * nJ], PJ = [this.buildMesh(JJ.cells, ZJ, cJ.alpha, ((JJ, ZJ, sJ, nJ) => {
          hJ(JJ, ZJ, sJ, eJ[nJ], cJ.size, !1)
        })), this.buildMesh(JJ.cells, WJ, cJ.alpha, ((JJ, ZJ, sJ, nJ) => {
          hJ(JJ, ZJ, sJ, eJ[nJ], cJ.size, !0)
        }))];
        return cJ.crossed && PJ.push(this.buildMesh(JJ.cells, ZJ, .9, ((JJ, ZJ, eJ) => {
          (0, sJ.f)(JJ, ZJ, eJ, cJ.size + .01, .12)
        }))), {
          group: JJ,
          meshes: PJ
        }
      }
      buildMesh(JJ, ZJ, cJ, eJ) {
        const sJ = [JJ[0], JJ[1], JJ[2]],
          nJ = [],
          WJ = [];
        for (let PJ = 0; PJ < JJ.length; PJ += 3) eJ(nJ, WJ, [JJ[PJ] - sJ[0] + .5, JJ[PJ + 1] - sJ[1] + .5, JJ[PJ + 2] - sJ[2] + .5], PJ / 3);
        return this.api.createGameMesh({
          positions: nJ,
          indices: WJ
        }, {
          rgb: [ZJ[0], ZJ[1], ZJ[2]],
          alpha: cJ
        }, sJ)
      }
    }

    function hJ(JJ, ZJ, cJ, eJ, nJ, WJ) {
      for (let PJ = 0; PJ < eJ.length; PJ += 6) {
        const xJ = [0, 0, 0],
          FJ = [0, 0, 0];
        for (let JJ = 0; JJ < 3; JJ++) xJ[JJ] = cJ[JJ] + ((eJ[PJ + JJ] + eJ[PJ + JJ + 3]) / 2 - .5) * nJ, FJ[JJ] = (eJ[PJ + JJ + 3] - eJ[PJ + JJ]) * nJ;
        (0, sJ.d)(JJ, ZJ, xJ, FJ, WJ)
      }
    }

    function SJ(JJ, ZJ, cJ) {
      return JJ.rgb[0] === ZJ[0] && JJ.rgb[1] === ZJ[1] && JJ.rgb[2] === ZJ[2] && JJ.look === cJ
    }

    function RJ(JJ, ZJ) {
      if (JJ.cells.length !== ZJ.cells.length) return !1;
      for (let cJ = 0; cJ < JJ.cells.length; cJ++)
        if (JJ.cells[cJ] !== ZJ.cells[cJ]) return !1;
      return JJ.boxes.every(((JJ, cJ) => JJ === ZJ.boxes[cJ]))
    }
  },
  39994: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ) {
      let ZJ = eJ.get(JJ);
      return ZJ || (ZJ = {
        hidden: JJ.hidden,
        x: NaN,
        y: NaN
      }, eJ.set(JJ, ZJ)), ZJ
    }

    function nJ(JJ, ZJ) {
      const cJ = sJ(JJ);
      cJ.hidden !== ZJ && (cJ.hidden = ZJ, JJ.hidden = ZJ)
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = sJ(JJ);
      eJ.x === ZJ && eJ.y === cJ || (eJ.x = ZJ, eJ.y = cJ, JJ.style.translate = `${ZJ}vw ${cJ}vh`)
    }
  },
  41170: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      e: () => hJ
    });
    var eJ = cJ(5835),
      sJ = cJ(5858),
      nJ = cJ(5875);
    const WJ = [0, 0, 0, 1, 1, 1],
      PJ = (0, sJ.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      xJ = (0, sJ.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      FJ = (0, sJ.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      iJ = [0, 1, 2, 3].map((JJ => (0, sJ.e)((0, sJ.p)([
        [3, 2, 0, 5, 7, 3]
      ], JJ))));

    function hJ(JJ) {
      const {
        Yg: ZJ,
        model: cJ,
        blockModel: sJ,
        meta: hJ
      } = eJ.k[JJ];
      return void 0 !== ZJ ? ZJ : "CentreCross" === cJ ? PJ : null !== sJ && void 0 !== sJ && sJ.startsWith("torch") ? hJ.halfblockPlacement === nJ.d.side ? iJ[hJ.rot - 1] : hJ.halfblockPlacement === nJ.d.top ? FJ : xJ : WJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);