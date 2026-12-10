export const id = 27;
export const ids = [27];
export const modules = {
  37527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => os,
      i: () => Zs,
      l: () => Us,
      p: () => Ps,
      q: () => Cs
    });
    var us = Gs(67),
      ns = Gs(4504),
      cs = Gs(4020),
      Es = Gs(25),
      Ks = Gs(5979);
    const bs = 8,
      os = "InGameHeaderContainer",
      Zs = "TopRightElements",
      Us = "TopRightAlerts";

    function Ps(ss) {
      const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const ws = document.querySelector(`.${os}`),
          Gs = document.querySelector(`.${Zs}`),
          us = () => {
            const us = ss.getBoundingClientRect(),
              ns = ws ? ws.getBoundingClientRect().right : 0,
              Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
              Ks = us.left < ns + bs,
              os = us.right > Es - bs;
            cs(Ks || os)
          };
        us();
        const ns = new ResizeObserver(us);
        return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
          ns.disconnect()
        }
      }), [ss, ws]), Gs
    }
    const xs = `.InGameUi .${os}`,
      qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ks = `.InGameUi .${Zs}`,
      Qs = `${ks} .${Ks.b}`,
      Ms = 1e3,
      ls = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const us = new ResizeObserver((() => {
          ms()
        }));
        us.observe(ss), ws && ws !== ss && us.observe(ws);
        let Ks = [],
          Ps = null;

        function ls(ss, ws, Gs) {
          os((us => us.top === ss && us.bottom === ws && us.belowToasts === Gs ? us : {
            top: ss,
            bottom: ws,
            belowToasts: Gs
          }))
        }

        function Cs(ss) {
          var Gs, us;
          const ns = null !== (Gs = null === ws || void 0 === ws || null === (us = ws.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : 0;
          return Math.ceil(ss + bs / 2) - Math.round(ns)
        }

        function ms() {
          var ws;
          const cs = ss.getBoundingClientRect(),
            Es = Math.ceil(cs.bottom),
            os = function() {
              var ss, ws;
              const Gs = qs.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              Ps = ns ? document.querySelector(Qs) : null;
              const cs = null === (ss = Ps) || void 0 === ss ? void 0 : ss.closest(ks),
                Es = null === (ws = Ps) || void 0 === ws ? void 0 : ws.closest(`.${Us}`),
                bs = Ps && cs && Es ? [...Gs, Ps, cs, Es] : Gs;
              for (const ns of bs) Ks.includes(ns) || us.observe(ns);
              for (const ns of Ks) bs.includes(ns) || us.unobserve(ns);
              return Ks = bs, Gs
            }(),
            Zs = function(ss) {
              if (!Ps) return null;
              const ws = Ps.getBoundingClientRect();
              return ws.height <= 0 ? null : Array.from(Ps.querySelectorAll(".NotificationToast")).some((ws => {
                const Gs = ws.getBoundingClientRect();
                return Gs.width > 0 && ss.left < Gs.right + bs && ss.right > Gs.left - bs
              })) ? Cs(ws.bottom) : null
            }(cs),
            Ms = os.filter((ss => {
              const ws = ss.getBoundingClientRect();
              return ws.width > 0 && ws.height > 0 && cs.left < ws.right + bs && cs.right > ws.left - bs
            }));
          if (0 === Ms.length && !Gs) return void ls(null, Es, Zs);
          const ms = os.find((ss => ss.matches(xs)));
          ls(Cs(Math.max(null !== (ws = null === ms || void 0 === ms ? void 0 : ms.getBoundingClientRect().bottom) && void 0 !== ws ? ws : 0, ...Ms.map((ss => ss.getBoundingClientRect().bottom)))), Es, Zs)
        }
        Zs.current = ms;
        const gs = setInterval(ms, Ms);
        ms(), window.addEventListener("resize", ms);
        const rs = (0, Es.n)(cs.f, ms);
        return () => {
          Zs.current = null, us.disconnect(), clearInterval(gs), window.removeEventListener("resize", ms), rs()
        }
      }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
        var ss;
        null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
      }), [Ks.top, Ks.belowToasts]), Ks
    }
  },
  42505: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => Es,
      g: () => Ks,
      k: () => os,
      n: () => Us,
      o: () => Ps,
      r: () => Zs
    });
    const us = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ns = [0, 1, 2, 0, 2, 3],
      cs = [4, 5];

    function Es(ss, ws, Gs, us, ns) {
      for (let Es = 0; Es < 6; Es++) cs.includes(Es) === ns && xs(ss, ws, Gs, us, Es)
    }

    function Ks(ss, ws, Gs, us) {
      for (let ns = 0; ns < 6; ns++) xs(ss, ws, Gs, us, ns)
    }

    function bs(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < 3; cs++) {
        const [Es, bs] = [(cs + 1) % 3, (cs + 2) % 3];
        for (const os of [-1, 1])
          for (const Zs of [-1, 1]) {
            const Us = [Gs[0], Gs[1], Gs[2]];
            Us[Es] += os * us[Es] / 2, Us[bs] += Zs * us[bs] / 2;
            const Ps = [ns, ns, ns];
            Ps[cs] = us[cs] + ns, Ks(ss, ws, Us, Ps)
          }
      }
    }

    function os(ss, ws, Gs, cs, Es) {
      for (let Ks = 0; Ks < 6; Ks++)
        for (const bs of [0, 1]) {
          const [os, Zs, Us] = [bs + 2, bs + 1, (bs + 3) % 4], Ps = ss.length / 3;
          for (const [ws, ns] of [
              [bs, Zs],
              [os, Zs],
              [os, Us],
              [bs, Us]
            ])
            for (let bs = 0; bs < 3; bs++) {
              const os = us[3 * (4 * Ks + ws) + bs],
                Zs = us[3 * (4 * Ks + ns) + bs];
              ss.push((os + (Zs - os) * Es) * cs / 2 + Gs[bs])
            }
          for (const ss of ns) ws.push(Ps + ss)
        }
    }

    function Zs(ss, ws, Gs) {
      const us = [ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2]],
        ns = [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2],
        cs = [];
      for (let Es = 0; Es < 3; Es++) {
        const Ks = (Es + 1) % 3,
          bs = (Es + 2) % 3;
        for (const os of [ss[Ks], ws[Ks]])
          for (const Zs of [ss[bs], ws[bs]]) {
            const ss = [0, 0, 0],
              ws = [Gs, Gs, Gs];
            ss[Es] = ns[Es], ws[Es] = us[Es] + Gs, ss[Ks] = os, ss[bs] = Zs, cs.push([ss, ws])
          }
      }
      return cs
    }

    function Us(ss, ws, Gs) {
      const us = ws[0][0],
        ns = [],
        cs = [];
      for (const [Es, bs] of ws) Ks(ns, cs, [Es[0] - us[0], Es[1] - us[1], Es[2] - us[2]], bs);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function Ps(ss, ws, Gs, us) {
      const ns = [],
        cs = [];
      for (const [Es, bs, os, Zs, Us, Ps] of ws) Ks(ns, cs, [Zs + .5, Us + .5, Ps + .5], [Es, bs, os]);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function xs(ss, ws, Gs, cs, Es) {
      let [Ks, bs, os] = Gs, [Zs, Us, Ps] = cs;
      const xs = ss.length / 3;
      for (let ns = 4 * Es; ns < 4 * Es + 4; ns++) ss.push(us[3 * ns] * Zs / 2 + Ks, us[3 * ns + 1] * Us / 2 + bs, us[3 * ns + 2] * Ps / 2 + os);
      for (const us of ns) ws.push(xs + us)
    }
  },
  43700: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ss
    });
    var us = Gs(67),
      ns = Gs(3925),
      cs = Gs(43706);
    const Es = [1, .62, .05],
      Ks = [.35, .45, .55, .65, .55, .45].map((ss => ({
        size: .85,
        alpha: ss,
        crossed: !1
      })));
    class bs {
      constructor(ss) {
        this.api = ss, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new cs.m(ss)
      }
      Wo(ss) {
        this.cells = ss, this.shown = "", 0 === ss.length && this.meshes.dispose()
      }
      afterRender(ss) {
        if (0 === this.cells.length) return;
        this.pulseMs += ss;
        const ws = Ks[Math.floor(this.pulseMs / 160) % Ks.length],
          Gs = new cs.j,
          us = [];
        for (let cs = 0; cs < this.cells.length; cs += 3) {
          const [ss, ns, Ks] = [this.cells[cs], this.cells[cs + 1], this.cells[cs + 2]];
          this.api.isBlockInLoadedChunk(ss, ns, Ks) && 0 === this.api.getBlockId(ss, ns, Ks) && (Gs.add(ss, ns, Ks, Es, ws), us.push(ss, ns, Ks))
        }
        const ns = `${Ks.indexOf(ws)}|${us.join(",")}`;
        ns !== this.shown && (this.shown = ns, this.meshes.show(Gs.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var os = Gs(25),
      Zs = Gs(42474);
    const Us = "obQuestCardChanged",
      Ps = "obBlockPop",
      xs = "obPhaseParty";
    class qs {
      constructor(ss) {
        this.getOneBlockPos = ss, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ss) {
        null === this.holdTimeout ? (this.card = ss, os.j.bo(Us, ss, !0), "task" === ss[0] && ss[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ss = this.pending;
          this.pending = null, null !== ss && this.receiveCard(ss)
        }), 1e3))) : this.pending = ss
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ss) {
        os.j.bo(Ps, ss, !0)
      }
      receiveParty(ss) {
        os.j.bo(xs, ss, !0)
      }
      setPointer(ss) {
        this.pointer = ss
      }
      afterRender(ss) {
        const ws = this.pointer;
        if (null === ws) return;
        const Gs = this.getOneBlockPos(),
          us = null === Gs ? null : ss.projectWorldPosToViewport([Gs[0] + .5, Gs[1] + 1.9, Gs[2] + .5]),
          ns = null !== us && us.x >= 0 && us.x <= 100 && us.y >= 0 && us.y <= 100;
        (0, Zs.e)(ws, !ns), ns && (0, Zs.c)(ws, Math.round(100 * us.x) / 100, Math.round(100 * us.y) / 100)
      }
    }
    var ks = Gs(2437),
      Qs = Gs(1730),
      Ms = Gs(1389),
      ls = Gs(1481);
    let Cs = 1;

    function ms() {
      const [ss, ws] = (0, us.useState)([]), [Gs, ns] = (0, us.useState)(null);
      return (0, Qs.i)(Ps, (() => {
        const ss = {
          id: Cs++,
          driftRem: 6 * (Math.random() - .5)
        };
        ws((ws => [...ws.slice(-4), ss])), setTimeout((() => {
          ws((ws => ws.filter((ws => ws.id !== ss.id))))
        }), 900)
      })), (0, Qs.i)(xs, (ss => {
        ns({
          id: Cs++,
          wire: ss
        })
      })), (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)("div", {
          className: "OBBlockPops",
          children: ss.map((ss => (0, ls.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ss.driftRem}rem`
            },
            children: (0, ls.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ss.id)))
        }), null !== Gs && (0, ls.jsx)(rs, {
          wire: Gs.wire,
          onDone: () => {
            ns((ss => (null === ss || void 0 === ss ? void 0 : ss.id) === Gs.id ? null : ss))
          }
        }, Gs.id)]
      })
    }
    const gs = {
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

    function rs(ss) {
      let {
        wire: ws,
        onDone: Gs
      } = ss;
      const {
        t: ns
      } = (0, Ms.B)(), [cs, Es, Ks, bs] = ws, os = Object.hasOwn(gs, cs) ? ns(gs[cs]) : cs, Zs = (0, us.useRef)(Gs);
      return Zs.current = Gs, (0, us.useEffect)((() => {
        const ss = setTimeout((() => {
          Zs.current()
        }), 5200);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, ls.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, ls.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ss, ws) => (0, ls.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * ws % 100 + "%",
              "--ob-confetti-delay": ws % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (ws % 2 === 0 ? 1 : -1)
            }
          }, ws)))
        }), (0, ls.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Es
          },
          children: [(0, ls.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: ns("oneblockGame:obPartyUnlocked", {
              phase: os
            })
          }), Ks.length > 0 && (0, ls.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, ls.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: ns("oneblockGame:obPartyNewBlocks")
            }), Ks.map((ss => (0, ls.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ls.jsx)(ks.e, {
                itemName: ss,
                amount: 1
              })
            }, ss)))]
          }), bs && (0, ls.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, ls.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ls.jsx)(ks.e, {
                itemName: "Chest",
                amount: 1
              })
            }), ns("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Ds = Gs(1294),
      ys = Gs.n(Ds),
      Fs = Gs(37527);
    const zs = {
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

    function Os(ss) {
      let {
        hud: ws
      } = ss;
      const Gs = (0, Qs.k)(Us, ws.getCard());
      if ("none" === Gs[0] || void 0 === zs[Gs[1]]) return null;
      const [, us, ns, cs, Es, Ks, bs, os, Zs, Ps] = Gs;
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)(Is, {
          task: zs[us],
          progress: ns,
          goal: cs,
          completed: Es,
          mineFirst: Ks,
          pickBlockKey: Ps,
          plains: "reach_plains" === us ? null : {
            blocksMined: bs,
            plainsAt: os
          },
          touch: Zs
        }, us), "mine_1" === us && 0 === ns && !Es && (0, ls.jsx)(Bs, {
          hud: ws
        })]
      })
    }

    function Is(ss) {
      let {
        task: ws,
        progress: Gs,
        goal: ns,
        completed: cs,
        mineFirst: Es,
        pickBlockKey: Ks,
        plains: bs,
        touch: os
      } = ss;
      const {
        t: Zs
      } = (0, Ms.B)(), [Us, Ps] = (0, us.useState)(null), xs = (0, Fs.p)(Us);
      let qs = Zs(os && ws.touchKey ? ws.touchKey : ws.key);
      return null !== Ks ? qs = Zs("oneblockGame:obPickABlock", {
        key: Ks
      }) : Es > 0 && (qs = Zs("oneblockGame:obMineFirst", {
        count: Es
      })), (0, ls.jsx)("div", {
        className: ys()("OBQuestCardContainer", {
          Below: xs
        }),
        children: (0, ls.jsxs)("div", {
          ref: Ps,
          className: ys()("OBQuestCard", {
            Completed: cs,
            Short: Es > 0 || null !== Ks
          }),
          role: "status",
          children: [(0, ls.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, ls.jsx)(ks.e, {
              itemName: ws.icon,
              amount: 1
            }), cs && (0, ls.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, ls.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, ls.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: qs
            }), ns > 1 && (0, ls.jsx)(es, {
              className: "OBQuestCardTaskBar",
              progress: Gs,
              goal: ns
            }), null !== bs && bs.blocksMined < bs.plainsAt && (0, ls.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, ls.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Zs("oneblockGame:obCardPlainsIn", {
                  count: bs.plainsAt - bs.blocksMined
                })
              }), (0, ls.jsx)(es, {
                className: "OBQuestCardPlainsBar",
                progress: bs.blocksMined,
                goal: bs.plainsAt,
                hideCount: !0
              })]
            })]
          }), cs && (0, ls.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function es(ss) {
      let {
        className: ws,
        progress: Gs,
        goal: us,
        hideCount: ns = !1
      } = ss;
      const cs = Math.min(Gs, us);
      return (0, ls.jsxs)("div", {
        className: ys()("OBQuestCardBar", ws),
        children: [(0, ls.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": us,
          "aria-valuenow": cs,
          children: (0, ls.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${us>0?cs/us:0})`
            }
          })
        }), !ns && (0, ls.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [cs, "/", us]
        })]
      })
    }

    function Bs(ss) {
      let {
        hud: ws
      } = ss;
      return (0, ls.jsx)("div", {
        ref: ss => {
          ws.setPointer(ss)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, ls.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Hs = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Ts = 6400;

    function hs(ss, ws) {
      const Gs = Math.ceil((ss - 3200) / Ts);
      if (Gs !== Math.ceil((ws - 3200) / Ts) || Gs <= 0) return null;
      const us = Gs * Ts + 6;
      return [us, 10, us]
    }
    const Ss = function(ss, ws, Gs, cs) {
      let Es, {
          localPlayerId: Ks
        } = cs,
        os = [],
        Zs = null,
        Us = null;
      const Ps = new qs((() => {
        const ss = Es.getPositionView(Ks);
        return null === ss ? null : hs(ss[0], ss[2])
      }));
      return {
        onCreate: ss => {
          Es = ss, Zs = new bs(Es), Us = (0, ns.Z)((0, us.createElement)(us.Fragment, null, (0, us.createElement)(Os, {
            hud: Ps
          }), (0, us.createElement)(ms)))
        },
        onClose: () => {
          var ss, ws;
          null === (ss = Us) || void 0 === ss || ss(), Ps.dispose(), null === (ws = Zs) || void 0 === ws || ws.dispose(), Zs = null
        },
        onReceivedMessageFromServer: (ss, ws) => {
          if ("oneBlockNextBlocks" === ss) os = ws.blocks.map((ss => Es.blockNameToBlockId(ss)));
          else if ("obQuestCard" === ss) Ps.receiveCard(ws);
          else if ("obGhostLedge" === ss) {
            var Gs;
            null === (Gs = Zs) || void 0 === Gs || Gs.Wo(ws)
          } else "obBlockPop" === ss ? Ps.receivePop(ws) : "obPhaseParty" === ss && Ps.receiveParty(ws)
        },
        onAfterRender: (ss, ws) => {
          var Gs;
          null === (Gs = Zs) || void 0 === Gs || Gs.afterRender(ss), Ps.afterRender(ws)
        },
        vo: () => {
          if (0 === os.length) return;
          const ss = Es.getPositionView(Ks),
            ws = hs(ss[0], ss[2]);
          if (!ws) return;
          const [Gs, us, ns] = ws;
          if (Es.isBlockInLoadedChunk(Gs, us, ns) && 0 === Es.getBlockId(Gs, us, ns)) {
            const ss = os.shift();
            Es.setBlockId(Gs, us, ns, ss)
          }
        },
        onPlayerAltAction: (ss, ws, Gs, us, ns, cs) => {
          ! function(ss, ws, Gs, us) {
            if (!Gs || "Mesh" !== ss.getEntityType(Gs)) return !1;
            const ns = Hs[ss.getEntityName(Gs)];
            !!ns && ss.openShop(ws, us, ns)
          }(Es, ss, cs, !1)
        }
      }
    }
  },
  43706: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      f: () => bs,
      g: () => Es,
      j: () => os,
      m: () => Zs
    });
    var us = Gs(43709),
      ns = Gs(42505);
    const cs = .35,
      Es = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ks = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      bs = [.95, .2, .15];
    class os {
      constructor() {
        this.groups = []
      }
      add(ss, ws, Gs, ns, cs) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : us.d;
        for (const us of this.groups)
          if (Ps(us, ns, cs)) return us.cells.push(ss, ws, Gs), void us.boxes.push(Es);
        this.groups.push({
          rgb: ns,
          look: cs,
          cells: [ss, ws, Gs],
          boxes: [Es]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Zs {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const ws = [];
        for (const Gs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: ws
            } = ss;
            return Ps(ws, Gs.rgb, Gs.look) && xs(ws, Gs)
          })); - 1 === ss ? ws.push(this.build(Gs)) : (ws.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = ws
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const ws of ss) this.api.disposeGameMesh(ws);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: ws,
          look: Gs,
          boxes: us
        } = ss, Es = [ws[0] + (1 - ws[0]) * cs, ws[1] + (1 - ws[1]) * cs, ws[2] + (1 - ws[2]) * cs], Ks = [this.buildMesh(ss.cells, ws, Gs.alpha, ((ss, ws, ns, cs) => {
          Us(ss, ws, ns, us[cs], Gs.size, !1)
        })), this.buildMesh(ss.cells, Es, Gs.alpha, ((ss, ws, ns, cs) => {
          Us(ss, ws, ns, us[cs], Gs.size, !0)
        }))];
        return Gs.crossed && Ks.push(this.buildMesh(ss.cells, ws, .9, ((ss, ws, us) => {
          (0, ns.k)(ss, ws, us, Gs.size + .01, .12)
        }))), {
          group: ss,
          meshes: Ks
        }
      }
      buildMesh(ss, ws, Gs, us) {
        const ns = [ss[0], ss[1], ss[2]],
          cs = [],
          Es = [];
        for (let Ks = 0; Ks < ss.length; Ks += 3) us(cs, Es, [ss[Ks] - ns[0] + .5, ss[Ks + 1] - ns[1] + .5, ss[Ks + 2] - ns[2] + .5], Ks / 3);
        return this.api.createGameMesh({
          positions: cs,
          indices: Es
        }, {
          rgb: [ws[0], ws[1], ws[2]],
          alpha: Gs
        }, ns)
      }
    }

    function Us(ss, ws, Gs, us, cs, Es) {
      for (let Ks = 0; Ks < us.length; Ks += 6) {
        const bs = [0, 0, 0],
          os = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) bs[ss] = Gs[ss] + ((us[Ks + ss] + us[Ks + ss + 3]) / 2 - .5) * cs, os[ss] = (us[Ks + ss + 3] - us[Ks + ss]) * cs;
        (0, ns.c)(ss, ws, bs, os, Es)
      }
    }

    function Ps(ss, ws, Gs) {
      return ss.rgb[0] === ws[0] && ss.rgb[1] === ws[1] && ss.rgb[2] === ws[2] && ss.look === Gs
    }

    function xs(ss, ws) {
      if (ss.cells.length !== ws.cells.length) return !1;
      for (let Gs = 0; Gs < ss.cells.length; Gs++)
        if (ss.cells[Gs] !== ws.cells[Gs]) return !1;
      return ss.boxes.every(((ss, Gs) => ss === ws.boxes[Gs]))
    }
  },
  42474: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    const us = new WeakMap;

    function ns(ss) {
      let ws = us.get(ss);
      return ws || (ws = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, us.set(ss, ws)), ws
    }

    function cs(ss, ws) {
      const Gs = ns(ss);
      Gs.hidden !== ws && (Gs.hidden = ws, ss.hidden = ws)
    }

    function Es(ss, ws, Gs) {
      const us = ns(ss);
      us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
    }
  },
  43709: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => Us
    });
    var us = Gs(11861),
      ns = Gs(11889),
      cs = Gs(11912);
    const Es = [0, 0, 0, 1, 1, 1],
      Ks = (0, ns.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      bs = (0, ns.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      os = (0, ns.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Zs = [0, 1, 2, 3].map((ss => (0, ns.b)((0, ns.j)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Us(ss) {
      const {
        tq: ws,
        model: Gs,
        blockModel: ns,
        meta: Us
      } = us.i[ss];
      return void 0 !== ws ? ws : "CentreCross" === Gs ? Ks : null !== ns && void 0 !== ns && ns.startsWith("torch") ? Us.halfblockPlacement === cs.c.side ? Zs[Us.rot - 1] : Us.halfblockPlacement === cs.c.top ? os : bs : Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);