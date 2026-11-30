export const id = 25;
export const ids = [25];
export const modules = {
  35856: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs,
      i: () => vs,
      m: () => Us,
      n: () => Os
    });
    var Ts = fs(53),
      ws = fs(4531),
      Ds = fs(3648),
      Ks = fs(28);
    const ls = 8,
      Fs = "InGameHeaderContainer",
      vs = "TopRightElements";

    function Us(ss) {
      const [Qs] = (0, ws.c)(), [fs, Ds] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Qs = document.querySelector(`.${Fs}`),
          fs = document.querySelector(`.${vs}`),
          Ts = () => {
            const Ts = ss.getBoundingClientRect(),
              ws = Qs ? Qs.getBoundingClientRect().right : 0,
              Ks = fs ? fs.getBoundingClientRect().left : window.innerWidth,
              Fs = Ts.left < ws + ls,
              vs = Ts.right > Ks - ls;
            Ds(Fs || vs)
          };
        Ts();
        const ws = new ResizeObserver(Ts);
        return ws.observe(ss), Qs && ws.observe(Qs), fs && ws.observe(fs), () => {
          ws.disconnect()
        }
      }), [ss, Qs]), fs
    }
    const Hs = `.InGameUi .${Fs}`,
      as = [Hs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Bs = 1e3;

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [ws, Fs] = (0, Ts.useState)(null);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Ts = new ResizeObserver((() => {
          vs()
        }));
        Ts.observe(ss), Qs && Qs !== ss && Ts.observe(Qs);
        let ws = [];

        function vs() {
          var Ds, Ks, vs;
          const Us = ss.getBoundingClientRect(),
            Bs = function() {
              const ss = as.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Qs of ss) ws.includes(Qs) || Ts.observe(Qs);
              for (const Qs of ws) ss.includes(Qs) || Ts.unobserve(Qs);
              return ws = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Qs = ss.getBoundingClientRect();
              return Qs.width > 0 && Qs.height > 0 && Us.left < Qs.right + ls && Us.right > Qs.left - ls
            }));
          if (0 === Os.length && !fs) return void Fs(null);
          const As = Bs.find((ss => ss.matches(Hs))),
            Ms = Math.max(null !== (Ds = null === As || void 0 === As ? void 0 : As.getBoundingClientRect().bottom) && void 0 !== Ds ? Ds : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ys = null !== (Ks = null === Qs || void 0 === Qs || null === (vs = Qs.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== Ks ? Ks : 0;
          Fs(Math.ceil(Ms + ls / 2) - Math.round(ys))
        }
        const Us = setInterval(vs, Bs);
        vs(), window.addEventListener("resize", vs);
        const Os = (0, Ks.m)(Ds.f, vs);
        return () => {
          Ts.disconnect(), clearInterval(Us), window.removeEventListener("resize", vs), Os()
        }
      }), [ss, Qs, fs]), ws
    }
  },
  40537: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => ls,
      h: () => Fs
    });
    const Ts = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ws = [0, 1, 2, 0, 2, 3],
      Ds = [4, 5];

    function Ks(ss, Qs, fs, Ts, ws) {
      for (let Ks = 0; Ks < 6; Ks++) Ds.includes(Ks) === ws && vs(ss, Qs, fs, Ts, Ks)
    }

    function ls(ss, Qs, fs, Ts) {
      for (let ws = 0; ws < 6; ws++) vs(ss, Qs, fs, Ts, ws)
    }

    function Fs(ss, Qs, fs, Ds, Ks) {
      for (let ls = 0; ls < 6; ls++)
        for (const Fs of [0, 1]) {
          const [vs, Us, Hs] = [Fs + 2, Fs + 1, (Fs + 3) % 4], as = ss.length / 3;
          for (const [Qs, ws] of [
              [Fs, Us],
              [vs, Us],
              [vs, Hs],
              [Fs, Hs]
            ])
            for (let Fs = 0; Fs < 3; Fs++) {
              const vs = Ts[3 * (4 * ls + Qs) + Fs],
                Us = Ts[3 * (4 * ls + ws) + Fs];
              ss.push((vs + (Us - vs) * Ks) * Ds / 2 + fs[Fs])
            }
          for (const ss of ws) Qs.push(as + ss)
        }
    }

    function vs(ss, Qs, fs, Ds, Ks) {
      let [ls, Fs, vs] = fs, [Us, Hs, as] = Ds;
      const Bs = ss.length / 3;
      for (let ws = 4 * Ks; ws < 4 * Ks + 4; ws++) ss.push(Ts[3 * ws] * Us / 2 + ls, Ts[3 * ws + 1] * Hs / 2 + Fs, Ts[3 * ws + 2] * as / 2 + vs);
      for (const Ts of ws) Qs.push(Bs + Ts)
    }
  },
  41580: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => xs
    });
    var Ts = fs(53),
      ws = fs(3551),
      Ds = fs(41588);
    const Ks = [1, .62, .05],
      ls = [.35, .45, .55, .65, .55, .45].map((ss => ({
        size: .85,
        alpha: ss,
        crossed: !1
      })));
    class Fs {
      constructor(ss) {
        this.api = ss, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Ds.l(ss)
      }
      GH(ss) {
        this.cells = ss, this.shown = "", 0 === ss.length && this.meshes.dispose()
      }
      afterRender(ss) {
        if (0 === this.cells.length) return;
        this.pulseMs += ss;
        const Qs = ls[Math.floor(this.pulseMs / 160) % ls.length],
          fs = new Ds.k,
          Ts = [];
        for (let Ds = 0; Ds < this.cells.length; Ds += 3) {
          const [ss, ws, ls] = [this.cells[Ds], this.cells[Ds + 1], this.cells[Ds + 2]];
          this.api.isBlockInLoadedChunk(ss, ws, ls) && 0 === this.api.getBlockId(ss, ws, ls) && (fs.add(ss, ws, ls, Ks, Qs), Ts.push(ss, ws, ls))
        }
        const ws = `${ls.indexOf(Qs)}|${Ts.join(",")}`;
        ws !== this.shown && (this.shown = ws, this.meshes.show(fs.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var vs = fs(28),
      Us = fs(40512);
    const Hs = "obQuestCardChanged",
      as = "obBlockPop",
      Bs = "obPhaseParty";
    class Os {
      constructor(ss) {
        this.getOneBlockPos = ss, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ss) {
        null === this.holdTimeout ? (this.card = ss, vs.k.oU(Hs, ss, !0), "task" === ss[0] && ss[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ss = this.pending;
          this.pending = null, null !== ss && this.receiveCard(ss)
        }), 1e3))) : this.pending = ss
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ss) {
        vs.k.oU(as, ss, !0)
      }
      receiveParty(ss) {
        vs.k.oU(Bs, ss, !0)
      }
      setPointer(ss) {
        this.pointer = ss
      }
      afterRender(ss) {
        const Qs = this.pointer;
        if (null === Qs) return;
        const fs = this.getOneBlockPos(),
          Ts = null === fs ? null : ss.projectWorldPosToViewport([fs[0] + .5, fs[1] + 1.9, fs[2] + .5]),
          ws = null !== Ts && Ts.x >= 0 && Ts.x <= 100 && Ts.y >= 0 && Ts.y <= 100;
        (0, Us.f)(Qs, !ws), ws && (0, Us.b)(Qs, Math.round(100 * Ts.x) / 100, Math.round(100 * Ts.y) / 100)
      }
    }
    var As = fs(2137),
      Ms = fs(1600),
      ys = fs(1260),
      es = fs(1357);
    let ns = 1;

    function Ns() {
      const [ss, Qs] = (0, Ts.useState)([]), [fs, ws] = (0, Ts.useState)(null);
      return (0, Ms.f)(as, (() => {
        const ss = {
          id: ns++,
          driftRem: 6 * (Math.random() - .5)
        };
        Qs((Qs => [...Qs.slice(-4), ss])), setTimeout((() => {
          Qs((Qs => Qs.filter((Qs => Qs.id !== ss.id))))
        }), 900)
      })), (0, Ms.f)(Bs, (ss => {
        ws({
          id: ns++,
          wire: ss
        })
      })), (0, es.jsxs)(es.Fragment, {
        children: [(0, es.jsx)("div", {
          className: "OBBlockPops",
          children: ss.map((ss => (0, es.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ss.driftRem}rem`
            },
            children: (0, es.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ss.id)))
        }), null !== fs && (0, es.jsx)(Gs, {
          wire: fs.wire,
          onDone: () => {
            ws((ss => (null === ss || void 0 === ss ? void 0 : ss.id) === fs.id ? null : ss))
          }
        }, fs.id)]
      })
    }
    const cs = {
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

    function Gs(ss) {
      let {
        wire: Qs,
        onDone: fs
      } = ss;
      const {
        t: ws
      } = (0, ys.D)(), [Ds, Ks, ls, Fs] = Qs, vs = Object.hasOwn(cs, Ds) ? ws(cs[Ds]) : Ds, Us = (0, Ts.useRef)(fs);
      return Us.current = fs, (0, Ts.useEffect)((() => {
        const ss = setTimeout((() => {
          Us.current()
        }), 5200);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, es.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, es.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ss, Qs) => (0, es.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Qs % 100 + "%",
              "--ob-confetti-delay": Qs % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Qs % 2 === 0 ? 1 : -1)
            }
          }, Qs)))
        }), (0, es.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Ks
          },
          children: [(0, es.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: ws("oneblockGame:obPartyUnlocked", {
              phase: vs
            })
          }), ls.length > 0 && (0, es.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, es.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: ws("oneblockGame:obPartyNewBlocks")
            }), ls.map((ss => (0, es.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, es.jsx)(As.e, {
                itemName: ss,
                amount: 1
              })
            }, ss)))]
          }), Fs && (0, es.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, es.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, es.jsx)(As.e, {
                itemName: "Chest",
                amount: 1
              })
            }), ws("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Cs = fs(1165),
      ks = fs.n(Cs),
      hs = fs(35856);
    const Zs = {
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

    function Ls(ss) {
      let {
        hud: Qs
      } = ss;
      const fs = (0, Ms.i)(Hs, Qs.getCard());
      if ("none" === fs[0] || void 0 === Zs[fs[1]]) return null;
      const [, Ts, ws, Ds, Ks, ls, Fs, vs, Us, as] = fs;
      return (0, es.jsxs)(es.Fragment, {
        children: [(0, es.jsx)(ds, {
          task: Zs[Ts],
          progress: ws,
          goal: Ds,
          completed: Ks,
          mineFirst: ls,
          pickBlockKey: as,
          plains: "reach_plains" === Ts ? null : {
            blocksMined: Fs,
            plainsAt: vs
          },
          touch: Us
        }, Ts), "mine_1" === Ts && 0 === ws && !Ks && (0, es.jsx)(rs, {
          hud: Qs
        })]
      })
    }

    function ds(ss) {
      let {
        task: Qs,
        progress: fs,
        goal: ws,
        completed: Ds,
        mineFirst: Ks,
        pickBlockKey: ls,
        plains: Fs,
        touch: vs
      } = ss;
      const {
        t: Us
      } = (0, ys.D)(), [Hs, as] = (0, Ts.useState)(null), Bs = (0, hs.m)(Hs);
      let Os = Us(vs && Qs.touchKey ? Qs.touchKey : Qs.key);
      return null !== ls ? Os = Us("oneblockGame:obPickABlock", {
        key: ls
      }) : Ks > 0 && (Os = Us("oneblockGame:obMineFirst", {
        count: Ks
      })), (0, es.jsx)("div", {
        className: ks()("OBQuestCardContainer", {
          Below: Bs
        }),
        children: (0, es.jsxs)("div", {
          ref: as,
          className: ks()("OBQuestCard", {
            Completed: Ds,
            Short: Ks > 0 || null !== ls
          }),
          role: "status",
          children: [(0, es.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, es.jsx)(As.e, {
              itemName: Qs.icon,
              amount: 1
            }), Ds && (0, es.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, es.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, es.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Os
            }), ws > 1 && (0, es.jsx)(ts, {
              className: "OBQuestCardTaskBar",
              progress: fs,
              goal: ws
            }), null !== Fs && Fs.blocksMined < Fs.plainsAt && (0, es.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, es.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Us("oneblockGame:obCardPlainsIn", {
                  count: Fs.plainsAt - Fs.blocksMined
                })
              }), (0, es.jsx)(ts, {
                className: "OBQuestCardPlainsBar",
                progress: Fs.blocksMined,
                goal: Fs.plainsAt,
                hideCount: !0
              })]
            })]
          }), Ds && (0, es.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function ts(ss) {
      let {
        className: Qs,
        progress: fs,
        goal: Ts,
        hideCount: ws = !1
      } = ss;
      const Ds = Math.min(fs, Ts);
      return (0, es.jsxs)("div", {
        className: ks()("OBQuestCardBar", Qs),
        children: [(0, es.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ts,
          "aria-valuenow": Ds,
          children: (0, es.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Ts>0?Ds/Ts:0})`
            }
          })
        }), !ws && (0, es.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Ds, "/", Ts]
        })]
      })
    }

    function rs(ss) {
      let {
        hud: Qs
      } = ss;
      return (0, es.jsx)("div", {
        ref: ss => {
          Qs.setPointer(ss)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, es.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const us = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Is = 6400;

    function ps(ss, Qs) {
      const fs = Math.ceil((ss - 3200) / Is);
      if (fs !== Math.ceil((Qs - 3200) / Is) || fs <= 0) return null;
      const Ts = fs * Is + 6;
      return [Ts, 10, Ts]
    }
    const xs = function(ss, Qs, fs, Ds) {
      let Ks, {
          localPlayerId: ls
        } = Ds,
        vs = [],
        Us = null,
        Hs = null;
      const as = new Os((() => {
        const ss = Ks.getPositionView(ls);
        return null === ss ? null : ps(ss[0], ss[2])
      }));
      return {
        onCreate: ss => {
          Ks = ss, Us = new Fs(Ks), Hs = (0, ws.L)((0, Ts.createElement)(Ts.Fragment, null, (0, Ts.createElement)(Ls, {
            hud: as
          }), (0, Ts.createElement)(Ns)))
        },
        onClose: () => {
          var ss, Qs;
          null === (ss = Hs) || void 0 === ss || ss(), as.dispose(), null === (Qs = Us) || void 0 === Qs || Qs.dispose(), Us = null
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          if ("oneBlockNextBlocks" === ss) vs = Qs.blocks.map((ss => Ks.blockNameToBlockId(ss)));
          else if ("obQuestCard" === ss) as.receiveCard(Qs);
          else if ("obGhostLedge" === ss) {
            var fs;
            null === (fs = Us) || void 0 === fs || fs.GH(Qs)
          } else "obBlockPop" === ss ? as.receivePop(Qs) : "obPhaseParty" === ss && as.receiveParty(Qs)
        },
        onAfterRender: (ss, Qs) => {
          var fs;
          null === (fs = Us) || void 0 === fs || fs.afterRender(ss), as.afterRender(Qs)
        },
        kH: () => {
          if (0 === vs.length) return;
          const ss = Ks.getPositionView(ls),
            Qs = ps(ss[0], ss[2]);
          if (!Qs) return;
          const [fs, Ts, ws] = Qs;
          if (Ks.isBlockInLoadedChunk(fs, Ts, ws) && 0 === Ks.getBlockId(fs, Ts, ws)) {
            const ss = vs.shift();
            Ks.setBlockId(fs, Ts, ws, ss)
          }
        },
        onPlayerAltAction: (ss, Qs, fs, Ts, ws, Ds) => {
          ! function(ss, Qs, fs, Ts) {
            if (!fs || "Mesh" !== ss.getEntityType(fs)) return !1;
            const ws = us[ss.getEntityName(fs)];
            !!ws && ss.openShop(Qs, Ts, ws)
          }(Ks, ss, Ds, !1)
        }
      }
    }
  },
  41588: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      e: () => Fs,
      h: () => Ks,
      k: () => vs,
      l: () => Us
    });
    var Ts = fs(41593),
      ws = fs(40537);
    const Ds = .35,
      Ks = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ls = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Fs = [.95, .2, .15];
    class vs {
      constructor() {
        this.groups = []
      }
      add(ss, Qs, fs, ws, Ds) {
        let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ts.e;
        for (const Ts of this.groups)
          if (as(Ts, ws, Ds)) return Ts.cells.push(ss, Qs, fs), void Ts.boxes.push(Ks);
        this.groups.push({
          rgb: ws,
          look: Ds,
          cells: [ss, Qs, fs],
          boxes: [Ks]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Us {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const Qs = [];
        for (const fs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: Qs
            } = ss;
            return as(Qs, fs.rgb, fs.look) && Bs(Qs, fs)
          })); - 1 === ss ? Qs.push(this.build(fs)) : (Qs.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = Qs
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const Qs of ss) this.api.disposeGameMesh(Qs);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: Qs,
          look: fs,
          boxes: Ts
        } = ss, Ks = [Qs[0] + (1 - Qs[0]) * Ds, Qs[1] + (1 - Qs[1]) * Ds, Qs[2] + (1 - Qs[2]) * Ds], ls = [this.buildMesh(ss.cells, Qs, fs.alpha, ((ss, Qs, ws, Ds) => {
          Hs(ss, Qs, ws, Ts[Ds], fs.size, !1)
        })), this.buildMesh(ss.cells, Ks, fs.alpha, ((ss, Qs, ws, Ds) => {
          Hs(ss, Qs, ws, Ts[Ds], fs.size, !0)
        }))];
        return fs.crossed && ls.push(this.buildMesh(ss.cells, Qs, .9, ((ss, Qs, Ts) => {
          (0, ws.h)(ss, Qs, Ts, fs.size + .01, .12)
        }))), {
          group: ss,
          meshes: ls
        }
      }
      buildMesh(ss, Qs, fs, Ts) {
        const ws = [ss[0], ss[1], ss[2]],
          Ds = [],
          Ks = [];
        for (let ls = 0; ls < ss.length; ls += 3) Ts(Ds, Ks, [ss[ls] - ws[0] + .5, ss[ls + 1] - ws[1] + .5, ss[ls + 2] - ws[2] + .5], ls / 3);
        return this.api.createGameMesh({
          positions: Ds,
          indices: Ks
        }, {
          rgb: [Qs[0], Qs[1], Qs[2]],
          alpha: fs
        }, ws)
      }
    }

    function Hs(ss, Qs, fs, Ts, Ds, Ks) {
      for (let ls = 0; ls < Ts.length; ls += 6) {
        const Fs = [0, 0, 0],
          vs = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) Fs[ss] = fs[ss] + ((Ts[ls + ss] + Ts[ls + ss + 3]) / 2 - .5) * Ds, vs[ss] = (Ts[ls + ss + 3] - Ts[ls + ss]) * Ds;
        (0, ws.c)(ss, Qs, Fs, vs, Ks)
      }
    }

    function as(ss, Qs, fs) {
      return ss.rgb[0] === Qs[0] && ss.rgb[1] === Qs[1] && ss.rgb[2] === Qs[2] && ss.look === fs
    }

    function Bs(ss, Qs) {
      if (ss.cells.length !== Qs.cells.length) return !1;
      for (let fs = 0; fs < ss.cells.length; fs++)
        if (ss.cells[fs] !== Qs.cells[fs]) return !1;
      return ss.boxes.every(((ss, fs) => ss === Qs.boxes[fs]))
    }
  },
  40512: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss) {
      let Qs = Ts.get(ss);
      return Qs || (Qs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ts.set(ss, Qs)), Qs
    }

    function Ds(ss, Qs) {
      const fs = ws(ss);
      fs.hidden !== Qs && (fs.hidden = Qs, ss.hidden = Qs)
    }

    function Ks(ss, Qs, fs) {
      const Ts = ws(ss);
      Ts.x === Qs && Ts.y === fs || (Ts.x = Qs, Ts.y = fs, ss.style.translate = `${Qs}vw ${fs}vh`)
    }
  },
  41593: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      g: () => Hs
    });
    var Ts = fs(10664),
      ws = fs(10698),
      Ds = fs(10712);
    const Ks = [0, 0, 0, 1, 1, 1],
      ls = (0, ws.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Fs = (0, ws.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      vs = (0, ws.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Us = [0, 1, 2, 3].map((ss => (0, ws.d)((0, ws.o)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Hs(ss) {
      const {
        KM: Qs,
        model: fs,
        blockModel: ws,
        meta: Hs
      } = Ts.i[ss];
      return void 0 !== Qs ? Qs : "CentreCross" === fs ? ls : null !== ws && void 0 !== ws && ws.startsWith("torch") ? Hs.halfblockPlacement === Ds.d.side ? Us[Hs.rot - 1] : Hs.halfblockPlacement === Ds.d.top ? vs : Fs : Ks
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);