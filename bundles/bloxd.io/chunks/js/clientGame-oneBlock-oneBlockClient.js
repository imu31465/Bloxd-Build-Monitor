export const id = 25;
export const ids = [25];
export const modules = {
  35967: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => LC,
      j: () => vC,
      k: () => bC,
      o: () => QC
    });
    var oC = lC(81),
      aC = lC(4542),
      PC = lC(3691),
      AC = lC(29);
    const KC = 8,
      LC = "InGameHeaderContainer",
      vC = "TopRightElements";

    function bC(CC) {
      const [DC] = (0, aC.b)(), [lC, PC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const DC = document.querySelector(`.${LC}`),
          lC = document.querySelector(`.${vC}`),
          oC = () => {
            const oC = CC.getBoundingClientRect(),
              aC = DC ? DC.getBoundingClientRect().right : 0,
              AC = lC ? lC.getBoundingClientRect().left : window.innerWidth,
              LC = oC.left < aC + KC,
              vC = oC.right > AC - KC;
            PC(LC || vC)
          };
        oC();
        const aC = new ResizeObserver(oC);
        return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
          aC.disconnect()
        }
      }), [CC, DC]), lC
    }
    const cC = `.InGameUi .${LC}`,
      hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kC = 1e3;

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aC, LC] = (0, oC.useState)(null);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const oC = new ResizeObserver((() => {
          vC()
        }));
        oC.observe(CC), DC && DC !== CC && oC.observe(DC);
        let aC = [];

        function vC() {
          var PC, AC, vC;
          const bC = CC.getBoundingClientRect(),
            kC = function() {
              const CC = hC.map((CC => document.querySelector(CC))).filter((CC => null !== CC));
              for (const DC of CC) aC.includes(DC) || oC.observe(DC);
              for (const DC of aC) CC.includes(DC) || oC.unobserve(DC);
              return aC = CC, CC
            }(),
            QC = kC.filter((CC => {
              const DC = CC.getBoundingClientRect();
              return DC.width > 0 && DC.height > 0 && bC.left < DC.right + KC && bC.right > DC.left - KC
            }));
          if (0 === QC.length && !lC) return void LC(null);
          const rC = kC.find((CC => CC.matches(cC))),
            yC = Math.max(null !== (PC = null === rC || void 0 === rC ? void 0 : rC.getBoundingClientRect().bottom) && void 0 !== PC ? PC : 0, ...QC.map((CC => CC.getBoundingClientRect().bottom))),
            iC = null !== (AC = null === DC || void 0 === DC || null === (vC = DC.offsetParent) || void 0 === vC ? void 0 : vC.getBoundingClientRect().top) && void 0 !== AC ? AC : 0;
          LC(Math.ceil(yC + KC / 2) - Math.round(iC))
        }
        const bC = setInterval(vC, kC);
        vC(), window.addEventListener("resize", vC);
        const QC = (0, AC.j)(PC.f, vC);
        return () => {
          oC.disconnect(), clearInterval(bC), window.removeEventListener("resize", vC), QC()
        }
      }), [CC, DC, lC]), aC
    }
  },
  40598: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      g: () => KC,
      k: () => LC
    });
    const oC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aC = [0, 1, 2, 0, 2, 3],
      PC = [4, 5];

    function AC(CC, DC, lC, oC, aC) {
      for (let AC = 0; AC < 6; AC++) PC.includes(AC) === aC && vC(CC, DC, lC, oC, AC)
    }

    function KC(CC, DC, lC, oC) {
      for (let aC = 0; aC < 6; aC++) vC(CC, DC, lC, oC, aC)
    }

    function LC(CC, DC, lC, PC, AC) {
      for (let KC = 0; KC < 6; KC++)
        for (const LC of [0, 1]) {
          const [vC, bC, cC] = [LC + 2, LC + 1, (LC + 3) % 4], hC = CC.length / 3;
          for (const [DC, aC] of [
              [LC, bC],
              [vC, bC],
              [vC, cC],
              [LC, cC]
            ])
            for (let LC = 0; LC < 3; LC++) {
              const vC = oC[3 * (4 * KC + DC) + LC],
                bC = oC[3 * (4 * KC + aC) + LC];
              CC.push((vC + (bC - vC) * AC) * PC / 2 + lC[LC])
            }
          for (const CC of aC) DC.push(hC + CC)
        }
    }

    function vC(CC, DC, lC, PC, AC) {
      let [KC, LC, vC] = lC, [bC, cC, hC] = PC;
      const kC = CC.length / 3;
      for (let aC = 4 * AC; aC < 4 * AC + 4; aC++) CC.push(oC[3 * aC] * bC / 2 + KC, oC[3 * aC + 1] * cC / 2 + LC, oC[3 * aC + 2] * hC / 2 + vC);
      for (const oC of aC) DC.push(kC + oC)
    }
  },
  41719: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => IC
    });
    var oC = lC(81),
      aC = lC(3597),
      PC = lC(41722);
    const AC = [1, .62, .05],
      KC = [.35, .45, .55, .65, .55, .45].map((CC => ({
        size: .85,
        alpha: CC,
        crossed: !1
      })));
    class LC {
      constructor(CC) {
        this.api = CC, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new PC.q(CC)
      }
      nc(CC) {
        this.cells = CC, this.shown = "", 0 === CC.length && this.meshes.dispose()
      }
      afterRender(CC) {
        if (0 === this.cells.length) return;
        this.pulseMs += CC;
        const DC = KC[Math.floor(this.pulseMs / 160) % KC.length],
          lC = new PC.m,
          oC = [];
        for (let PC = 0; PC < this.cells.length; PC += 3) {
          const [CC, aC, KC] = [this.cells[PC], this.cells[PC + 1], this.cells[PC + 2]];
          this.api.isBlockInLoadedChunk(CC, aC, KC) && 0 === this.api.getBlockId(CC, aC, KC) && (lC.add(CC, aC, KC, AC, DC), oC.push(CC, aC, KC))
        }
        const aC = `${KC.indexOf(DC)}|${oC.join(",")}`;
        aC !== this.shown && (this.shown = aC, this.meshes.show(lC.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var vC = lC(29),
      bC = lC(40568);
    const cC = "obQuestCardChanged",
      hC = "obBlockPop",
      kC = "obPhaseParty";
    class QC {
      constructor(CC) {
        this.getOneBlockPos = CC, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(CC) {
        null === this.holdTimeout ? (this.card = CC, vC.h.zb(cC, CC, !0), "task" === CC[0] && CC[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const CC = this.pending;
          this.pending = null, null !== CC && this.receiveCard(CC)
        }), 1e3))) : this.pending = CC
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(CC) {
        vC.h.zb(hC, CC, !0)
      }
      receiveParty(CC) {
        vC.h.zb(kC, CC, !0)
      }
      setPointer(CC) {
        this.pointer = CC
      }
      afterRender(CC) {
        const DC = this.pointer;
        if (null === DC) return;
        const lC = this.getOneBlockPos(),
          oC = null === lC ? null : CC.projectWorldPosToViewport([lC[0] + .5, lC[1] + 1.9, lC[2] + .5]),
          aC = null !== oC && oC.x >= 0 && oC.x <= 100 && oC.y >= 0 && oC.y <= 100;
        (0, bC.f)(DC, !aC), aC && (0, bC.e)(DC, Math.round(100 * oC.x) / 100, Math.round(100 * oC.y) / 100)
      }
    }
    var rC = lC(2203),
      yC = lC(1692),
      iC = lC(1312),
      XC = lC(1431);
    let RC = 1;

    function EC() {
      const [CC, DC] = (0, oC.useState)([]), [lC, aC] = (0, oC.useState)(null);
      return (0, yC.h)(hC, (() => {
        const CC = {
          id: RC++,
          driftRem: 6 * (Math.random() - .5)
        };
        DC((DC => [...DC.slice(-4), CC])), setTimeout((() => {
          DC((DC => DC.filter((DC => DC.id !== CC.id))))
        }), 900)
      })), (0, yC.h)(kC, (CC => {
        aC({
          id: RC++,
          wire: CC
        })
      })), (0, XC.jsxs)(XC.Fragment, {
        children: [(0, XC.jsx)("div", {
          className: "OBBlockPops",
          children: CC.map((CC => (0, XC.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${CC.driftRem}rem`
            },
            children: (0, XC.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, CC.id)))
        }), null !== lC && (0, XC.jsx)(nC, {
          wire: lC.wire,
          onDone: () => {
            aC((CC => (null === CC || void 0 === CC ? void 0 : CC.id) === lC.id ? null : CC))
          }
        }, lC.id)]
      })
    }
    const xC = {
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

    function nC(CC) {
      let {
        wire: DC,
        onDone: lC
      } = CC;
      const {
        t: aC
      } = (0, iC.E)(), [PC, AC, KC, LC] = DC, vC = Object.hasOwn(xC, PC) ? aC(xC[PC]) : PC, bC = (0, oC.useRef)(lC);
      return bC.current = lC, (0, oC.useEffect)((() => {
        const CC = setTimeout((() => {
          bC.current()
        }), 5200);
        return () => {
          clearTimeout(CC)
        }
      }), []), (0, XC.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, XC.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((CC, DC) => (0, XC.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * DC % 100 + "%",
              "--ob-confetti-delay": DC % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (DC % 2 === 0 ? 1 : -1)
            }
          }, DC)))
        }), (0, XC.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": AC
          },
          children: [(0, XC.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: aC("oneblockGame:obPartyUnlocked", {
              phase: vC
            })
          }), KC.length > 0 && (0, XC.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, XC.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: aC("oneblockGame:obPartyNewBlocks")
            }), KC.map((CC => (0, XC.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, XC.jsx)(rC.c, {
                itemName: CC,
                amount: 1
              })
            }, CC)))]
          }), LC && (0, XC.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, XC.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, XC.jsx)(rC.c, {
                itemName: "Chest",
                amount: 1
              })
            }), aC("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var wC = lC(1214),
      uC = lC.n(wC),
      jC = lC(35967);
    const SC = {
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

    function BC(CC) {
      let {
        hud: DC
      } = CC;
      const lC = (0, yC.k)(cC, DC.getCard());
      if ("none" === lC[0] || void 0 === SC[lC[1]]) return null;
      const [, oC, aC, PC, AC, KC, LC, vC, bC, hC] = lC;
      return (0, XC.jsxs)(XC.Fragment, {
        children: [(0, XC.jsx)(sC, {
          task: SC[oC],
          progress: aC,
          goal: PC,
          completed: AC,
          mineFirst: KC,
          pickBlockKey: hC,
          plains: "reach_plains" === oC ? null : {
            blocksMined: LC,
            plainsAt: vC
          },
          touch: bC
        }, oC), "mine_1" === oC && 0 === aC && !AC && (0, XC.jsx)(UC, {
          hud: DC
        })]
      })
    }

    function sC(CC) {
      let {
        task: DC,
        progress: lC,
        goal: aC,
        completed: PC,
        mineFirst: AC,
        pickBlockKey: KC,
        plains: LC,
        touch: vC
      } = CC;
      const {
        t: bC
      } = (0, iC.E)(), [cC, hC] = (0, oC.useState)(null), kC = (0, jC.k)(cC);
      let QC = bC(vC && DC.touchKey ? DC.touchKey : DC.key);
      return null !== KC ? QC = bC("oneblockGame:obPickABlock", {
        key: KC
      }) : AC > 0 && (QC = bC("oneblockGame:obMineFirst", {
        count: AC
      })), (0, XC.jsx)("div", {
        className: uC()("OBQuestCardContainer", {
          Below: kC
        }),
        children: (0, XC.jsxs)("div", {
          ref: hC,
          className: uC()("OBQuestCard", {
            Completed: PC,
            Short: AC > 0 || null !== KC
          }),
          role: "status",
          children: [(0, XC.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, XC.jsx)(rC.c, {
              itemName: DC.icon,
              amount: 1
            }), PC && (0, XC.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, XC.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, XC.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: QC
            }), aC > 1 && (0, XC.jsx)(ZC, {
              className: "OBQuestCardTaskBar",
              progress: lC,
              goal: aC
            }), null !== LC && LC.blocksMined < LC.plainsAt && (0, XC.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, XC.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: bC("oneblockGame:obCardPlainsIn", {
                  count: LC.plainsAt - LC.blocksMined
                })
              }), (0, XC.jsx)(ZC, {
                className: "OBQuestCardPlainsBar",
                progress: LC.blocksMined,
                goal: LC.plainsAt,
                hideCount: !0
              })]
            })]
          }), PC && (0, XC.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function ZC(CC) {
      let {
        className: DC,
        progress: lC,
        goal: oC,
        hideCount: aC = !1
      } = CC;
      const PC = Math.min(lC, oC);
      return (0, XC.jsxs)("div", {
        className: uC()("OBQuestCardBar", DC),
        children: [(0, XC.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": oC,
          "aria-valuenow": PC,
          children: (0, XC.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${oC>0?PC/oC:0})`
            }
          })
        }), !aC && (0, XC.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [PC, "/", oC]
        })]
      })
    }

    function UC(CC) {
      let {
        hud: DC
      } = CC;
      return (0, XC.jsx)("div", {
        ref: CC => {
          DC.setPointer(CC)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, XC.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const TC = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const dC = 6400;

    function MC(CC, DC) {
      const lC = Math.ceil((CC - 3200) / dC);
      if (lC !== Math.ceil((DC - 3200) / dC) || lC <= 0) return null;
      const oC = lC * dC + 6;
      return [oC, 10, oC]
    }
    const IC = function(CC, DC, lC, PC) {
      let AC, {
          localPlayerId: KC
        } = PC,
        vC = [],
        bC = null,
        cC = null;
      const hC = new QC((() => {
        const CC = AC.getPositionView(KC);
        return null === CC ? null : MC(CC[0], CC[2])
      }));
      return {
        onCreate: CC => {
          AC = CC, bC = new LC(AC), cC = (0, aC.I)((0, oC.createElement)(oC.Fragment, null, (0, oC.createElement)(BC, {
            hud: hC
          }), (0, oC.createElement)(EC)))
        },
        onClose: () => {
          var CC, DC;
          null === (CC = cC) || void 0 === CC || CC(), hC.dispose(), null === (DC = bC) || void 0 === DC || DC.dispose(), bC = null
        },
        onReceivedMessageFromServer: (CC, DC) => {
          if ("oneBlockNextBlocks" === CC) vC = DC.blocks.map((CC => AC.blockNameToBlockId(CC)));
          else if ("obQuestCard" === CC) hC.receiveCard(DC);
          else if ("obGhostLedge" === CC) {
            var lC;
            null === (lC = bC) || void 0 === lC || lC.nc(DC)
          } else "obBlockPop" === CC ? hC.receivePop(DC) : "obPhaseParty" === CC && hC.receiveParty(DC)
        },
        onAfterRender: (CC, DC) => {
          var lC;
          null === (lC = bC) || void 0 === lC || lC.afterRender(CC), hC.afterRender(DC)
        },
        jc: () => {
          if (0 === vC.length) return;
          const CC = AC.getPositionView(KC),
            DC = MC(CC[0], CC[2]);
          if (!DC) return;
          const [lC, oC, aC] = DC;
          if (AC.isBlockInLoadedChunk(lC, oC, aC) && 0 === AC.getBlockId(lC, oC, aC)) {
            const CC = vC.shift();
            AC.setBlockId(lC, oC, aC, CC)
          }
        },
        onPlayerAltAction: (CC, DC, lC, oC, aC, PC) => {
          ! function(CC, DC, lC, oC) {
            if (!lC || "Mesh" !== CC.getEntityType(lC)) return !1;
            const aC = TC[CC.getEntityName(lC)];
            !!aC && CC.openShop(DC, oC, aC)
          }(AC, CC, PC, !1)
        }
      }
    }
  },
  41722: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      h: () => LC,
      l: () => AC,
      m: () => vC,
      q: () => bC
    });
    var oC = lC(41730),
      aC = lC(40598);
    const PC = .35,
      AC = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KC = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      LC = [.95, .2, .15];
    class vC {
      constructor() {
        this.groups = []
      }
      add(CC, DC, lC, aC, PC) {
        let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oC.e;
        for (const oC of this.groups)
          if (hC(oC, aC, PC)) return oC.cells.push(CC, DC, lC), void oC.boxes.push(AC);
        this.groups.push({
          rgb: aC,
          look: PC,
          cells: [CC, DC, lC],
          boxes: [AC]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class bC {
      constructor(CC) {
        this.api = CC, this.shown = []
      }
      show(CC) {
        const DC = [];
        for (const lC of CC) {
          const CC = this.shown.findIndex((CC => {
            let {
              group: DC
            } = CC;
            return hC(DC, lC.rgb, lC.look) && kC(DC, lC)
          })); - 1 === CC ? DC.push(this.build(lC)) : (DC.push(this.shown[CC]), this.shown.splice(CC, 1))
        }
        this.dispose(), this.shown = DC
      }
      dispose() {
        for (const {
            meshes: CC
          }
          of this.shown)
          for (const DC of CC) this.api.disposeGameMesh(DC);
        this.shown = []
      }
      build(CC) {
        const {
          rgb: DC,
          look: lC,
          boxes: oC
        } = CC, AC = [DC[0] + (1 - DC[0]) * PC, DC[1] + (1 - DC[1]) * PC, DC[2] + (1 - DC[2]) * PC], KC = [this.buildMesh(CC.cells, DC, lC.alpha, ((CC, DC, aC, PC) => {
          cC(CC, DC, aC, oC[PC], lC.size, !1)
        })), this.buildMesh(CC.cells, AC, lC.alpha, ((CC, DC, aC, PC) => {
          cC(CC, DC, aC, oC[PC], lC.size, !0)
        }))];
        return lC.crossed && KC.push(this.buildMesh(CC.cells, DC, .9, ((CC, DC, oC) => {
          (0, aC.k)(CC, DC, oC, lC.size + .01, .12)
        }))), {
          group: CC,
          meshes: KC
        }
      }
      buildMesh(CC, DC, lC, oC) {
        const aC = [CC[0], CC[1], CC[2]],
          PC = [],
          AC = [];
        for (let KC = 0; KC < CC.length; KC += 3) oC(PC, AC, [CC[KC] - aC[0] + .5, CC[KC + 1] - aC[1] + .5, CC[KC + 2] - aC[2] + .5], KC / 3);
        return this.api.createGameMesh({
          positions: PC,
          indices: AC
        }, {
          rgb: [DC[0], DC[1], DC[2]],
          alpha: lC
        }, aC)
      }
    }

    function cC(CC, DC, lC, oC, PC, AC) {
      for (let KC = 0; KC < oC.length; KC += 6) {
        const LC = [0, 0, 0],
          vC = [0, 0, 0];
        for (let CC = 0; CC < 3; CC++) LC[CC] = lC[CC] + ((oC[KC + CC] + oC[KC + CC + 3]) / 2 - .5) * PC, vC[CC] = (oC[KC + CC + 3] - oC[KC + CC]) * PC;
        (0, aC.d)(CC, DC, LC, vC, AC)
      }
    }

    function hC(CC, DC, lC) {
      return CC.rgb[0] === DC[0] && CC.rgb[1] === DC[1] && CC.rgb[2] === DC[2] && CC.look === lC
    }

    function kC(CC, DC) {
      if (CC.cells.length !== DC.cells.length) return !1;
      for (let lC = 0; lC < CC.cells.length; lC++)
        if (CC.cells[lC] !== DC.cells[lC]) return !1;
      return CC.boxes.every(((CC, lC) => CC === DC.boxes[lC]))
    }
  },
  40568: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      f: () => PC
    });
    const oC = new WeakMap;

    function aC(CC) {
      let DC = oC.get(CC);
      return DC || (DC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, oC.set(CC, DC)), DC
    }

    function PC(CC, DC) {
      const lC = aC(CC);
      lC.hidden !== DC && (lC.hidden = DC, CC.hidden = DC)
    }

    function AC(CC, DC, lC) {
      const oC = aC(CC);
      oC.x === DC && oC.y === lC || (oC.x = DC, oC.y = lC, CC.style.translate = `${DC}vw ${lC}vh`)
    }
  },
  41730: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      h: () => cC
    });
    var oC = lC(10709),
      aC = lC(10729),
      PC = lC(10749);
    const AC = [0, 0, 0, 1, 1, 1],
      KC = (0, aC.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      LC = (0, aC.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      vC = (0, aC.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      bC = [0, 1, 2, 3].map((CC => (0, aC.e)((0, aC.o)([
        [3, 2, 0, 5, 7, 3]
      ], CC))));

    function cC(CC) {
      const {
        jy: DC,
        model: lC,
        blockModel: aC,
        meta: cC
      } = oC.j[CC];
      return void 0 !== DC ? DC : "CentreCross" === lC ? KC : null !== aC && void 0 !== aC && aC.startsWith("torch") ? cC.halfblockPlacement === PC.b.side ? bC[cC.rot - 1] : cC.halfblockPlacement === PC.b.top ? vC : LC : AC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);