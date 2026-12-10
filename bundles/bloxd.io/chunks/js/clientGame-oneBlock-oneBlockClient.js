export const id = 27;
export const ids = [27];
export const modules = {
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  42750: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => uN,
      m: () => KN,
      p: () => FN,
      r: () => rN,
      u: () => dN,
      y: () => fN
    });
    const tN = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ON = [0, 1, 2, 0, 2, 3],
      VN = [4, 5];

    function uN(NN, nN, eN, tN, ON) {
      for (let uN = 0; uN < 6; uN++) VN.includes(uN) === ON && LN(NN, nN, eN, tN, uN)
    }

    function KN(NN, nN, eN, tN) {
      for (let ON = 0; ON < 6; ON++) LN(NN, nN, eN, tN, ON)
    }

    function HN(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < 3; VN++) {
        const [uN, HN] = [(VN + 1) % 3, (VN + 2) % 3];
        for (const FN of [-1, 1])
          for (const fN of [-1, 1]) {
            const rN = [eN[0], eN[1], eN[2]];
            rN[uN] += FN * tN[uN] / 2, rN[HN] += fN * tN[HN] / 2;
            const dN = [ON, ON, ON];
            dN[VN] = tN[VN] + ON, KN(NN, nN, rN, dN)
          }
      }
    }

    function FN(NN, nN, eN, VN, uN) {
      for (let KN = 0; KN < 6; KN++)
        for (const HN of [0, 1]) {
          const [FN, fN, rN] = [HN + 2, HN + 1, (HN + 3) % 4], dN = NN.length / 3;
          for (const [nN, ON] of [
              [HN, fN],
              [FN, fN],
              [FN, rN],
              [HN, rN]
            ])
            for (let HN = 0; HN < 3; HN++) {
              const FN = tN[3 * (4 * KN + nN) + HN],
                fN = tN[3 * (4 * KN + ON) + HN];
              NN.push((FN + (fN - FN) * uN) * VN / 2 + eN[HN])
            }
          for (const NN of ON) nN.push(dN + NN)
        }
    }

    function fN(NN, nN, eN) {
      const tN = [nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2]],
        ON = [(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2],
        VN = [];
      for (let uN = 0; uN < 3; uN++) {
        const KN = (uN + 1) % 3,
          HN = (uN + 2) % 3;
        for (const FN of [NN[KN], nN[KN]])
          for (const fN of [NN[HN], nN[HN]]) {
            const NN = [0, 0, 0],
              nN = [eN, eN, eN];
            NN[uN] = ON[uN], nN[uN] = tN[uN] + eN, NN[KN] = FN, NN[HN] = fN, VN.push([NN, nN])
          }
      }
      return VN
    }

    function rN(NN, nN, eN) {
      const tN = nN[0][0],
        ON = [],
        VN = [];
      for (const [uN, HN] of nN) KN(ON, VN, [uN[0] - tN[0], uN[1] - tN[1], uN[2] - tN[2]], HN);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function dN(NN, nN, eN, tN) {
      const ON = [],
        VN = [];
      for (const [uN, HN, FN, fN, rN, dN] of nN) KN(ON, VN, [fN + .5, rN + .5, dN + .5], [uN, HN, FN]);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function LN(NN, nN, eN, VN, uN) {
      let [KN, HN, FN] = eN, [fN, rN, dN] = VN;
      const LN = NN.length / 3;
      for (let ON = 4 * uN; ON < 4 * uN + 4; ON++) NN.push(tN[3 * ON] * fN / 2 + KN, tN[3 * ON + 1] * rN / 2 + HN, tN[3 * ON + 2] * dN / 2 + FN);
      for (const tN of ON) nN.push(LN + tN)
    }
  },
  43969: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => DN
    });
    var tN = eN(77),
      ON = eN(4036),
      VN = eN(43977);
    const uN = [1, .62, .05],
      KN = [.35, .45, .55, .65, .55, .45].map((NN => ({
        size: .85,
        alpha: NN,
        crossed: !1
      })));
    class HN {
      constructor(NN) {
        this.api = NN, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new VN.p(NN)
      }
      vr(NN) {
        this.cells = NN, this.shown = "", 0 === NN.length && this.meshes.dispose()
      }
      afterRender(NN) {
        if (0 === this.cells.length) return;
        this.pulseMs += NN;
        const nN = KN[Math.floor(this.pulseMs / 160) % KN.length],
          eN = new VN.o,
          tN = [];
        for (let VN = 0; VN < this.cells.length; VN += 3) {
          const [NN, ON, KN] = [this.cells[VN], this.cells[VN + 1], this.cells[VN + 2]];
          this.api.isBlockInLoadedChunk(NN, ON, KN) && 0 === this.api.getBlockId(NN, ON, KN) && (eN.add(NN, ON, KN, uN, nN), tN.push(NN, ON, KN))
        }
        const ON = `${KN.indexOf(nN)}|${tN.join(",")}`;
        ON !== this.shown && (this.shown = ON, this.meshes.show(eN.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var FN = eN(27),
      fN = eN(42727);
    const rN = "obQuestCardChanged",
      dN = "obBlockPop",
      LN = "obPhaseParty";
    class BN {
      constructor(NN) {
        this.getOneBlockPos = NN, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(NN) {
        null === this.holdTimeout ? (this.card = NN, FN.k.dr(rN, NN, !0), "task" === NN[0] && NN[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const NN = this.pending;
          this.pending = null, null !== NN && this.receiveCard(NN)
        }), 1e3))) : this.pending = NN
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(NN) {
        FN.k.dr(dN, NN, !0)
      }
      receiveParty(NN) {
        FN.k.dr(LN, NN, !0)
      }
      setPointer(NN) {
        this.pointer = NN
      }
      afterRender(NN) {
        const nN = this.pointer;
        if (null === nN) return;
        const eN = this.getOneBlockPos(),
          tN = null === eN ? null : NN.projectWorldPosToViewport([eN[0] + .5, eN[1] + 1.9, eN[2] + .5]),
          ON = null !== tN && tN.x >= 0 && tN.x <= 100 && tN.y >= 0 && tN.y <= 100;
        (0, fN.g)(nN, !ON), ON && (0, fN.e)(nN, Math.round(100 * tN.x) / 100, Math.round(100 * tN.y) / 100)
      }
    }
    var jN = eN(2573),
      TN = eN(1791),
      hN = eN(1441),
      RN = eN(1521);
    let XN = 1;

    function YN() {
      const [NN, nN] = (0, tN.useState)([]), [eN, ON] = (0, tN.useState)(null);
      return (0, TN.e)(dN, (() => {
        const NN = {
          id: XN++,
          driftRem: 6 * (Math.random() - .5)
        };
        nN((nN => [...nN.slice(-4), NN])), setTimeout((() => {
          nN((nN => nN.filter((nN => nN.id !== NN.id))))
        }), 900)
      })), (0, TN.e)(LN, (NN => {
        ON({
          id: XN++,
          wire: NN
        })
      })), (0, RN.jsxs)(RN.Fragment, {
        children: [(0, RN.jsx)("div", {
          className: "OBBlockPops",
          children: NN.map((NN => (0, RN.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${NN.driftRem}rem`
            },
            children: (0, RN.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, NN.id)))
        }), null !== eN && (0, RN.jsx)(JN, {
          wire: eN.wire,
          onDone: () => {
            ON((NN => (null === NN || void 0 === NN ? void 0 : NN.id) === eN.id ? null : NN))
          }
        }, eN.id)]
      })
    }
    const gN = {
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

    function JN(NN) {
      let {
        wire: nN,
        onDone: eN
      } = NN;
      const {
        t: ON
      } = (0, hN.D)(), [VN, uN, KN, HN] = nN, FN = Object.hasOwn(gN, VN) ? ON(gN[VN]) : VN, fN = (0, tN.useRef)(eN);
      return fN.current = eN, (0, tN.useEffect)((() => {
        const NN = setTimeout((() => {
          fN.current()
        }), 5200);
        return () => {
          clearTimeout(NN)
        }
      }), []), (0, RN.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, RN.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((NN, nN) => (0, RN.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * nN % 100 + "%",
              "--ob-confetti-delay": nN % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (nN % 2 === 0 ? 1 : -1)
            }
          }, nN)))
        }), (0, RN.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": uN
          },
          children: [(0, RN.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: ON("oneblockGame:obPartyUnlocked", {
              phase: FN
            })
          }), KN.length > 0 && (0, RN.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, RN.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: ON("oneblockGame:obPartyNewBlocks")
            }), KN.map((NN => (0, RN.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, RN.jsx)(jN.e, {
                itemName: NN,
                amount: 1
              })
            }, NN)))]
          }), HN && (0, RN.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, RN.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, RN.jsx)(jN.e, {
                itemName: "Chest",
                amount: 1
              })
            }), ON("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var iN = eN(1354),
      wN = eN.n(iN),
      ZN = eN(37602);
    const bN = {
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

    function GN(NN) {
      let {
        hud: nN
      } = NN;
      const eN = (0, TN.f)(rN, nN.getCard());
      if ("none" === eN[0] || void 0 === bN[eN[1]]) return null;
      const [, tN, ON, VN, uN, KN, HN, FN, fN, dN] = eN;
      return (0, RN.jsxs)(RN.Fragment, {
        children: [(0, RN.jsx)(sN, {
          task: bN[tN],
          progress: ON,
          goal: VN,
          completed: uN,
          mineFirst: KN,
          pickBlockKey: dN,
          plains: "reach_plains" === tN ? null : {
            blocksMined: HN,
            plainsAt: FN
          },
          touch: fN
        }, tN), "mine_1" === tN && 0 === ON && !uN && (0, RN.jsx)(oN, {
          hud: nN
        })]
      })
    }

    function sN(NN) {
      let {
        task: nN,
        progress: eN,
        goal: ON,
        completed: VN,
        mineFirst: uN,
        pickBlockKey: KN,
        plains: HN,
        touch: FN
      } = NN;
      const {
        t: fN
      } = (0, hN.D)(), [rN, dN] = (0, tN.useState)(null), LN = (0, ZN.q)(rN);
      let BN = fN(FN && nN.touchKey ? nN.touchKey : nN.key);
      return null !== KN ? BN = fN("oneblockGame:obPickABlock", {
        key: KN
      }) : uN > 0 && (BN = fN("oneblockGame:obMineFirst", {
        count: uN
      })), (0, RN.jsx)("div", {
        className: wN()("OBQuestCardContainer", {
          Below: LN
        }),
        children: (0, RN.jsxs)("div", {
          ref: dN,
          className: wN()("OBQuestCard", {
            Completed: VN,
            Short: uN > 0 || null !== KN
          }),
          role: "status",
          children: [(0, RN.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, RN.jsx)(jN.e, {
              itemName: nN.icon,
              amount: 1
            }), VN && (0, RN.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, RN.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, RN.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: BN
            }), ON > 1 && (0, RN.jsx)(cN, {
              className: "OBQuestCardTaskBar",
              progress: eN,
              goal: ON
            }), null !== HN && HN.blocksMined < HN.plainsAt && (0, RN.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, RN.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: fN("oneblockGame:obCardPlainsIn", {
                  count: HN.plainsAt - HN.blocksMined
                })
              }), (0, RN.jsx)(cN, {
                className: "OBQuestCardPlainsBar",
                progress: HN.blocksMined,
                goal: HN.plainsAt,
                hideCount: !0
              })]
            })]
          }), VN && (0, RN.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function cN(NN) {
      let {
        className: nN,
        progress: eN,
        goal: tN,
        hideCount: ON = !1
      } = NN;
      const VN = Math.min(eN, tN);
      return (0, RN.jsxs)("div", {
        className: wN()("OBQuestCardBar", nN),
        children: [(0, RN.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": tN,
          "aria-valuenow": VN,
          children: (0, RN.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${tN>0?VN/tN:0})`
            }
          })
        }), !ON && (0, RN.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [VN, "/", tN]
        })]
      })
    }

    function oN(NN) {
      let {
        hud: nN
      } = NN;
      return (0, RN.jsx)("div", {
        ref: NN => {
          nN.setPointer(NN)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, RN.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const yN = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const CN = 6400;

    function MN(NN, nN) {
      const eN = Math.ceil((NN - 3200) / CN);
      if (eN !== Math.ceil((nN - 3200) / CN) || eN <= 0) return null;
      const tN = eN * CN + 6;
      return [tN, 10, tN]
    }
    const DN = function(NN, nN, eN, VN) {
      let uN, {
          localPlayerId: KN
        } = VN,
        FN = [],
        fN = null,
        rN = null;
      const dN = new BN((() => {
        const NN = uN.getPositionView(KN);
        return null === NN ? null : MN(NN[0], NN[2])
      }));
      return {
        onCreate: NN => {
          uN = NN, fN = new HN(uN), rN = (0, ON.R)((0, tN.createElement)(tN.Fragment, null, (0, tN.createElement)(GN, {
            hud: dN
          }), (0, tN.createElement)(YN)))
        },
        onClose: () => {
          var NN, nN;
          null === (NN = rN) || void 0 === NN || NN(), dN.dispose(), null === (nN = fN) || void 0 === nN || nN.dispose(), fN = null
        },
        onReceivedMessageFromServer: (NN, nN) => {
          if ("oneBlockNextBlocks" === NN) FN = nN.blocks.map((NN => uN.blockNameToBlockId(NN)));
          else if ("obQuestCard" === NN) dN.receiveCard(nN);
          else if ("obGhostLedge" === NN) {
            var eN;
            null === (eN = fN) || void 0 === eN || eN.vr(nN)
          } else "obBlockPop" === NN ? dN.receivePop(nN) : "obPhaseParty" === NN && dN.receiveParty(nN)
        },
        onAfterRender: (NN, nN) => {
          var eN;
          null === (eN = fN) || void 0 === eN || eN.afterRender(NN), dN.afterRender(nN)
        },
        kr: () => {
          if (0 === FN.length) return;
          const NN = uN.getPositionView(KN),
            nN = MN(NN[0], NN[2]);
          if (!nN) return;
          const [eN, tN, ON] = nN;
          if (uN.isBlockInLoadedChunk(eN, tN, ON) && 0 === uN.getBlockId(eN, tN, ON)) {
            const NN = FN.shift();
            uN.setBlockId(eN, tN, ON, NN)
          }
        },
        onPlayerAltAction: (NN, nN, eN, tN, ON, VN) => {
          ! function(NN, nN, eN, tN) {
            if (!eN || "Mesh" !== NN.getEntityType(eN)) return !1;
            const ON = yN[NN.getEntityName(eN)];
            !!ON && NN.openShop(nN, tN, ON)
          }(uN, NN, VN, !1)
        }
      }
    }
  },
  43977: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => HN,
      k: () => uN,
      o: () => FN,
      p: () => fN
    });
    var tN = eN(43979),
      ON = eN(42750);
    const VN = .35,
      uN = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KN = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      HN = [.95, .2, .15];
    class FN {
      constructor() {
        this.groups = []
      }
      add(NN, nN, eN, ON, VN) {
        let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tN.c;
        for (const tN of this.groups)
          if (dN(tN, ON, VN)) return tN.cells.push(NN, nN, eN), void tN.boxes.push(uN);
        this.groups.push({
          rgb: ON,
          look: VN,
          cells: [NN, nN, eN],
          boxes: [uN]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class fN {
      constructor(NN) {
        this.api = NN, this.shown = []
      }
      show(NN) {
        const nN = [];
        for (const eN of NN) {
          const NN = this.shown.findIndex((NN => {
            let {
              group: nN
            } = NN;
            return dN(nN, eN.rgb, eN.look) && LN(nN, eN)
          })); - 1 === NN ? nN.push(this.build(eN)) : (nN.push(this.shown[NN]), this.shown.splice(NN, 1))
        }
        this.dispose(), this.shown = nN
      }
      dispose() {
        for (const {
            meshes: NN
          }
          of this.shown)
          for (const nN of NN) this.api.disposeGameMesh(nN);
        this.shown = []
      }
      build(NN) {
        const {
          rgb: nN,
          look: eN,
          boxes: tN
        } = NN, uN = [nN[0] + (1 - nN[0]) * VN, nN[1] + (1 - nN[1]) * VN, nN[2] + (1 - nN[2]) * VN], KN = [this.buildMesh(NN.cells, nN, eN.alpha, ((NN, nN, ON, VN) => {
          rN(NN, nN, ON, tN[VN], eN.size, !1)
        })), this.buildMesh(NN.cells, uN, eN.alpha, ((NN, nN, ON, VN) => {
          rN(NN, nN, ON, tN[VN], eN.size, !0)
        }))];
        return eN.crossed && KN.push(this.buildMesh(NN.cells, nN, .9, ((NN, nN, tN) => {
          (0, ON.p)(NN, nN, tN, eN.size + .01, .12)
        }))), {
          group: NN,
          meshes: KN
        }
      }
      buildMesh(NN, nN, eN, tN) {
        const ON = [NN[0], NN[1], NN[2]],
          VN = [],
          uN = [];
        for (let KN = 0; KN < NN.length; KN += 3) tN(VN, uN, [NN[KN] - ON[0] + .5, NN[KN + 1] - ON[1] + .5, NN[KN + 2] - ON[2] + .5], KN / 3);
        return this.api.createGameMesh({
          positions: VN,
          indices: uN
        }, {
          rgb: [nN[0], nN[1], nN[2]],
          alpha: eN
        }, ON)
      }
    }

    function rN(NN, nN, eN, tN, VN, uN) {
      for (let KN = 0; KN < tN.length; KN += 6) {
        const HN = [0, 0, 0],
          FN = [0, 0, 0];
        for (let NN = 0; NN < 3; NN++) HN[NN] = eN[NN] + ((tN[KN + NN] + tN[KN + NN + 3]) / 2 - .5) * VN, FN[NN] = (tN[KN + NN + 3] - tN[KN + NN]) * VN;
        (0, ON.i)(NN, nN, HN, FN, uN)
      }
    }

    function dN(NN, nN, eN) {
      return NN.rgb[0] === nN[0] && NN.rgb[1] === nN[1] && NN.rgb[2] === nN[2] && NN.look === eN
    }

    function LN(NN, nN) {
      if (NN.cells.length !== nN.cells.length) return !1;
      for (let eN = 0; eN < NN.cells.length; eN++)
        if (NN.cells[eN] !== nN.cells[eN]) return !1;
      return NN.boxes.every(((NN, eN) => NN === nN.boxes[eN]))
    }
  },
  42727: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    const tN = new WeakMap;

    function ON(NN) {
      let nN = tN.get(NN);
      return nN || (nN = {
        hidden: NN.hidden,
        x: NaN,
        y: NaN
      }, tN.set(NN, nN)), nN
    }

    function VN(NN, nN) {
      const eN = ON(NN);
      eN.hidden !== nN && (eN.hidden = nN, NN.hidden = nN)
    }

    function uN(NN, nN, eN) {
      const tN = ON(NN);
      tN.x === nN && tN.y === eN || (tN.x = nN, tN.y = eN, NN.style.translate = `${nN}vw ${eN}vh`)
    }
  },
  43979: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      e: () => rN
    });
    var tN = eN(12141),
      ON = eN(12175),
      VN = eN(12191);
    const uN = [0, 0, 0, 1, 1, 1],
      KN = (0, ON.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      HN = (0, ON.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      FN = (0, ON.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      fN = [0, 1, 2, 3].map((NN => (0, ON.c)((0, ON.o)([
        [3, 2, 0, 5, 7, 3]
      ], NN))));

    function rN(NN) {
      const {
        GT: nN,
        model: eN,
        blockModel: ON,
        meta: rN
      } = tN.j[NN];
      return void 0 !== nN ? nN : "CentreCross" === eN ? KN : null !== ON && void 0 !== ON && ON.startsWith("torch") ? rN.halfblockPlacement === VN.d.side ? fN[rN.rot - 1] : rN.halfblockPlacement === VN.d.top ? FN : HN : uN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);