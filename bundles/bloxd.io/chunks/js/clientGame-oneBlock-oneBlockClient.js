export const id = 27;
export const ids = [27];
export const modules = {
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  42736: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => bt,
      g: () => Ut,
      h: () => et,
      j: () => mt,
      m: () => Tt,
      o: () => kt
    });
    const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Rt = [0, 1, 2, 0, 2, 3],
      At = [4, 5];

    function bt(tt, pt, ht, Lt, Rt) {
      for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
    }

    function Ut(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < 6; Rt++) Ot(tt, pt, ht, Lt, Rt)
    }

    function Gt(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < 3; At++) {
        const [bt, Gt] = [(At + 1) % 3, (At + 2) % 3];
        for (const et of [-1, 1])
          for (const kt of [-1, 1]) {
            const mt = [ht[0], ht[1], ht[2]];
            mt[bt] += et * Lt[bt] / 2, mt[Gt] += kt * Lt[Gt] / 2;
            const Tt = [Rt, Rt, Rt];
            Tt[At] = Lt[At] + Rt, Ut(tt, pt, mt, Tt)
          }
      }
    }

    function et(tt, pt, ht, At, bt) {
      for (let Ut = 0; Ut < 6; Ut++)
        for (const Gt of [0, 1]) {
          const [et, kt, mt] = [Gt + 2, Gt + 1, (Gt + 3) % 4], Tt = tt.length / 3;
          for (const [pt, Rt] of [
              [Gt, kt],
              [et, kt],
              [et, mt],
              [Gt, mt]
            ])
            for (let Gt = 0; Gt < 3; Gt++) {
              const et = Lt[3 * (4 * Ut + pt) + Gt],
                kt = Lt[3 * (4 * Ut + Rt) + Gt];
              tt.push((et + (kt - et) * bt) * At / 2 + ht[Gt])
            }
          for (const tt of Rt) pt.push(Tt + tt)
        }
    }

    function kt(tt, pt, ht) {
      const Lt = [pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2]],
        Rt = [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2],
        At = [];
      for (let bt = 0; bt < 3; bt++) {
        const Ut = (bt + 1) % 3,
          Gt = (bt + 2) % 3;
        for (const et of [tt[Ut], pt[Ut]])
          for (const kt of [tt[Gt], pt[Gt]]) {
            const tt = [0, 0, 0],
              pt = [ht, ht, ht];
            tt[bt] = Rt[bt], pt[bt] = Lt[bt] + ht, tt[Ut] = et, tt[Gt] = kt, At.push([tt, pt])
          }
      }
      return At
    }

    function mt(tt, pt, ht) {
      const Lt = pt[0][0],
        Rt = [],
        At = [];
      for (const [bt, Gt] of pt) Ut(Rt, At, [bt[0] - Lt[0], bt[1] - Lt[1], bt[2] - Lt[2]], Gt);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = [],
        At = [];
      for (const [bt, Gt, et, kt, mt, Tt] of pt) Ut(Rt, At, [kt + .5, mt + .5, Tt + .5], [bt, Gt, et]);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Ot(tt, pt, ht, At, bt) {
      let [Ut, Gt, et] = ht, [kt, mt, Tt] = At;
      const Ot = tt.length / 3;
      for (let Rt = 4 * bt; Rt < 4 * bt + 4; Rt++) tt.push(Lt[3 * Rt] * kt / 2 + Ut, Lt[3 * Rt + 1] * mt / 2 + Gt, Lt[3 * Rt + 2] * Tt / 2 + et);
      for (const Lt of Rt) pt.push(Ot + Lt)
    }
  },
  44007: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Pt
    });
    var Lt = ht(64),
      Rt = ht(3981),
      At = ht(44010);
    const bt = [1, .62, .05],
      Ut = [.35, .45, .55, .65, .55, .45].map((tt => ({
        size: .85,
        alpha: tt,
        crossed: !1
      })));
    class Gt {
      constructor(tt) {
        this.api = tt, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new At.n(tt)
      }
      dm(tt) {
        this.cells = tt, this.shown = "", 0 === tt.length && this.meshes.dispose()
      }
      afterRender(tt) {
        if (0 === this.cells.length) return;
        this.pulseMs += tt;
        const pt = Ut[Math.floor(this.pulseMs / 160) % Ut.length],
          ht = new At.k,
          Lt = [];
        for (let At = 0; At < this.cells.length; At += 3) {
          const [tt, Rt, Ut] = [this.cells[At], this.cells[At + 1], this.cells[At + 2]];
          this.api.isBlockInLoadedChunk(tt, Rt, Ut) && 0 === this.api.getBlockId(tt, Rt, Ut) && (ht.add(tt, Rt, Ut, bt, pt), Lt.push(tt, Rt, Ut))
        }
        const Rt = `${Ut.indexOf(pt)}|${Lt.join(",")}`;
        Rt !== this.shown && (this.shown = Rt, this.meshes.show(ht.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var et = ht(26),
      kt = ht(42711);
    const mt = "obQuestCardChanged",
      Tt = "obBlockPop",
      Ot = "obPhaseParty";
    class rt {
      constructor(tt) {
        this.getOneBlockPos = tt, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(tt) {
        null === this.holdTimeout ? (this.card = tt, et.m.bm(mt, tt, !0), "task" === tt[0] && tt[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const tt = this.pending;
          this.pending = null, null !== tt && this.receiveCard(tt)
        }), 1e3))) : this.pending = tt
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(tt) {
        et.m.bm(Tt, tt, !0)
      }
      receiveParty(tt) {
        et.m.bm(Ot, tt, !0)
      }
      setPointer(tt) {
        this.pointer = tt
      }
      afterRender(tt) {
        const pt = this.pointer;
        if (null === pt) return;
        const ht = this.getOneBlockPos(),
          Lt = null === ht ? null : tt.projectWorldPosToViewport([ht[0] + .5, ht[1] + 1.9, ht[2] + .5]),
          Rt = null !== Lt && Lt.x >= 0 && Lt.x <= 100 && Lt.y >= 0 && Lt.y <= 100;
        (0, kt.f)(pt, !Rt), Rt && (0, kt.d)(pt, Math.round(100 * Lt.x) / 100, Math.round(100 * Lt.y) / 100)
      }
    }
    var ft = ht(2509),
      Kt = ht(1760),
      it = ht(1418),
      qt = ht(1504);
    let ot = 1;

    function It() {
      const [tt, pt] = (0, Lt.useState)([]), [ht, Rt] = (0, Lt.useState)(null);
      return (0, Kt.e)(Tt, (() => {
        const tt = {
          id: ot++,
          driftRem: 6 * (Math.random() - .5)
        };
        pt((pt => [...pt.slice(-4), tt])), setTimeout((() => {
          pt((pt => pt.filter((pt => pt.id !== tt.id))))
        }), 900)
      })), (0, Kt.e)(Ot, (tt => {
        Rt({
          id: ot++,
          wire: tt
        })
      })), (0, qt.jsxs)(qt.Fragment, {
        children: [(0, qt.jsx)("div", {
          className: "OBBlockPops",
          children: tt.map((tt => (0, qt.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${tt.driftRem}rem`
            },
            children: (0, qt.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, tt.id)))
        }), null !== ht && (0, qt.jsx)(Yt, {
          wire: ht.wire,
          onDone: () => {
            Rt((tt => (null === tt || void 0 === tt ? void 0 : tt.id) === ht.id ? null : tt))
          }
        }, ht.id)]
      })
    }
    const Qt = {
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

    function Yt(tt) {
      let {
        wire: pt,
        onDone: ht
      } = tt;
      const {
        t: Rt
      } = (0, it.A)(), [At, bt, Ut, Gt] = pt, et = Object.hasOwn(Qt, At) ? Rt(Qt[At]) : At, kt = (0, Lt.useRef)(ht);
      return kt.current = ht, (0, Lt.useEffect)((() => {
        const tt = setTimeout((() => {
          kt.current()
        }), 5200);
        return () => {
          clearTimeout(tt)
        }
      }), []), (0, qt.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, qt.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((tt, pt) => (0, qt.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * pt % 100 + "%",
              "--ob-confetti-delay": pt % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (pt % 2 === 0 ? 1 : -1)
            }
          }, pt)))
        }), (0, qt.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": bt
          },
          children: [(0, qt.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Rt("oneblockGame:obPartyUnlocked", {
              phase: et
            })
          }), Ut.length > 0 && (0, qt.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, qt.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Rt("oneblockGame:obPartyNewBlocks")
            }), Ut.map((tt => (0, qt.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, qt.jsx)(ft.e, {
                itemName: tt,
                amount: 1
              })
            }, tt)))]
          }), Gt && (0, qt.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, qt.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, qt.jsx)(ft.e, {
                itemName: "Chest",
                amount: 1
              })
            }), Rt("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Bt = ht(1330),
      Dt = ht.n(Bt),
      Mt = ht(37614);
    const Ct = {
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

    function jt(tt) {
      let {
        hud: pt
      } = tt;
      const ht = (0, Kt.i)(mt, pt.getCard());
      if ("none" === ht[0] || void 0 === Ct[ht[1]]) return null;
      const [, Lt, Rt, At, bt, Ut, Gt, et, kt, Tt] = ht;
      return (0, qt.jsxs)(qt.Fragment, {
        children: [(0, qt.jsx)(lt, {
          task: Ct[Lt],
          progress: Rt,
          goal: At,
          completed: bt,
          mineFirst: Ut,
          pickBlockKey: Tt,
          plains: "reach_plains" === Lt ? null : {
            blocksMined: Gt,
            plainsAt: et
          },
          touch: kt
        }, Lt), "mine_1" === Lt && 0 === Rt && !bt && (0, qt.jsx)(st, {
          hud: pt
        })]
      })
    }

    function lt(tt) {
      let {
        task: pt,
        progress: ht,
        goal: Rt,
        completed: At,
        mineFirst: bt,
        pickBlockKey: Ut,
        plains: Gt,
        touch: et
      } = tt;
      const {
        t: kt
      } = (0, it.A)(), [mt, Tt] = (0, Lt.useState)(null), Ot = (0, Mt.o)(mt);
      let rt = kt(et && pt.touchKey ? pt.touchKey : pt.key);
      return null !== Ut ? rt = kt("oneblockGame:obPickABlock", {
        key: Ut
      }) : bt > 0 && (rt = kt("oneblockGame:obMineFirst", {
        count: bt
      })), (0, qt.jsx)("div", {
        className: Dt()("OBQuestCardContainer", {
          Below: Ot
        }),
        children: (0, qt.jsxs)("div", {
          ref: Tt,
          className: Dt()("OBQuestCard", {
            Completed: At,
            Short: bt > 0 || null !== Ut
          }),
          role: "status",
          children: [(0, qt.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, qt.jsx)(ft.e, {
              itemName: pt.icon,
              amount: 1
            }), At && (0, qt.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, qt.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, qt.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: rt
            }), Rt > 1 && (0, qt.jsx)(Xt, {
              className: "OBQuestCardTaskBar",
              progress: ht,
              goal: Rt
            }), null !== Gt && Gt.blocksMined < Gt.plainsAt && (0, qt.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, qt.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: kt("oneblockGame:obCardPlainsIn", {
                  count: Gt.plainsAt - Gt.blocksMined
                })
              }), (0, qt.jsx)(Xt, {
                className: "OBQuestCardPlainsBar",
                progress: Gt.blocksMined,
                goal: Gt.plainsAt,
                hideCount: !0
              })]
            })]
          }), At && (0, qt.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Xt(tt) {
      let {
        className: pt,
        progress: ht,
        goal: Lt,
        hideCount: Rt = !1
      } = tt;
      const At = Math.min(ht, Lt);
      return (0, qt.jsxs)("div", {
        className: Dt()("OBQuestCardBar", pt),
        children: [(0, qt.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Lt,
          "aria-valuenow": At,
          children: (0, qt.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Lt>0?At/Lt:0})`
            }
          })
        }), !Rt && (0, qt.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [At, "/", Lt]
        })]
      })
    }

    function st(tt) {
      let {
        hud: pt
      } = tt;
      return (0, qt.jsx)("div", {
        ref: tt => {
          pt.setPointer(tt)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, qt.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const dt = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Wt = 6400;

    function ut(tt, pt) {
      const ht = Math.ceil((tt - 3200) / Wt);
      if (ht !== Math.ceil((pt - 3200) / Wt) || ht <= 0) return null;
      const Lt = ht * Wt + 6;
      return [Lt, 10, Lt]
    }
    const Pt = function(tt, pt, ht, At) {
      let bt, {
          localPlayerId: Ut
        } = At,
        et = [],
        kt = null,
        mt = null;
      const Tt = new rt((() => {
        const tt = bt.getPositionView(Ut);
        return null === tt ? null : ut(tt[0], tt[2])
      }));
      return {
        onCreate: tt => {
          bt = tt, kt = new Gt(bt), mt = (0, Rt.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(jt, {
            hud: Tt
          }), (0, Lt.createElement)(It)))
        },
        onClose: () => {
          var tt, pt;
          null === (tt = mt) || void 0 === tt || tt(), Tt.dispose(), null === (pt = kt) || void 0 === pt || pt.dispose(), kt = null
        },
        onReceivedMessageFromServer: (tt, pt) => {
          if ("oneBlockNextBlocks" === tt) et = pt.blocks.map((tt => bt.blockNameToBlockId(tt)));
          else if ("obQuestCard" === tt) Tt.receiveCard(pt);
          else if ("obGhostLedge" === tt) {
            var ht;
            null === (ht = kt) || void 0 === ht || ht.dm(pt)
          } else "obBlockPop" === tt ? Tt.receivePop(pt) : "obPhaseParty" === tt && Tt.receiveParty(pt)
        },
        onAfterRender: (tt, pt) => {
          var ht;
          null === (ht = kt) || void 0 === ht || ht.afterRender(tt), Tt.afterRender(pt)
        },
        Pm: () => {
          if (0 === et.length) return;
          const tt = bt.getPositionView(Ut),
            pt = ut(tt[0], tt[2]);
          if (!pt) return;
          const [ht, Lt, Rt] = pt;
          if (bt.isBlockInLoadedChunk(ht, Lt, Rt) && 0 === bt.getBlockId(ht, Lt, Rt)) {
            const tt = et.shift();
            bt.setBlockId(ht, Lt, Rt, tt)
          }
        },
        onPlayerAltAction: (tt, pt, ht, Lt, Rt, At) => {
          ! function(tt, pt, ht, Lt) {
            if (!ht || "Mesh" !== tt.getEntityType(ht)) return !1;
            const Rt = dt[tt.getEntityName(ht)];
            !!Rt && tt.openShop(pt, Lt, Rt)
          }(bt, tt, At, !1)
        }
      }
    }
  },
  44010: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      f: () => Gt,
      i: () => bt,
      k: () => et,
      n: () => kt
    });
    var Lt = ht(44015),
      Rt = ht(42736);
    const At = .35,
      bt = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ut = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Gt = [.95, .2, .15];
    class et {
      constructor() {
        this.groups = []
      }
      add(tt, pt, ht, Rt, At) {
        let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Lt.c;
        for (const Lt of this.groups)
          if (Tt(Lt, Rt, At)) return Lt.cells.push(tt, pt, ht), void Lt.boxes.push(bt);
        this.groups.push({
          rgb: Rt,
          look: At,
          cells: [tt, pt, ht],
          boxes: [bt]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class kt {
      constructor(tt) {
        this.api = tt, this.shown = []
      }
      show(tt) {
        const pt = [];
        for (const ht of tt) {
          const tt = this.shown.findIndex((tt => {
            let {
              group: pt
            } = tt;
            return Tt(pt, ht.rgb, ht.look) && Ot(pt, ht)
          })); - 1 === tt ? pt.push(this.build(ht)) : (pt.push(this.shown[tt]), this.shown.splice(tt, 1))
        }
        this.dispose(), this.shown = pt
      }
      dispose() {
        for (const {
            meshes: tt
          }
          of this.shown)
          for (const pt of tt) this.api.disposeGameMesh(pt);
        this.shown = []
      }
      build(tt) {
        const {
          rgb: pt,
          look: ht,
          boxes: Lt
        } = tt, bt = [pt[0] + (1 - pt[0]) * At, pt[1] + (1 - pt[1]) * At, pt[2] + (1 - pt[2]) * At], Ut = [this.buildMesh(tt.cells, pt, ht.alpha, ((tt, pt, Rt, At) => {
          mt(tt, pt, Rt, Lt[At], ht.size, !1)
        })), this.buildMesh(tt.cells, bt, ht.alpha, ((tt, pt, Rt, At) => {
          mt(tt, pt, Rt, Lt[At], ht.size, !0)
        }))];
        return ht.crossed && Ut.push(this.buildMesh(tt.cells, pt, .9, ((tt, pt, Lt) => {
          (0, Rt.h)(tt, pt, Lt, ht.size + .01, .12)
        }))), {
          group: tt,
          meshes: Ut
        }
      }
      buildMesh(tt, pt, ht, Lt) {
        const Rt = [tt[0], tt[1], tt[2]],
          At = [],
          bt = [];
        for (let Ut = 0; Ut < tt.length; Ut += 3) Lt(At, bt, [tt[Ut] - Rt[0] + .5, tt[Ut + 1] - Rt[1] + .5, tt[Ut + 2] - Rt[2] + .5], Ut / 3);
        return this.api.createGameMesh({
          positions: At,
          indices: bt
        }, {
          rgb: [pt[0], pt[1], pt[2]],
          alpha: ht
        }, Rt)
      }
    }

    function mt(tt, pt, ht, Lt, At, bt) {
      for (let Ut = 0; Ut < Lt.length; Ut += 6) {
        const Gt = [0, 0, 0],
          et = [0, 0, 0];
        for (let tt = 0; tt < 3; tt++) Gt[tt] = ht[tt] + ((Lt[Ut + tt] + Lt[Ut + tt + 3]) / 2 - .5) * At, et[tt] = (Lt[Ut + tt + 3] - Lt[Ut + tt]) * At;
        (0, Rt.f)(tt, pt, Gt, et, bt)
      }
    }

    function Tt(tt, pt, ht) {
      return tt.rgb[0] === pt[0] && tt.rgb[1] === pt[1] && tt.rgb[2] === pt[2] && tt.look === ht
    }

    function Ot(tt, pt) {
      if (tt.cells.length !== pt.cells.length) return !1;
      for (let ht = 0; ht < tt.cells.length; ht++)
        if (tt.cells[ht] !== pt.cells[ht]) return !1;
      return tt.boxes.every(((tt, ht) => tt === pt.boxes[ht]))
    }
  },
  42711: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      let pt = Lt.get(tt);
      return pt || (pt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, Lt.set(tt, pt)), pt
    }

    function At(tt, pt) {
      const ht = Rt(tt);
      ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
    }

    function bt(tt, pt, ht) {
      const Lt = Rt(tt);
      Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
    }
  },
  44015: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      e: () => mt
    });
    var Lt = ht(11932),
      Rt = ht(11967),
      At = ht(11984);
    const bt = [0, 0, 0, 1, 1, 1],
      Ut = (0, Rt.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Gt = (0, Rt.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      et = (0, Rt.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      kt = [0, 1, 2, 3].map((tt => (0, Rt.b)((0, Rt.i)([
        [3, 2, 0, 5, 7, 3]
      ], tt))));

    function mt(tt) {
      const {
        jK: pt,
        model: ht,
        blockModel: Rt,
        meta: mt
      } = Lt.g[tt];
      return void 0 !== pt ? pt : "CentreCross" === ht ? Ut : null !== Rt && void 0 !== Rt && Rt.startsWith("torch") ? mt.halfblockPlacement === At.c.side ? kt[mt.rot - 1] : mt.halfblockPlacement === At.c.top ? et : Gt : bt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);