export const id = 28;
export const ids = [28];
export const modules = {
  39071: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => fD,
      F: () => tD,
      G: () => cD,
      d: () => BD,
      e: () => GD,
      f: () => hD,
      h: () => rD,
      k: () => uD,
      n: () => pD,
      q: () => zD,
      t: () => jD,
      x: () => LD,
      z: () => SD
    });
    var kD = FD(66),
      sD = FD(4812),
      UD = FD(4261),
      xD = FD(22),
      dD = FD(6432);
    const uD = 8,
      pD = "InGameHeaderContainer",
      zD = "TopRightElements",
      jD = "TopRightAlerts";

    function tD(DD) {
      const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const JD = document.querySelector(`.${pD}`),
          FD = document.querySelector(`.${zD}`),
          kD = () => {
            const kD = DD.getBoundingClientRect(),
              sD = JD ? JD.getBoundingClientRect().right : 0,
              xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
              dD = kD.left < sD + uD,
              pD = kD.right > xD - uD;
            UD(dD || pD)
          };
        kD();
        const sD = new ResizeObserver(kD);
        return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
          sD.disconnect()
        }
      }), [DD, JD]), FD
    }
    const eD = `.InGameUi .${pD}`,
      yD = [eD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      hD = `.InGameUi .${zD}`,
      rD = `${hD} .${dD.d}`,
      GD = "cornerPushed",
      BD = 1e3;

    function LD(DD, JD, FD) {
      for (const kD of FD) JD.includes(kD) || DD.observe(kD);
      for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
      return FD
    }

    function SD(DD, JD) {
      return nD(DD).some((DD => qD(DD, JD)))
    }

    function fD(DD, JD) {
      return nD(DD).some((DD => {
        var FD;
        return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
      }))
    }

    function nD(DD) {
      return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
    }

    function qD(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
      return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
    }
    const ID = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
        FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const kD = new ResizeObserver((() => {
          nD()
        }));
        kD.observe(DD), JD && JD !== DD && kD.observe(JD);
        let dD = [],
          tD = null;

        function GD(DD, JD, FD) {
          pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
            top: DD,
            bottom: JD,
            belowToasts: FD
          }))
        }

        function fD(DD) {
          var FD, kD;
          const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
          return Math.ceil(DD + uD / 2) - Math.round(sD)
        }

        function nD() {
          var JD;
          const UD = DD.getBoundingClientRect(),
            xD = Math.ceil(UD.bottom),
            pD = function() {
              var DD, JD;
              const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
              tD = sD ? document.querySelector(rD) : null;
              const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
                xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
              return dD = LD(kD, dD, tD && UD && xD ? [...FD, tD, UD, xD] : FD), FD
            }(),
            zD = function(DD) {
              if (!tD) return null;
              const JD = tD.getBoundingClientRect();
              return JD.height <= 0 ? null : SD(tD, DD) ? fD(JD.bottom) : null
            }(UD),
            BD = pD.filter((DD => {
              const JD = DD.getBoundingClientRect();
              return JD.width > 0 && JD.height > 0 && UD.left < JD.right + uD && UD.right > JD.left - uD
            }));
          if (0 === BD.length && !FD) return void GD(null, xD, zD);
          const nD = pD.find((DD => DD.matches(eD)));
          GD(fD(Math.max(null !== (JD = null === nD || void 0 === nD ? void 0 : nD.getBoundingClientRect().bottom) && void 0 !== JD ? JD : 0, ...BD.map((DD => DD.getBoundingClientRect().bottom)))), xD, zD)
        }
        zD.current = nD;
        const qD = setInterval(nD, BD);
        nD(), window.addEventListener("resize", nD);
        const ID = (0, xD.j)(UD.e, nD);
        return () => {
          zD.current = null, kD.disconnect(), clearInterval(qD), window.removeEventListener("resize", nD), ID()
        }
      }), [DD, JD, FD, sD]), (0, kD.useLayoutEffect)((() => {
        var DD;
        null === (DD = zD.current) || void 0 === DD || DD.call(zD)
      }), [dD.top, dD.belowToasts]), dD
    }
  },
  66286: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => xD,
      k: () => dD,
      o: () => pD,
      r: () => jD,
      s: () => tD,
      w: () => zD
    });
    const kD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sD = [0, 1, 2, 0, 2, 3],
      UD = [4, 5];

    function xD(DD, JD, FD, kD, sD) {
      for (let xD = 0; xD < 6; xD++) UD.includes(xD) === sD && eD(DD, JD, FD, kD, xD)
    }

    function dD(DD, JD, FD, kD) {
      for (let sD = 0; sD < 6; sD++) eD(DD, JD, FD, kD, sD)
    }

    function uD(DD, JD, FD, kD, sD) {
      for (let UD = 0; UD < 3; UD++) {
        const [xD, uD] = [(UD + 1) % 3, (UD + 2) % 3];
        for (const pD of [-1, 1])
          for (const zD of [-1, 1]) {
            const jD = [FD[0], FD[1], FD[2]];
            jD[xD] += pD * kD[xD] / 2, jD[uD] += zD * kD[uD] / 2;
            const tD = [sD, sD, sD];
            tD[UD] = kD[UD] + sD, dD(DD, JD, jD, tD)
          }
      }
    }

    function pD(DD, JD, FD, UD, xD) {
      for (let dD = 0; dD < 6; dD++)
        for (const uD of [0, 1]) {
          const [pD, zD, jD] = [uD + 2, uD + 1, (uD + 3) % 4], tD = DD.length / 3;
          for (const [JD, sD] of [
              [uD, zD],
              [pD, zD],
              [pD, jD],
              [uD, jD]
            ])
            for (let uD = 0; uD < 3; uD++) {
              const pD = kD[3 * (4 * dD + JD) + uD],
                zD = kD[3 * (4 * dD + sD) + uD];
              DD.push((pD + (zD - pD) * xD) * UD / 2 + FD[uD])
            }
          for (const DD of sD) JD.push(tD + DD)
        }
    }

    function zD(DD, JD, FD) {
      const kD = [JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2]],
        sD = [(DD[0] + JD[0]) / 2, (DD[1] + JD[1]) / 2, (DD[2] + JD[2]) / 2],
        UD = [];
      for (let xD = 0; xD < 3; xD++) {
        const dD = (xD + 1) % 3,
          uD = (xD + 2) % 3;
        for (const pD of [DD[dD], JD[dD]])
          for (const zD of [DD[uD], JD[uD]]) {
            const DD = [0, 0, 0],
              JD = [FD, FD, FD];
            DD[xD] = sD[xD], JD[xD] = kD[xD] + FD, DD[dD] = pD, DD[uD] = zD, UD.push([DD, JD])
          }
      }
      return UD
    }

    function jD(DD, JD, FD) {
      const kD = JD[0][0],
        sD = [],
        UD = [];
      for (const [xD, uD] of JD) dD(sD, UD, [xD[0] - kD[0], xD[1] - kD[1], xD[2] - kD[2]], uD);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function tD(DD, JD, FD, kD) {
      const sD = [],
        UD = [];
      for (const [xD, uD, pD, zD, jD, tD] of JD) dD(sD, UD, [zD + .5, jD + .5, tD + .5], [xD, uD, pD]);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function eD(DD, JD, FD, UD, xD) {
      let [dD, uD, pD] = FD, [zD, jD, tD] = UD;
      const eD = DD.length / 3;
      for (let sD = 4 * xD; sD < 4 * xD + 4; sD++) DD.push(kD[3 * sD] * zD / 2 + dD, kD[3 * sD + 1] * jD / 2 + uD, kD[3 * sD + 2] * tD / 2 + pD);
      for (const kD of sD) JD.push(eD + kD)
    }
  },
  66822: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => ED
    });
    var kD = FD(66),
      sD = FD(4181),
      UD = FD(66824);
    const xD = [1, .62, .05],
      dD = [.35, .45, .55, .65, .55, .45].map((DD => ({
        size: .85,
        alpha: DD,
        crossed: !1
      })));
    class uD {
      constructor(DD) {
        this.api = DD, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new UD.k(DD)
      }
      mj(DD) {
        this.cells = DD, this.shown = "", 0 === DD.length && this.meshes.dispose()
      }
      afterRender(DD) {
        if (0 === this.cells.length) return;
        this.pulseMs += DD;
        const JD = dD[Math.floor(this.pulseMs / 160) % dD.length],
          FD = new UD.i,
          kD = [];
        for (let UD = 0; UD < this.cells.length; UD += 3) {
          const [DD, sD, dD] = [this.cells[UD], this.cells[UD + 1], this.cells[UD + 2]];
          this.api.isBlockInLoadedChunk(DD, sD, dD) && 0 === this.api.getBlockId(DD, sD, dD) && (FD.add(DD, sD, dD, xD, JD), kD.push(DD, sD, dD))
        }
        const sD = `${dD.indexOf(JD)}|${kD.join(",")}`;
        sD !== this.shown && (this.shown = sD, this.meshes.show(FD.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var pD = FD(22),
      zD = FD(66439);
    const jD = "obQuestCardChanged",
      tD = "obBlockPop",
      eD = "obPhaseParty";
    class yD {
      constructor(DD) {
        this.getOneBlockPos = DD, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(DD) {
        null === this.holdTimeout ? (this.card = DD, pD.h.zj(jD, DD, !0), "task" === DD[0] && DD[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const DD = this.pending;
          this.pending = null, null !== DD && this.receiveCard(DD)
        }), 1e3))) : this.pending = DD
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(DD) {
        pD.h.zj(tD, DD, !0)
      }
      receiveParty(DD) {
        pD.h.zj(eD, DD, !0)
      }
      setPointer(DD) {
        this.pointer = DD
      }
      afterRender(DD) {
        const JD = this.pointer;
        if (null === JD) return;
        const FD = this.getOneBlockPos(),
          kD = null === FD ? null : DD.projectWorldPosToViewport([FD[0] + .5, FD[1] + 1.9, FD[2] + .5]),
          sD = null !== kD && kD.x >= 0 && kD.x <= 100 && kD.y >= 0 && kD.y <= 100;
        (0, zD.g)(JD, !sD), sD && (0, zD.c)(JD, Math.round(100 * kD.x) / 100, Math.round(100 * kD.y) / 100)
      }
    }
    var hD = FD(2822),
      rD = FD(1855),
      GD = FD(1447),
      BD = FD(1349);
    let LD = 1;

    function SD() {
      const [DD, JD] = (0, kD.useState)([]), [FD, sD] = (0, kD.useState)(null);
      return (0, rD.f)(tD, (() => {
        const DD = {
          id: LD++,
          driftRem: 6 * (Math.random() - .5)
        };
        JD((JD => [...JD.slice(-4), DD])), setTimeout((() => {
          JD((JD => JD.filter((JD => JD.id !== DD.id))))
        }), 900)
      })), (0, rD.f)(eD, (DD => {
        sD({
          id: LD++,
          wire: DD
        })
      })), (0, BD.jsxs)(BD.Fragment, {
        children: [(0, BD.jsx)("div", {
          className: "OBBlockPops",
          children: DD.map((DD => (0, BD.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${DD.driftRem}rem`
            },
            children: (0, BD.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, DD.id)))
        }), null !== FD && (0, BD.jsx)(nD, {
          wire: FD.wire,
          onDone: () => {
            sD((DD => (null === DD || void 0 === DD ? void 0 : DD.id) === FD.id ? null : DD))
          }
        }, FD.id)]
      })
    }
    const fD = {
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

    function nD(DD) {
      let {
        wire: JD,
        onDone: FD
      } = DD;
      const {
        t: sD
      } = (0, GD.I)(), [UD, xD, dD, uD] = JD, pD = Object.hasOwn(fD, UD) ? sD(fD[UD]) : UD, zD = (0, kD.useRef)(FD);
      return zD.current = FD, (0, kD.useEffect)((() => {
        const DD = setTimeout((() => {
          zD.current()
        }), 5200);
        return () => {
          clearTimeout(DD)
        }
      }), []), (0, BD.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, BD.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((DD, JD) => (0, BD.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * JD % 100 + "%",
              "--ob-confetti-delay": JD % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (JD % 2 === 0 ? 1 : -1)
            }
          }, JD)))
        }), (0, BD.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": xD
          },
          children: [(0, BD.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: sD("oneblockGame:obPartyUnlocked", {
              phase: pD
            })
          }), dD.length > 0 && (0, BD.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, BD.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: sD("oneblockGame:obPartyNewBlocks")
            }), dD.map((DD => (0, BD.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, BD.jsx)(hD.c, {
                itemName: DD,
                amount: 1
              })
            }, DD)))]
          }), uD && (0, BD.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, BD.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, BD.jsx)(hD.c, {
                itemName: "Chest",
                amount: 1
              })
            }), sD("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var qD = FD(1319),
      ID = FD.n(qD),
      cD = FD(39071);
    const CD = {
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

    function ZD(DD) {
      let {
        hud: JD
      } = DD;
      const FD = (0, rD.i)(jD, JD.getCard());
      if ("none" === FD[0] || void 0 === CD[FD[1]]) return null;
      const [, kD, sD, UD, xD, dD, uD, pD, zD, tD] = FD;
      return (0, BD.jsxs)(BD.Fragment, {
        children: [(0, BD.jsx)(VD, {
          task: CD[kD],
          progress: sD,
          goal: UD,
          completed: xD,
          mineFirst: dD,
          pickBlockKey: tD,
          plains: "reach_plains" === kD ? null : {
            blocksMined: uD,
            plainsAt: pD
          },
          touch: zD
        }, kD), "mine_1" === kD && 0 === sD && !xD && (0, BD.jsx)(TD, {
          hud: JD
        })]
      })
    }

    function VD(DD) {
      let {
        task: JD,
        progress: FD,
        goal: sD,
        completed: UD,
        mineFirst: xD,
        pickBlockKey: dD,
        plains: uD,
        touch: pD
      } = DD;
      const {
        t: zD
      } = (0, GD.I)(), [jD, tD] = (0, kD.useState)(null), eD = (0, cD.F)(jD);
      let yD = zD(pD && JD.touchKey ? JD.touchKey : JD.key);
      return null !== dD ? yD = zD("oneblockGame:obPickABlock", {
        key: dD
      }) : xD > 0 && (yD = zD("oneblockGame:obMineFirst", {
        count: xD
      })), (0, BD.jsx)("div", {
        className: ID()("OBQuestCardContainer", {
          Below: eD
        }),
        children: (0, BD.jsxs)("div", {
          ref: tD,
          className: ID()("OBQuestCard", {
            Completed: UD,
            Short: xD > 0 || null !== dD
          }),
          role: "status",
          children: [(0, BD.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, BD.jsx)(hD.c, {
              itemName: JD.icon,
              amount: 1
            }), UD && (0, BD.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, BD.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, BD.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: yD
            }), sD > 1 && (0, BD.jsx)(bD, {
              className: "OBQuestCardTaskBar",
              progress: FD,
              goal: sD
            }), null !== uD && uD.blocksMined < uD.plainsAt && (0, BD.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, BD.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: zD("oneblockGame:obCardPlainsIn", {
                  count: uD.plainsAt - uD.blocksMined
                })
              }), (0, BD.jsx)(bD, {
                className: "OBQuestCardPlainsBar",
                progress: uD.blocksMined,
                goal: uD.plainsAt,
                hideCount: !0
              })]
            })]
          }), UD && (0, BD.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function bD(DD) {
      let {
        className: JD,
        progress: FD,
        goal: kD,
        hideCount: sD = !1
      } = DD;
      const UD = Math.min(FD, kD);
      return (0, BD.jsxs)("div", {
        className: ID()("OBQuestCardBar", JD),
        children: [(0, BD.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": kD,
          "aria-valuenow": UD,
          children: (0, BD.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${kD>0?UD/kD:0})`
            }
          })
        }), !sD && (0, BD.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [UD, "/", kD]
        })]
      })
    }

    function TD(DD) {
      let {
        hud: JD
      } = DD;
      return (0, BD.jsx)("div", {
        ref: DD => {
          JD.setPointer(DD)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, BD.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const iD = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const mD = 6400;

    function KD(DD, JD) {
      const FD = Math.ceil((DD - 3200) / mD);
      if (FD !== Math.ceil((JD - 3200) / mD) || FD <= 0) return null;
      const kD = FD * mD + 6;
      return [kD, 10, kD]
    }
    const ED = function(DD, JD, FD, UD) {
      let xD, {
          localPlayerId: dD
        } = UD,
        pD = [],
        zD = null,
        jD = null;
      const tD = new yD((() => {
        const DD = xD.getPositionView(dD);
        return null === DD ? null : KD(DD[0], DD[2])
      }));
      return {
        onCreate: DD => {
          xD = DD, zD = new uD(xD), jD = (0, sD.M)((0, kD.createElement)(kD.Fragment, null, (0, kD.createElement)(ZD, {
            hud: tD
          }), (0, kD.createElement)(SD)))
        },
        onClose: () => {
          var DD, JD;
          null === (DD = jD) || void 0 === DD || DD(), tD.dispose(), null === (JD = zD) || void 0 === JD || JD.dispose(), zD = null
        },
        onReceivedMessageFromServer: (DD, JD) => {
          if ("oneBlockNextBlocks" === DD) pD = JD.blocks.map((DD => xD.blockNameToBlockId(DD)));
          else if ("obQuestCard" === DD) tD.receiveCard(JD);
          else if ("obGhostLedge" === DD) {
            var FD;
            null === (FD = zD) || void 0 === FD || FD.mj(JD)
          } else "obBlockPop" === DD ? tD.receivePop(JD) : "obPhaseParty" === DD && tD.receiveParty(JD)
        },
        onAfterRender: (DD, JD) => {
          var FD;
          null === (FD = zD) || void 0 === FD || FD.afterRender(DD), tD.afterRender(JD)
        },
        Yj: () => {
          if (0 === pD.length) return;
          const DD = xD.getPositionView(dD),
            JD = KD(DD[0], DD[2]);
          if (!JD) return;
          const [FD, kD, sD] = JD;
          if (xD.isBlockInLoadedChunk(FD, kD, sD) && 0 === xD.getBlockId(FD, kD, sD)) {
            const DD = pD.shift();
            xD.setBlockId(FD, kD, sD, DD)
          }
        },
        onPlayerAltAction: (DD, JD, FD, kD, sD, UD) => {
          ! function(DD, JD, FD, kD) {
            if (!FD || "Mesh" !== DD.getEntityType(FD)) return !1;
            const sD = iD[DD.getEntityName(FD)];
            !!sD && DD.openShop(JD, kD, sD)
          }(xD, DD, UD, !1)
        }
      }
    }
  },
  66824: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      g: () => uD,
      h: () => xD,
      i: () => pD,
      k: () => zD
    });
    var kD = FD(66833),
      sD = FD(66286);
    const UD = .35,
      xD = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      dD = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      uD = [.95, .2, .15];
    class pD {
      constructor() {
        this.groups = []
      }
      add(DD, JD, FD, sD, UD) {
        let xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kD.d;
        for (const kD of this.groups)
          if (tD(kD, sD, UD)) return kD.cells.push(DD, JD, FD), void kD.boxes.push(xD);
        this.groups.push({
          rgb: sD,
          look: UD,
          cells: [DD, JD, FD],
          boxes: [xD]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class zD {
      constructor(DD) {
        this.api = DD, this.shown = []
      }
      show(DD) {
        const JD = [];
        for (const FD of DD) {
          const DD = this.shown.findIndex((DD => {
            let {
              group: JD
            } = DD;
            return tD(JD, FD.rgb, FD.look) && eD(JD, FD)
          })); - 1 === DD ? JD.push(this.build(FD)) : (JD.push(this.shown[DD]), this.shown.splice(DD, 1))
        }
        this.dispose(), this.shown = JD
      }
      dispose() {
        for (const {
            meshes: DD
          }
          of this.shown)
          for (const JD of DD) this.api.disposeGameMesh(JD);
        this.shown = []
      }
      build(DD) {
        const {
          rgb: JD,
          look: FD,
          boxes: kD
        } = DD, xD = [JD[0] + (1 - JD[0]) * UD, JD[1] + (1 - JD[1]) * UD, JD[2] + (1 - JD[2]) * UD], dD = [this.buildMesh(DD.cells, JD, FD.alpha, ((DD, JD, sD, UD) => {
          jD(DD, JD, sD, kD[UD], FD.size, !1)
        })), this.buildMesh(DD.cells, xD, FD.alpha, ((DD, JD, sD, UD) => {
          jD(DD, JD, sD, kD[UD], FD.size, !0)
        }))];
        return FD.crossed && dD.push(this.buildMesh(DD.cells, JD, .9, ((DD, JD, kD) => {
          (0, sD.o)(DD, JD, kD, FD.size + .01, .12)
        }))), {
          group: DD,
          meshes: dD
        }
      }
      buildMesh(DD, JD, FD, kD) {
        const sD = [DD[0], DD[1], DD[2]],
          UD = [],
          xD = [];
        for (let dD = 0; dD < DD.length; dD += 3) kD(UD, xD, [DD[dD] - sD[0] + .5, DD[dD + 1] - sD[1] + .5, DD[dD + 2] - sD[2] + .5], dD / 3);
        return this.api.createGameMesh({
          positions: UD,
          indices: xD
        }, {
          rgb: [JD[0], JD[1], JD[2]],
          alpha: FD
        }, sD)
      }
    }

    function jD(DD, JD, FD, kD, UD, xD) {
      for (let dD = 0; dD < kD.length; dD += 6) {
        const uD = [0, 0, 0],
          pD = [0, 0, 0];
        for (let DD = 0; DD < 3; DD++) uD[DD] = FD[DD] + ((kD[dD + DD] + kD[dD + DD + 3]) / 2 - .5) * UD, pD[DD] = (kD[dD + DD + 3] - kD[dD + DD]) * UD;
        (0, sD.h)(DD, JD, uD, pD, xD)
      }
    }

    function tD(DD, JD, FD) {
      return DD.rgb[0] === JD[0] && DD.rgb[1] === JD[1] && DD.rgb[2] === JD[2] && DD.look === FD
    }

    function eD(DD, JD) {
      if (DD.cells.length !== JD.cells.length) return !1;
      for (let FD = 0; FD < DD.cells.length; FD++)
        if (DD.cells[FD] !== JD.cells[FD]) return !1;
      return DD.boxes.every(((DD, FD) => DD === JD.boxes[FD]))
    }
  },
  66439: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD
    });
    const kD = new WeakMap;

    function sD(DD) {
      let JD = kD.get(DD);
      return JD || (JD = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, kD.set(DD, JD)), JD
    }

    function UD(DD, JD) {
      const FD = sD(DD);
      FD.hidden !== JD && (FD.hidden = JD, DD.hidden = JD)
    }

    function xD(DD, JD, FD) {
      const kD = sD(DD);
      kD.x === JD && kD.y === FD || (kD.x = JD, kD.y = FD, DD.style.translate = `${JD}vw ${FD}vh`)
    }
  },
  66833: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => jD
    });
    var kD = FD(12684),
      sD = FD(12720),
      UD = FD(12728);
    const xD = [0, 0, 0, 1, 1, 1],
      dD = (0, sD.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      uD = (0, sD.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      pD = (0, sD.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      zD = [0, 1, 2, 3].map((DD => (0, sD.e)((0, sD.n)([
        [3, 2, 0, 5, 7, 3]
      ], DD))));

    function jD(DD) {
      const {
        Cr: JD,
        model: FD,
        blockModel: sD,
        meta: jD
      } = kD.h[DD];
      return void 0 !== JD ? JD : "CentreCross" === FD ? dD : null !== sD && void 0 !== sD && sD.startsWith("torch") ? jD.halfblockPlacement === UD.c.side ? zD[jD.rot - 1] : jD.halfblockPlacement === UD.c.top ? pD : uD : xD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);