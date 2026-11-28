export const id = 25;
export const ids = [25];
export const modules = {
  38187: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      h: () => Ct,
      i: () => Jt,
      m: () => Tt
    });
    var dt = bt(44),
      qt = bt(4334),
      Kt = bt(3518),
      Wt = bt(19);
    const Dt = 8,
      Qt = "InGameHeaderContainer",
      Ct = "TopRightElements";

    function Jt(tt) {
      const [jt] = (0, qt.c)(), [bt, Kt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const jt = document.querySelector(`.${Qt}`),
          bt = document.querySelector(`.${Ct}`),
          dt = () => {
            const dt = tt.getBoundingClientRect(),
              qt = jt ? jt.getBoundingClientRect().right : 0,
              Wt = bt ? bt.getBoundingClientRect().left : window.innerWidth,
              Qt = dt.left < qt + Dt,
              Ct = dt.right > Wt - Dt;
            Kt(Qt || Ct)
          };
        dt();
        const qt = new ResizeObserver(dt);
        return qt.observe(tt), jt && qt.observe(jt), bt && qt.observe(bt), () => {
          qt.disconnect()
        }
      }), [tt, jt]), bt
    }
    const Vt = `.InGameUi .${Qt}`,
      pt = [Vt, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      It = 1e3;

    function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [qt, Qt] = (0, dt.useState)(null);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const dt = new ResizeObserver((() => {
          Ct()
        }));
        dt.observe(tt), jt && jt !== tt && dt.observe(jt);
        let qt = [];

        function Ct() {
          var Kt, Wt, Ct;
          const Jt = tt.getBoundingClientRect(),
            It = function() {
              const tt = pt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              for (const jt of tt) qt.includes(jt) || dt.observe(jt);
              for (const jt of qt) tt.includes(jt) || dt.unobserve(jt);
              return qt = tt, tt
            }(),
            Tt = It.filter((tt => {
              const jt = tt.getBoundingClientRect();
              return jt.width > 0 && jt.height > 0 && Jt.left < jt.right + Dt && Jt.right > jt.left - Dt
            }));
          if (0 === Tt.length && !bt) return void Qt(null);
          const nt = It.find((tt => tt.matches(Vt))),
            ot = Math.max(null !== (Kt = null === nt || void 0 === nt ? void 0 : nt.getBoundingClientRect().bottom) && void 0 !== Kt ? Kt : 0, ...Tt.map((tt => tt.getBoundingClientRect().bottom))),
            rt = null !== (Wt = null === jt || void 0 === jt || null === (Ct = jt.offsetParent) || void 0 === Ct ? void 0 : Ct.getBoundingClientRect().top) && void 0 !== Wt ? Wt : 0;
          Qt(Math.ceil(ot + Dt / 2) - Math.round(rt))
        }
        const Jt = setInterval(Ct, It);
        Ct(), window.addEventListener("resize", Ct);
        const Tt = (0, Wt.o)(Kt.g, Ct);
        return () => {
          dt.disconnect(), clearInterval(Jt), window.removeEventListener("resize", Ct), Tt()
        }
      }), [tt, jt, bt]), qt
    }
  },
  39990: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => Dt,
      f: () => Qt
    });
    const dt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qt = [0, 1, 2, 0, 2, 3],
      Kt = [4, 5];

    function Wt(tt, jt, bt, dt, qt) {
      for (let Wt = 0; Wt < 6; Wt++) Kt.includes(Wt) === qt && Ct(tt, jt, bt, dt, Wt)
    }

    function Dt(tt, jt, bt, dt) {
      for (let qt = 0; qt < 6; qt++) Ct(tt, jt, bt, dt, qt)
    }

    function Qt(tt, jt, bt, Kt, Wt) {
      for (let Dt = 0; Dt < 6; Dt++)
        for (const Qt of [0, 1]) {
          const [Ct, Jt, Vt] = [Qt + 2, Qt + 1, (Qt + 3) % 4], pt = tt.length / 3;
          for (const [jt, qt] of [
              [Qt, Jt],
              [Ct, Jt],
              [Ct, Vt],
              [Qt, Vt]
            ])
            for (let Qt = 0; Qt < 3; Qt++) {
              const Ct = dt[3 * (4 * Dt + jt) + Qt],
                Jt = dt[3 * (4 * Dt + qt) + Qt];
              tt.push((Ct + (Jt - Ct) * Wt) * Kt / 2 + bt[Qt])
            }
          for (const tt of qt) jt.push(pt + tt)
        }
    }

    function Ct(tt, jt, bt, Kt, Wt) {
      let [Dt, Qt, Ct] = bt, [Jt, Vt, pt] = Kt;
      const It = tt.length / 3;
      for (let qt = 4 * Wt; qt < 4 * Wt + 4; qt++) tt.push(dt[3 * qt] * Jt / 2 + Dt, dt[3 * qt + 1] * Vt / 2 + Qt, dt[3 * qt + 2] * pt / 2 + Ct);
      for (const dt of qt) jt.push(It + dt)
    }
  },
  41028: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Ut
    });
    var dt = bt(44),
      qt = bt(3398),
      Kt = bt(41035);
    const Wt = [1, .62, .05],
      Dt = [.35, .45, .55, .65, .55, .45].map((tt => ({
        size: .85,
        alpha: tt,
        crossed: !1
      })));
    class Qt {
      constructor(tt) {
        this.api = tt, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Kt.p(tt)
      }
      RJ(tt) {
        this.cells = tt, this.shown = "", 0 === tt.length && this.meshes.dispose()
      }
      afterRender(tt) {
        if (0 === this.cells.length) return;
        this.pulseMs += tt;
        const jt = Dt[Math.floor(this.pulseMs / 160) % Dt.length],
          bt = new Kt.n,
          dt = [];
        for (let Kt = 0; Kt < this.cells.length; Kt += 3) {
          const [tt, qt, Dt] = [this.cells[Kt], this.cells[Kt + 1], this.cells[Kt + 2]];
          this.api.isBlockInLoadedChunk(tt, qt, Dt) && 0 === this.api.getBlockId(tt, qt, Dt) && (bt.add(tt, qt, Dt, Wt, jt), dt.push(tt, qt, Dt))
        }
        const qt = `${Dt.indexOf(jt)}|${dt.join(",")}`;
        qt !== this.shown && (this.shown = qt, this.meshes.show(bt.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Ct = bt(19),
      Jt = bt(39960);
    const Vt = "obQuestCardChanged",
      pt = "obBlockPop",
      It = "obPhaseParty";
    class Tt {
      constructor(tt) {
        this.getOneBlockPos = tt, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(tt) {
        null === this.holdTimeout ? (this.card = tt, Ct.k.kC(Vt, tt, !0), "task" === tt[0] && tt[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const tt = this.pending;
          this.pending = null, null !== tt && this.receiveCard(tt)
        }), 1e3))) : this.pending = tt
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(tt) {
        Ct.k.kC(pt, tt, !0)
      }
      receiveParty(tt) {
        Ct.k.kC(It, tt, !0)
      }
      setPointer(tt) {
        this.pointer = tt
      }
      afterRender(tt) {
        const jt = this.pointer;
        if (null === jt) return;
        const bt = this.getOneBlockPos(),
          dt = null === bt ? null : tt.projectWorldPosToViewport([bt[0] + .5, bt[1] + 1.9, bt[2] + .5]),
          qt = null !== dt && dt.x >= 0 && dt.x <= 100 && dt.y >= 0 && dt.y <= 100;
        (0, Jt.f)(jt, !qt), qt && (0, Jt.d)(jt, Math.round(100 * dt.x) / 100, Math.round(100 * dt.y) / 100)
      }
    }
    var nt = bt(2051),
      ot = bt(1539),
      rt = bt(1204),
      it = bt(1317);
    let Rt = 1;

    function zt() {
      const [tt, jt] = (0, dt.useState)([]), [bt, qt] = (0, dt.useState)(null);
      return (0, ot.g)(pt, (() => {
        const tt = {
          id: Rt++,
          driftRem: 6 * (Math.random() - .5)
        };
        jt((jt => [...jt.slice(-4), tt])), setTimeout((() => {
          jt((jt => jt.filter((jt => jt.id !== tt.id))))
        }), 900)
      })), (0, ot.g)(It, (tt => {
        qt({
          id: Rt++,
          wire: tt
        })
      })), (0, it.jsxs)(it.Fragment, {
        children: [(0, it.jsx)("div", {
          className: "OBBlockPops",
          children: tt.map((tt => (0, it.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${tt.driftRem}rem`
            },
            children: (0, it.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, tt.id)))
        }), null !== bt && (0, it.jsx)(Bt, {
          wire: bt.wire,
          onDone: () => {
            qt((tt => (null === tt || void 0 === tt ? void 0 : tt.id) === bt.id ? null : tt))
          }
        }, bt.id)]
      })
    }
    const lt = {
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

    function Bt(tt) {
      let {
        wire: jt,
        onDone: bt
      } = tt;
      const {
        t: qt
      } = (0, rt.J)(), [Kt, Wt, Dt, Qt] = jt, Ct = Object.hasOwn(lt, Kt) ? qt(lt[Kt]) : Kt, Jt = (0, dt.useRef)(bt);
      return Jt.current = bt, (0, dt.useEffect)((() => {
        const tt = setTimeout((() => {
          Jt.current()
        }), 5200);
        return () => {
          clearTimeout(tt)
        }
      }), []), (0, it.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, it.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((tt, jt) => (0, it.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * jt % 100 + "%",
              "--ob-confetti-delay": jt % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (jt % 2 === 0 ? 1 : -1)
            }
          }, jt)))
        }), (0, it.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Wt
          },
          children: [(0, it.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: qt("oneblockGame:obPartyUnlocked", {
              phase: Ct
            })
          }), Dt.length > 0 && (0, it.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, it.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: qt("oneblockGame:obPartyNewBlocks")
            }), Dt.map((tt => (0, it.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, it.jsx)(nt.d, {
                itemName: tt,
                amount: 1
              })
            }, tt)))]
          }), Qt && (0, it.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, it.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, it.jsx)(nt.d, {
                itemName: "Chest",
                amount: 1
              })
            }), qt("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Yt = bt(1116),
      Nt = bt.n(Yt),
      vt = bt(38187);
    const Ot = {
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

    function St(tt) {
      let {
        hud: jt
      } = tt;
      const bt = (0, ot.j)(Vt, jt.getCard());
      if ("none" === bt[0] || void 0 === Ot[bt[1]]) return null;
      const [, dt, qt, Kt, Wt, Dt, Qt, Ct, Jt, pt] = bt;
      return (0, it.jsxs)(it.Fragment, {
        children: [(0, it.jsx)(Mt, {
          task: Ot[dt],
          progress: qt,
          goal: Kt,
          completed: Wt,
          mineFirst: Dt,
          pickBlockKey: pt,
          plains: "reach_plains" === dt ? null : {
            blocksMined: Qt,
            plainsAt: Ct
          },
          touch: Jt
        }, dt), "mine_1" === dt && 0 === qt && !Wt && (0, it.jsx)(ct, {
          hud: jt
        })]
      })
    }

    function Mt(tt) {
      let {
        task: jt,
        progress: bt,
        goal: qt,
        completed: Kt,
        mineFirst: Wt,
        pickBlockKey: Dt,
        plains: Qt,
        touch: Ct
      } = tt;
      const {
        t: Jt
      } = (0, rt.J)(), [Vt, pt] = (0, dt.useState)(null), It = (0, vt.i)(Vt);
      let Tt = Jt(Ct && jt.touchKey ? jt.touchKey : jt.key);
      return null !== Dt ? Tt = Jt("oneblockGame:obPickABlock", {
        key: Dt
      }) : Wt > 0 && (Tt = Jt("oneblockGame:obMineFirst", {
        count: Wt
      })), (0, it.jsx)("div", {
        className: Nt()("OBQuestCardContainer", {
          Below: It
        }),
        children: (0, it.jsxs)("div", {
          ref: pt,
          className: Nt()("OBQuestCard", {
            Completed: Kt,
            Short: Wt > 0 || null !== Dt
          }),
          role: "status",
          children: [(0, it.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, it.jsx)(nt.d, {
              itemName: jt.icon,
              amount: 1
            }), Kt && (0, it.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, it.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, it.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Tt
            }), qt > 1 && (0, it.jsx)(Ht, {
              className: "OBQuestCardTaskBar",
              progress: bt,
              goal: qt
            }), null !== Qt && Qt.blocksMined < Qt.plainsAt && (0, it.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, it.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Jt("oneblockGame:obCardPlainsIn", {
                  count: Qt.plainsAt - Qt.blocksMined
                })
              }), (0, it.jsx)(Ht, {
                className: "OBQuestCardPlainsBar",
                progress: Qt.blocksMined,
                goal: Qt.plainsAt,
                hideCount: !0
              })]
            })]
          }), Kt && (0, it.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Ht(tt) {
      let {
        className: jt,
        progress: bt,
        goal: dt,
        hideCount: qt = !1
      } = tt;
      const Kt = Math.min(bt, dt);
      return (0, it.jsxs)("div", {
        className: Nt()("OBQuestCardBar", jt),
        children: [(0, it.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": dt,
          "aria-valuenow": Kt,
          children: (0, it.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${dt>0?Kt/dt:0})`
            }
          })
        }), !qt && (0, it.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Kt, "/", dt]
        })]
      })
    }

    function ct(tt) {
      let {
        hud: jt
      } = tt;
      return (0, it.jsx)("div", {
        ref: tt => {
          jt.setPointer(tt)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, it.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const st = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const mt = 6400;

    function et(tt, jt) {
      const bt = Math.ceil((tt - 3200) / mt);
      if (bt !== Math.ceil((jt - 3200) / mt) || bt <= 0) return null;
      const dt = bt * mt + 6;
      return [dt, 10, dt]
    }
    const Ut = function(tt, jt, bt, Kt) {
      let Wt, {
          localPlayerId: Dt
        } = Kt,
        Ct = [],
        Jt = null,
        Vt = null;
      const pt = new Tt((() => {
        const tt = Wt.getPositionView(Dt);
        return null === tt ? null : et(tt[0], tt[2])
      }));
      return {
        onCreate: tt => {
          Wt = tt, Jt = new Qt(Wt), Vt = (0, qt.K)((0, dt.createElement)(dt.Fragment, null, (0, dt.createElement)(St, {
            hud: pt
          }), (0, dt.createElement)(zt)))
        },
        onClose: () => {
          var tt, jt;
          null === (tt = Vt) || void 0 === tt || tt(), pt.dispose(), null === (jt = Jt) || void 0 === jt || jt.dispose(), Jt = null
        },
        onReceivedMessageFromServer: (tt, jt) => {
          if ("oneBlockNextBlocks" === tt) Ct = jt.blocks.map((tt => Wt.blockNameToBlockId(tt)));
          else if ("obQuestCard" === tt) pt.receiveCard(jt);
          else if ("obGhostLedge" === tt) {
            var bt;
            null === (bt = Jt) || void 0 === bt || bt.RJ(jt)
          } else "obBlockPop" === tt ? pt.receivePop(jt) : "obPhaseParty" === tt && pt.receiveParty(jt)
        },
        onAfterRender: (tt, jt) => {
          var bt;
          null === (bt = Jt) || void 0 === bt || bt.afterRender(tt), pt.afterRender(jt)
        },
        BJ: () => {
          if (0 === Ct.length) return;
          const tt = Wt.getPositionView(Dt),
            jt = et(tt[0], tt[2]);
          if (!jt) return;
          const [bt, dt, qt] = jt;
          if (Wt.isBlockInLoadedChunk(bt, dt, qt) && 0 === Wt.getBlockId(bt, dt, qt)) {
            const tt = Ct.shift();
            Wt.setBlockId(bt, dt, qt, tt)
          }
        },
        onPlayerAltAction: (tt, jt, bt, dt, qt, Kt) => {
          ! function(tt, jt, bt, dt) {
            if (!bt || "Mesh" !== tt.getEntityType(bt)) return !1;
            const qt = st[tt.getEntityName(bt)];
            !!qt && tt.openShop(jt, dt, qt)
          }(Wt, tt, Kt, !1)
        }
      }
    }
  },
  41035: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      k: () => Wt,
      n: () => Ct,
      p: () => Jt
    });
    var dt = bt(41043),
      qt = bt(39990);
    const Kt = .35,
      Wt = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Dt = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Qt = [.95, .2, .15];
    class Ct {
      constructor() {
        this.groups = []
      }
      add(tt, jt, bt, qt, Kt) {
        let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dt.c;
        for (const dt of this.groups)
          if (pt(dt, qt, Kt)) return dt.cells.push(tt, jt, bt), void dt.boxes.push(Wt);
        this.groups.push({
          rgb: qt,
          look: Kt,
          cells: [tt, jt, bt],
          boxes: [Wt]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Jt {
      constructor(tt) {
        this.api = tt, this.shown = []
      }
      show(tt) {
        const jt = [];
        for (const bt of tt) {
          const tt = this.shown.findIndex((tt => {
            let {
              group: jt
            } = tt;
            return pt(jt, bt.rgb, bt.look) && It(jt, bt)
          })); - 1 === tt ? jt.push(this.build(bt)) : (jt.push(this.shown[tt]), this.shown.splice(tt, 1))
        }
        this.dispose(), this.shown = jt
      }
      dispose() {
        for (const {
            meshes: tt
          }
          of this.shown)
          for (const jt of tt) this.api.disposeGameMesh(jt);
        this.shown = []
      }
      build(tt) {
        const {
          rgb: jt,
          look: bt,
          boxes: dt
        } = tt, Wt = [jt[0] + (1 - jt[0]) * Kt, jt[1] + (1 - jt[1]) * Kt, jt[2] + (1 - jt[2]) * Kt], Dt = [this.buildMesh(tt.cells, jt, bt.alpha, ((tt, jt, qt, Kt) => {
          Vt(tt, jt, qt, dt[Kt], bt.size, !1)
        })), this.buildMesh(tt.cells, Wt, bt.alpha, ((tt, jt, qt, Kt) => {
          Vt(tt, jt, qt, dt[Kt], bt.size, !0)
        }))];
        return bt.crossed && Dt.push(this.buildMesh(tt.cells, jt, .9, ((tt, jt, dt) => {
          (0, qt.f)(tt, jt, dt, bt.size + .01, .12)
        }))), {
          group: tt,
          meshes: Dt
        }
      }
      buildMesh(tt, jt, bt, dt) {
        const qt = [tt[0], tt[1], tt[2]],
          Kt = [],
          Wt = [];
        for (let Dt = 0; Dt < tt.length; Dt += 3) dt(Kt, Wt, [tt[Dt] - qt[0] + .5, tt[Dt + 1] - qt[1] + .5, tt[Dt + 2] - qt[2] + .5], Dt / 3);
        return this.api.createGameMesh({
          positions: Kt,
          indices: Wt
        }, {
          rgb: [jt[0], jt[1], jt[2]],
          alpha: bt
        }, qt)
      }
    }

    function Vt(tt, jt, bt, dt, Kt, Wt) {
      for (let Dt = 0; Dt < dt.length; Dt += 6) {
        const Qt = [0, 0, 0],
          Ct = [0, 0, 0];
        for (let tt = 0; tt < 3; tt++) Qt[tt] = bt[tt] + ((dt[Dt + tt] + dt[Dt + tt + 3]) / 2 - .5) * Kt, Ct[tt] = (dt[Dt + tt + 3] - dt[Dt + tt]) * Kt;
        (0, qt.d)(tt, jt, Qt, Ct, Wt)
      }
    }

    function pt(tt, jt, bt) {
      return tt.rgb[0] === jt[0] && tt.rgb[1] === jt[1] && tt.rgb[2] === jt[2] && tt.look === bt
    }

    function It(tt, jt) {
      if (tt.cells.length !== jt.cells.length) return !1;
      for (let bt = 0; bt < tt.cells.length; bt++)
        if (tt.cells[bt] !== jt.cells[bt]) return !1;
      return tt.boxes.every(((tt, bt) => tt === jt.boxes[bt]))
    }
  },
  39960: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt) {
      let jt = dt.get(tt);
      return jt || (jt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, dt.set(tt, jt)), jt
    }

    function Kt(tt, jt) {
      const bt = qt(tt);
      bt.hidden !== jt && (bt.hidden = jt, tt.hidden = jt)
    }

    function Wt(tt, jt, bt) {
      const dt = qt(tt);
      dt.x === jt && dt.y === bt || (dt.x = jt, dt.y = bt, tt.style.translate = `${jt}vw ${bt}vh`)
    }
  },
  41043: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      e: () => Vt
    });
    var dt = bt(5751),
      qt = bt(5773),
      Kt = bt(5798);
    const Wt = [0, 0, 0, 1, 1, 1],
      Dt = (0, qt.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Qt = (0, qt.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Ct = (0, qt.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Jt = [0, 1, 2, 3].map((tt => (0, qt.e)((0, qt.o)([
        [3, 2, 0, 5, 7, 3]
      ], tt))));

    function Vt(tt) {
      const {
        Qn: jt,
        model: bt,
        blockModel: qt,
        meta: Vt
      } = dt.h[tt];
      return void 0 !== jt ? jt : "CentreCross" === bt ? Dt : null !== qt && void 0 !== qt && qt.startsWith("torch") ? Vt.halfblockPlacement === Kt.b.side ? Jt[Vt.rot - 1] : Vt.halfblockPlacement === Kt.b.top ? Ct : Qt : Wt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);