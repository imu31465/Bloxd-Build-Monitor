export const id = 27;
export const ids = [27];
export const modules = {
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  41718: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      g: () => eI,
      i: () => gI,
      m: () => OI,
      o: () => AI,
      q: () => cI,
      s: () => lI
    });
    const WI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      QI = [0, 1, 2, 0, 2, 3],
      TI = [4, 5];

    function eI(II, RI, sI, WI, QI) {
      for (let eI = 0; eI < 6; eI++) TI.includes(eI) === QI && zI(II, RI, sI, WI, eI)
    }

    function gI(II, RI, sI, WI) {
      for (let QI = 0; QI < 6; QI++) zI(II, RI, sI, WI, QI)
    }

    function MI(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < 3; TI++) {
        const [eI, MI] = [(TI + 1) % 3, (TI + 2) % 3];
        for (const OI of [-1, 1])
          for (const lI of [-1, 1]) {
            const AI = [sI[0], sI[1], sI[2]];
            AI[eI] += OI * WI[eI] / 2, AI[MI] += lI * WI[MI] / 2;
            const cI = [QI, QI, QI];
            cI[TI] = WI[TI] + QI, gI(II, RI, AI, cI)
          }
      }
    }

    function OI(II, RI, sI, TI, eI) {
      for (let gI = 0; gI < 6; gI++)
        for (const MI of [0, 1]) {
          const [OI, lI, AI] = [MI + 2, MI + 1, (MI + 3) % 4], cI = II.length / 3;
          for (const [RI, QI] of [
              [MI, lI],
              [OI, lI],
              [OI, AI],
              [MI, AI]
            ])
            for (let MI = 0; MI < 3; MI++) {
              const OI = WI[3 * (4 * gI + RI) + MI],
                lI = WI[3 * (4 * gI + QI) + MI];
              II.push((OI + (lI - OI) * eI) * TI / 2 + sI[MI])
            }
          for (const II of QI) RI.push(cI + II)
        }
    }

    function lI(II, RI, sI) {
      const WI = [RI[0] - II[0], RI[1] - II[1], RI[2] - II[2]],
        QI = [(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2],
        TI = [];
      for (let eI = 0; eI < 3; eI++) {
        const gI = (eI + 1) % 3,
          MI = (eI + 2) % 3;
        for (const OI of [II[gI], RI[gI]])
          for (const lI of [II[MI], RI[MI]]) {
            const II = [0, 0, 0],
              RI = [sI, sI, sI];
            II[eI] = QI[eI], RI[eI] = WI[eI] + sI, II[gI] = OI, II[MI] = lI, TI.push([II, RI])
          }
      }
      return TI
    }

    function AI(II, RI, sI) {
      const WI = RI[0][0],
        QI = [],
        TI = [];
      for (const [eI, MI] of RI) gI(QI, TI, [eI[0] - WI[0], eI[1] - WI[1], eI[2] - WI[2]], MI);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function cI(II, RI, sI, WI) {
      const QI = [],
        TI = [];
      for (const [eI, MI, OI, lI, AI, cI] of RI) gI(QI, TI, [lI + .5, AI + .5, cI + .5], [eI, MI, OI]);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function zI(II, RI, sI, TI, eI) {
      let [gI, MI, OI] = sI, [lI, AI, cI] = TI;
      const zI = II.length / 3;
      for (let QI = 4 * eI; QI < 4 * eI + 4; QI++) II.push(WI[3 * QI] * lI / 2 + gI, WI[3 * QI + 1] * AI / 2 + MI, WI[3 * QI + 2] * cI / 2 + OI);
      for (const WI of QI) RI.push(zI + WI)
    }
  },
  42860: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => FI
    });
    var WI = sI(73),
      QI = sI(3878),
      TI = sI(42867);
    const eI = [1, .62, .05],
      gI = [.35, .45, .55, .65, .55, .45].map((II => ({
        size: .85,
        alpha: II,
        crossed: !1
      })));
    class MI {
      constructor(II) {
        this.api = II, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new TI.k(II)
      }
      rA(II) {
        this.cells = II, this.shown = "", 0 === II.length && this.meshes.dispose()
      }
      afterRender(II) {
        if (0 === this.cells.length) return;
        this.pulseMs += II;
        const RI = gI[Math.floor(this.pulseMs / 160) % gI.length],
          sI = new TI.g,
          WI = [];
        for (let TI = 0; TI < this.cells.length; TI += 3) {
          const [II, QI, gI] = [this.cells[TI], this.cells[TI + 1], this.cells[TI + 2]];
          this.api.isBlockInLoadedChunk(II, QI, gI) && 0 === this.api.getBlockId(II, QI, gI) && (sI.add(II, QI, gI, eI, RI), WI.push(II, QI, gI))
        }
        const QI = `${gI.indexOf(RI)}|${WI.join(",")}`;
        QI !== this.shown && (this.shown = QI, this.meshes.show(sI.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var OI = sI(35),
      lI = sI(41687);
    const AI = "obQuestCardChanged",
      cI = "obBlockPop",
      zI = "obPhaseParty";
    class JI {
      constructor(II) {
        this.getOneBlockPos = II, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(II) {
        null === this.holdTimeout ? (this.card = II, OI.m.QA(AI, II, !0), "task" === II[0] && II[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const II = this.pending;
          this.pending = null, null !== II && this.receiveCard(II)
        }), 1e3))) : this.pending = II
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(II) {
        OI.m.QA(cI, II, !0)
      }
      receiveParty(II) {
        OI.m.QA(zI, II, !0)
      }
      setPointer(II) {
        this.pointer = II
      }
      afterRender(II) {
        const RI = this.pointer;
        if (null === RI) return;
        const sI = this.getOneBlockPos(),
          WI = null === sI ? null : II.projectWorldPosToViewport([sI[0] + .5, sI[1] + 1.9, sI[2] + .5]),
          QI = null !== WI && WI.x >= 0 && WI.x <= 100 && WI.y >= 0 && WI.y <= 100;
        (0, lI.d)(RI, !QI), QI && (0, lI.c)(RI, Math.round(100 * WI.x) / 100, Math.round(100 * WI.y) / 100)
      }
    }
    var qI = sI(2579),
      XI = sI(1825),
      wI = sI(1468),
      EI = sI(1575);
    let kI = 1;

    function bI() {
      const [II, RI] = (0, WI.useState)([]), [sI, QI] = (0, WI.useState)(null);
      return (0, XI.g)(cI, (() => {
        const II = {
          id: kI++,
          driftRem: 6 * (Math.random() - .5)
        };
        RI((RI => [...RI.slice(-4), II])), setTimeout((() => {
          RI((RI => RI.filter((RI => RI.id !== II.id))))
        }), 900)
      })), (0, XI.g)(zI, (II => {
        QI({
          id: kI++,
          wire: II
        })
      })), (0, EI.jsxs)(EI.Fragment, {
        children: [(0, EI.jsx)("div", {
          className: "OBBlockPops",
          children: II.map((II => (0, EI.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${II.driftRem}rem`
            },
            children: (0, EI.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, II.id)))
        }), null !== sI && (0, EI.jsx)(SI, {
          wire: sI.wire,
          onDone: () => {
            QI((II => (null === II || void 0 === II ? void 0 : II.id) === sI.id ? null : II))
          }
        }, sI.id)]
      })
    }
    const xI = {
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

    function SI(II) {
      let {
        wire: RI,
        onDone: sI
      } = II;
      const {
        t: QI
      } = (0, wI.H)(), [TI, eI, gI, MI] = RI, OI = Object.hasOwn(xI, TI) ? QI(xI[TI]) : TI, lI = (0, WI.useRef)(sI);
      return lI.current = sI, (0, WI.useEffect)((() => {
        const II = setTimeout((() => {
          lI.current()
        }), 5200);
        return () => {
          clearTimeout(II)
        }
      }), []), (0, EI.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, EI.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((II, RI) => (0, EI.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * RI % 100 + "%",
              "--ob-confetti-delay": RI % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (RI % 2 === 0 ? 1 : -1)
            }
          }, RI)))
        }), (0, EI.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": eI
          },
          children: [(0, EI.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: QI("oneblockGame:obPartyUnlocked", {
              phase: OI
            })
          }), gI.length > 0 && (0, EI.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, EI.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: QI("oneblockGame:obPartyNewBlocks")
            }), gI.map((II => (0, EI.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, EI.jsx)(qI.d, {
                itemName: II,
                amount: 1
              })
            }, II)))]
          }), MI && (0, EI.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, EI.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, EI.jsx)(qI.d, {
                itemName: "Chest",
                amount: 1
              })
            }), QI("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var HI = sI(1368),
      pI = sI.n(HI),
      vI = sI(36787);
    const KI = {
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

    function rI(II) {
      let {
        hud: RI
      } = II;
      const sI = (0, XI.i)(AI, RI.getCard());
      if ("none" === sI[0] || void 0 === KI[sI[1]]) return null;
      const [, WI, QI, TI, eI, gI, MI, OI, lI, cI] = sI;
      return (0, EI.jsxs)(EI.Fragment, {
        children: [(0, EI.jsx)(dI, {
          task: KI[WI],
          progress: QI,
          goal: TI,
          completed: eI,
          mineFirst: gI,
          pickBlockKey: cI,
          plains: "reach_plains" === WI ? null : {
            blocksMined: MI,
            plainsAt: OI
          },
          touch: lI
        }, WI), "mine_1" === WI && 0 === QI && !eI && (0, EI.jsx)(nI, {
          hud: RI
        })]
      })
    }

    function dI(II) {
      let {
        task: RI,
        progress: sI,
        goal: QI,
        completed: TI,
        mineFirst: eI,
        pickBlockKey: gI,
        plains: MI,
        touch: OI
      } = II;
      const {
        t: lI
      } = (0, wI.H)(), [AI, cI] = (0, WI.useState)(null), zI = (0, vI.j)(AI);
      let JI = lI(OI && RI.touchKey ? RI.touchKey : RI.key);
      return null !== gI ? JI = lI("oneblockGame:obPickABlock", {
        key: gI
      }) : eI > 0 && (JI = lI("oneblockGame:obMineFirst", {
        count: eI
      })), (0, EI.jsx)("div", {
        className: pI()("OBQuestCardContainer", {
          Below: zI
        }),
        children: (0, EI.jsxs)("div", {
          ref: cI,
          className: pI()("OBQuestCard", {
            Completed: TI,
            Short: eI > 0 || null !== gI
          }),
          role: "status",
          children: [(0, EI.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, EI.jsx)(qI.d, {
              itemName: RI.icon,
              amount: 1
            }), TI && (0, EI.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, EI.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, EI.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: JI
            }), QI > 1 && (0, EI.jsx)(jI, {
              className: "OBQuestCardTaskBar",
              progress: sI,
              goal: QI
            }), null !== MI && MI.blocksMined < MI.plainsAt && (0, EI.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, EI.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: lI("oneblockGame:obCardPlainsIn", {
                  count: MI.plainsAt - MI.blocksMined
                })
              }), (0, EI.jsx)(jI, {
                className: "OBQuestCardPlainsBar",
                progress: MI.blocksMined,
                goal: MI.plainsAt,
                hideCount: !0
              })]
            })]
          }), TI && (0, EI.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function jI(II) {
      let {
        className: RI,
        progress: sI,
        goal: WI,
        hideCount: QI = !1
      } = II;
      const TI = Math.min(sI, WI);
      return (0, EI.jsxs)("div", {
        className: pI()("OBQuestCardBar", RI),
        children: [(0, EI.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": WI,
          "aria-valuenow": TI,
          children: (0, EI.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${WI>0?TI/WI:0})`
            }
          })
        }), !QI && (0, EI.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [TI, "/", WI]
        })]
      })
    }

    function nI(II) {
      let {
        hud: RI
      } = II;
      return (0, EI.jsx)("div", {
        ref: II => {
          RI.setPointer(II)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, EI.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const ZI = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const LI = 6400;

    function CI(II, RI) {
      const sI = Math.ceil((II - 3200) / LI);
      if (sI !== Math.ceil((RI - 3200) / LI) || sI <= 0) return null;
      const WI = sI * LI + 6;
      return [WI, 10, WI]
    }
    const FI = function(II, RI, sI, TI) {
      let eI, {
          localPlayerId: gI
        } = TI,
        OI = [],
        lI = null,
        AI = null;
      const cI = new JI((() => {
        const II = eI.getPositionView(gI);
        return null === II ? null : CI(II[0], II[2])
      }));
      return {
        onCreate: II => {
          eI = II, lI = new MI(eI), AI = (0, QI.N)((0, WI.createElement)(WI.Fragment, null, (0, WI.createElement)(rI, {
            hud: cI
          }), (0, WI.createElement)(bI)))
        },
        onClose: () => {
          var II, RI;
          null === (II = AI) || void 0 === II || II(), cI.dispose(), null === (RI = lI) || void 0 === RI || RI.dispose(), lI = null
        },
        onReceivedMessageFromServer: (II, RI) => {
          if ("oneBlockNextBlocks" === II) OI = RI.blocks.map((II => eI.blockNameToBlockId(II)));
          else if ("obQuestCard" === II) cI.receiveCard(RI);
          else if ("obGhostLedge" === II) {
            var sI;
            null === (sI = lI) || void 0 === sI || sI.rA(RI)
          } else "obBlockPop" === II ? cI.receivePop(RI) : "obPhaseParty" === II && cI.receiveParty(RI)
        },
        onAfterRender: (II, RI) => {
          var sI;
          null === (sI = lI) || void 0 === sI || sI.afterRender(II), cI.afterRender(RI)
        },
        nA: () => {
          if (0 === OI.length) return;
          const II = eI.getPositionView(gI),
            RI = CI(II[0], II[2]);
          if (!RI) return;
          const [sI, WI, QI] = RI;
          if (eI.isBlockInLoadedChunk(sI, WI, QI) && 0 === eI.getBlockId(sI, WI, QI)) {
            const II = OI.shift();
            eI.setBlockId(sI, WI, QI, II)
          }
        },
        onPlayerAltAction: (II, RI, sI, WI, QI, TI) => {
          ! function(II, RI, sI, WI) {
            if (!sI || "Mesh" !== II.getEntityType(sI)) return !1;
            const QI = ZI[II.getEntityName(sI)];
            !!QI && II.openShop(RI, WI, QI)
          }(eI, II, TI, !1)
        }
      }
    }
  },
  42867: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      e: () => MI,
      f: () => eI,
      g: () => OI,
      k: () => lI
    });
    var WI = sI(42869),
      QI = sI(41718);
    const TI = .35,
      eI = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gI = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      MI = [.95, .2, .15];
    class OI {
      constructor() {
        this.groups = []
      }
      add(II, RI, sI, QI, TI) {
        let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : WI.e;
        for (const WI of this.groups)
          if (cI(WI, QI, TI)) return WI.cells.push(II, RI, sI), void WI.boxes.push(eI);
        this.groups.push({
          rgb: QI,
          look: TI,
          cells: [II, RI, sI],
          boxes: [eI]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class lI {
      constructor(II) {
        this.api = II, this.shown = []
      }
      show(II) {
        const RI = [];
        for (const sI of II) {
          const II = this.shown.findIndex((II => {
            let {
              group: RI
            } = II;
            return cI(RI, sI.rgb, sI.look) && zI(RI, sI)
          })); - 1 === II ? RI.push(this.build(sI)) : (RI.push(this.shown[II]), this.shown.splice(II, 1))
        }
        this.dispose(), this.shown = RI
      }
      dispose() {
        for (const {
            meshes: II
          }
          of this.shown)
          for (const RI of II) this.api.disposeGameMesh(RI);
        this.shown = []
      }
      build(II) {
        const {
          rgb: RI,
          look: sI,
          boxes: WI
        } = II, eI = [RI[0] + (1 - RI[0]) * TI, RI[1] + (1 - RI[1]) * TI, RI[2] + (1 - RI[2]) * TI], gI = [this.buildMesh(II.cells, RI, sI.alpha, ((II, RI, QI, TI) => {
          AI(II, RI, QI, WI[TI], sI.size, !1)
        })), this.buildMesh(II.cells, eI, sI.alpha, ((II, RI, QI, TI) => {
          AI(II, RI, QI, WI[TI], sI.size, !0)
        }))];
        return sI.crossed && gI.push(this.buildMesh(II.cells, RI, .9, ((II, RI, WI) => {
          (0, QI.m)(II, RI, WI, sI.size + .01, .12)
        }))), {
          group: II,
          meshes: gI
        }
      }
      buildMesh(II, RI, sI, WI) {
        const QI = [II[0], II[1], II[2]],
          TI = [],
          eI = [];
        for (let gI = 0; gI < II.length; gI += 3) WI(TI, eI, [II[gI] - QI[0] + .5, II[gI + 1] - QI[1] + .5, II[gI + 2] - QI[2] + .5], gI / 3);
        return this.api.createGameMesh({
          positions: TI,
          indices: eI
        }, {
          rgb: [RI[0], RI[1], RI[2]],
          alpha: sI
        }, QI)
      }
    }

    function AI(II, RI, sI, WI, TI, eI) {
      for (let gI = 0; gI < WI.length; gI += 6) {
        const MI = [0, 0, 0],
          OI = [0, 0, 0];
        for (let II = 0; II < 3; II++) MI[II] = sI[II] + ((WI[gI + II] + WI[gI + II + 3]) / 2 - .5) * TI, OI[II] = (WI[gI + II + 3] - WI[gI + II]) * TI;
        (0, QI.g)(II, RI, MI, OI, eI)
      }
    }

    function cI(II, RI, sI) {
      return II.rgb[0] === RI[0] && II.rgb[1] === RI[1] && II.rgb[2] === RI[2] && II.look === sI
    }

    function zI(II, RI) {
      if (II.cells.length !== RI.cells.length) return !1;
      for (let sI = 0; sI < II.cells.length; sI++)
        if (II.cells[sI] !== RI.cells[sI]) return !1;
      return II.boxes.every(((II, sI) => II === RI.boxes[sI]))
    }
  },
  41687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    const WI = new WeakMap;

    function QI(II) {
      let RI = WI.get(II);
      return RI || (RI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, WI.set(II, RI)), RI
    }

    function TI(II, RI) {
      const sI = QI(II);
      sI.hidden !== RI && (sI.hidden = RI, II.hidden = RI)
    }

    function eI(II, RI, sI) {
      const WI = QI(II);
      WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
    }
  },
  42869: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => AI
    });
    var WI = sI(11309),
      QI = sI(11336),
      TI = sI(11354);
    const eI = [0, 0, 0, 1, 1, 1],
      gI = (0, QI.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      MI = (0, QI.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      OI = (0, QI.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      lI = [0, 1, 2, 3].map((II => (0, QI.d)((0, QI.n)([
        [3, 2, 0, 5, 7, 3]
      ], II))));

    function AI(II) {
      const {
        cX: RI,
        model: sI,
        blockModel: QI,
        meta: AI
      } = WI.l[II];
      return void 0 !== RI ? RI : "CentreCross" === sI ? gI : null !== QI && void 0 !== QI && QI.startsWith("torch") ? AI.halfblockPlacement === TI.d.side ? lI[AI.rot - 1] : AI.halfblockPlacement === TI.d.top ? OI : MI : eI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);