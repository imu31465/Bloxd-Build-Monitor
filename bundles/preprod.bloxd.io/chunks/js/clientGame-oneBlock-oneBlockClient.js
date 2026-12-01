export const id = 26;
export const ids = [26];
export const modules = {
  36217: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF,
      f: () => zF,
      i: () => CF,
      j: () => qF,
      m: () => sF
    });
    var HF = pF(51),
      oF = pF(4608),
      vF = pF(2355),
      WF = pF(3681),
      tF = pF(23);
    const KF = 8,
      zF = "InGameHeaderContainer",
      CF = "TopRightElements";

    function qF(FF) {
      const [jF] = (0, oF.c)(), [pF, WF] = (0, HF.useState)(!1);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const jF = document.querySelector(`.${zF}`),
          pF = document.querySelector(`.${CF}`),
          HF = () => {
            const HF = FF.getBoundingClientRect(),
              oF = jF ? jF.getBoundingClientRect().right : 0,
              vF = pF ? pF.getBoundingClientRect().left : window.innerWidth,
              tF = HF.left < oF + KF,
              zF = HF.right > vF - KF;
            WF(tF || zF)
          };
        HF();
        const oF = new ResizeObserver(HF);
        return oF.observe(FF), jF && oF.observe(jF), pF && oF.observe(pF), () => {
          oF.disconnect()
        }
      }), [FF, jF]), (0, vF.g)(FF, {
        placement: pF
      }), pF
    }
    const gF = `.InGameUi .${zF}`,
      iF = [gF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lF = 1e3;

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [oF, zF] = (0, HF.useState)(null);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const HF = new ResizeObserver((() => {
          vF()
        }));
        HF.observe(FF), jF && jF !== FF && HF.observe(jF);
        let oF = [];

        function vF() {
          var vF, WF, tF;
          const CF = FF.getBoundingClientRect(),
            qF = function() {
              const FF = iF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const jF of FF) oF.includes(jF) || HF.observe(jF);
              for (const jF of oF) FF.includes(jF) || HF.unobserve(jF);
              return oF = FF, FF
            }(),
            lF = qF.filter((FF => {
              const jF = FF.getBoundingClientRect();
              return jF.width > 0 && jF.height > 0 && CF.left < jF.right + KF && CF.right > jF.left - KF
            }));
          if (0 === lF.length && !pF) return void zF(null);
          const sF = qF.find((FF => FF.matches(gF))),
            ZF = Math.max(null !== (vF = null === sF || void 0 === sF ? void 0 : sF.getBoundingClientRect().bottom) && void 0 !== vF ? vF : 0, ...lF.map((FF => FF.getBoundingClientRect().bottom))),
            yF = null !== (WF = null === jF || void 0 === jF || null === (tF = jF.offsetParent) || void 0 === tF ? void 0 : tF.getBoundingClientRect().top) && void 0 !== WF ? WF : 0;
          zF(Math.ceil(ZF + KF / 2) - Math.round(yF))
        }
        const CF = setInterval(vF, lF);
        vF(), window.addEventListener("resize", vF);
        const qF = (0, tF.p)(WF.c, vF);
        return () => {
          HF.disconnect(), clearInterval(CF), window.removeEventListener("resize", vF), qF()
        }
      }), [FF, jF, pF]), (0, vF.g)(FF, {
        placement: oF
      }), oF
    }
  },
  40853: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => tF,
      f: () => KF
    });
    const HF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      oF = [0, 1, 2, 0, 2, 3],
      vF = [4, 5];

    function WF(FF, jF, pF, HF, oF) {
      for (let WF = 0; WF < 6; WF++) vF.includes(WF) === oF && zF(FF, jF, pF, HF, WF)
    }

    function tF(FF, jF, pF, HF) {
      for (let oF = 0; oF < 6; oF++) zF(FF, jF, pF, HF, oF)
    }

    function KF(FF, jF, pF, vF, WF) {
      for (let tF = 0; tF < 6; tF++)
        for (const KF of [0, 1]) {
          const [zF, CF, qF] = [KF + 2, KF + 1, (KF + 3) % 4], gF = FF.length / 3;
          for (const [jF, oF] of [
              [KF, CF],
              [zF, CF],
              [zF, qF],
              [KF, qF]
            ])
            for (let KF = 0; KF < 3; KF++) {
              const zF = HF[3 * (4 * tF + jF) + KF],
                CF = HF[3 * (4 * tF + oF) + KF];
              FF.push((zF + (CF - zF) * WF) * vF / 2 + pF[KF])
            }
          for (const FF of oF) jF.push(gF + FF)
        }
    }

    function zF(FF, jF, pF, vF, WF) {
      let [tF, KF, zF] = pF, [CF, qF, gF] = vF;
      const iF = FF.length / 3;
      for (let oF = 4 * WF; oF < 4 * WF + 4; oF++) FF.push(HF[3 * oF] * CF / 2 + tF, HF[3 * oF + 1] * qF / 2 + KF, HF[3 * oF + 2] * gF / 2 + zF);
      for (const HF of oF) jF.push(iF + HF)
    }
  },
  42017: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => aF
    });
    var HF = pF(51),
      oF = pF(3581),
      vF = pF(42019);
    const WF = [1, .62, .05],
      tF = [.35, .45, .55, .65, .55, .45].map((FF => ({
        size: .85,
        alpha: FF,
        crossed: !1
      })));
    class KF {
      constructor(FF) {
        this.api = FF, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new vF.k(FF)
      }
      Qq(FF) {
        this.cells = FF, this.shown = "", 0 === FF.length && this.meshes.dispose()
      }
      afterRender(FF) {
        if (0 === this.cells.length) return;
        this.pulseMs += FF;
        const jF = tF[Math.floor(this.pulseMs / 160) % tF.length],
          pF = new vF.i,
          HF = [];
        for (let vF = 0; vF < this.cells.length; vF += 3) {
          const [FF, oF, tF] = [this.cells[vF], this.cells[vF + 1], this.cells[vF + 2]];
          this.api.isBlockInLoadedChunk(FF, oF, tF) && 0 === this.api.getBlockId(FF, oF, tF) && (pF.add(FF, oF, tF, WF, jF), HF.push(FF, oF, tF))
        }
        const oF = `${tF.indexOf(jF)}|${HF.join(",")}`;
        oF !== this.shown && (this.shown = oF, this.meshes.show(pF.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var zF = pF(23),
      CF = pF(40825);
    const qF = "obQuestCardChanged",
      gF = "obBlockPop",
      iF = "obPhaseParty";
    class lF {
      constructor(FF) {
        this.getOneBlockPos = FF, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(FF) {
        null === this.holdTimeout ? (this.card = FF, zF.l.Hq(qF, FF, !0), "task" === FF[0] && FF[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const FF = this.pending;
          this.pending = null, null !== FF && this.receiveCard(FF)
        }), 1e3))) : this.pending = FF
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(FF) {
        zF.l.Hq(gF, FF, !0)
      }
      receiveParty(FF) {
        zF.l.Hq(iF, FF, !0)
      }
      setPointer(FF) {
        this.pointer = FF
      }
      afterRender(FF) {
        const jF = this.pointer;
        if (null === jF) return;
        const pF = this.getOneBlockPos(),
          HF = null === pF ? null : FF.projectWorldPosToViewport([pF[0] + .5, pF[1] + 1.9, pF[2] + .5]),
          oF = null !== HF && HF.x >= 0 && HF.x <= 100 && HF.y >= 0 && HF.y <= 100;
        (0, CF.h)(jF, !oF), oF && (0, CF.e)(jF, Math.round(100 * HF.x) / 100, Math.round(100 * HF.y) / 100)
      }
    }
    var sF = pF(2211),
      ZF = pF(1659),
      yF = pF(1314),
      JF = pF(1429);
    let RF = 1;

    function DF() {
      const [FF, jF] = (0, HF.useState)([]), [pF, oF] = (0, HF.useState)(null);
      return (0, ZF.h)(gF, (() => {
        const FF = {
          id: RF++,
          driftRem: 6 * (Math.random() - .5)
        };
        jF((jF => [...jF.slice(-4), FF])), setTimeout((() => {
          jF((jF => jF.filter((jF => jF.id !== FF.id))))
        }), 900)
      })), (0, ZF.h)(iF, (FF => {
        oF({
          id: RF++,
          wire: FF
        })
      })), (0, JF.jsxs)(JF.Fragment, {
        children: [(0, JF.jsx)("div", {
          className: "OBBlockPops",
          children: FF.map((FF => (0, JF.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${FF.driftRem}rem`
            },
            children: (0, JF.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, FF.id)))
        }), null !== pF && (0, JF.jsx)(bF, {
          wire: pF.wire,
          onDone: () => {
            oF((FF => (null === FF || void 0 === FF ? void 0 : FF.id) === pF.id ? null : FF))
          }
        }, pF.id)]
      })
    }
    const hF = {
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

    function bF(FF) {
      let {
        wire: jF,
        onDone: pF
      } = FF;
      const {
        t: oF
      } = (0, yF.C)(), [vF, WF, tF, KF] = jF, zF = Object.hasOwn(hF, vF) ? oF(hF[vF]) : vF, CF = (0, HF.useRef)(pF);
      return CF.current = pF, (0, HF.useEffect)((() => {
        const FF = setTimeout((() => {
          CF.current()
        }), 5200);
        return () => {
          clearTimeout(FF)
        }
      }), []), (0, JF.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, JF.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((FF, jF) => (0, JF.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * jF % 100 + "%",
              "--ob-confetti-delay": jF % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (jF % 2 === 0 ? 1 : -1)
            }
          }, jF)))
        }), (0, JF.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": WF
          },
          children: [(0, JF.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: oF("oneblockGame:obPartyUnlocked", {
              phase: zF
            })
          }), tF.length > 0 && (0, JF.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, JF.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: oF("oneblockGame:obPartyNewBlocks")
            }), tF.map((FF => (0, JF.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, JF.jsx)(sF.c, {
                itemName: FF,
                amount: 1
              })
            }, FF)))]
          }), KF && (0, JF.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, JF.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, JF.jsx)(sF.c, {
                itemName: "Chest",
                amount: 1
              })
            }), oF("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var OF = pF(1233),
      YF = pF.n(OF),
      XF = pF(36217);
    const QF = {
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

    function mF(FF) {
      let {
        hud: jF
      } = FF;
      const pF = (0, ZF.j)(qF, jF.getCard());
      if ("none" === pF[0] || void 0 === QF[pF[1]]) return null;
      const [, HF, oF, vF, WF, tF, KF, zF, CF, gF] = pF;
      return (0, JF.jsxs)(JF.Fragment, {
        children: [(0, JF.jsx)(IF, {
          task: QF[HF],
          progress: oF,
          goal: vF,
          completed: WF,
          mineFirst: tF,
          pickBlockKey: gF,
          plains: "reach_plains" === HF ? null : {
            blocksMined: KF,
            plainsAt: zF
          },
          touch: CF
        }, HF), "mine_1" === HF && 0 === oF && !WF && (0, JF.jsx)(TF, {
          hud: jF
        })]
      })
    }

    function IF(FF) {
      let {
        task: jF,
        progress: pF,
        goal: oF,
        completed: vF,
        mineFirst: WF,
        pickBlockKey: tF,
        plains: KF,
        touch: zF
      } = FF;
      const {
        t: CF
      } = (0, yF.C)(), [qF, gF] = (0, HF.useState)(null), iF = (0, XF.j)(qF);
      let lF = CF(zF && jF.touchKey ? jF.touchKey : jF.key);
      return null !== tF ? lF = CF("oneblockGame:obPickABlock", {
        key: tF
      }) : WF > 0 && (lF = CF("oneblockGame:obMineFirst", {
        count: WF
      })), (0, JF.jsx)("div", {
        className: YF()("OBQuestCardContainer", {
          Below: iF
        }),
        children: (0, JF.jsxs)("div", {
          ref: gF,
          className: YF()("OBQuestCard", {
            Completed: vF,
            Short: WF > 0 || null !== tF
          }),
          role: "status",
          children: [(0, JF.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, JF.jsx)(sF.c, {
              itemName: jF.icon,
              amount: 1
            }), vF && (0, JF.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, JF.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, JF.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: lF
            }), oF > 1 && (0, JF.jsx)(MF, {
              className: "OBQuestCardTaskBar",
              progress: pF,
              goal: oF
            }), null !== KF && KF.blocksMined < KF.plainsAt && (0, JF.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, JF.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: CF("oneblockGame:obCardPlainsIn", {
                  count: KF.plainsAt - KF.blocksMined
                })
              }), (0, JF.jsx)(MF, {
                className: "OBQuestCardPlainsBar",
                progress: KF.blocksMined,
                goal: KF.plainsAt,
                hideCount: !0
              })]
            })]
          }), vF && (0, JF.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function MF(FF) {
      let {
        className: jF,
        progress: pF,
        goal: HF,
        hideCount: oF = !1
      } = FF;
      const vF = Math.min(pF, HF);
      return (0, JF.jsxs)("div", {
        className: YF()("OBQuestCardBar", jF),
        children: [(0, JF.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": HF,
          "aria-valuenow": vF,
          children: (0, JF.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${HF>0?vF/HF:0})`
            }
          })
        }), !oF && (0, JF.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [vF, "/", HF]
        })]
      })
    }

    function TF(FF) {
      let {
        hud: jF
      } = FF;
      return (0, JF.jsx)("div", {
        ref: FF => {
          jF.setPointer(FF)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, JF.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const LF = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const xF = 6400;

    function fF(FF, jF) {
      const pF = Math.ceil((FF - 3200) / xF);
      if (pF !== Math.ceil((jF - 3200) / xF) || pF <= 0) return null;
      const HF = pF * xF + 6;
      return [HF, 10, HF]
    }
    const aF = function(FF, jF, pF, vF) {
      let WF, {
          localPlayerId: tF
        } = vF,
        zF = [],
        CF = null,
        qF = null;
      const gF = new lF((() => {
        const FF = WF.getPositionView(tF);
        return null === FF ? null : fF(FF[0], FF[2])
      }));
      return {
        onCreate: FF => {
          WF = FF, CF = new KF(WF), qF = (0, oF.P)((0, HF.createElement)(HF.Fragment, null, (0, HF.createElement)(mF, {
            hud: gF
          }), (0, HF.createElement)(DF)))
        },
        onClose: () => {
          var FF, jF;
          null === (FF = qF) || void 0 === FF || FF(), gF.dispose(), null === (jF = CF) || void 0 === jF || jF.dispose(), CF = null
        },
        onReceivedMessageFromServer: (FF, jF) => {
          if ("oneBlockNextBlocks" === FF) zF = jF.blocks.map((FF => WF.blockNameToBlockId(FF)));
          else if ("obQuestCard" === FF) gF.receiveCard(jF);
          else if ("obGhostLedge" === FF) {
            var pF;
            null === (pF = CF) || void 0 === pF || pF.Qq(jF)
          } else "obBlockPop" === FF ? gF.receivePop(jF) : "obPhaseParty" === FF && gF.receiveParty(jF)
        },
        onAfterRender: (FF, jF) => {
          var pF;
          null === (pF = CF) || void 0 === pF || pF.afterRender(FF), gF.afterRender(jF)
        },
        Mq: () => {
          if (0 === zF.length) return;
          const FF = WF.getPositionView(tF),
            jF = fF(FF[0], FF[2]);
          if (!jF) return;
          const [pF, HF, oF] = jF;
          if (WF.isBlockInLoadedChunk(pF, HF, oF) && 0 === WF.getBlockId(pF, HF, oF)) {
            const FF = zF.shift();
            WF.setBlockId(pF, HF, oF, FF)
          }
        },
        onPlayerAltAction: (FF, jF, pF, HF, oF, vF) => {
          ! function(FF, jF, pF, HF) {
            if (!pF || "Mesh" !== FF.getEntityType(pF)) return !1;
            const oF = LF[FF.getEntityName(pF)];
            !!oF && FF.openShop(jF, HF, oF)
          }(WF, FF, vF, !1)
        }
      }
    }
  },
  42019: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      e: () => KF,
      g: () => WF,
      i: () => zF,
      k: () => CF
    });
    var HF = pF(42028),
      oF = pF(40853);
    const vF = .35,
      WF = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      tF = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      KF = [.95, .2, .15];
    class zF {
      constructor() {
        this.groups = []
      }
      add(FF, jF, pF, oF, vF) {
        let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : HF.e;
        for (const HF of this.groups)
          if (gF(HF, oF, vF)) return HF.cells.push(FF, jF, pF), void HF.boxes.push(WF);
        this.groups.push({
          rgb: oF,
          look: vF,
          cells: [FF, jF, pF],
          boxes: [WF]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class CF {
      constructor(FF) {
        this.api = FF, this.shown = []
      }
      show(FF) {
        const jF = [];
        for (const pF of FF) {
          const FF = this.shown.findIndex((FF => {
            let {
              group: jF
            } = FF;
            return gF(jF, pF.rgb, pF.look) && iF(jF, pF)
          })); - 1 === FF ? jF.push(this.build(pF)) : (jF.push(this.shown[FF]), this.shown.splice(FF, 1))
        }
        this.dispose(), this.shown = jF
      }
      dispose() {
        for (const {
            meshes: FF
          }
          of this.shown)
          for (const jF of FF) this.api.disposeGameMesh(jF);
        this.shown = []
      }
      build(FF) {
        const {
          rgb: jF,
          look: pF,
          boxes: HF
        } = FF, WF = [jF[0] + (1 - jF[0]) * vF, jF[1] + (1 - jF[1]) * vF, jF[2] + (1 - jF[2]) * vF], tF = [this.buildMesh(FF.cells, jF, pF.alpha, ((FF, jF, oF, vF) => {
          qF(FF, jF, oF, HF[vF], pF.size, !1)
        })), this.buildMesh(FF.cells, WF, pF.alpha, ((FF, jF, oF, vF) => {
          qF(FF, jF, oF, HF[vF], pF.size, !0)
        }))];
        return pF.crossed && tF.push(this.buildMesh(FF.cells, jF, .9, ((FF, jF, HF) => {
          (0, oF.f)(FF, jF, HF, pF.size + .01, .12)
        }))), {
          group: FF,
          meshes: tF
        }
      }
      buildMesh(FF, jF, pF, HF) {
        const oF = [FF[0], FF[1], FF[2]],
          vF = [],
          WF = [];
        for (let tF = 0; tF < FF.length; tF += 3) HF(vF, WF, [FF[tF] - oF[0] + .5, FF[tF + 1] - oF[1] + .5, FF[tF + 2] - oF[2] + .5], tF / 3);
        return this.api.createGameMesh({
          positions: vF,
          indices: WF
        }, {
          rgb: [jF[0], jF[1], jF[2]],
          alpha: pF
        }, oF)
      }
    }

    function qF(FF, jF, pF, HF, vF, WF) {
      for (let tF = 0; tF < HF.length; tF += 6) {
        const KF = [0, 0, 0],
          zF = [0, 0, 0];
        for (let FF = 0; FF < 3; FF++) KF[FF] = pF[FF] + ((HF[tF + FF] + HF[tF + FF + 3]) / 2 - .5) * vF, zF[FF] = (HF[tF + FF + 3] - HF[tF + FF]) * vF;
        (0, oF.d)(FF, jF, KF, zF, WF)
      }
    }

    function gF(FF, jF, pF) {
      return FF.rgb[0] === jF[0] && FF.rgb[1] === jF[1] && FF.rgb[2] === jF[2] && FF.look === pF
    }

    function iF(FF, jF) {
      if (FF.cells.length !== jF.cells.length) return !1;
      for (let pF = 0; pF < FF.cells.length; pF++)
        if (FF.cells[pF] !== jF.cells[pF]) return !1;
      return FF.boxes.every(((FF, pF) => FF === jF.boxes[pF]))
    }
  },
  40825: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    const HF = new WeakMap;

    function oF(FF) {
      let jF = HF.get(FF);
      return jF || (jF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, HF.set(FF, jF)), jF
    }

    function vF(FF, jF) {
      const pF = oF(FF);
      pF.hidden !== jF && (pF.hidden = jF, FF.hidden = jF)
    }

    function WF(FF, jF, pF) {
      const HF = oF(FF);
      HF.x === jF && HF.y === pF || (HF.x = jF, HF.y = pF, FF.style.translate = `${jF}vw ${pF}vh`)
    }
  },
  42028: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      f: () => qF
    });
    var HF = pF(10797),
      oF = pF(10825),
      vF = pF(10849);
    const WF = [0, 0, 0, 1, 1, 1],
      tF = (0, oF.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      KF = (0, oF.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      zF = (0, oF.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      CF = [0, 1, 2, 3].map((FF => (0, oF.d)((0, oF.o)([
        [3, 2, 0, 5, 7, 3]
      ], FF))));

    function qF(FF) {
      const {
        LZ: jF,
        model: pF,
        blockModel: oF,
        meta: qF
      } = HF.i[FF];
      return void 0 !== jF ? jF : "CentreCross" === pF ? tF : null !== oF && void 0 !== oF && oF.startsWith("torch") ? qF.halfblockPlacement === vF.b.side ? CF[qF.rot - 1] : qF.halfblockPlacement === vF.b.top ? zF : KF : WF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);