export const id = 28;
export const ids = [28];
export const modules = {
  42503: (II, JI, iI) => {
    iI.d(JI, {
      B: () => kI,
      E: () => nI,
      c: () => HI,
      e: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => wI,
      p: () => MI,
      q: () => uI,
      s: () => xI,
      u: () => qI,
      v: () => hI,
      x: () => ZI
    });
    var pI = iI(66),
      rI = iI(5109),
      mI = iI(4523),
      EI = iI(19),
      gI = iI(6708);
    const wI = 8,
      MI = "InGameHeaderContainer",
      uI = "TopRightElements",
      xI = "TopRightAlerts";

    function kI(II) {
      const [JI] = (0, rI.e)(), [iI, mI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const JI = document.querySelector(`.${MI}`),
          iI = document.querySelector(`.${uI}`),
          pI = () => {
            const pI = II.getBoundingClientRect(),
              rI = JI ? JI.getBoundingClientRect().right : 0,
              EI = iI ? iI.getBoundingClientRect().left : window.innerWidth,
              gI = pI.left < rI + wI,
              MI = pI.right > EI - wI;
            mI(gI || MI)
          };
        pI();
        const rI = new ResizeObserver(pI);
        return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
          rI.disconnect()
        }
      }), [II, JI]), iI
    }
    const eI = `.InGameUi .${MI}`,
      PI = [eI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      DI = `.InGameUi .${uI}`,
      LI = `${DI} .${gI.d}`,
      XI = "cornerPushed",
      HI = 1e3;

    function qI(II, JI, iI) {
      for (const pI of iI) JI.includes(pI) || II.observe(pI);
      for (const pI of JI) iI.includes(pI) || II.unobserve(pI);
      return iI
    }

    function hI(II, JI) {
      return KI(II).some((II => yI(II, JI)))
    }

    function ZI(II, JI) {
      return KI(II).some((II => {
        var iI;
        return II.getBoundingClientRect().bottom > JI.top && 0 !== (null === (iI = II.closest(`.${gI.l}-exit`)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().height) && yI(II, JI)
      }))
    }

    function KI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${gI.l} .NotificationToast`))
    }

    function yI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return iI.width > 0 && JI.left < iI.right - pI + wI && JI.right > iI.left - pI - wI
    }
    const cI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [gI, MI] = (0, pI.useState)(cI), uI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const pI = new ResizeObserver((() => {
          KI()
        }));
        pI.observe(II), JI && JI !== II && pI.observe(JI);
        let gI = [],
          kI = null;

        function XI(II, JI, iI) {
          MI((pI => pI.top === II && pI.bottom === JI && pI.belowToasts === iI ? pI : {
            top: II,
            bottom: JI,
            belowToasts: iI
          }))
        }

        function ZI(II) {
          var iI, pI;
          const rI = null !== (iI = null === JI || void 0 === JI || null === (pI = JI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : 0;
          return Math.ceil(II + wI / 2) - Math.round(rI)
        }

        function KI() {
          var JI;
          const mI = II.getBoundingClientRect(),
            EI = Math.ceil(mI.bottom),
            MI = function() {
              var II, JI;
              const iI = PI.map((II => document.querySelector(II))).filter((II => null !== II));
              kI = rI ? document.querySelector(LI) : null;
              const mI = null === (II = kI) || void 0 === II ? void 0 : II.closest(DI),
                EI = null === (JI = kI) || void 0 === JI ? void 0 : JI.closest(`.${xI}`);
              return gI = qI(pI, gI, kI && mI && EI ? [...iI, kI, mI, EI] : iI), iI
            }(),
            uI = function(II) {
              if (!kI) return null;
              const JI = kI.getBoundingClientRect();
              return JI.height <= 0 ? null : hI(kI, II) ? ZI(JI.bottom) : null
            }(mI),
            HI = MI.filter((II => {
              const JI = II.getBoundingClientRect();
              return JI.width > 0 && JI.height > 0 && mI.left < JI.right + wI && mI.right > JI.left - wI
            }));
          if (0 === HI.length && !iI) return void XI(null, EI, uI);
          const KI = MI.find((II => II.matches(eI)));
          XI(ZI(Math.max(null !== (JI = null === KI || void 0 === KI ? void 0 : KI.getBoundingClientRect().bottom) && void 0 !== JI ? JI : 0, ...HI.map((II => II.getBoundingClientRect().bottom)))), EI, uI)
        }
        uI.current = KI;
        const yI = setInterval(KI, HI);
        KI(), window.addEventListener("resize", KI);
        const cI = (0, EI.r)(mI.g, KI);
        return () => {
          uI.current = null, pI.disconnect(), clearInterval(yI), window.removeEventListener("resize", KI), cI()
        }
      }), [II, JI, iI, rI]), (0, pI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [gI.top, gI.belowToasts]), gI
    }
  },
  66766: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      c: () => EI,
      g: () => gI,
      k: () => MI,
      l: () => xI,
      p: () => kI,
      q: () => uI
    });
    const pI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rI = [0, 1, 2, 0, 2, 3],
      mI = [4, 5];

    function EI(II, JI, iI, pI, rI) {
      for (let EI = 0; EI < 6; EI++) mI.includes(EI) === rI && eI(II, JI, iI, pI, EI)
    }

    function gI(II, JI, iI, pI) {
      for (let rI = 0; rI < 6; rI++) eI(II, JI, iI, pI, rI)
    }

    function wI(II, JI, iI, pI, rI) {
      for (let mI = 0; mI < 3; mI++) {
        const [EI, wI] = [(mI + 1) % 3, (mI + 2) % 3];
        for (const MI of [-1, 1])
          for (const uI of [-1, 1]) {
            const xI = [iI[0], iI[1], iI[2]];
            xI[EI] += MI * pI[EI] / 2, xI[wI] += uI * pI[wI] / 2;
            const kI = [rI, rI, rI];
            kI[mI] = pI[mI] + rI, gI(II, JI, xI, kI)
          }
      }
    }

    function MI(II, JI, iI, mI, EI) {
      for (let gI = 0; gI < 6; gI++)
        for (const wI of [0, 1]) {
          const [MI, uI, xI] = [wI + 2, wI + 1, (wI + 3) % 4], kI = II.length / 3;
          for (const [JI, rI] of [
              [wI, uI],
              [MI, uI],
              [MI, xI],
              [wI, xI]
            ])
            for (let wI = 0; wI < 3; wI++) {
              const MI = pI[3 * (4 * gI + JI) + wI],
                uI = pI[3 * (4 * gI + rI) + wI];
              II.push((MI + (uI - MI) * EI) * mI / 2 + iI[wI])
            }
          for (const II of rI) JI.push(kI + II)
        }
    }

    function uI(II, JI, iI) {
      const pI = [JI[0] - II[0], JI[1] - II[1], JI[2] - II[2]],
        rI = [(II[0] + JI[0]) / 2, (II[1] + JI[1]) / 2, (II[2] + JI[2]) / 2],
        mI = [];
      for (let EI = 0; EI < 3; EI++) {
        const gI = (EI + 1) % 3,
          wI = (EI + 2) % 3;
        for (const MI of [II[gI], JI[gI]])
          for (const uI of [II[wI], JI[wI]]) {
            const II = [0, 0, 0],
              JI = [iI, iI, iI];
            II[EI] = rI[EI], JI[EI] = pI[EI] + iI, II[gI] = MI, II[wI] = uI, mI.push([II, JI])
          }
      }
      return mI
    }

    function xI(II, JI, iI) {
      const pI = JI[0][0],
        rI = [],
        mI = [];
      for (const [EI, wI] of JI) gI(rI, mI, [EI[0] - pI[0], EI[1] - pI[1], EI[2] - pI[2]], wI);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function kI(II, JI, iI, pI) {
      const rI = [],
        mI = [];
      for (const [EI, wI, MI, uI, xI, kI] of JI) gI(rI, mI, [uI + .5, xI + .5, kI + .5], [EI, wI, MI]);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function eI(II, JI, iI, mI, EI) {
      let [gI, wI, MI] = iI, [uI, xI, kI] = mI;
      const eI = II.length / 3;
      for (let rI = 4 * EI; rI < 4 * EI + 4; rI++) II.push(pI[3 * rI] * uI / 2 + gI, pI[3 * rI + 1] * xI / 2 + wI, pI[3 * rI + 2] * kI / 2 + MI);
      for (const pI of rI) JI.push(eI + pI)
    }
  },
  67284: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => jI
    });
    var pI = iI(66),
      rI = iI(4411),
      mI = iI(67293);
    const EI = [1, .62, .05],
      gI = [.35, .45, .55, .65, .55, .45].map((II => ({
        size: .85,
        alpha: II,
        crossed: !1
      })));
    class wI {
      constructor(II) {
        this.api = II, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new mI.j(II)
      }
      jx(II) {
        this.cells = II, this.shown = "", 0 === II.length && this.meshes.dispose()
      }
      afterRender(II) {
        if (0 === this.cells.length) return;
        this.pulseMs += II;
        const JI = gI[Math.floor(this.pulseMs / 160) % gI.length],
          iI = new mI.i,
          pI = [];
        for (let mI = 0; mI < this.cells.length; mI += 3) {
          const [II, rI, gI] = [this.cells[mI], this.cells[mI + 1], this.cells[mI + 2]];
          this.api.isBlockInLoadedChunk(II, rI, gI) && 0 === this.api.getBlockId(II, rI, gI) && (iI.add(II, rI, gI, EI, JI), pI.push(II, rI, gI))
        }
        const rI = `${gI.indexOf(JI)}|${pI.join(",")}`;
        rI !== this.shown && (this.shown = rI, this.meshes.show(iI.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var MI = iI(19),
      uI = iI(66908);
    const xI = "obQuestCardChanged",
      kI = "obBlockPop",
      eI = "obPhaseParty";
    class PI {
      constructor(II) {
        this.getOneBlockPos = II, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(II) {
        null === this.holdTimeout ? (this.card = II, MI.p.Mx(xI, II, !0), "task" === II[0] && II[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const II = this.pending;
          this.pending = null, null !== II && this.receiveCard(II)
        }), 1e3))) : this.pending = II
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(II) {
        MI.p.Mx(kI, II, !0)
      }
      receiveParty(II) {
        MI.p.Mx(eI, II, !0)
      }
      setPointer(II) {
        this.pointer = II
      }
      afterRender(II) {
        const JI = this.pointer;
        if (null === JI) return;
        const iI = this.getOneBlockPos(),
          pI = null === iI ? null : II.projectWorldPosToViewport([iI[0] + .5, iI[1] + 1.9, iI[2] + .5]),
          rI = null !== pI && pI.x >= 0 && pI.x <= 100 && pI.y >= 0 && pI.y <= 100;
        (0, uI.g)(JI, !rI), rI && (0, uI.c)(JI, Math.round(100 * pI.x) / 100, Math.round(100 * pI.y) / 100)
      }
    }
    var DI = iI(2821),
      LI = iI(2002),
      XI = iI(1566),
      HI = iI(1453);
    let qI = 1;

    function hI() {
      const [II, JI] = (0, pI.useState)([]), [iI, rI] = (0, pI.useState)(null);
      return (0, LI.d)(kI, (() => {
        const II = {
          id: qI++,
          driftRem: 6 * (Math.random() - .5)
        };
        JI((JI => [...JI.slice(-4), II])), setTimeout((() => {
          JI((JI => JI.filter((JI => JI.id !== II.id))))
        }), 900)
      })), (0, LI.d)(eI, (II => {
        rI({
          id: qI++,
          wire: II
        })
      })), (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "OBBlockPops",
          children: II.map((II => (0, HI.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${II.driftRem}rem`
            },
            children: (0, HI.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, II.id)))
        }), null !== iI && (0, HI.jsx)(KI, {
          wire: iI.wire,
          onDone: () => {
            rI((II => (null === II || void 0 === II ? void 0 : II.id) === iI.id ? null : II))
          }
        }, iI.id)]
      })
    }
    const ZI = {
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

    function KI(II) {
      let {
        wire: JI,
        onDone: iI
      } = II;
      const {
        t: rI
      } = (0, XI.D)(), [mI, EI, gI, wI] = JI, MI = Object.hasOwn(ZI, mI) ? rI(ZI[mI]) : mI, uI = (0, pI.useRef)(iI);
      return uI.current = iI, (0, pI.useEffect)((() => {
        const II = setTimeout((() => {
          uI.current()
        }), 5200);
        return () => {
          clearTimeout(II)
        }
      }), []), (0, HI.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, HI.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((II, JI) => (0, HI.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * JI % 100 + "%",
              "--ob-confetti-delay": JI % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (JI % 2 === 0 ? 1 : -1)
            }
          }, JI)))
        }), (0, HI.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": EI
          },
          children: [(0, HI.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: rI("oneblockGame:obPartyUnlocked", {
              phase: MI
            })
          }), gI.length > 0 && (0, HI.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, HI.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: rI("oneblockGame:obPartyNewBlocks")
            }), gI.map((II => (0, HI.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, HI.jsx)(DI.e, {
                itemName: II,
                amount: 1
              })
            }, II)))]
          }), wI && (0, HI.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, HI.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, HI.jsx)(DI.e, {
                itemName: "Chest",
                amount: 1
              })
            }), rI("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var yI = iI(1427),
      cI = iI.n(yI),
      nI = iI(42503);
    const CI = {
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

    function FI(II) {
      let {
        hud: JI
      } = II;
      const iI = (0, LI.h)(xI, JI.getCard());
      if ("none" === iI[0] || void 0 === CI[iI[1]]) return null;
      const [, pI, rI, mI, EI, gI, wI, MI, uI, kI] = iI;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)(NI, {
          task: CI[pI],
          progress: rI,
          goal: mI,
          completed: EI,
          mineFirst: gI,
          pickBlockKey: kI,
          plains: "reach_plains" === pI ? null : {
            blocksMined: wI,
            plainsAt: MI
          },
          touch: uI
        }, pI), "mine_1" === pI && 0 === rI && !EI && (0, HI.jsx)(VI, {
          hud: JI
        })]
      })
    }

    function NI(II) {
      let {
        task: JI,
        progress: iI,
        goal: rI,
        completed: mI,
        mineFirst: EI,
        pickBlockKey: gI,
        plains: wI,
        touch: MI
      } = II;
      const {
        t: uI
      } = (0, XI.D)(), [xI, kI] = (0, pI.useState)(null), eI = (0, nI.B)(xI);
      let PI = uI(MI && JI.touchKey ? JI.touchKey : JI.key);
      return null !== gI ? PI = uI("oneblockGame:obPickABlock", {
        key: gI
      }) : EI > 0 && (PI = uI("oneblockGame:obMineFirst", {
        count: EI
      })), (0, HI.jsx)("div", {
        className: cI()("OBQuestCardContainer", {
          Below: eI
        }),
        children: (0, HI.jsxs)("div", {
          ref: kI,
          className: cI()("OBQuestCard", {
            Completed: mI,
            Short: EI > 0 || null !== gI
          }),
          role: "status",
          children: [(0, HI.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, HI.jsx)(DI.e, {
              itemName: JI.icon,
              amount: 1
            }), mI && (0, HI.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, HI.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, HI.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: PI
            }), rI > 1 && (0, HI.jsx)(AI, {
              className: "OBQuestCardTaskBar",
              progress: iI,
              goal: rI
            }), null !== wI && wI.blocksMined < wI.plainsAt && (0, HI.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, HI.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: uI("oneblockGame:obCardPlainsIn", {
                  count: wI.plainsAt - wI.blocksMined
                })
              }), (0, HI.jsx)(AI, {
                className: "OBQuestCardPlainsBar",
                progress: wI.blocksMined,
                goal: wI.plainsAt,
                hideCount: !0
              })]
            })]
          }), mI && (0, HI.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function AI(II) {
      let {
        className: JI,
        progress: iI,
        goal: pI,
        hideCount: rI = !1
      } = II;
      const mI = Math.min(iI, pI);
      return (0, HI.jsxs)("div", {
        className: cI()("OBQuestCardBar", JI),
        children: [(0, HI.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": pI,
          "aria-valuenow": mI,
          children: (0, HI.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${pI>0?mI/pI:0})`
            }
          })
        }), !rI && (0, HI.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [mI, "/", pI]
        })]
      })
    }

    function VI(II) {
      let {
        hud: JI
      } = II;
      return (0, HI.jsx)("div", {
        ref: II => {
          JI.setPointer(II)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, HI.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const bI = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const WI = 6400;

    function GI(II, JI) {
      const iI = Math.ceil((II - 3200) / WI);
      if (iI !== Math.ceil((JI - 3200) / WI) || iI <= 0) return null;
      const pI = iI * WI + 6;
      return [pI, 10, pI]
    }
    const jI = function(II, JI, iI, mI) {
      let EI, {
          localPlayerId: gI
        } = mI,
        MI = [],
        uI = null,
        xI = null;
      const kI = new PI((() => {
        const II = EI.getPositionView(gI);
        return null === II ? null : GI(II[0], II[2])
      }));
      return {
        onCreate: II => {
          EI = II, uI = new wI(EI), xI = (0, rI.S)((0, pI.createElement)(pI.Fragment, null, (0, pI.createElement)(FI, {
            hud: kI
          }), (0, pI.createElement)(hI)))
        },
        onClose: () => {
          var II, JI;
          null === (II = xI) || void 0 === II || II(), kI.dispose(), null === (JI = uI) || void 0 === JI || JI.dispose(), uI = null
        },
        onReceivedMessageFromServer: (II, JI) => {
          if ("oneBlockNextBlocks" === II) MI = JI.blocks.map((II => EI.blockNameToBlockId(II)));
          else if ("obQuestCard" === II) kI.receiveCard(JI);
          else if ("obGhostLedge" === II) {
            var iI;
            null === (iI = uI) || void 0 === iI || iI.jx(JI)
          } else "obBlockPop" === II ? kI.receivePop(JI) : "obPhaseParty" === II && kI.receiveParty(JI)
        },
        onAfterRender: (II, JI) => {
          var iI;
          null === (iI = uI) || void 0 === iI || iI.afterRender(II), kI.afterRender(JI)
        },
        Tx: () => {
          if (0 === MI.length) return;
          const II = EI.getPositionView(gI),
            JI = GI(II[0], II[2]);
          if (!JI) return;
          const [iI, pI, rI] = JI;
          if (EI.isBlockInLoadedChunk(iI, pI, rI) && 0 === EI.getBlockId(iI, pI, rI)) {
            const II = MI.shift();
            EI.setBlockId(iI, pI, rI, II)
          }
        },
        onPlayerAltAction: (II, JI, iI, pI, rI, mI) => {
          ! function(II, JI, iI, pI) {
            if (!iI || "Mesh" !== II.getEntityType(iI)) return !1;
            const rI = bI[II.getEntityName(iI)];
            !!rI && II.openShop(JI, pI, rI)
          }(EI, II, mI, !1)
        }
      }
    }
  },
  67293: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => wI,
      e: () => EI,
      i: () => MI,
      j: () => uI
    });
    var pI = iI(67298),
      rI = iI(66766);
    const mI = .35,
      EI = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gI = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      wI = [.95, .2, .15];
    class MI {
      constructor() {
        this.groups = []
      }
      add(II, JI, iI, rI, mI) {
        let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pI.b;
        for (const pI of this.groups)
          if (kI(pI, rI, mI)) return pI.cells.push(II, JI, iI), void pI.boxes.push(EI);
        this.groups.push({
          rgb: rI,
          look: mI,
          cells: [II, JI, iI],
          boxes: [EI]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class uI {
      constructor(II) {
        this.api = II, this.shown = []
      }
      show(II) {
        const JI = [];
        for (const iI of II) {
          const II = this.shown.findIndex((II => {
            let {
              group: JI
            } = II;
            return kI(JI, iI.rgb, iI.look) && eI(JI, iI)
          })); - 1 === II ? JI.push(this.build(iI)) : (JI.push(this.shown[II]), this.shown.splice(II, 1))
        }
        this.dispose(), this.shown = JI
      }
      dispose() {
        for (const {
            meshes: II
          }
          of this.shown)
          for (const JI of II) this.api.disposeGameMesh(JI);
        this.shown = []
      }
      build(II) {
        const {
          rgb: JI,
          look: iI,
          boxes: pI
        } = II, EI = [JI[0] + (1 - JI[0]) * mI, JI[1] + (1 - JI[1]) * mI, JI[2] + (1 - JI[2]) * mI], gI = [this.buildMesh(II.cells, JI, iI.alpha, ((II, JI, rI, mI) => {
          xI(II, JI, rI, pI[mI], iI.size, !1)
        })), this.buildMesh(II.cells, EI, iI.alpha, ((II, JI, rI, mI) => {
          xI(II, JI, rI, pI[mI], iI.size, !0)
        }))];
        return iI.crossed && gI.push(this.buildMesh(II.cells, JI, .9, ((II, JI, pI) => {
          (0, rI.k)(II, JI, pI, iI.size + .01, .12)
        }))), {
          group: II,
          meshes: gI
        }
      }
      buildMesh(II, JI, iI, pI) {
        const rI = [II[0], II[1], II[2]],
          mI = [],
          EI = [];
        for (let gI = 0; gI < II.length; gI += 3) pI(mI, EI, [II[gI] - rI[0] + .5, II[gI + 1] - rI[1] + .5, II[gI + 2] - rI[2] + .5], gI / 3);
        return this.api.createGameMesh({
          positions: mI,
          indices: EI
        }, {
          rgb: [JI[0], JI[1], JI[2]],
          alpha: iI
        }, rI)
      }
    }

    function xI(II, JI, iI, pI, mI, EI) {
      for (let gI = 0; gI < pI.length; gI += 6) {
        const wI = [0, 0, 0],
          MI = [0, 0, 0];
        for (let II = 0; II < 3; II++) wI[II] = iI[II] + ((pI[gI + II] + pI[gI + II + 3]) / 2 - .5) * mI, MI[II] = (pI[gI + II + 3] - pI[gI + II]) * mI;
        (0, rI.c)(II, JI, wI, MI, EI)
      }
    }

    function kI(II, JI, iI) {
      return II.rgb[0] === JI[0] && II.rgb[1] === JI[1] && II.rgb[2] === JI[2] && II.look === iI
    }

    function eI(II, JI) {
      if (II.cells.length !== JI.cells.length) return !1;
      for (let iI = 0; iI < II.cells.length; iI++)
        if (II.cells[iI] !== JI.cells[iI]) return !1;
      return II.boxes.every(((II, iI) => II === JI.boxes[iI]))
    }
  },
  66908: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI
    });
    const pI = new WeakMap;

    function rI(II) {
      let JI = pI.get(II);
      return JI || (JI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, pI.set(II, JI)), JI
    }

    function mI(II, JI) {
      const iI = rI(II);
      iI.hidden !== JI && (iI.hidden = JI, II.hidden = JI)
    }

    function EI(II, JI, iI) {
      const pI = rI(II);
      pI.x === JI && pI.y === iI || (pI.x = JI, pI.y = iI, II.style.translate = `${JI}vw ${iI}vh`)
    }
  },
  67298: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => xI
    });
    var pI = iI(12989),
      rI = iI(13014),
      mI = iI(13038);
    const EI = [0, 0, 0, 1, 1, 1],
      gI = (0, rI.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      wI = (0, rI.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      MI = (0, rI.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      uI = [0, 1, 2, 3].map((II => (0, rI.b)((0, rI.l)([
        [3, 2, 0, 5, 7, 3]
      ], II))));

    function xI(II) {
      const {
        gL: JI,
        model: iI,
        blockModel: rI,
        meta: xI
      } = pI.e[II];
      return void 0 !== JI ? JI : "CentreCross" === iI ? gI : null !== rI && void 0 !== rI && rI.startsWith("torch") ? xI.halfblockPlacement === mI.e.side ? uI[xI.rot - 1] : xI.halfblockPlacement === mI.e.top ? MI : wI : EI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);