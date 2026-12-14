export const id = 28;
export const ids = [28];
export const modules = {
  37589: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => MT,
      B: () => uT,
      E: () => mT,
      F: () => UT,
      c: () => AT,
      e: () => ST,
      g: () => FT,
      i: () => RT,
      m: () => GT,
      n: () => oT,
      r: () => VT,
      u: () => hT,
      w: () => DT
    });
    var dT = NT(78),
      yT = NT(4720),
      rT = NT(4203),
      xT = NT(32),
      YT = NT(6174);
    const GT = 8,
      oT = "InGameHeaderContainer",
      VT = "TopRightElements",
      hT = "TopRightAlerts";

    function mT(TT) {
      const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const wT = document.querySelector(`.${oT}`),
          NT = document.querySelector(`.${VT}`),
          dT = () => {
            const dT = TT.getBoundingClientRect(),
              yT = wT ? wT.getBoundingClientRect().right : 0,
              xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
              YT = dT.left < yT + GT,
              oT = dT.right > xT - GT;
            rT(YT || oT)
          };
        dT();
        const yT = new ResizeObserver(dT);
        return yT.observe(TT), wT && yT.observe(wT), NT && yT.observe(NT), () => {
          yT.disconnect()
        }
      }), [TT, wT]), NT
    }
    const WT = `.InGameUi .${oT}`,
      BT = [WT, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FT = `.InGameUi .${VT}`,
      RT = `${FT} .${YT.c}`,
      ST = "cornerPushed",
      AT = 1e3;

    function DT(TT, wT, NT) {
      for (const dT of NT) wT.includes(dT) || TT.observe(dT);
      for (const dT of wT) NT.includes(dT) || TT.unobserve(dT);
      return NT
    }

    function MT(TT, wT) {
      return fT(TT).some((TT => kT(TT, wT)))
    }

    function uT(TT, wT) {
      return fT(TT).some((TT => {
        var NT;
        return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
      }))
    }

    function fT(TT) {
      return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
    }

    function kT(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
      return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
    }
    const XT = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
        NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const dT = new ResizeObserver((() => {
          fT()
        }));
        dT.observe(TT), wT && wT !== TT && dT.observe(wT);
        let YT = [],
          mT = null;

        function ST(TT, wT, NT) {
          oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
            top: TT,
            bottom: wT,
            belowToasts: NT
          }))
        }

        function uT(TT) {
          var NT, dT;
          const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
          return Math.ceil(TT + GT / 2) - Math.round(yT)
        }

        function fT() {
          var wT;
          const rT = TT.getBoundingClientRect(),
            xT = Math.ceil(rT.bottom),
            oT = function() {
              var TT, wT;
              const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
              mT = yT ? document.querySelector(RT) : null;
              const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
                xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
              return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
            }(),
            VT = function(TT) {
              if (!mT) return null;
              const wT = mT.getBoundingClientRect();
              return wT.height <= 0 ? null : MT(mT, TT) ? uT(wT.bottom) : null
            }(rT),
            AT = oT.filter((TT => {
              const wT = TT.getBoundingClientRect();
              return wT.width > 0 && wT.height > 0 && rT.left < wT.right + GT && rT.right > wT.left - GT
            }));
          if (0 === AT.length && !NT) return void ST(null, xT, VT);
          const fT = oT.find((TT => TT.matches(WT)));
          ST(uT(Math.max(null !== (wT = null === fT || void 0 === fT ? void 0 : fT.getBoundingClientRect().bottom) && void 0 !== wT ? wT : 0, ...AT.map((TT => TT.getBoundingClientRect().bottom)))), xT, VT)
        }
        VT.current = fT;
        const kT = setInterval(fT, AT);
        fT(), window.addEventListener("resize", fT);
        const XT = (0, xT.i)(rT.f, fT);
        return () => {
          VT.current = null, dT.disconnect(), clearInterval(kT), window.removeEventListener("resize", fT), XT()
        }
      }), [TT, wT, NT, yT]), (0, dT.useLayoutEffect)((() => {
        var TT;
        null === (TT = VT.current) || void 0 === TT || TT.call(VT)
      }), [YT.top, YT.belowToasts]), YT
    }
  },
  64100: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => xT,
      i: () => YT,
      j: () => oT,
      n: () => hT,
      r: () => mT,
      t: () => VT
    });
    const dT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      yT = [0, 1, 2, 0, 2, 3],
      rT = [4, 5];

    function xT(TT, wT, NT, dT, yT) {
      for (let xT = 0; xT < 6; xT++) rT.includes(xT) === yT && WT(TT, wT, NT, dT, xT)
    }

    function YT(TT, wT, NT, dT) {
      for (let yT = 0; yT < 6; yT++) WT(TT, wT, NT, dT, yT)
    }

    function GT(TT, wT, NT, dT, yT) {
      for (let rT = 0; rT < 3; rT++) {
        const [xT, GT] = [(rT + 1) % 3, (rT + 2) % 3];
        for (const oT of [-1, 1])
          for (const VT of [-1, 1]) {
            const hT = [NT[0], NT[1], NT[2]];
            hT[xT] += oT * dT[xT] / 2, hT[GT] += VT * dT[GT] / 2;
            const mT = [yT, yT, yT];
            mT[rT] = dT[rT] + yT, YT(TT, wT, hT, mT)
          }
      }
    }

    function oT(TT, wT, NT, rT, xT) {
      for (let YT = 0; YT < 6; YT++)
        for (const GT of [0, 1]) {
          const [oT, VT, hT] = [GT + 2, GT + 1, (GT + 3) % 4], mT = TT.length / 3;
          for (const [wT, yT] of [
              [GT, VT],
              [oT, VT],
              [oT, hT],
              [GT, hT]
            ])
            for (let GT = 0; GT < 3; GT++) {
              const oT = dT[3 * (4 * YT + wT) + GT],
                VT = dT[3 * (4 * YT + yT) + GT];
              TT.push((oT + (VT - oT) * xT) * rT / 2 + NT[GT])
            }
          for (const TT of yT) wT.push(mT + TT)
        }
    }

    function VT(TT, wT, NT) {
      const dT = [wT[0] - TT[0], wT[1] - TT[1], wT[2] - TT[2]],
        yT = [(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2],
        rT = [];
      for (let xT = 0; xT < 3; xT++) {
        const YT = (xT + 1) % 3,
          GT = (xT + 2) % 3;
        for (const oT of [TT[YT], wT[YT]])
          for (const VT of [TT[GT], wT[GT]]) {
            const TT = [0, 0, 0],
              wT = [NT, NT, NT];
            TT[xT] = yT[xT], wT[xT] = dT[xT] + NT, TT[YT] = oT, TT[GT] = VT, rT.push([TT, wT])
          }
      }
      return rT
    }

    function hT(TT, wT, NT) {
      const dT = wT[0][0],
        yT = [],
        rT = [];
      for (const [xT, GT] of wT) YT(yT, rT, [xT[0] - dT[0], xT[1] - dT[1], xT[2] - dT[2]], GT);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function mT(TT, wT, NT, dT) {
      const yT = [],
        rT = [];
      for (const [xT, GT, oT, VT, hT, mT] of wT) YT(yT, rT, [VT + .5, hT + .5, mT + .5], [xT, GT, oT]);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function WT(TT, wT, NT, rT, xT) {
      let [YT, GT, oT] = NT, [VT, hT, mT] = rT;
      const WT = TT.length / 3;
      for (let yT = 4 * xT; yT < 4 * xT + 4; yT++) TT.push(dT[3 * yT] * VT / 2 + YT, dT[3 * yT + 1] * hT / 2 + GT, dT[3 * yT + 2] * mT / 2 + oT);
      for (const dT of yT) wT.push(WT + dT)
    }
  },
  64617: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => KT
    });
    var dT = NT(78),
      yT = NT(4103),
      rT = NT(64622);
    const xT = [1, .62, .05],
      YT = [.35, .45, .55, .65, .55, .45].map((TT => ({
        size: .85,
        alpha: TT,
        crossed: !1
      })));
    class GT {
      constructor(TT) {
        this.api = TT, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new rT.o(TT)
      }
      Qh(TT) {
        this.cells = TT, this.shown = "", 0 === TT.length && this.meshes.dispose()
      }
      afterRender(TT) {
        if (0 === this.cells.length) return;
        this.pulseMs += TT;
        const wT = YT[Math.floor(this.pulseMs / 160) % YT.length],
          NT = new rT.l,
          dT = [];
        for (let rT = 0; rT < this.cells.length; rT += 3) {
          const [TT, yT, YT] = [this.cells[rT], this.cells[rT + 1], this.cells[rT + 2]];
          this.api.isBlockInLoadedChunk(TT, yT, YT) && 0 === this.api.getBlockId(TT, yT, YT) && (NT.add(TT, yT, YT, xT, wT), dT.push(TT, yT, YT))
        }
        const yT = `${YT.indexOf(wT)}|${dT.join(",")}`;
        yT !== this.shown && (this.shown = yT, this.meshes.show(NT.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var oT = NT(32),
      VT = NT(64257);
    const hT = "obQuestCardChanged",
      mT = "obBlockPop",
      WT = "obPhaseParty";
    class BT {
      constructor(TT) {
        this.getOneBlockPos = TT, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(TT) {
        null === this.holdTimeout ? (this.card = TT, oT.h.Xh(hT, TT, !0), "task" === TT[0] && TT[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const TT = this.pending;
          this.pending = null, null !== TT && this.receiveCard(TT)
        }), 1e3))) : this.pending = TT
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(TT) {
        oT.h.Xh(mT, TT, !0)
      }
      receiveParty(TT) {
        oT.h.Xh(WT, TT, !0)
      }
      setPointer(TT) {
        this.pointer = TT
      }
      afterRender(TT) {
        const wT = this.pointer;
        if (null === wT) return;
        const NT = this.getOneBlockPos(),
          dT = null === NT ? null : TT.projectWorldPosToViewport([NT[0] + .5, NT[1] + 1.9, NT[2] + .5]),
          yT = null !== dT && dT.x >= 0 && dT.x <= 100 && dT.y >= 0 && dT.y <= 100;
        (0, VT.e)(wT, !yT), yT && (0, VT.d)(wT, Math.round(100 * dT.x) / 100, Math.round(100 * dT.y) / 100)
      }
    }
    var FT = NT(2628),
      RT = NT(1826),
      ST = NT(1414),
      AT = NT(1513);
    let DT = 1;

    function MT() {
      const [TT, wT] = (0, dT.useState)([]), [NT, yT] = (0, dT.useState)(null);
      return (0, RT.i)(mT, (() => {
        const TT = {
          id: DT++,
          driftRem: 6 * (Math.random() - .5)
        };
        wT((wT => [...wT.slice(-4), TT])), setTimeout((() => {
          wT((wT => wT.filter((wT => wT.id !== TT.id))))
        }), 900)
      })), (0, RT.i)(WT, (TT => {
        yT({
          id: DT++,
          wire: TT
        })
      })), (0, AT.jsxs)(AT.Fragment, {
        children: [(0, AT.jsx)("div", {
          className: "OBBlockPops",
          children: TT.map((TT => (0, AT.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${TT.driftRem}rem`
            },
            children: (0, AT.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, TT.id)))
        }), null !== NT && (0, AT.jsx)(fT, {
          wire: NT.wire,
          onDone: () => {
            yT((TT => (null === TT || void 0 === TT ? void 0 : TT.id) === NT.id ? null : TT))
          }
        }, NT.id)]
      })
    }
    const uT = {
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

    function fT(TT) {
      let {
        wire: wT,
        onDone: NT
      } = TT;
      const {
        t: yT
      } = (0, ST.G)(), [rT, xT, YT, GT] = wT, oT = Object.hasOwn(uT, rT) ? yT(uT[rT]) : rT, VT = (0, dT.useRef)(NT);
      return VT.current = NT, (0, dT.useEffect)((() => {
        const TT = setTimeout((() => {
          VT.current()
        }), 5200);
        return () => {
          clearTimeout(TT)
        }
      }), []), (0, AT.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, AT.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((TT, wT) => (0, AT.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * wT % 100 + "%",
              "--ob-confetti-delay": wT % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (wT % 2 === 0 ? 1 : -1)
            }
          }, wT)))
        }), (0, AT.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": xT
          },
          children: [(0, AT.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: yT("oneblockGame:obPartyUnlocked", {
              phase: oT
            })
          }), YT.length > 0 && (0, AT.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, AT.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: yT("oneblockGame:obPartyNewBlocks")
            }), YT.map((TT => (0, AT.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, AT.jsx)(FT.b, {
                itemName: TT,
                amount: 1
              })
            }, TT)))]
          }), GT && (0, AT.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, AT.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, AT.jsx)(FT.b, {
                itemName: "Chest",
                amount: 1
              })
            }), yT("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var kT = NT(1318),
      XT = NT.n(kT),
      UT = NT(37589);
    const lT = {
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

    function bT(TT) {
      let {
        hud: wT
      } = TT;
      const NT = (0, RT.j)(hT, wT.getCard());
      if ("none" === NT[0] || void 0 === lT[NT[1]]) return null;
      const [, dT, yT, rT, xT, YT, GT, oT, VT, mT] = NT;
      return (0, AT.jsxs)(AT.Fragment, {
        children: [(0, AT.jsx)(gT, {
          task: lT[dT],
          progress: yT,
          goal: rT,
          completed: xT,
          mineFirst: YT,
          pickBlockKey: mT,
          plains: "reach_plains" === dT ? null : {
            blocksMined: GT,
            plainsAt: oT
          },
          touch: VT
        }, dT), "mine_1" === dT && 0 === yT && !xT && (0, AT.jsx)(LT, {
          hud: wT
        })]
      })
    }

    function gT(TT) {
      let {
        task: wT,
        progress: NT,
        goal: yT,
        completed: rT,
        mineFirst: xT,
        pickBlockKey: YT,
        plains: GT,
        touch: oT
      } = TT;
      const {
        t: VT
      } = (0, ST.G)(), [hT, mT] = (0, dT.useState)(null), WT = (0, UT.E)(hT);
      let BT = VT(oT && wT.touchKey ? wT.touchKey : wT.key);
      return null !== YT ? BT = VT("oneblockGame:obPickABlock", {
        key: YT
      }) : xT > 0 && (BT = VT("oneblockGame:obMineFirst", {
        count: xT
      })), (0, AT.jsx)("div", {
        className: XT()("OBQuestCardContainer", {
          Below: WT
        }),
        children: (0, AT.jsxs)("div", {
          ref: mT,
          className: XT()("OBQuestCard", {
            Completed: rT,
            Short: xT > 0 || null !== YT
          }),
          role: "status",
          children: [(0, AT.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, AT.jsx)(FT.b, {
              itemName: wT.icon,
              amount: 1
            }), rT && (0, AT.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, AT.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, AT.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: BT
            }), yT > 1 && (0, AT.jsx)(eT, {
              className: "OBQuestCardTaskBar",
              progress: NT,
              goal: yT
            }), null !== GT && GT.blocksMined < GT.plainsAt && (0, AT.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, AT.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: VT("oneblockGame:obCardPlainsIn", {
                  count: GT.plainsAt - GT.blocksMined
                })
              }), (0, AT.jsx)(eT, {
                className: "OBQuestCardPlainsBar",
                progress: GT.blocksMined,
                goal: GT.plainsAt,
                hideCount: !0
              })]
            })]
          }), rT && (0, AT.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function eT(TT) {
      let {
        className: wT,
        progress: NT,
        goal: dT,
        hideCount: yT = !1
      } = TT;
      const rT = Math.min(NT, dT);
      return (0, AT.jsxs)("div", {
        className: XT()("OBQuestCardBar", wT),
        children: [(0, AT.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": dT,
          "aria-valuenow": rT,
          children: (0, AT.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${dT>0?rT/dT:0})`
            }
          })
        }), !yT && (0, AT.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [rT, "/", dT]
        })]
      })
    }

    function LT(TT) {
      let {
        hud: wT
      } = TT;
      return (0, AT.jsx)("div", {
        ref: TT => {
          wT.setPointer(TT)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, AT.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const ET = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const iT = 6400;

    function cT(TT, wT) {
      const NT = Math.ceil((TT - 3200) / iT);
      if (NT !== Math.ceil((wT - 3200) / iT) || NT <= 0) return null;
      const dT = NT * iT + 6;
      return [dT, 10, dT]
    }
    const KT = function(TT, wT, NT, rT) {
      let xT, {
          localPlayerId: YT
        } = rT,
        oT = [],
        VT = null,
        hT = null;
      const mT = new BT((() => {
        const TT = xT.getPositionView(YT);
        return null === TT ? null : cT(TT[0], TT[2])
      }));
      return {
        onCreate: TT => {
          xT = TT, VT = new GT(xT), hT = (0, yT.W)((0, dT.createElement)(dT.Fragment, null, (0, dT.createElement)(bT, {
            hud: mT
          }), (0, dT.createElement)(MT)))
        },
        onClose: () => {
          var TT, wT;
          null === (TT = hT) || void 0 === TT || TT(), mT.dispose(), null === (wT = VT) || void 0 === wT || wT.dispose(), VT = null
        },
        onReceivedMessageFromServer: (TT, wT) => {
          if ("oneBlockNextBlocks" === TT) oT = wT.blocks.map((TT => xT.blockNameToBlockId(TT)));
          else if ("obQuestCard" === TT) mT.receiveCard(wT);
          else if ("obGhostLedge" === TT) {
            var NT;
            null === (NT = VT) || void 0 === NT || NT.Qh(wT)
          } else "obBlockPop" === TT ? mT.receivePop(wT) : "obPhaseParty" === TT && mT.receiveParty(wT)
        },
        onAfterRender: (TT, wT) => {
          var NT;
          null === (NT = VT) || void 0 === NT || NT.afterRender(TT), mT.afterRender(wT)
        },
        wm: () => {
          if (0 === oT.length) return;
          const TT = xT.getPositionView(YT),
            wT = cT(TT[0], TT[2]);
          if (!wT) return;
          const [NT, dT, yT] = wT;
          if (xT.isBlockInLoadedChunk(NT, dT, yT) && 0 === xT.getBlockId(NT, dT, yT)) {
            const TT = oT.shift();
            xT.setBlockId(NT, dT, yT, TT)
          }
        },
        onPlayerAltAction: (TT, wT, NT, dT, yT, rT) => {
          ! function(TT, wT, NT, dT) {
            if (!NT || "Mesh" !== TT.getEntityType(NT)) return !1;
            const yT = ET[TT.getEntityName(NT)];
            !!yT && TT.openShop(wT, dT, yT)
          }(xT, TT, rT, !1)
        }
      }
    }
  },
  64622: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      d: () => GT,
      h: () => xT,
      l: () => oT,
      o: () => VT
    });
    var dT = NT(64625),
      yT = NT(64100);
    const rT = .35,
      xT = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      YT = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      GT = [.95, .2, .15];
    class oT {
      constructor() {
        this.groups = []
      }
      add(TT, wT, NT, yT, rT) {
        let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dT.b;
        for (const dT of this.groups)
          if (mT(dT, yT, rT)) return dT.cells.push(TT, wT, NT), void dT.boxes.push(xT);
        this.groups.push({
          rgb: yT,
          look: rT,
          cells: [TT, wT, NT],
          boxes: [xT]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class VT {
      constructor(TT) {
        this.api = TT, this.shown = []
      }
      show(TT) {
        const wT = [];
        for (const NT of TT) {
          const TT = this.shown.findIndex((TT => {
            let {
              group: wT
            } = TT;
            return mT(wT, NT.rgb, NT.look) && WT(wT, NT)
          })); - 1 === TT ? wT.push(this.build(NT)) : (wT.push(this.shown[TT]), this.shown.splice(TT, 1))
        }
        this.dispose(), this.shown = wT
      }
      dispose() {
        for (const {
            meshes: TT
          }
          of this.shown)
          for (const wT of TT) this.api.disposeGameMesh(wT);
        this.shown = []
      }
      build(TT) {
        const {
          rgb: wT,
          look: NT,
          boxes: dT
        } = TT, xT = [wT[0] + (1 - wT[0]) * rT, wT[1] + (1 - wT[1]) * rT, wT[2] + (1 - wT[2]) * rT], YT = [this.buildMesh(TT.cells, wT, NT.alpha, ((TT, wT, yT, rT) => {
          hT(TT, wT, yT, dT[rT], NT.size, !1)
        })), this.buildMesh(TT.cells, xT, NT.alpha, ((TT, wT, yT, rT) => {
          hT(TT, wT, yT, dT[rT], NT.size, !0)
        }))];
        return NT.crossed && YT.push(this.buildMesh(TT.cells, wT, .9, ((TT, wT, dT) => {
          (0, yT.j)(TT, wT, dT, NT.size + .01, .12)
        }))), {
          group: TT,
          meshes: YT
        }
      }
      buildMesh(TT, wT, NT, dT) {
        const yT = [TT[0], TT[1], TT[2]],
          rT = [],
          xT = [];
        for (let YT = 0; YT < TT.length; YT += 3) dT(rT, xT, [TT[YT] - yT[0] + .5, TT[YT + 1] - yT[1] + .5, TT[YT + 2] - yT[2] + .5], YT / 3);
        return this.api.createGameMesh({
          positions: rT,
          indices: xT
        }, {
          rgb: [wT[0], wT[1], wT[2]],
          alpha: NT
        }, yT)
      }
    }

    function hT(TT, wT, NT, dT, rT, xT) {
      for (let YT = 0; YT < dT.length; YT += 6) {
        const GT = [0, 0, 0],
          oT = [0, 0, 0];
        for (let TT = 0; TT < 3; TT++) GT[TT] = NT[TT] + ((dT[YT + TT] + dT[YT + TT + 3]) / 2 - .5) * rT, oT[TT] = (dT[YT + TT + 3] - dT[YT + TT]) * rT;
        (0, yT.g)(TT, wT, GT, oT, xT)
      }
    }

    function mT(TT, wT, NT) {
      return TT.rgb[0] === wT[0] && TT.rgb[1] === wT[1] && TT.rgb[2] === wT[2] && TT.look === NT
    }

    function WT(TT, wT) {
      if (TT.cells.length !== wT.cells.length) return !1;
      for (let NT = 0; NT < TT.cells.length; NT++)
        if (TT.cells[NT] !== wT.cells[NT]) return !1;
      return TT.boxes.every(((TT, NT) => TT === wT.boxes[NT]))
    }
  },
  64257: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT) {
      let wT = dT.get(TT);
      return wT || (wT = {
        hidden: TT.hidden,
        x: NaN,
        y: NaN
      }, dT.set(TT, wT)), wT
    }

    function rT(TT, wT) {
      const NT = yT(TT);
      NT.hidden !== wT && (NT.hidden = wT, TT.hidden = wT)
    }

    function xT(TT, wT, NT) {
      const dT = yT(TT);
      dT.x === wT && dT.y === NT || (dT.x = wT, dT.y = NT, TT.style.translate = `${wT}vw ${NT}vh`)
    }
  },
  64625: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => hT
    });
    var dT = NT(12068),
      yT = NT(12083),
      rT = NT(12105);
    const xT = [0, 0, 0, 1, 1, 1],
      YT = (0, yT.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      GT = (0, yT.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      oT = (0, yT.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      VT = [0, 1, 2, 3].map((TT => (0, yT.c)((0, yT.l)([
        [3, 2, 0, 5, 7, 3]
      ], TT))));

    function hT(TT) {
      const {
        xR: wT,
        model: NT,
        blockModel: yT,
        meta: hT
      } = dT.i[TT];
      return void 0 !== wT ? wT : "CentreCross" === NT ? YT : null !== yT && void 0 !== yT && yT.startsWith("torch") ? hT.halfblockPlacement === rT.c.side ? VT[hT.rot - 1] : hT.halfblockPlacement === rT.c.top ? oT : GT : xT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);