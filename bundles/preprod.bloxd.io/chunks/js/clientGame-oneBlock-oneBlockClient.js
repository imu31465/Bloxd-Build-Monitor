export const id = 26;
export const ids = [26];
export const modules = {
  36623: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => jV,
      k: () => ZV,
      n: () => LV
    });
    var tV = PV(70),
      pV = PV(4906),
      fV = PV(3860),
      IV = PV(32);
    const SV = 8,
      gV = "InGameHeaderContainer",
      jV = "TopRightElements";

    function ZV(VV) {
      const [XV] = (0, pV.b)(), [PV, fV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = document.querySelector(`.${gV}`),
          PV = document.querySelector(`.${jV}`),
          tV = () => {
            const tV = VV.getBoundingClientRect(),
              pV = XV ? XV.getBoundingClientRect().right : 0,
              IV = PV ? PV.getBoundingClientRect().left : window.innerWidth,
              gV = tV.left < pV + SV,
              jV = tV.right > IV - SV;
            fV(gV || jV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        return pV.observe(VV), XV && pV.observe(XV), PV && pV.observe(PV), () => {
          pV.disconnect()
        }
      }), [VV, XV]), PV
    }
    const cV = `.InGameUi .${gV}`,
      bV = [cV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kV = 1e3;

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [pV, gV] = (0, tV.useState)(null);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const tV = new ResizeObserver((() => {
          jV()
        }));
        tV.observe(VV), XV && XV !== VV && tV.observe(XV);
        let pV = [];

        function jV() {
          var fV, IV, jV;
          const ZV = VV.getBoundingClientRect(),
            kV = function() {
              const VV = bV.map((VV => document.querySelector(VV))).filter((VV => null !== VV));
              for (const XV of VV) pV.includes(XV) || tV.observe(XV);
              for (const XV of pV) VV.includes(XV) || tV.unobserve(XV);
              return pV = VV, VV
            }(),
            LV = kV.filter((VV => {
              const XV = VV.getBoundingClientRect();
              return XV.width > 0 && XV.height > 0 && ZV.left < XV.right + SV && ZV.right > XV.left - SV
            }));
          if (0 === LV.length && !PV) return void gV(null);
          const TV = kV.find((VV => VV.matches(cV))),
            wV = Math.max(null !== (fV = null === TV || void 0 === TV ? void 0 : TV.getBoundingClientRect().bottom) && void 0 !== fV ? fV : 0, ...LV.map((VV => VV.getBoundingClientRect().bottom))),
            nV = null !== (IV = null === XV || void 0 === XV || null === (jV = XV.offsetParent) || void 0 === jV ? void 0 : jV.getBoundingClientRect().top) && void 0 !== IV ? IV : 0;
          gV(Math.ceil(wV + SV / 2) - Math.round(nV))
        }
        const ZV = setInterval(jV, kV);
        jV(), window.addEventListener("resize", jV);
        const LV = (0, IV.n)(fV.g, jV);
        return () => {
          tV.disconnect(), clearInterval(ZV), window.removeEventListener("resize", jV), LV()
        }
      }), [VV, XV, PV]), pV
    }
  },
  41461: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      g: () => SV,
      h: () => gV
    });
    const tV = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      pV = [0, 1, 2, 0, 2, 3],
      fV = [4, 5];

    function IV(VV, XV, PV, tV, pV) {
      for (let IV = 0; IV < 6; IV++) fV.includes(IV) === pV && jV(VV, XV, PV, tV, IV)
    }

    function SV(VV, XV, PV, tV) {
      for (let pV = 0; pV < 6; pV++) jV(VV, XV, PV, tV, pV)
    }

    function gV(VV, XV, PV, fV, IV) {
      for (let SV = 0; SV < 6; SV++)
        for (const gV of [0, 1]) {
          const [jV, ZV, cV] = [gV + 2, gV + 1, (gV + 3) % 4], bV = VV.length / 3;
          for (const [XV, pV] of [
              [gV, ZV],
              [jV, ZV],
              [jV, cV],
              [gV, cV]
            ])
            for (let gV = 0; gV < 3; gV++) {
              const jV = tV[3 * (4 * SV + XV) + gV],
                ZV = tV[3 * (4 * SV + pV) + gV];
              VV.push((jV + (ZV - jV) * IV) * fV / 2 + PV[gV])
            }
          for (const VV of pV) XV.push(bV + VV)
        }
    }

    function jV(VV, XV, PV, fV, IV) {
      let [SV, gV, jV] = PV, [ZV, cV, bV] = fV;
      const kV = VV.length / 3;
      for (let pV = 4 * IV; pV < 4 * IV + 4; pV++) VV.push(tV[3 * pV] * ZV / 2 + SV, tV[3 * pV + 1] * cV / 2 + gV, tV[3 * pV + 2] * bV / 2 + jV);
      for (const tV of pV) XV.push(kV + tV)
    }
  },
  42579: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => uV
    });
    var tV = PV(70),
      pV = PV(3750),
      fV = PV(42582);
    const IV = [1, .62, .05],
      SV = [.35, .45, .55, .65, .55, .45].map((VV => ({
        size: .85,
        alpha: VV,
        crossed: !1
      })));
    class gV {
      constructor(VV) {
        this.api = VV, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new fV.n(VV)
      }
      Oc(VV) {
        this.cells = VV, this.shown = "", 0 === VV.length && this.meshes.dispose()
      }
      afterRender(VV) {
        if (0 === this.cells.length) return;
        this.pulseMs += VV;
        const XV = SV[Math.floor(this.pulseMs / 160) % SV.length],
          PV = new fV.m,
          tV = [];
        for (let fV = 0; fV < this.cells.length; fV += 3) {
          const [VV, pV, SV] = [this.cells[fV], this.cells[fV + 1], this.cells[fV + 2]];
          this.api.isBlockInLoadedChunk(VV, pV, SV) && 0 === this.api.getBlockId(VV, pV, SV) && (PV.add(VV, pV, SV, IV, XV), tV.push(VV, pV, SV))
        }
        const pV = `${SV.indexOf(XV)}|${tV.join(",")}`;
        pV !== this.shown && (this.shown = pV, this.meshes.show(PV.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var jV = PV(32),
      ZV = PV(41440);
    const cV = "obQuestCardChanged",
      bV = "obBlockPop",
      kV = "obPhaseParty";
    class LV {
      constructor(VV) {
        this.getOneBlockPos = VV, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(VV) {
        null === this.holdTimeout ? (this.card = VV, jV.j.mZ(cV, VV, !0), "task" === VV[0] && VV[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const VV = this.pending;
          this.pending = null, null !== VV && this.receiveCard(VV)
        }), 1e3))) : this.pending = VV
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(VV) {
        jV.j.mZ(bV, VV, !0)
      }
      receiveParty(VV) {
        jV.j.mZ(kV, VV, !0)
      }
      setPointer(VV) {
        this.pointer = VV
      }
      afterRender(VV) {
        const XV = this.pointer;
        if (null === XV) return;
        const PV = this.getOneBlockPos(),
          tV = null === PV ? null : VV.projectWorldPosToViewport([PV[0] + .5, PV[1] + 1.9, PV[2] + .5]),
          pV = null !== tV && tV.x >= 0 && tV.x <= 100 && tV.y >= 0 && tV.y <= 100;
        (0, ZV.f)(XV, !pV), pV && (0, ZV.e)(XV, Math.round(100 * tV.x) / 100, Math.round(100 * tV.y) / 100)
      }
    }
    var TV = PV(2288),
      wV = PV(1728),
      nV = PV(1338),
      eV = PV(1452);
    let sV = 1;

    function YV() {
      const [VV, XV] = (0, tV.useState)([]), [PV, pV] = (0, tV.useState)(null);
      return (0, wV.f)(bV, (() => {
        const VV = {
          id: sV++,
          driftRem: 6 * (Math.random() - .5)
        };
        XV((XV => [...XV.slice(-4), VV])), setTimeout((() => {
          XV((XV => XV.filter((XV => XV.id !== VV.id))))
        }), 900)
      })), (0, wV.f)(kV, (VV => {
        pV({
          id: sV++,
          wire: VV
        })
      })), (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsx)("div", {
          className: "OBBlockPops",
          children: VV.map((VV => (0, eV.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${VV.driftRem}rem`
            },
            children: (0, eV.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, VV.id)))
        }), null !== PV && (0, eV.jsx)(CV, {
          wire: PV.wire,
          onDone: () => {
            pV((VV => (null === VV || void 0 === VV ? void 0 : VV.id) === PV.id ? null : VV))
          }
        }, PV.id)]
      })
    }
    const UV = {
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

    function CV(VV) {
      let {
        wire: XV,
        onDone: PV
      } = VV;
      const {
        t: pV
      } = (0, nV.F)(), [fV, IV, SV, gV] = XV, jV = Object.hasOwn(UV, fV) ? pV(UV[fV]) : fV, ZV = (0, tV.useRef)(PV);
      return ZV.current = PV, (0, tV.useEffect)((() => {
        const VV = setTimeout((() => {
          ZV.current()
        }), 5200);
        return () => {
          clearTimeout(VV)
        }
      }), []), (0, eV.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, eV.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((VV, XV) => (0, eV.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * XV % 100 + "%",
              "--ob-confetti-delay": XV % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (XV % 2 === 0 ? 1 : -1)
            }
          }, XV)))
        }), (0, eV.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": IV
          },
          children: [(0, eV.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: pV("oneblockGame:obPartyUnlocked", {
              phase: jV
            })
          }), SV.length > 0 && (0, eV.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, eV.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: pV("oneblockGame:obPartyNewBlocks")
            }), SV.map((VV => (0, eV.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, eV.jsx)(TV.e, {
                itemName: VV,
                amount: 1
              })
            }, VV)))]
          }), gV && (0, eV.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, eV.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, eV.jsx)(TV.e, {
                itemName: "Chest",
                amount: 1
              })
            }), pV("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var lV = PV(1250),
      EV = PV.n(lV),
      OV = PV(36623);
    const FV = {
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

    function KV(VV) {
      let {
        hud: XV
      } = VV;
      const PV = (0, wV.j)(cV, XV.getCard());
      if ("none" === PV[0] || void 0 === FV[PV[1]]) return null;
      const [, tV, pV, fV, IV, SV, gV, jV, ZV, bV] = PV;
      return (0, eV.jsxs)(eV.Fragment, {
        children: [(0, eV.jsx)(rV, {
          task: FV[tV],
          progress: pV,
          goal: fV,
          completed: IV,
          mineFirst: SV,
          pickBlockKey: bV,
          plains: "reach_plains" === tV ? null : {
            blocksMined: gV,
            plainsAt: jV
          },
          touch: ZV
        }, tV), "mine_1" === tV && 0 === pV && !IV && (0, eV.jsx)(dV, {
          hud: XV
        })]
      })
    }

    function rV(VV) {
      let {
        task: XV,
        progress: PV,
        goal: pV,
        completed: fV,
        mineFirst: IV,
        pickBlockKey: SV,
        plains: gV,
        touch: jV
      } = VV;
      const {
        t: ZV
      } = (0, nV.F)(), [cV, bV] = (0, tV.useState)(null), kV = (0, OV.k)(cV);
      let LV = ZV(jV && XV.touchKey ? XV.touchKey : XV.key);
      return null !== SV ? LV = ZV("oneblockGame:obPickABlock", {
        key: SV
      }) : IV > 0 && (LV = ZV("oneblockGame:obMineFirst", {
        count: IV
      })), (0, eV.jsx)("div", {
        className: EV()("OBQuestCardContainer", {
          Below: kV
        }),
        children: (0, eV.jsxs)("div", {
          ref: bV,
          className: EV()("OBQuestCard", {
            Completed: fV,
            Short: IV > 0 || null !== SV
          }),
          role: "status",
          children: [(0, eV.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, eV.jsx)(TV.e, {
              itemName: XV.icon,
              amount: 1
            }), fV && (0, eV.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, eV.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, eV.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: LV
            }), pV > 1 && (0, eV.jsx)(WV, {
              className: "OBQuestCardTaskBar",
              progress: PV,
              goal: pV
            }), null !== gV && gV.blocksMined < gV.plainsAt && (0, eV.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, eV.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: ZV("oneblockGame:obCardPlainsIn", {
                  count: gV.plainsAt - gV.blocksMined
                })
              }), (0, eV.jsx)(WV, {
                className: "OBQuestCardPlainsBar",
                progress: gV.blocksMined,
                goal: gV.plainsAt,
                hideCount: !0
              })]
            })]
          }), fV && (0, eV.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function WV(VV) {
      let {
        className: XV,
        progress: PV,
        goal: tV,
        hideCount: pV = !1
      } = VV;
      const fV = Math.min(PV, tV);
      return (0, eV.jsxs)("div", {
        className: EV()("OBQuestCardBar", XV),
        children: [(0, eV.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": tV,
          "aria-valuenow": fV,
          children: (0, eV.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${tV>0?fV/tV:0})`
            }
          })
        }), !pV && (0, eV.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [fV, "/", tV]
        })]
      })
    }

    function dV(VV) {
      let {
        hud: XV
      } = VV;
      return (0, eV.jsx)("div", {
        ref: VV => {
          XV.setPointer(VV)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, eV.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const aV = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const iV = 6400;

    function zV(VV, XV) {
      const PV = Math.ceil((VV - 3200) / iV);
      if (PV !== Math.ceil((XV - 3200) / iV) || PV <= 0) return null;
      const tV = PV * iV + 6;
      return [tV, 10, tV]
    }
    const uV = function(VV, XV, PV, fV) {
      let IV, {
          localPlayerId: SV
        } = fV,
        jV = [],
        ZV = null,
        cV = null;
      const bV = new LV((() => {
        const VV = IV.getPositionView(SV);
        return null === VV ? null : zV(VV[0], VV[2])
      }));
      return {
        onCreate: VV => {
          IV = VV, ZV = new gV(IV), cV = (0, pV.U)((0, tV.createElement)(tV.Fragment, null, (0, tV.createElement)(KV, {
            hud: bV
          }), (0, tV.createElement)(YV)))
        },
        onClose: () => {
          var VV, XV;
          null === (VV = cV) || void 0 === VV || VV(), bV.dispose(), null === (XV = ZV) || void 0 === XV || XV.dispose(), ZV = null
        },
        onReceivedMessageFromServer: (VV, XV) => {
          if ("oneBlockNextBlocks" === VV) jV = XV.blocks.map((VV => IV.blockNameToBlockId(VV)));
          else if ("obQuestCard" === VV) bV.receiveCard(XV);
          else if ("obGhostLedge" === VV) {
            var PV;
            null === (PV = ZV) || void 0 === PV || PV.Oc(XV)
          } else "obBlockPop" === VV ? bV.receivePop(XV) : "obPhaseParty" === VV && bV.receiveParty(XV)
        },
        onAfterRender: (VV, XV) => {
          var PV;
          null === (PV = ZV) || void 0 === PV || PV.afterRender(VV), bV.afterRender(XV)
        },
        rc: () => {
          if (0 === jV.length) return;
          const VV = IV.getPositionView(SV),
            XV = zV(VV[0], VV[2]);
          if (!XV) return;
          const [PV, tV, pV] = XV;
          if (IV.isBlockInLoadedChunk(PV, tV, pV) && 0 === IV.getBlockId(PV, tV, pV)) {
            const VV = jV.shift();
            IV.setBlockId(PV, tV, pV, VV)
          }
        },
        onPlayerAltAction: (VV, XV, PV, tV, pV, fV) => {
          ! function(VV, XV, PV, tV) {
            if (!PV || "Mesh" !== VV.getEntityType(PV)) return !1;
            const pV = aV[VV.getEntityName(PV)];
            !!pV && VV.openShop(XV, tV, pV)
          }(IV, VV, fV, !1)
        }
      }
    }
  },
  42582: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      g: () => gV,
      j: () => IV,
      m: () => jV,
      n: () => ZV
    });
    var tV = PV(42587),
      pV = PV(41461);
    const fV = .35,
      IV = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      SV = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      gV = [.95, .2, .15];
    class jV {
      constructor() {
        this.groups = []
      }
      add(VV, XV, PV, pV, fV) {
        let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tV.b;
        for (const tV of this.groups)
          if (bV(tV, pV, fV)) return tV.cells.push(VV, XV, PV), void tV.boxes.push(IV);
        this.groups.push({
          rgb: pV,
          look: fV,
          cells: [VV, XV, PV],
          boxes: [IV]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class ZV {
      constructor(VV) {
        this.api = VV, this.shown = []
      }
      show(VV) {
        const XV = [];
        for (const PV of VV) {
          const VV = this.shown.findIndex((VV => {
            let {
              group: XV
            } = VV;
            return bV(XV, PV.rgb, PV.look) && kV(XV, PV)
          })); - 1 === VV ? XV.push(this.build(PV)) : (XV.push(this.shown[VV]), this.shown.splice(VV, 1))
        }
        this.dispose(), this.shown = XV
      }
      dispose() {
        for (const {
            meshes: VV
          }
          of this.shown)
          for (const XV of VV) this.api.disposeGameMesh(XV);
        this.shown = []
      }
      build(VV) {
        const {
          rgb: XV,
          look: PV,
          boxes: tV
        } = VV, IV = [XV[0] + (1 - XV[0]) * fV, XV[1] + (1 - XV[1]) * fV, XV[2] + (1 - XV[2]) * fV], SV = [this.buildMesh(VV.cells, XV, PV.alpha, ((VV, XV, pV, fV) => {
          cV(VV, XV, pV, tV[fV], PV.size, !1)
        })), this.buildMesh(VV.cells, IV, PV.alpha, ((VV, XV, pV, fV) => {
          cV(VV, XV, pV, tV[fV], PV.size, !0)
        }))];
        return PV.crossed && SV.push(this.buildMesh(VV.cells, XV, .9, ((VV, XV, tV) => {
          (0, pV.h)(VV, XV, tV, PV.size + .01, .12)
        }))), {
          group: VV,
          meshes: SV
        }
      }
      buildMesh(VV, XV, PV, tV) {
        const pV = [VV[0], VV[1], VV[2]],
          fV = [],
          IV = [];
        for (let SV = 0; SV < VV.length; SV += 3) tV(fV, IV, [VV[SV] - pV[0] + .5, VV[SV + 1] - pV[1] + .5, VV[SV + 2] - pV[2] + .5], SV / 3);
        return this.api.createGameMesh({
          positions: fV,
          indices: IV
        }, {
          rgb: [XV[0], XV[1], XV[2]],
          alpha: PV
        }, pV)
      }
    }

    function cV(VV, XV, PV, tV, fV, IV) {
      for (let SV = 0; SV < tV.length; SV += 6) {
        const gV = [0, 0, 0],
          jV = [0, 0, 0];
        for (let VV = 0; VV < 3; VV++) gV[VV] = PV[VV] + ((tV[SV + VV] + tV[SV + VV + 3]) / 2 - .5) * fV, jV[VV] = (tV[SV + VV + 3] - tV[SV + VV]) * fV;
        (0, pV.c)(VV, XV, gV, jV, IV)
      }
    }

    function bV(VV, XV, PV) {
      return VV.rgb[0] === XV[0] && VV.rgb[1] === XV[1] && VV.rgb[2] === XV[2] && VV.look === PV
    }

    function kV(VV, XV) {
      if (VV.cells.length !== XV.cells.length) return !1;
      for (let PV = 0; PV < VV.cells.length; PV++)
        if (VV.cells[PV] !== XV.cells[PV]) return !1;
      return VV.boxes.every(((VV, PV) => VV === XV.boxes[PV]))
    }
  },
  41440: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      f: () => fV
    });
    const tV = new WeakMap;

    function pV(VV) {
      let XV = tV.get(VV);
      return XV || (XV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, tV.set(VV, XV)), XV
    }

    function fV(VV, XV) {
      const PV = pV(VV);
      PV.hidden !== XV && (PV.hidden = XV, VV.hidden = XV)
    }

    function IV(VV, XV, PV) {
      const tV = pV(VV);
      tV.x === XV && tV.y === PV || (tV.x = XV, tV.y = PV, VV.style.translate = `${XV}vw ${PV}vh`)
    }
  },
  42587: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV,
      c: () => cV
    });
    var tV = PV(11060),
      pV = PV(11085),
      fV = PV(11101);
    const IV = [0, 0, 0, 1, 1, 1],
      SV = (0, pV.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      gV = (0, pV.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      jV = (0, pV.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      ZV = [0, 1, 2, 3].map((VV => (0, pV.e)((0, pV.p)([
        [3, 2, 0, 5, 7, 3]
      ], VV))));

    function cV(VV) {
      const {
        Tw: XV,
        model: PV,
        blockModel: pV,
        meta: cV
      } = tV.j[VV];
      return void 0 !== XV ? XV : "CentreCross" === PV ? SV : null !== pV && void 0 !== pV && pV.startsWith("torch") ? cV.halfblockPlacement === fV.e.side ? ZV[cV.rot - 1] : cV.halfblockPlacement === fV.e.top ? jV : gV : IV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);