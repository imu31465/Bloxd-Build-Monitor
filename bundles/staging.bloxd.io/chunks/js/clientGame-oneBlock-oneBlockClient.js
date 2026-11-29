export const id = 25;
export const ids = [25];
export const modules = {
  38196: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      g: () => iX,
      k: () => LX,
      m: () => cX,
      p: () => GX
    });
    var fX = CX(58),
      aX = CX(4334),
      nX = CX(3570),
      AX = CX(27);
    const oX = 8,
      iX = "InGameHeaderContainer",
      LX = "TopRightElements";

    function cX(XX) {
      const [RX] = (0, aX.b)(), [CX, nX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const RX = document.querySelector(`.${iX}`),
          CX = document.querySelector(`.${LX}`),
          fX = () => {
            const fX = XX.getBoundingClientRect(),
              aX = RX ? RX.getBoundingClientRect().right : 0,
              AX = CX ? CX.getBoundingClientRect().left : window.innerWidth,
              iX = fX.left < aX + oX,
              LX = fX.right > AX - oX;
            nX(iX || LX)
          };
        fX();
        const aX = new ResizeObserver(fX);
        return aX.observe(XX), RX && aX.observe(RX), CX && aX.observe(CX), () => {
          aX.disconnect()
        }
      }), [XX, RX]), CX
    }
    const dX = `.InGameUi .${iX}`,
      hX = [dX, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PX = 1e3;

    function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX,
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aX, iX] = (0, fX.useState)(null);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const fX = new ResizeObserver((() => {
          LX()
        }));
        fX.observe(XX), RX && RX !== XX && fX.observe(RX);
        let aX = [];

        function LX() {
          var nX, AX, LX;
          const cX = XX.getBoundingClientRect(),
            PX = function() {
              const XX = hX.map((XX => document.querySelector(XX))).filter((XX => null !== XX));
              for (const RX of XX) aX.includes(RX) || fX.observe(RX);
              for (const RX of aX) XX.includes(RX) || fX.unobserve(RX);
              return aX = XX, XX
            }(),
            GX = PX.filter((XX => {
              const RX = XX.getBoundingClientRect();
              return RX.width > 0 && RX.height > 0 && cX.left < RX.right + oX && cX.right > RX.left - oX
            }));
          if (0 === GX.length && !CX) return void iX(null);
          const NX = PX.find((XX => XX.matches(dX))),
            eX = Math.max(null !== (nX = null === NX || void 0 === NX ? void 0 : NX.getBoundingClientRect().bottom) && void 0 !== nX ? nX : 0, ...GX.map((XX => XX.getBoundingClientRect().bottom))),
            bX = null !== (AX = null === RX || void 0 === RX || null === (LX = RX.offsetParent) || void 0 === LX ? void 0 : LX.getBoundingClientRect().top) && void 0 !== AX ? AX : 0;
          iX(Math.ceil(eX + oX / 2) - Math.round(bX))
        }
        const cX = setInterval(LX, PX);
        LX(), window.addEventListener("resize", LX);
        const GX = (0, AX.m)(nX.f, LX);
        return () => {
          fX.disconnect(), clearInterval(cX), window.removeEventListener("resize", LX), GX()
        }
      }), [XX, RX, CX]), aX
    }
  },
  40050: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => oX,
      i: () => iX
    });
    const fX = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aX = [0, 1, 2, 0, 2, 3],
      nX = [4, 5];

    function AX(XX, RX, CX, fX, aX) {
      for (let AX = 0; AX < 6; AX++) nX.includes(AX) === aX && LX(XX, RX, CX, fX, AX)
    }

    function oX(XX, RX, CX, fX) {
      for (let aX = 0; aX < 6; aX++) LX(XX, RX, CX, fX, aX)
    }

    function iX(XX, RX, CX, nX, AX) {
      for (let oX = 0; oX < 6; oX++)
        for (const iX of [0, 1]) {
          const [LX, cX, dX] = [iX + 2, iX + 1, (iX + 3) % 4], hX = XX.length / 3;
          for (const [RX, aX] of [
              [iX, cX],
              [LX, cX],
              [LX, dX],
              [iX, dX]
            ])
            for (let iX = 0; iX < 3; iX++) {
              const LX = fX[3 * (4 * oX + RX) + iX],
                cX = fX[3 * (4 * oX + aX) + iX];
              XX.push((LX + (cX - LX) * AX) * nX / 2 + CX[iX])
            }
          for (const XX of aX) RX.push(hX + XX)
        }
    }

    function LX(XX, RX, CX, nX, AX) {
      let [oX, iX, LX] = CX, [cX, dX, hX] = nX;
      const PX = XX.length / 3;
      for (let aX = 4 * AX; aX < 4 * AX + 4; aX++) XX.push(fX[3 * aX] * cX / 2 + oX, fX[3 * aX + 1] * dX / 2 + iX, fX[3 * aX + 2] * hX / 2 + LX);
      for (const fX of aX) RX.push(PX + fX)
    }
  },
  41199: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => yX
    });
    var fX = CX(58),
      aX = CX(3483),
      nX = CX(41201);
    const AX = [1, .62, .05],
      oX = [.35, .45, .55, .65, .55, .45].map((XX => ({
        size: .85,
        alpha: XX,
        crossed: !1
      })));
    class iX {
      constructor(XX) {
        this.api = XX, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new nX.l(XX)
      }
      ld(XX) {
        this.cells = XX, this.shown = "", 0 === XX.length && this.meshes.dispose()
      }
      afterRender(XX) {
        if (0 === this.cells.length) return;
        this.pulseMs += XX;
        const RX = oX[Math.floor(this.pulseMs / 160) % oX.length],
          CX = new nX.j,
          fX = [];
        for (let nX = 0; nX < this.cells.length; nX += 3) {
          const [XX, aX, oX] = [this.cells[nX], this.cells[nX + 1], this.cells[nX + 2]];
          this.api.isBlockInLoadedChunk(XX, aX, oX) && 0 === this.api.getBlockId(XX, aX, oX) && (CX.add(XX, aX, oX, AX, RX), fX.push(XX, aX, oX))
        }
        const aX = `${oX.indexOf(RX)}|${fX.join(",")}`;
        aX !== this.shown && (this.shown = aX, this.meshes.show(CX.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var LX = CX(27),
      cX = CX(40023);
    const dX = "obQuestCardChanged",
      hX = "obBlockPop",
      PX = "obPhaseParty";
    class GX {
      constructor(XX) {
        this.getOneBlockPos = XX, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(XX) {
        null === this.holdTimeout ? (this.card = XX, LX.j.ed(dX, XX, !0), "task" === XX[0] && XX[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const XX = this.pending;
          this.pending = null, null !== XX && this.receiveCard(XX)
        }), 1e3))) : this.pending = XX
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(XX) {
        LX.j.ed(hX, XX, !0)
      }
      receiveParty(XX) {
        LX.j.ed(PX, XX, !0)
      }
      setPointer(XX) {
        this.pointer = XX
      }
      afterRender(XX) {
        const RX = this.pointer;
        if (null === RX) return;
        const CX = this.getOneBlockPos(),
          fX = null === CX ? null : XX.projectWorldPosToViewport([CX[0] + .5, CX[1] + 1.9, CX[2] + .5]),
          aX = null !== fX && fX.x >= 0 && fX.x <= 100 && fX.y >= 0 && fX.y <= 100;
        (0, cX.f)(RX, !aX), aX && (0, cX.e)(RX, Math.round(100 * fX.x) / 100, Math.round(100 * fX.y) / 100)
      }
    }
    var NX = CX(2124),
      eX = CX(1585),
      bX = CX(1275),
      QX = CX(1373);
    let TX = 1;

    function uX() {
      const [XX, RX] = (0, fX.useState)([]), [CX, aX] = (0, fX.useState)(null);
      return (0, eX.c)(hX, (() => {
        const XX = {
          id: TX++,
          driftRem: 6 * (Math.random() - .5)
        };
        RX((RX => [...RX.slice(-4), XX])), setTimeout((() => {
          RX((RX => RX.filter((RX => RX.id !== XX.id))))
        }), 900)
      })), (0, eX.c)(PX, (XX => {
        aX({
          id: TX++,
          wire: XX
        })
      })), (0, QX.jsxs)(QX.Fragment, {
        children: [(0, QX.jsx)("div", {
          className: "OBBlockPops",
          children: XX.map((XX => (0, QX.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${XX.driftRem}rem`
            },
            children: (0, QX.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, XX.id)))
        }), null !== CX && (0, QX.jsx)(SX, {
          wire: CX.wire,
          onDone: () => {
            aX((XX => (null === XX || void 0 === XX ? void 0 : XX.id) === CX.id ? null : XX))
          }
        }, CX.id)]
      })
    }
    const jX = {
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

    function SX(XX) {
      let {
        wire: RX,
        onDone: CX
      } = XX;
      const {
        t: aX
      } = (0, bX.E)(), [nX, AX, oX, iX] = RX, LX = Object.hasOwn(jX, nX) ? aX(jX[nX]) : nX, cX = (0, fX.useRef)(CX);
      return cX.current = CX, (0, fX.useEffect)((() => {
        const XX = setTimeout((() => {
          cX.current()
        }), 5200);
        return () => {
          clearTimeout(XX)
        }
      }), []), (0, QX.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, QX.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((XX, RX) => (0, QX.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * RX % 100 + "%",
              "--ob-confetti-delay": RX % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (RX % 2 === 0 ? 1 : -1)
            }
          }, RX)))
        }), (0, QX.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": AX
          },
          children: [(0, QX.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: aX("oneblockGame:obPartyUnlocked", {
              phase: LX
            })
          }), oX.length > 0 && (0, QX.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, QX.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: aX("oneblockGame:obPartyNewBlocks")
            }), oX.map((XX => (0, QX.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, QX.jsx)(NX.b, {
                itemName: XX,
                amount: 1
              })
            }, XX)))]
          }), iX && (0, QX.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, QX.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, QX.jsx)(NX.b, {
                itemName: "Chest",
                amount: 1
              })
            }), aX("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var zX = CX(1189),
      WX = CX.n(zX),
      ZX = CX(38196);
    const JX = {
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

    function pX(XX) {
      let {
        hud: RX
      } = XX;
      const CX = (0, eX.d)(dX, RX.getCard());
      if ("none" === CX[0] || void 0 === JX[CX[1]]) return null;
      const [, fX, aX, nX, AX, oX, iX, LX, cX, hX] = CX;
      return (0, QX.jsxs)(QX.Fragment, {
        children: [(0, QX.jsx)(BX, {
          task: JX[fX],
          progress: aX,
          goal: nX,
          completed: AX,
          mineFirst: oX,
          pickBlockKey: hX,
          plains: "reach_plains" === fX ? null : {
            blocksMined: iX,
            plainsAt: LX
          },
          touch: cX
        }, fX), "mine_1" === fX && 0 === aX && !AX && (0, QX.jsx)(MX, {
          hud: RX
        })]
      })
    }

    function BX(XX) {
      let {
        task: RX,
        progress: CX,
        goal: aX,
        completed: nX,
        mineFirst: AX,
        pickBlockKey: oX,
        plains: iX,
        touch: LX
      } = XX;
      const {
        t: cX
      } = (0, bX.E)(), [dX, hX] = (0, fX.useState)(null), PX = (0, ZX.m)(dX);
      let GX = cX(LX && RX.touchKey ? RX.touchKey : RX.key);
      return null !== oX ? GX = cX("oneblockGame:obPickABlock", {
        key: oX
      }) : AX > 0 && (GX = cX("oneblockGame:obMineFirst", {
        count: AX
      })), (0, QX.jsx)("div", {
        className: WX()("OBQuestCardContainer", {
          Below: PX
        }),
        children: (0, QX.jsxs)("div", {
          ref: hX,
          className: WX()("OBQuestCard", {
            Completed: nX,
            Short: AX > 0 || null !== oX
          }),
          role: "status",
          children: [(0, QX.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, QX.jsx)(NX.b, {
              itemName: RX.icon,
              amount: 1
            }), nX && (0, QX.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, QX.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, QX.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: GX
            }), aX > 1 && (0, QX.jsx)(VX, {
              className: "OBQuestCardTaskBar",
              progress: CX,
              goal: aX
            }), null !== iX && iX.blocksMined < iX.plainsAt && (0, QX.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, QX.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: cX("oneblockGame:obCardPlainsIn", {
                  count: iX.plainsAt - iX.blocksMined
                })
              }), (0, QX.jsx)(VX, {
                className: "OBQuestCardPlainsBar",
                progress: iX.blocksMined,
                goal: iX.plainsAt,
                hideCount: !0
              })]
            })]
          }), nX && (0, QX.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function VX(XX) {
      let {
        className: RX,
        progress: CX,
        goal: fX,
        hideCount: aX = !1
      } = XX;
      const nX = Math.min(CX, fX);
      return (0, QX.jsxs)("div", {
        className: WX()("OBQuestCardBar", RX),
        children: [(0, QX.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": fX,
          "aria-valuenow": nX,
          children: (0, QX.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${fX>0?nX/fX:0})`
            }
          })
        }), !aX && (0, QX.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [nX, "/", fX]
        })]
      })
    }

    function MX(XX) {
      let {
        hud: RX
      } = XX;
      return (0, QX.jsx)("div", {
        ref: XX => {
          RX.setPointer(XX)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, QX.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const UX = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const FX = 6400;

    function xX(XX, RX) {
      const CX = Math.ceil((XX - 3200) / FX);
      if (CX !== Math.ceil((RX - 3200) / FX) || CX <= 0) return null;
      const fX = CX * FX + 6;
      return [fX, 10, fX]
    }
    const yX = function(XX, RX, CX, nX) {
      let AX, {
          localPlayerId: oX
        } = nX,
        LX = [],
        cX = null,
        dX = null;
      const hX = new GX((() => {
        const XX = AX.getPositionView(oX);
        return null === XX ? null : xX(XX[0], XX[2])
      }));
      return {
        onCreate: XX => {
          AX = XX, cX = new iX(AX), dX = (0, aX.J)((0, fX.createElement)(fX.Fragment, null, (0, fX.createElement)(pX, {
            hud: hX
          }), (0, fX.createElement)(uX)))
        },
        onClose: () => {
          var XX, RX;
          null === (XX = dX) || void 0 === XX || XX(), hX.dispose(), null === (RX = cX) || void 0 === RX || RX.dispose(), cX = null
        },
        onReceivedMessageFromServer: (XX, RX) => {
          if ("oneBlockNextBlocks" === XX) LX = RX.blocks.map((XX => AX.blockNameToBlockId(XX)));
          else if ("obQuestCard" === XX) hX.receiveCard(RX);
          else if ("obGhostLedge" === XX) {
            var CX;
            null === (CX = cX) || void 0 === CX || CX.ld(RX)
          } else "obBlockPop" === XX ? hX.receivePop(RX) : "obPhaseParty" === XX && hX.receiveParty(RX)
        },
        onAfterRender: (XX, RX) => {
          var CX;
          null === (CX = cX) || void 0 === CX || CX.afterRender(XX), hX.afterRender(RX)
        },
        Id: () => {
          if (0 === LX.length) return;
          const XX = AX.getPositionView(oX),
            RX = xX(XX[0], XX[2]);
          if (!RX) return;
          const [CX, fX, aX] = RX;
          if (AX.isBlockInLoadedChunk(CX, fX, aX) && 0 === AX.getBlockId(CX, fX, aX)) {
            const XX = LX.shift();
            AX.setBlockId(CX, fX, aX, XX)
          }
        },
        onPlayerAltAction: (XX, RX, CX, fX, aX, nX) => {
          ! function(XX, RX, CX, fX) {
            if (!CX || "Mesh" !== XX.getEntityType(CX)) return !1;
            const aX = UX[XX.getEntityName(CX)];
            !!aX && XX.openShop(RX, fX, aX)
          }(AX, XX, nX, !1)
        }
      }
    }
  },
  41201: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX,
      f: () => iX,
      h: () => AX,
      j: () => LX,
      l: () => cX
    });
    var fX = CX(41207),
      aX = CX(40050);
    const nX = .35,
      AX = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      oX = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      iX = [.95, .2, .15];
    class LX {
      constructor() {
        this.groups = []
      }
      add(XX, RX, CX, aX, nX) {
        let AX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fX.c;
        for (const fX of this.groups)
          if (hX(fX, aX, nX)) return fX.cells.push(XX, RX, CX), void fX.boxes.push(AX);
        this.groups.push({
          rgb: aX,
          look: nX,
          cells: [XX, RX, CX],
          boxes: [AX]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class cX {
      constructor(XX) {
        this.api = XX, this.shown = []
      }
      show(XX) {
        const RX = [];
        for (const CX of XX) {
          const XX = this.shown.findIndex((XX => {
            let {
              group: RX
            } = XX;
            return hX(RX, CX.rgb, CX.look) && PX(RX, CX)
          })); - 1 === XX ? RX.push(this.build(CX)) : (RX.push(this.shown[XX]), this.shown.splice(XX, 1))
        }
        this.dispose(), this.shown = RX
      }
      dispose() {
        for (const {
            meshes: XX
          }
          of this.shown)
          for (const RX of XX) this.api.disposeGameMesh(RX);
        this.shown = []
      }
      build(XX) {
        const {
          rgb: RX,
          look: CX,
          boxes: fX
        } = XX, AX = [RX[0] + (1 - RX[0]) * nX, RX[1] + (1 - RX[1]) * nX, RX[2] + (1 - RX[2]) * nX], oX = [this.buildMesh(XX.cells, RX, CX.alpha, ((XX, RX, aX, nX) => {
          dX(XX, RX, aX, fX[nX], CX.size, !1)
        })), this.buildMesh(XX.cells, AX, CX.alpha, ((XX, RX, aX, nX) => {
          dX(XX, RX, aX, fX[nX], CX.size, !0)
        }))];
        return CX.crossed && oX.push(this.buildMesh(XX.cells, RX, .9, ((XX, RX, fX) => {
          (0, aX.i)(XX, RX, fX, CX.size + .01, .12)
        }))), {
          group: XX,
          meshes: oX
        }
      }
      buildMesh(XX, RX, CX, fX) {
        const aX = [XX[0], XX[1], XX[2]],
          nX = [],
          AX = [];
        for (let oX = 0; oX < XX.length; oX += 3) fX(nX, AX, [XX[oX] - aX[0] + .5, XX[oX + 1] - aX[1] + .5, XX[oX + 2] - aX[2] + .5], oX / 3);
        return this.api.createGameMesh({
          positions: nX,
          indices: AX
        }, {
          rgb: [RX[0], RX[1], RX[2]],
          alpha: CX
        }, aX)
      }
    }

    function dX(XX, RX, CX, fX, nX, AX) {
      for (let oX = 0; oX < fX.length; oX += 6) {
        const iX = [0, 0, 0],
          LX = [0, 0, 0];
        for (let XX = 0; XX < 3; XX++) iX[XX] = CX[XX] + ((fX[oX + XX] + fX[oX + XX + 3]) / 2 - .5) * nX, LX[XX] = (fX[oX + XX + 3] - fX[oX + XX]) * nX;
        (0, aX.c)(XX, RX, iX, LX, AX)
      }
    }

    function hX(XX, RX, CX) {
      return XX.rgb[0] === RX[0] && XX.rgb[1] === RX[1] && XX.rgb[2] === RX[2] && XX.look === CX
    }

    function PX(XX, RX) {
      if (XX.cells.length !== RX.cells.length) return !1;
      for (let CX = 0; CX < XX.cells.length; CX++)
        if (XX.cells[CX] !== RX.cells[CX]) return !1;
      return XX.boxes.every(((XX, CX) => XX === RX.boxes[CX]))
    }
  },
  40023: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      f: () => nX
    });
    const fX = new WeakMap;

    function aX(XX) {
      let RX = fX.get(XX);
      return RX || (RX = {
        hidden: XX.hidden,
        x: NaN,
        y: NaN
      }, fX.set(XX, RX)), RX
    }

    function nX(XX, RX) {
      const CX = aX(XX);
      CX.hidden !== RX && (CX.hidden = RX, XX.hidden = RX)
    }

    function AX(XX, RX, CX) {
      const fX = aX(XX);
      fX.x === RX && fX.y === CX || (fX.x = RX, fX.y = CX, XX.style.translate = `${RX}vw ${CX}vh`)
    }
  },
  41207: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      g: () => dX
    });
    var fX = CX(5691),
      aX = CX(5721),
      nX = CX(5745);
    const AX = [0, 0, 0, 1, 1, 1],
      oX = (0, aX.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      iX = (0, aX.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      LX = (0, aX.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      cX = [0, 1, 2, 3].map((XX => (0, aX.c)((0, aX.o)([
        [3, 2, 0, 5, 7, 3]
      ], XX))));

    function dX(XX) {
      const {
        pe: RX,
        model: CX,
        blockModel: aX,
        meta: dX
      } = fX.k[XX];
      return void 0 !== RX ? RX : "CentreCross" === CX ? oX : null !== aX && void 0 !== aX && aX.startsWith("torch") ? dX.halfblockPlacement === nX.b.side ? cX[dX.rot - 1] : dX.halfblockPlacement === nX.b.top ? LX : iX : AX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);