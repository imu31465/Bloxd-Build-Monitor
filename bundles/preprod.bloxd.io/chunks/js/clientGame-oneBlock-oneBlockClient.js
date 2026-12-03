export const id = 27;
export const ids = [27];
export const modules = {
  36932: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => NU,
      f: () => dU,
      j: () => AU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(5075),
      gU = FU(4003),
      pU = FU(25);
    const nU = 8,
      NU = "InGameHeaderContainer",
      dU = "TopRightElements";

    function AU(UU) {
      const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = document.querySelector(`.${NU}`),
          FU = document.querySelector(`.${dU}`),
          tU = () => {
            const tU = UU.getBoundingClientRect(),
              aU = uU ? uU.getBoundingClientRect().right : 0,
              pU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
              NU = tU.left < aU + nU,
              dU = tU.right > pU - nU;
            gU(NU || dU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        return aU.observe(UU), uU && aU.observe(uU), FU && aU.observe(FU), () => {
          aU.disconnect()
        }
      }), [UU, uU]), FU
    }
    const oU = `.InGameUi .${NU}`,
      WU = [oU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KU = 1e3;

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aU, NU] = (0, tU.useState)(null);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const tU = new ResizeObserver((() => {
          dU()
        }));
        tU.observe(UU), uU && uU !== UU && tU.observe(uU);
        let aU = [];

        function dU() {
          var gU, pU, dU;
          const AU = UU.getBoundingClientRect(),
            KU = function() {
              const UU = WU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const uU of UU) aU.includes(uU) || tU.observe(uU);
              for (const uU of aU) UU.includes(uU) || tU.unobserve(uU);
              return aU = UU, UU
            }(),
            xU = KU.filter((UU => {
              const uU = UU.getBoundingClientRect();
              return uU.width > 0 && uU.height > 0 && AU.left < uU.right + nU && AU.right > uU.left - nU
            }));
          if (0 === xU.length && !FU) return void NU(null);
          const LU = KU.find((UU => UU.matches(oU))),
            eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
            bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
          NU(Math.ceil(eU + nU / 2) - Math.round(bU))
        }
        const AU = setInterval(dU, KU);
        dU(), window.addEventListener("resize", dU);
        const xU = (0, pU.j)(gU.e, dU);
        return () => {
          tU.disconnect(), clearInterval(AU), window.removeEventListener("resize", dU), xU()
        }
      }), [UU, uU, FU]), aU
    }
  },
  41856: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => pU,
      g: () => nU,
      j: () => dU,
      m: () => oU,
      p: () => WU,
      t: () => AU
    });
    const tU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aU = [0, 1, 2, 0, 2, 3],
      gU = [4, 5];

    function pU(UU, uU, FU, tU, aU) {
      for (let pU = 0; pU < 6; pU++) gU.includes(pU) === aU && KU(UU, uU, FU, tU, pU)
    }

    function nU(UU, uU, FU, tU) {
      for (let aU = 0; aU < 6; aU++) KU(UU, uU, FU, tU, aU)
    }

    function NU(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < 3; gU++) {
        const [pU, NU] = [(gU + 1) % 3, (gU + 2) % 3];
        for (const dU of [-1, 1])
          for (const AU of [-1, 1]) {
            const oU = [FU[0], FU[1], FU[2]];
            oU[pU] += dU * tU[pU] / 2, oU[NU] += AU * tU[NU] / 2;
            const WU = [aU, aU, aU];
            WU[gU] = tU[gU] + aU, nU(UU, uU, oU, WU)
          }
      }
    }

    function dU(UU, uU, FU, gU, pU) {
      for (let nU = 0; nU < 6; nU++)
        for (const NU of [0, 1]) {
          const [dU, AU, oU] = [NU + 2, NU + 1, (NU + 3) % 4], WU = UU.length / 3;
          for (const [uU, aU] of [
              [NU, AU],
              [dU, AU],
              [dU, oU],
              [NU, oU]
            ])
            for (let NU = 0; NU < 3; NU++) {
              const dU = tU[3 * (4 * nU + uU) + NU],
                AU = tU[3 * (4 * nU + aU) + NU];
              UU.push((dU + (AU - dU) * pU) * gU / 2 + FU[NU])
            }
          for (const UU of aU) uU.push(WU + UU)
        }
    }

    function AU(UU, uU, FU) {
      const tU = [uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2]],
        aU = [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2],
        gU = [];
      for (let pU = 0; pU < 3; pU++) {
        const nU = (pU + 1) % 3,
          NU = (pU + 2) % 3;
        for (const dU of [UU[nU], uU[nU]])
          for (const AU of [UU[NU], uU[NU]]) {
            const UU = [0, 0, 0],
              uU = [FU, FU, FU];
            UU[pU] = aU[pU], uU[pU] = tU[pU] + FU, UU[nU] = dU, UU[NU] = AU, gU.push([UU, uU])
          }
      }
      return gU
    }

    function oU(UU, uU, FU) {
      const tU = uU[0][0],
        aU = [],
        gU = [];
      for (const [pU, NU] of uU) nU(aU, gU, [pU[0] - tU[0], pU[1] - tU[1], pU[2] - tU[2]], NU);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function WU(UU, uU, FU, tU) {
      const aU = [],
        gU = [];
      for (const [pU, NU, dU, AU, oU, WU] of uU) nU(aU, gU, [AU + .5, oU + .5, WU + .5], [pU, NU, dU]);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function KU(UU, uU, FU, gU, pU) {
      let [nU, NU, dU] = FU, [AU, oU, WU] = gU;
      const KU = UU.length / 3;
      for (let aU = 4 * pU; aU < 4 * pU + 4; aU++) UU.push(tU[3 * aU] * AU / 2 + nU, tU[3 * aU + 1] * oU / 2 + NU, tU[3 * aU + 2] * WU / 2 + dU);
      for (const tU of aU) uU.push(KU + tU)
    }
  },
  43015: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => QU
    });
    var tU = FU(55),
      aU = FU(3919),
      gU = FU(43021);
    const pU = [1, .62, .05],
      nU = [.35, .45, .55, .65, .55, .45].map((UU => ({
        size: .85,
        alpha: UU,
        crossed: !1
      })));
    class NU {
      constructor(UU) {
        this.api = UU, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new gU.r(UU)
      }
      ro(UU) {
        this.cells = UU, this.shown = "", 0 === UU.length && this.meshes.dispose()
      }
      afterRender(UU) {
        if (0 === this.cells.length) return;
        this.pulseMs += UU;
        const uU = nU[Math.floor(this.pulseMs / 160) % nU.length],
          FU = new gU.n,
          tU = [];
        for (let gU = 0; gU < this.cells.length; gU += 3) {
          const [UU, aU, nU] = [this.cells[gU], this.cells[gU + 1], this.cells[gU + 2]];
          this.api.isBlockInLoadedChunk(UU, aU, nU) && 0 === this.api.getBlockId(UU, aU, nU) && (FU.add(UU, aU, nU, pU, uU), tU.push(UU, aU, nU))
        }
        const aU = `${nU.indexOf(uU)}|${tU.join(",")}`;
        aU !== this.shown && (this.shown = aU, this.meshes.show(FU.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var dU = FU(25),
      AU = FU(41820);
    const oU = "obQuestCardChanged",
      WU = "obBlockPop",
      KU = "obPhaseParty";
    class xU {
      constructor(UU) {
        this.getOneBlockPos = UU, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(UU) {
        null === this.holdTimeout ? (this.card = UU, dU.h.ao(oU, UU, !0), "task" === UU[0] && UU[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const UU = this.pending;
          this.pending = null, null !== UU && this.receiveCard(UU)
        }), 1e3))) : this.pending = UU
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(UU) {
        dU.h.ao(WU, UU, !0)
      }
      receiveParty(UU) {
        dU.h.ao(KU, UU, !0)
      }
      setPointer(UU) {
        this.pointer = UU
      }
      afterRender(UU) {
        const uU = this.pointer;
        if (null === uU) return;
        const FU = this.getOneBlockPos(),
          tU = null === FU ? null : UU.projectWorldPosToViewport([FU[0] + .5, FU[1] + 1.9, FU[2] + .5]),
          aU = null !== tU && tU.x >= 0 && tU.x <= 100 && tU.y >= 0 && tU.y <= 100;
        (0, AU.i)(uU, !aU), aU && (0, AU.e)(uU, Math.round(100 * tU.x) / 100, Math.round(100 * tU.y) / 100)
      }
    }
    var LU = FU(2539),
      eU = FU(1789),
      bU = FU(1424),
      qU = FU(1548);
    let CU = 1;

    function vU() {
      const [UU, uU] = (0, tU.useState)([]), [FU, aU] = (0, tU.useState)(null);
      return (0, eU.d)(WU, (() => {
        const UU = {
          id: CU++,
          driftRem: 6 * (Math.random() - .5)
        };
        uU((uU => [...uU.slice(-4), UU])), setTimeout((() => {
          uU((uU => uU.filter((uU => uU.id !== UU.id))))
        }), 900)
      })), (0, eU.d)(KU, (UU => {
        aU({
          id: CU++,
          wire: UU
        })
      })), (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsx)("div", {
          className: "OBBlockPops",
          children: UU.map((UU => (0, qU.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${UU.driftRem}rem`
            },
            children: (0, qU.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, UU.id)))
        }), null !== FU && (0, qU.jsx)(sU, {
          wire: FU.wire,
          onDone: () => {
            aU((UU => (null === UU || void 0 === UU ? void 0 : UU.id) === FU.id ? null : UU))
          }
        }, FU.id)]
      })
    }
    const iU = {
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
        wire: uU,
        onDone: FU
      } = UU;
      const {
        t: aU
      } = (0, bU.C)(), [gU, pU, nU, NU] = uU, dU = Object.hasOwn(iU, gU) ? aU(iU[gU]) : gU, AU = (0, tU.useRef)(FU);
      return AU.current = FU, (0, tU.useEffect)((() => {
        const UU = setTimeout((() => {
          AU.current()
        }), 5200);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, qU.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, qU.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((UU, uU) => (0, qU.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * uU % 100 + "%",
              "--ob-confetti-delay": uU % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (uU % 2 === 0 ? 1 : -1)
            }
          }, uU)))
        }), (0, qU.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": pU
          },
          children: [(0, qU.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: aU("oneblockGame:obPartyUnlocked", {
              phase: dU
            })
          }), nU.length > 0 && (0, qU.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, qU.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: aU("oneblockGame:obPartyNewBlocks")
            }), nU.map((UU => (0, qU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, qU.jsx)(LU.e, {
                itemName: UU,
                amount: 1
              })
            }, UU)))]
          }), NU && (0, qU.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, qU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, qU.jsx)(LU.e, {
                itemName: "Chest",
                amount: 1
              })
            }), aU("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var GU = FU(1331),
      PU = FU.n(GU),
      hU = FU(36932);
    const EU = {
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

    function yU(UU) {
      let {
        hud: uU
      } = UU;
      const FU = (0, eU.h)(oU, uU.getCard());
      if ("none" === FU[0] || void 0 === EU[FU[1]]) return null;
      const [, tU, aU, gU, pU, nU, NU, dU, AU, WU] = FU;
      return (0, qU.jsxs)(qU.Fragment, {
        children: [(0, qU.jsx)(cU, {
          task: EU[tU],
          progress: aU,
          goal: gU,
          completed: pU,
          mineFirst: nU,
          pickBlockKey: WU,
          plains: "reach_plains" === tU ? null : {
            blocksMined: NU,
            plainsAt: dU
          },
          touch: AU
        }, tU), "mine_1" === tU && 0 === aU && !pU && (0, qU.jsx)(JU, {
          hud: uU
        })]
      })
    }

    function cU(UU) {
      let {
        task: uU,
        progress: FU,
        goal: aU,
        completed: gU,
        mineFirst: pU,
        pickBlockKey: nU,
        plains: NU,
        touch: dU
      } = UU;
      const {
        t: AU
      } = (0, bU.C)(), [oU, WU] = (0, tU.useState)(null), KU = (0, hU.j)(oU);
      let xU = AU(dU && uU.touchKey ? uU.touchKey : uU.key);
      return null !== nU ? xU = AU("oneblockGame:obPickABlock", {
        key: nU
      }) : pU > 0 && (xU = AU("oneblockGame:obMineFirst", {
        count: pU
      })), (0, qU.jsx)("div", {
        className: PU()("OBQuestCardContainer", {
          Below: KU
        }),
        children: (0, qU.jsxs)("div", {
          ref: WU,
          className: PU()("OBQuestCard", {
            Completed: gU,
            Short: pU > 0 || null !== nU
          }),
          role: "status",
          children: [(0, qU.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, qU.jsx)(LU.e, {
              itemName: uU.icon,
              amount: 1
            }), gU && (0, qU.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, qU.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, qU.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: xU
            }), aU > 1 && (0, qU.jsx)(zU, {
              className: "OBQuestCardTaskBar",
              progress: FU,
              goal: aU
            }), null !== NU && NU.blocksMined < NU.plainsAt && (0, qU.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, qU.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: AU("oneblockGame:obCardPlainsIn", {
                  count: NU.plainsAt - NU.blocksMined
                })
              }), (0, qU.jsx)(zU, {
                className: "OBQuestCardPlainsBar",
                progress: NU.blocksMined,
                goal: NU.plainsAt,
                hideCount: !0
              })]
            })]
          }), gU && (0, qU.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function zU(UU) {
      let {
        className: uU,
        progress: FU,
        goal: tU,
        hideCount: aU = !1
      } = UU;
      const gU = Math.min(FU, tU);
      return (0, qU.jsxs)("div", {
        className: PU()("OBQuestCardBar", uU),
        children: [(0, qU.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": tU,
          "aria-valuenow": gU,
          children: (0, qU.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${tU>0?gU/tU:0})`
            }
          })
        }), !aU && (0, qU.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [gU, "/", tU]
        })]
      })
    }

    function JU(UU) {
      let {
        hud: uU
      } = UU;
      return (0, qU.jsx)("div", {
        ref: UU => {
          uU.setPointer(UU)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, qU.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const SU = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const ZU = 6400;

    function jU(UU, uU) {
      const FU = Math.ceil((UU - 3200) / ZU);
      if (FU !== Math.ceil((uU - 3200) / ZU) || FU <= 0) return null;
      const tU = FU * ZU + 6;
      return [tU, 10, tU]
    }
    const QU = function(UU, uU, FU, gU) {
      let pU, {
          localPlayerId: nU
        } = gU,
        dU = [],
        AU = null,
        oU = null;
      const WU = new xU((() => {
        const UU = pU.getPositionView(nU);
        return null === UU ? null : jU(UU[0], UU[2])
      }));
      return {
        onCreate: UU => {
          pU = UU, AU = new NU(pU), oU = (0, aU.O)((0, tU.createElement)(tU.Fragment, null, (0, tU.createElement)(yU, {
            hud: WU
          }), (0, tU.createElement)(vU)))
        },
        onClose: () => {
          var UU, uU;
          null === (UU = oU) || void 0 === UU || UU(), WU.dispose(), null === (uU = AU) || void 0 === uU || uU.dispose(), AU = null
        },
        onReceivedMessageFromServer: (UU, uU) => {
          if ("oneBlockNextBlocks" === UU) dU = uU.blocks.map((UU => pU.blockNameToBlockId(UU)));
          else if ("obQuestCard" === UU) WU.receiveCard(uU);
          else if ("obGhostLedge" === UU) {
            var FU;
            null === (FU = AU) || void 0 === FU || FU.ro(uU)
          } else "obBlockPop" === UU ? WU.receivePop(uU) : "obPhaseParty" === UU && WU.receiveParty(uU)
        },
        onAfterRender: (UU, uU) => {
          var FU;
          null === (FU = AU) || void 0 === FU || FU.afterRender(UU), WU.afterRender(uU)
        },
        Bo: () => {
          if (0 === dU.length) return;
          const UU = pU.getPositionView(nU),
            uU = jU(UU[0], UU[2]);
          if (!uU) return;
          const [FU, tU, aU] = uU;
          if (pU.isBlockInLoadedChunk(FU, tU, aU) && 0 === pU.getBlockId(FU, tU, aU)) {
            const UU = dU.shift();
            pU.setBlockId(FU, tU, aU, UU)
          }
        },
        onPlayerAltAction: (UU, uU, FU, tU, aU, gU) => {
          ! function(UU, uU, FU, tU) {
            if (!FU || "Mesh" !== UU.getEntityType(FU)) return !1;
            const aU = SU[UU.getEntityName(FU)];
            !!aU && UU.openShop(uU, tU, aU)
          }(pU, UU, gU, !1)
        }
      }
    }
  },
  43021: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => NU,
      j: () => pU,
      n: () => dU,
      r: () => AU
    });
    var tU = FU(43027),
      aU = FU(41856);
    const gU = .35,
      pU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      nU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      NU = [.95, .2, .15];
    class dU {
      constructor() {
        this.groups = []
      }
      add(UU, uU, FU, aU, gU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tU.b;
        for (const tU of this.groups)
          if (WU(tU, aU, gU)) return tU.cells.push(UU, uU, FU), void tU.boxes.push(pU);
        this.groups.push({
          rgb: aU,
          look: gU,
          cells: [UU, uU, FU],
          boxes: [pU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class AU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const uU = [];
        for (const FU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: uU
            } = UU;
            return WU(uU, FU.rgb, FU.look) && KU(uU, FU)
          })); - 1 === UU ? uU.push(this.build(FU)) : (uU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = uU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const uU of UU) this.api.disposeGameMesh(uU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: uU,
          look: FU,
          boxes: tU
        } = UU, pU = [uU[0] + (1 - uU[0]) * gU, uU[1] + (1 - uU[1]) * gU, uU[2] + (1 - uU[2]) * gU], nU = [this.buildMesh(UU.cells, uU, FU.alpha, ((UU, uU, aU, gU) => {
          oU(UU, uU, aU, tU[gU], FU.size, !1)
        })), this.buildMesh(UU.cells, pU, FU.alpha, ((UU, uU, aU, gU) => {
          oU(UU, uU, aU, tU[gU], FU.size, !0)
        }))];
        return FU.crossed && nU.push(this.buildMesh(UU.cells, uU, .9, ((UU, uU, tU) => {
          (0, aU.j)(UU, uU, tU, FU.size + .01, .12)
        }))), {
          group: UU,
          meshes: nU
        }
      }
      buildMesh(UU, uU, FU, tU) {
        const aU = [UU[0], UU[1], UU[2]],
          gU = [],
          pU = [];
        for (let nU = 0; nU < UU.length; nU += 3) tU(gU, pU, [UU[nU] - aU[0] + .5, UU[nU + 1] - aU[1] + .5, UU[nU + 2] - aU[2] + .5], nU / 3);
        return this.api.createGameMesh({
          positions: gU,
          indices: pU
        }, {
          rgb: [uU[0], uU[1], uU[2]],
          alpha: FU
        }, aU)
      }
    }

    function oU(UU, uU, FU, tU, gU, pU) {
      for (let nU = 0; nU < tU.length; nU += 6) {
        const NU = [0, 0, 0],
          dU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) NU[UU] = FU[UU] + ((tU[nU + UU] + tU[nU + UU + 3]) / 2 - .5) * gU, dU[UU] = (tU[nU + UU + 3] - tU[nU + UU]) * gU;
        (0, aU.e)(UU, uU, NU, dU, pU)
      }
    }

    function WU(UU, uU, FU) {
      return UU.rgb[0] === uU[0] && UU.rgb[1] === uU[1] && UU.rgb[2] === uU[2] && UU.look === FU
    }

    function KU(UU, uU) {
      if (UU.cells.length !== uU.cells.length) return !1;
      for (let FU = 0; FU < UU.cells.length; FU++)
        if (UU.cells[FU] !== uU.cells[FU]) return !1;
      return UU.boxes.every(((UU, FU) => UU === uU.boxes[FU]))
    }
  },
  41820: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      i: () => gU
    });
    const tU = new WeakMap;

    function aU(UU) {
      let uU = tU.get(UU);
      return uU || (uU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, tU.set(UU, uU)), uU
    }

    function gU(UU, uU) {
      const FU = aU(UU);
      FU.hidden !== uU && (FU.hidden = uU, UU.hidden = uU)
    }

    function pU(UU, uU, FU) {
      const tU = aU(UU);
      tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
    }
  },
  43027: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => oU
    });
    var tU = FU(11314),
      aU = FU(11340),
      gU = FU(11361);
    const pU = [0, 0, 0, 1, 1, 1],
      nU = (0, aU.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      NU = (0, aU.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      dU = (0, aU.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      AU = [0, 1, 2, 3].map((UU => (0, aU.d)((0, aU.m)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function oU(UU) {
      const {
        ke: uU,
        model: FU,
        blockModel: aU,
        meta: oU
      } = tU.j[UU];
      return void 0 !== uU ? uU : "CentreCross" === FU ? nU : null !== aU && void 0 !== aU && aU.startsWith("torch") ? oU.halfblockPlacement === gU.d.side ? AU[oU.rot - 1] : oU.halfblockPlacement === gU.d.top ? dU : NU : pU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);