export const id = 28;
export const ids = [28];
export const modules = {
  42487: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => HU,
      E: () => DU,
      G: () => AU,
      K: () => cU,
      e: () => fU,
      g: () => zU,
      i: () => WU,
      k: () => aU,
      o: () => TU,
      s: () => wU,
      t: () => qU,
      x: () => uU,
      y: () => tU
    });
    var nU = eU(70),
      FU = eU(5099),
      OU = eU(4478),
      pU = eU(22),
      KU = eU(6800);
    const TU = 8,
      wU = "InGameHeaderContainer",
      qU = "TopRightElements",
      uU = "TopRightAlerts";

    function AU(UU) {
      const [jU] = (0, FU.e)(), [eU, OU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const jU = document.querySelector(`.${wU}`),
          eU = document.querySelector(`.${qU}`),
          nU = () => {
            const nU = UU.getBoundingClientRect(),
              FU = jU ? jU.getBoundingClientRect().right : 0,
              pU = eU ? eU.getBoundingClientRect().left : window.innerWidth,
              KU = nU.left < FU + TU,
              wU = nU.right > pU - TU;
            OU(KU || wU)
          };
        nU();
        const FU = new ResizeObserver(nU);
        return FU.observe(UU), jU && FU.observe(jU), eU && FU.observe(eU), () => {
          FU.disconnect()
        }
      }), [UU, jU]), eU
    }
    const lU = `.InGameUi .${wU}`,
      JU = [lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = `.InGameUi .${qU}`,
      aU = `${WU} .${KU.c}`,
      zU = "cornerPushed",
      fU = 1e3;

    function tU(UU, jU, eU) {
      for (const nU of eU) jU.includes(nU) || UU.observe(nU);
      for (const nU of jU) eU.includes(nU) || UU.unobserve(nU);
      return eU
    }

    function HU(UU, jU) {
      return RU(UU).some((UU => LU(UU, jU)))
    }

    function DU(UU, jU) {
      return RU(UU).some((UU => {
        var eU;
        return UU.getBoundingClientRect().bottom > jU.top && 0 !== (null === (eU = UU.closest(`.${KU.g}-exit`)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().height) && LU(UU, jU)
      }))
    }

    function RU(UU) {
      return Array.from(UU.querySelectorAll(`:scope > .${KU.g} .NotificationToast`))
    }

    function LU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = new DOMMatrixReadOnly(getComputedStyle(UU).transform).m41;
      return eU.width > 0 && jU.left < eU.right - nU + TU && jU.right > eU.left - nU - TU
    }
    const SU = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KU, wU] = (0, nU.useState)(SU), qU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const nU = new ResizeObserver((() => {
          RU()
        }));
        nU.observe(UU), jU && jU !== UU && nU.observe(jU);
        let KU = [],
          AU = null;

        function zU(UU, jU, eU) {
          wU((nU => nU.top === UU && nU.bottom === jU && nU.belowToasts === eU ? nU : {
            top: UU,
            bottom: jU,
            belowToasts: eU
          }))
        }

        function DU(UU) {
          var eU, nU;
          const FU = null !== (eU = null === jU || void 0 === jU || null === (nU = jU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : 0;
          return Math.ceil(UU + TU / 2) - Math.round(FU)
        }

        function RU() {
          var jU;
          const OU = UU.getBoundingClientRect(),
            pU = Math.ceil(OU.bottom),
            wU = function() {
              var UU, jU;
              const eU = JU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              AU = FU ? document.querySelector(aU) : null;
              const OU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(WU),
                pU = null === (jU = AU) || void 0 === jU ? void 0 : jU.closest(`.${uU}`);
              return KU = tU(nU, KU, AU && OU && pU ? [...eU, AU, OU, pU] : eU), eU
            }(),
            qU = function(UU) {
              if (!AU) return null;
              const jU = AU.getBoundingClientRect();
              return jU.height <= 0 ? null : HU(AU, UU) ? DU(jU.bottom) : null
            }(OU),
            fU = wU.filter((UU => {
              const jU = UU.getBoundingClientRect();
              return jU.width > 0 && jU.height > 0 && OU.left < jU.right + TU && OU.right > jU.left - TU
            }));
          if (0 === fU.length && !eU) return void zU(null, pU, qU);
          const RU = wU.find((UU => UU.matches(lU)));
          zU(DU(Math.max(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.getBoundingClientRect().bottom) && void 0 !== jU ? jU : 0, ...fU.map((UU => UU.getBoundingClientRect().bottom)))), pU, qU)
        }
        qU.current = RU;
        const LU = setInterval(RU, fU);
        RU(), window.addEventListener("resize", RU);
        const SU = (0, pU.q)(OU.g, RU);
        return () => {
          qU.current = null, nU.disconnect(), clearInterval(LU), window.removeEventListener("resize", RU), SU()
        }
      }), [UU, jU, eU, FU]), (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.call(qU)
      }), [KU.top, KU.belowToasts]), KU
    }
  },
  66388: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      e: () => pU,
      h: () => KU,
      i: () => wU,
      k: () => uU,
      l: () => AU,
      n: () => qU
    });
    const nU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      FU = [0, 1, 2, 0, 2, 3],
      OU = [4, 5];

    function pU(UU, jU, eU, nU, FU) {
      for (let pU = 0; pU < 6; pU++) OU.includes(pU) === FU && lU(UU, jU, eU, nU, pU)
    }

    function KU(UU, jU, eU, nU) {
      for (let FU = 0; FU < 6; FU++) lU(UU, jU, eU, nU, FU)
    }

    function TU(UU, jU, eU, nU, FU) {
      for (let OU = 0; OU < 3; OU++) {
        const [pU, TU] = [(OU + 1) % 3, (OU + 2) % 3];
        for (const wU of [-1, 1])
          for (const qU of [-1, 1]) {
            const uU = [eU[0], eU[1], eU[2]];
            uU[pU] += wU * nU[pU] / 2, uU[TU] += qU * nU[TU] / 2;
            const AU = [FU, FU, FU];
            AU[OU] = nU[OU] + FU, KU(UU, jU, uU, AU)
          }
      }
    }

    function wU(UU, jU, eU, OU, pU) {
      for (let KU = 0; KU < 6; KU++)
        for (const TU of [0, 1]) {
          const [wU, qU, uU] = [TU + 2, TU + 1, (TU + 3) % 4], AU = UU.length / 3;
          for (const [jU, FU] of [
              [TU, qU],
              [wU, qU],
              [wU, uU],
              [TU, uU]
            ])
            for (let TU = 0; TU < 3; TU++) {
              const wU = nU[3 * (4 * KU + jU) + TU],
                qU = nU[3 * (4 * KU + FU) + TU];
              UU.push((wU + (qU - wU) * pU) * OU / 2 + eU[TU])
            }
          for (const UU of FU) jU.push(AU + UU)
        }
    }

    function qU(UU, jU, eU) {
      const nU = [jU[0] - UU[0], jU[1] - UU[1], jU[2] - UU[2]],
        FU = [(UU[0] + jU[0]) / 2, (UU[1] + jU[1]) / 2, (UU[2] + jU[2]) / 2],
        OU = [];
      for (let pU = 0; pU < 3; pU++) {
        const KU = (pU + 1) % 3,
          TU = (pU + 2) % 3;
        for (const wU of [UU[KU], jU[KU]])
          for (const qU of [UU[TU], jU[TU]]) {
            const UU = [0, 0, 0],
              jU = [eU, eU, eU];
            UU[pU] = FU[pU], jU[pU] = nU[pU] + eU, UU[KU] = wU, UU[TU] = qU, OU.push([UU, jU])
          }
      }
      return OU
    }

    function uU(UU, jU, eU) {
      const nU = jU[0][0],
        FU = [],
        OU = [];
      for (const [pU, TU] of jU) KU(FU, OU, [pU[0] - nU[0], pU[1] - nU[1], pU[2] - nU[2]], TU);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function AU(UU, jU, eU, nU) {
      const FU = [],
        OU = [];
      for (const [pU, TU, wU, qU, uU, AU] of jU) KU(FU, OU, [qU + .5, uU + .5, AU + .5], [pU, TU, wU]);
      return UU.createGameMesh({
        positions: FU,
        indices: OU
      }, eU, nU)
    }

    function lU(UU, jU, eU, OU, pU) {
      let [KU, TU, wU] = eU, [qU, uU, AU] = OU;
      const lU = UU.length / 3;
      for (let FU = 4 * pU; FU < 4 * pU + 4; FU++) UU.push(nU[3 * FU] * qU / 2 + KU, nU[3 * FU + 1] * uU / 2 + TU, nU[3 * FU + 2] * AU / 2 + wU);
      for (const nU of FU) jU.push(lU + nU)
    }
  },
  66957: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => IU
    });
    var nU = eU(70),
      FU = eU(4375),
      OU = eU(66960);
    const pU = [1, .62, .05],
      KU = [.35, .45, .55, .65, .55, .45].map((UU => ({
        size: .85,
        alpha: UU,
        crossed: !1
      })));
    class TU {
      constructor(UU) {
        this.api = UU, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new OU.q(UU)
      }
      Gu(UU) {
        this.cells = UU, this.shown = "", 0 === UU.length && this.meshes.dispose()
      }
      afterRender(UU) {
        if (0 === this.cells.length) return;
        this.pulseMs += UU;
        const jU = KU[Math.floor(this.pulseMs / 160) % KU.length],
          eU = new OU.m,
          nU = [];
        for (let OU = 0; OU < this.cells.length; OU += 3) {
          const [UU, FU, KU] = [this.cells[OU], this.cells[OU + 1], this.cells[OU + 2]];
          this.api.isBlockInLoadedChunk(UU, FU, KU) && 0 === this.api.getBlockId(UU, FU, KU) && (eU.add(UU, FU, KU, pU, jU), nU.push(UU, FU, KU))
        }
        const FU = `${KU.indexOf(jU)}|${nU.join(",")}`;
        FU !== this.shown && (this.shown = FU, this.meshes.show(eU.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var wU = eU(22),
      qU = eU(66576);
    const uU = "obQuestCardChanged",
      AU = "obBlockPop",
      lU = "obPhaseParty";
    class JU {
      constructor(UU) {
        this.getOneBlockPos = UU, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(UU) {
        null === this.holdTimeout ? (this.card = UU, wU.m.Au(uU, UU, !0), "task" === UU[0] && UU[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const UU = this.pending;
          this.pending = null, null !== UU && this.receiveCard(UU)
        }), 1e3))) : this.pending = UU
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(UU) {
        wU.m.Au(AU, UU, !0)
      }
      receiveParty(UU) {
        wU.m.Au(lU, UU, !0)
      }
      setPointer(UU) {
        this.pointer = UU
      }
      afterRender(UU) {
        const jU = this.pointer;
        if (null === jU) return;
        const eU = this.getOneBlockPos(),
          nU = null === eU ? null : UU.projectWorldPosToViewport([eU[0] + .5, eU[1] + 1.9, eU[2] + .5]),
          FU = null !== nU && nU.x >= 0 && nU.x <= 100 && nU.y >= 0 && nU.y <= 100;
        (0, qU.h)(jU, !FU), FU && (0, qU.d)(jU, Math.round(100 * nU.x) / 100, Math.round(100 * nU.y) / 100)
      }
    }
    var WU = eU(2841),
      aU = eU(1970),
      zU = eU(1527),
      fU = eU(1435);
    let tU = 1;

    function HU() {
      const [UU, jU] = (0, nU.useState)([]), [eU, FU] = (0, nU.useState)(null);
      return (0, aU.f)(AU, (() => {
        const UU = {
          id: tU++,
          driftRem: 6 * (Math.random() - .5)
        };
        jU((jU => [...jU.slice(-4), UU])), setTimeout((() => {
          jU((jU => jU.filter((jU => jU.id !== UU.id))))
        }), 900)
      })), (0, aU.f)(lU, (UU => {
        FU({
          id: tU++,
          wire: UU
        })
      })), (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)("div", {
          className: "OBBlockPops",
          children: UU.map((UU => (0, fU.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${UU.driftRem}rem`
            },
            children: (0, fU.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, UU.id)))
        }), null !== eU && (0, fU.jsx)(RU, {
          wire: eU.wire,
          onDone: () => {
            FU((UU => (null === UU || void 0 === UU ? void 0 : UU.id) === eU.id ? null : UU))
          }
        }, eU.id)]
      })
    }
    const DU = {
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

    function RU(UU) {
      let {
        wire: jU,
        onDone: eU
      } = UU;
      const {
        t: FU
      } = (0, zU.P)(), [OU, pU, KU, TU] = jU, wU = Object.hasOwn(DU, OU) ? FU(DU[OU]) : OU, qU = (0, nU.useRef)(eU);
      return qU.current = eU, (0, nU.useEffect)((() => {
        const UU = setTimeout((() => {
          qU.current()
        }), 5200);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, fU.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, fU.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((UU, jU) => (0, fU.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * jU % 100 + "%",
              "--ob-confetti-delay": jU % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (jU % 2 === 0 ? 1 : -1)
            }
          }, jU)))
        }), (0, fU.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": pU
          },
          children: [(0, fU.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: FU("oneblockGame:obPartyUnlocked", {
              phase: wU
            })
          }), KU.length > 0 && (0, fU.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, fU.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: FU("oneblockGame:obPartyNewBlocks")
            }), KU.map((UU => (0, fU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, fU.jsx)(WU.c, {
                itemName: UU,
                amount: 1
              })
            }, UU)))]
          }), TU && (0, fU.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, fU.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, fU.jsx)(WU.c, {
                itemName: "Chest",
                amount: 1
              })
            }), FU("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var LU = eU(1406),
      SU = eU.n(LU),
      cU = eU(42487);
    const NU = {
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

    function XU(UU) {
      let {
        hud: jU
      } = UU;
      const eU = (0, aU.i)(uU, jU.getCard());
      if ("none" === eU[0] || void 0 === NU[eU[1]]) return null;
      const [, nU, FU, OU, pU, KU, TU, wU, qU, AU] = eU;
      return (0, fU.jsxs)(fU.Fragment, {
        children: [(0, fU.jsx)(oU, {
          task: NU[nU],
          progress: FU,
          goal: OU,
          completed: pU,
          mineFirst: KU,
          pickBlockKey: AU,
          plains: "reach_plains" === nU ? null : {
            blocksMined: TU,
            plainsAt: wU
          },
          touch: qU
        }, nU), "mine_1" === nU && 0 === FU && !pU && (0, fU.jsx)(BU, {
          hud: jU
        })]
      })
    }

    function oU(UU) {
      let {
        task: jU,
        progress: eU,
        goal: FU,
        completed: OU,
        mineFirst: pU,
        pickBlockKey: KU,
        plains: TU,
        touch: wU
      } = UU;
      const {
        t: qU
      } = (0, zU.P)(), [uU, AU] = (0, nU.useState)(null), lU = (0, cU.G)(uU);
      let JU = qU(wU && jU.touchKey ? jU.touchKey : jU.key);
      return null !== KU ? JU = qU("oneblockGame:obPickABlock", {
        key: KU
      }) : pU > 0 && (JU = qU("oneblockGame:obMineFirst", {
        count: pU
      })), (0, fU.jsx)("div", {
        className: SU()("OBQuestCardContainer", {
          Below: lU
        }),
        children: (0, fU.jsxs)("div", {
          ref: AU,
          className: SU()("OBQuestCard", {
            Completed: OU,
            Short: pU > 0 || null !== KU
          }),
          role: "status",
          children: [(0, fU.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, fU.jsx)(WU.c, {
              itemName: jU.icon,
              amount: 1
            }), OU && (0, fU.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, fU.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, fU.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: JU
            }), FU > 1 && (0, fU.jsx)(EU, {
              className: "OBQuestCardTaskBar",
              progress: eU,
              goal: FU
            }), null !== TU && TU.blocksMined < TU.plainsAt && (0, fU.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, fU.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: qU("oneblockGame:obCardPlainsIn", {
                  count: TU.plainsAt - TU.blocksMined
                })
              }), (0, fU.jsx)(EU, {
                className: "OBQuestCardPlainsBar",
                progress: TU.blocksMined,
                goal: TU.plainsAt,
                hideCount: !0
              })]
            })]
          }), OU && (0, fU.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function EU(UU) {
      let {
        className: jU,
        progress: eU,
        goal: nU,
        hideCount: FU = !1
      } = UU;
      const OU = Math.min(eU, nU);
      return (0, fU.jsxs)("div", {
        className: SU()("OBQuestCardBar", jU),
        children: [(0, fU.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": nU,
          "aria-valuenow": OU,
          children: (0, fU.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${nU>0?OU/nU:0})`
            }
          })
        }), !FU && (0, fU.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [OU, "/", nU]
        })]
      })
    }

    function BU(UU) {
      let {
        hud: jU
      } = UU;
      return (0, fU.jsx)("div", {
        ref: UU => {
          jU.setPointer(UU)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, fU.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const ZU = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const rU = 6400;

    function YU(UU, jU) {
      const eU = Math.ceil((UU - 3200) / rU);
      if (eU !== Math.ceil((jU - 3200) / rU) || eU <= 0) return null;
      const nU = eU * rU + 6;
      return [nU, 10, nU]
    }
    const IU = function(UU, jU, eU, OU) {
      let pU, {
          localPlayerId: KU
        } = OU,
        wU = [],
        qU = null,
        uU = null;
      const AU = new JU((() => {
        const UU = pU.getPositionView(KU);
        return null === UU ? null : YU(UU[0], UU[2])
      }));
      return {
        onCreate: UU => {
          pU = UU, qU = new TU(pU), uU = (0, FU.K)((0, nU.createElement)(nU.Fragment, null, (0, nU.createElement)(XU, {
            hud: AU
          }), (0, nU.createElement)(HU)))
        },
        onClose: () => {
          var UU, jU;
          null === (UU = uU) || void 0 === UU || UU(), AU.dispose(), null === (jU = qU) || void 0 === jU || jU.dispose(), qU = null
        },
        onReceivedMessageFromServer: (UU, jU) => {
          if ("oneBlockNextBlocks" === UU) wU = jU.blocks.map((UU => pU.blockNameToBlockId(UU)));
          else if ("obQuestCard" === UU) AU.receiveCard(jU);
          else if ("obGhostLedge" === UU) {
            var eU;
            null === (eU = qU) || void 0 === eU || eU.Gu(jU)
          } else "obBlockPop" === UU ? AU.receivePop(jU) : "obPhaseParty" === UU && AU.receiveParty(jU)
        },
        onAfterRender: (UU, jU) => {
          var eU;
          null === (eU = qU) || void 0 === eU || eU.afterRender(UU), AU.afterRender(jU)
        },
        yu: () => {
          if (0 === wU.length) return;
          const UU = pU.getPositionView(KU),
            jU = YU(UU[0], UU[2]);
          if (!jU) return;
          const [eU, nU, FU] = jU;
          if (pU.isBlockInLoadedChunk(eU, nU, FU) && 0 === pU.getBlockId(eU, nU, FU)) {
            const UU = wU.shift();
            pU.setBlockId(eU, nU, FU, UU)
          }
        },
        onPlayerAltAction: (UU, jU, eU, nU, FU, OU) => {
          ! function(UU, jU, eU, nU) {
            if (!eU || "Mesh" !== UU.getEntityType(eU)) return !1;
            const FU = ZU[UU.getEntityName(eU)];
            !!FU && UU.openShop(jU, nU, FU)
          }(pU, UU, OU, !1)
        }
      }
    }
  },
  66960: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => TU,
      i: () => pU,
      m: () => wU,
      q: () => qU
    });
    var nU = eU(66968),
      FU = eU(66388);
    const OU = .35,
      pU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      TU = [.95, .2, .15];
    class wU {
      constructor() {
        this.groups = []
      }
      add(UU, jU, eU, FU, OU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : nU.e;
        for (const nU of this.groups)
          if (AU(nU, FU, OU)) return nU.cells.push(UU, jU, eU), void nU.boxes.push(pU);
        this.groups.push({
          rgb: FU,
          look: OU,
          cells: [UU, jU, eU],
          boxes: [pU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class qU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const jU = [];
        for (const eU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: jU
            } = UU;
            return AU(jU, eU.rgb, eU.look) && lU(jU, eU)
          })); - 1 === UU ? jU.push(this.build(eU)) : (jU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = jU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const jU of UU) this.api.disposeGameMesh(jU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: jU,
          look: eU,
          boxes: nU
        } = UU, pU = [jU[0] + (1 - jU[0]) * OU, jU[1] + (1 - jU[1]) * OU, jU[2] + (1 - jU[2]) * OU], KU = [this.buildMesh(UU.cells, jU, eU.alpha, ((UU, jU, FU, OU) => {
          uU(UU, jU, FU, nU[OU], eU.size, !1)
        })), this.buildMesh(UU.cells, pU, eU.alpha, ((UU, jU, FU, OU) => {
          uU(UU, jU, FU, nU[OU], eU.size, !0)
        }))];
        return eU.crossed && KU.push(this.buildMesh(UU.cells, jU, .9, ((UU, jU, nU) => {
          (0, FU.i)(UU, jU, nU, eU.size + .01, .12)
        }))), {
          group: UU,
          meshes: KU
        }
      }
      buildMesh(UU, jU, eU, nU) {
        const FU = [UU[0], UU[1], UU[2]],
          OU = [],
          pU = [];
        for (let KU = 0; KU < UU.length; KU += 3) nU(OU, pU, [UU[KU] - FU[0] + .5, UU[KU + 1] - FU[1] + .5, UU[KU + 2] - FU[2] + .5], KU / 3);
        return this.api.createGameMesh({
          positions: OU,
          indices: pU
        }, {
          rgb: [jU[0], jU[1], jU[2]],
          alpha: eU
        }, FU)
      }
    }

    function uU(UU, jU, eU, nU, OU, pU) {
      for (let KU = 0; KU < nU.length; KU += 6) {
        const TU = [0, 0, 0],
          wU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) TU[UU] = eU[UU] + ((nU[KU + UU] + nU[KU + UU + 3]) / 2 - .5) * OU, wU[UU] = (nU[KU + UU + 3] - nU[KU + UU]) * OU;
        (0, FU.e)(UU, jU, TU, wU, pU)
      }
    }

    function AU(UU, jU, eU) {
      return UU.rgb[0] === jU[0] && UU.rgb[1] === jU[1] && UU.rgb[2] === jU[2] && UU.look === eU
    }

    function lU(UU, jU) {
      if (UU.cells.length !== jU.cells.length) return !1;
      for (let eU = 0; eU < UU.cells.length; eU++)
        if (UU.cells[eU] !== jU.cells[eU]) return !1;
      return UU.boxes.every(((UU, eU) => UU === jU.boxes[eU]))
    }
  },
  66576: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU
    });
    const nU = new WeakMap;

    function FU(UU) {
      let jU = nU.get(UU);
      return jU || (jU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, nU.set(UU, jU)), jU
    }

    function OU(UU, jU) {
      const eU = FU(UU);
      eU.hidden !== jU && (eU.hidden = jU, UU.hidden = jU)
    }

    function pU(UU, jU, eU) {
      const nU = FU(UU);
      nU.x === jU && nU.y === eU || (nU.x = jU, nU.y = eU, UU.style.translate = `${jU}vw ${eU}vh`)
    }
  },
  66968: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => uU
    });
    var nU = eU(9945),
      FU = eU(9971),
      OU = eU(9986);
    const pU = [0, 0, 0, 1, 1, 1],
      KU = (0, FU.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      TU = (0, FU.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      wU = (0, FU.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      qU = [0, 1, 2, 3].map((UU => (0, FU.e)((0, FU.m)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function uU(UU) {
      const {
        kW: jU,
        model: eU,
        blockModel: FU,
        meta: uU
      } = nU.j[UU];
      return void 0 !== jU ? jU : "CentreCross" === eU ? KU : null !== FU && void 0 !== FU && FU.startsWith("torch") ? uU.halfblockPlacement === OU.e.side ? qU[uU.rot - 1] : uU.halfblockPlacement === OU.e.top ? wU : TU : pU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);