export const id = 27;
export const ids = [27];
export const modules = {
  36875: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs,
      k: () => Es,
      o: () => qs,
      s: () => Ls
    });
    var fs = xs(66),
      Bs = xs(4986),
      Gs = xs(3953),
      Ys = xs(19);
    const Xs = 8,
      rs = "InGameHeaderContainer",
      Es = "TopRightElements";

    function qs(ss) {
      const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = document.querySelector(`.${rs}`),
          xs = document.querySelector(`.${Es}`),
          fs = () => {
            const fs = ss.getBoundingClientRect(),
              Bs = ds ? ds.getBoundingClientRect().right : 0,
              Ys = xs ? xs.getBoundingClientRect().left : window.innerWidth,
              rs = fs.left < Bs + Xs,
              Es = fs.right > Ys - Xs;
            Gs(rs || Es)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        return Bs.observe(ss), ds && Bs.observe(ds), xs && Bs.observe(xs), () => {
          Bs.disconnect()
        }
      }), [ss, ds]), xs
    }
    const Ns = `.InGameUi .${rs}`,
      Ks = [Ns, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ws = 1e3;

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Bs, rs] = (0, fs.useState)(null);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const fs = new ResizeObserver((() => {
          Es()
        }));
        fs.observe(ss), ds && ds !== ss && fs.observe(ds);
        let Bs = [];

        function Es() {
          var Gs, Ys, Es;
          const qs = ss.getBoundingClientRect(),
            ws = function() {
              const ss = Ks.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const ds of ss) Bs.includes(ds) || fs.observe(ds);
              for (const ds of Bs) ss.includes(ds) || fs.unobserve(ds);
              return Bs = ss, ss
            }(),
            Ls = ws.filter((ss => {
              const ds = ss.getBoundingClientRect();
              return ds.width > 0 && ds.height > 0 && qs.left < ds.right + Xs && qs.right > ds.left - Xs
            }));
          if (0 === Ls.length && !xs) return void rs(null);
          const Vs = ws.find((ss => ss.matches(Ns))),
            Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
            is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
          rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
        }
        const qs = setInterval(Es, ws);
        Es(), window.addEventListener("resize", Es);
        const Ls = (0, Ys.m)(Gs.e, Es);
        return () => {
          fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
        }
      }), [ss, ds, xs]), Bs
    }
  },
  41798: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      h: () => Xs,
      l: () => Es,
      n: () => Ns,
      o: () => Ks,
      q: () => qs
    });
    const fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Bs = [0, 1, 2, 0, 2, 3],
      Gs = [4, 5];

    function Ys(ss, ds, xs, fs, Bs) {
      for (let Ys = 0; Ys < 6; Ys++) Gs.includes(Ys) === Bs && ws(ss, ds, xs, fs, Ys)
    }

    function Xs(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < 6; Bs++) ws(ss, ds, xs, fs, Bs)
    }

    function rs(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < 3; Gs++) {
        const [Ys, rs] = [(Gs + 1) % 3, (Gs + 2) % 3];
        for (const Es of [-1, 1])
          for (const qs of [-1, 1]) {
            const Ns = [xs[0], xs[1], xs[2]];
            Ns[Ys] += Es * fs[Ys] / 2, Ns[rs] += qs * fs[rs] / 2;
            const Ks = [Bs, Bs, Bs];
            Ks[Gs] = fs[Gs] + Bs, Xs(ss, ds, Ns, Ks)
          }
      }
    }

    function Es(ss, ds, xs, Gs, Ys) {
      for (let Xs = 0; Xs < 6; Xs++)
        for (const rs of [0, 1]) {
          const [Es, qs, Ns] = [rs + 2, rs + 1, (rs + 3) % 4], Ks = ss.length / 3;
          for (const [ds, Bs] of [
              [rs, qs],
              [Es, qs],
              [Es, Ns],
              [rs, Ns]
            ])
            for (let rs = 0; rs < 3; rs++) {
              const Es = fs[3 * (4 * Xs + ds) + rs],
                qs = fs[3 * (4 * Xs + Bs) + rs];
              ss.push((Es + (qs - Es) * Ys) * Gs / 2 + xs[rs])
            }
          for (const ss of Bs) ds.push(Ks + ss)
        }
    }

    function qs(ss, ds, xs) {
      const fs = [ds[0] - ss[0], ds[1] - ss[1], ds[2] - ss[2]],
        Bs = [(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2],
        Gs = [];
      for (let Ys = 0; Ys < 3; Ys++) {
        const Xs = (Ys + 1) % 3,
          rs = (Ys + 2) % 3;
        for (const Es of [ss[Xs], ds[Xs]])
          for (const qs of [ss[rs], ds[rs]]) {
            const ss = [0, 0, 0],
              ds = [xs, xs, xs];
            ss[Ys] = Bs[Ys], ds[Ys] = fs[Ys] + xs, ss[Xs] = Es, ss[rs] = qs, Gs.push([ss, ds])
          }
      }
      return Gs
    }

    function Ns(ss, ds, xs) {
      const fs = ds[0][0],
        Bs = [],
        Gs = [];
      for (const [Ys, rs] of ds) Xs(Bs, Gs, [Ys[0] - fs[0], Ys[1] - fs[1], Ys[2] - fs[2]], rs);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function Ks(ss, ds, xs, fs) {
      const Bs = [],
        Gs = [];
      for (const [Ys, rs, Es, qs, Ns, Ks] of ds) Xs(Bs, Gs, [qs + .5, Ns + .5, Ks + .5], [Ys, rs, Es]);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function ws(ss, ds, xs, Gs, Ys) {
      let [Xs, rs, Es] = xs, [qs, Ns, Ks] = Gs;
      const ws = ss.length / 3;
      for (let Bs = 4 * Ys; Bs < 4 * Ys + 4; Bs++) ss.push(fs[3 * Bs] * qs / 2 + Xs, fs[3 * Bs + 1] * Ns / 2 + rs, fs[3 * Bs + 2] * Ks / 2 + Es);
      for (const fs of Bs) ds.push(ws + fs)
    }
  },
  42954: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Cs
    });
    var fs = xs(66),
      Bs = xs(3872),
      Gs = xs(42961);
    const Ys = [1, .62, .05],
      Xs = [.35, .45, .55, .65, .55, .45].map((ss => ({
        size: .85,
        alpha: ss,
        crossed: !1
      })));
    class rs {
      constructor(ss) {
        this.api = ss, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Gs.l(ss)
      }
      ZE(ss) {
        this.cells = ss, this.shown = "", 0 === ss.length && this.meshes.dispose()
      }
      afterRender(ss) {
        if (0 === this.cells.length) return;
        this.pulseMs += ss;
        const ds = Xs[Math.floor(this.pulseMs / 160) % Xs.length],
          xs = new Gs.k,
          fs = [];
        for (let Gs = 0; Gs < this.cells.length; Gs += 3) {
          const [ss, Bs, Xs] = [this.cells[Gs], this.cells[Gs + 1], this.cells[Gs + 2]];
          this.api.isBlockInLoadedChunk(ss, Bs, Xs) && 0 === this.api.getBlockId(ss, Bs, Xs) && (xs.add(ss, Bs, Xs, Ys, ds), fs.push(ss, Bs, Xs))
        }
        const Bs = `${Xs.indexOf(ds)}|${fs.join(",")}`;
        Bs !== this.shown && (this.shown = Bs, this.meshes.show(xs.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Es = xs(19),
      qs = xs(41767);
    const Ns = "obQuestCardChanged",
      Ks = "obBlockPop",
      ws = "obPhaseParty";
    class Ls {
      constructor(ss) {
        this.getOneBlockPos = ss, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ss) {
        null === this.holdTimeout ? (this.card = ss, Es.k.EE(Ns, ss, !0), "task" === ss[0] && ss[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ss = this.pending;
          this.pending = null, null !== ss && this.receiveCard(ss)
        }), 1e3))) : this.pending = ss
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ss) {
        Es.k.EE(Ks, ss, !0)
      }
      receiveParty(ss) {
        Es.k.EE(ws, ss, !0)
      }
      setPointer(ss) {
        this.pointer = ss
      }
      afterRender(ss) {
        const ds = this.pointer;
        if (null === ds) return;
        const xs = this.getOneBlockPos(),
          fs = null === xs ? null : ss.projectWorldPosToViewport([xs[0] + .5, xs[1] + 1.9, xs[2] + .5]),
          Bs = null !== fs && fs.x >= 0 && fs.x <= 100 && fs.y >= 0 && fs.y <= 100;
        (0, qs.g)(ds, !Bs), Bs && (0, qs.c)(ds, Math.round(100 * fs.x) / 100, Math.round(100 * fs.y) / 100)
      }
    }
    var Vs = xs(2492),
      Fs = xs(1765),
      is = xs(1418),
      Os = xs(1518);
    let ps = 1;

    function us() {
      const [ss, ds] = (0, fs.useState)([]), [xs, Bs] = (0, fs.useState)(null);
      return (0, Fs.e)(Ks, (() => {
        const ss = {
          id: ps++,
          driftRem: 6 * (Math.random() - .5)
        };
        ds((ds => [...ds.slice(-4), ss])), setTimeout((() => {
          ds((ds => ds.filter((ds => ds.id !== ss.id))))
        }), 900)
      })), (0, Fs.e)(ws, (ss => {
        Bs({
          id: ps++,
          wire: ss
        })
      })), (0, Os.jsxs)(Os.Fragment, {
        children: [(0, Os.jsx)("div", {
          className: "OBBlockPops",
          children: ss.map((ss => (0, Os.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ss.driftRem}rem`
            },
            children: (0, Os.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ss.id)))
        }), null !== xs && (0, Os.jsx)(es, {
          wire: xs.wire,
          onDone: () => {
            Bs((ss => (null === ss || void 0 === ss ? void 0 : ss.id) === xs.id ? null : ss))
          }
        }, xs.id)]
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

    function es(ss) {
      let {
        wire: ds,
        onDone: xs
      } = ss;
      const {
        t: Bs
      } = (0, is.I)(), [Gs, Ys, Xs, rs] = ds, Es = Object.hasOwn(gs, Gs) ? Bs(gs[Gs]) : Gs, qs = (0, fs.useRef)(xs);
      return qs.current = xs, (0, fs.useEffect)((() => {
        const ss = setTimeout((() => {
          qs.current()
        }), 5200);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, Os.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Os.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ss, ds) => (0, Os.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * ds % 100 + "%",
              "--ob-confetti-delay": ds % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (ds % 2 === 0 ? 1 : -1)
            }
          }, ds)))
        }), (0, Os.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Ys
          },
          children: [(0, Os.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Bs("oneblockGame:obPartyUnlocked", {
              phase: Es
            })
          }), Xs.length > 0 && (0, Os.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Os.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Bs("oneblockGame:obPartyNewBlocks")
            }), Xs.map((ss => (0, Os.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Os.jsx)(Vs.d, {
                itemName: ss,
                amount: 1
              })
            }, ss)))]
          }), rs && (0, Os.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Os.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Os.jsx)(Vs.d, {
                itemName: "Chest",
                amount: 1
              })
            }), Bs("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Rs = xs(1311),
      Ss = xs.n(Rs),
      bs = xs(36875);
    const Ws = {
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

    function cs(ss) {
      let {
        hud: ds
      } = ss;
      const xs = (0, Fs.f)(Ns, ds.getCard());
      if ("none" === xs[0] || void 0 === Ws[xs[1]]) return null;
      const [, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ks] = xs;
      return (0, Os.jsxs)(Os.Fragment, {
        children: [(0, Os.jsx)(Hs, {
          task: Ws[fs],
          progress: Bs,
          goal: Gs,
          completed: Ys,
          mineFirst: Xs,
          pickBlockKey: Ks,
          plains: "reach_plains" === fs ? null : {
            blocksMined: rs,
            plainsAt: Es
          },
          touch: qs
        }, fs), "mine_1" === fs && 0 === Bs && !Ys && (0, Os.jsx)(Us, {
          hud: ds
        })]
      })
    }

    function Hs(ss) {
      let {
        task: ds,
        progress: xs,
        goal: Bs,
        completed: Gs,
        mineFirst: Ys,
        pickBlockKey: Xs,
        plains: rs,
        touch: Es
      } = ss;
      const {
        t: qs
      } = (0, is.I)(), [Ns, Ks] = (0, fs.useState)(null), ws = (0, bs.o)(Ns);
      let Ls = qs(Es && ds.touchKey ? ds.touchKey : ds.key);
      return null !== Xs ? Ls = qs("oneblockGame:obPickABlock", {
        key: Xs
      }) : Ys > 0 && (Ls = qs("oneblockGame:obMineFirst", {
        count: Ys
      })), (0, Os.jsx)("div", {
        className: Ss()("OBQuestCardContainer", {
          Below: ws
        }),
        children: (0, Os.jsxs)("div", {
          ref: Ks,
          className: Ss()("OBQuestCard", {
            Completed: Gs,
            Short: Ys > 0 || null !== Xs
          }),
          role: "status",
          children: [(0, Os.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Os.jsx)(Vs.d, {
              itemName: ds.icon,
              amount: 1
            }), Gs && (0, Os.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Os.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Os.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Ls
            }), Bs > 1 && (0, Os.jsx)(vs, {
              className: "OBQuestCardTaskBar",
              progress: xs,
              goal: Bs
            }), null !== rs && rs.blocksMined < rs.plainsAt && (0, Os.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Os.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: qs("oneblockGame:obCardPlainsIn", {
                  count: rs.plainsAt - rs.blocksMined
                })
              }), (0, Os.jsx)(vs, {
                className: "OBQuestCardPlainsBar",
                progress: rs.blocksMined,
                goal: rs.plainsAt,
                hideCount: !0
              })]
            })]
          }), Gs && (0, Os.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function vs(ss) {
      let {
        className: ds,
        progress: xs,
        goal: fs,
        hideCount: Bs = !1
      } = ss;
      const Gs = Math.min(xs, fs);
      return (0, Os.jsxs)("div", {
        className: Ss()("OBQuestCardBar", ds),
        children: [(0, Os.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": fs,
          "aria-valuenow": Gs,
          children: (0, Os.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${fs>0?Gs/fs:0})`
            }
          })
        }), !Bs && (0, Os.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Gs, "/", fs]
        })]
      })
    }

    function Us(ss) {
      let {
        hud: ds
      } = ss;
      return (0, Os.jsx)("div", {
        ref: ss => {
          ds.setPointer(ss)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Os.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Ts = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const ys = 6400;

    function Zs(ss, ds) {
      const xs = Math.ceil((ss - 3200) / ys);
      if (xs !== Math.ceil((ds - 3200) / ys) || xs <= 0) return null;
      const fs = xs * ys + 6;
      return [fs, 10, fs]
    }
    const Cs = function(ss, ds, xs, Gs) {
      let Ys, {
          localPlayerId: Xs
        } = Gs,
        Es = [],
        qs = null,
        Ns = null;
      const Ks = new Ls((() => {
        const ss = Ys.getPositionView(Xs);
        return null === ss ? null : Zs(ss[0], ss[2])
      }));
      return {
        onCreate: ss => {
          Ys = ss, qs = new rs(Ys), Ns = (0, Bs.P)((0, fs.createElement)(fs.Fragment, null, (0, fs.createElement)(cs, {
            hud: Ks
          }), (0, fs.createElement)(us)))
        },
        onClose: () => {
          var ss, ds;
          null === (ss = Ns) || void 0 === ss || ss(), Ks.dispose(), null === (ds = qs) || void 0 === ds || ds.dispose(), qs = null
        },
        onReceivedMessageFromServer: (ss, ds) => {
          if ("oneBlockNextBlocks" === ss) Es = ds.blocks.map((ss => Ys.blockNameToBlockId(ss)));
          else if ("obQuestCard" === ss) Ks.receiveCard(ds);
          else if ("obGhostLedge" === ss) {
            var xs;
            null === (xs = qs) || void 0 === xs || xs.ZE(ds)
          } else "obBlockPop" === ss ? Ks.receivePop(ds) : "obPhaseParty" === ss && Ks.receiveParty(ds)
        },
        onAfterRender: (ss, ds) => {
          var xs;
          null === (xs = qs) || void 0 === xs || xs.afterRender(ss), Ks.afterRender(ds)
        },
        zE: () => {
          if (0 === Es.length) return;
          const ss = Ys.getPositionView(Xs),
            ds = Zs(ss[0], ss[2]);
          if (!ds) return;
          const [xs, fs, Bs] = ds;
          if (Ys.isBlockInLoadedChunk(xs, fs, Bs) && 0 === Ys.getBlockId(xs, fs, Bs)) {
            const ss = Es.shift();
            Ys.setBlockId(xs, fs, Bs, ss)
          }
        },
        onPlayerAltAction: (ss, ds, xs, fs, Bs, Gs) => {
          ! function(ss, ds, xs, fs) {
            if (!xs || "Mesh" !== ss.getEntityType(xs)) return !1;
            const Bs = Ts[ss.getEntityName(xs)];
            !!Bs && ss.openShop(ds, fs, Bs)
          }(Ys, ss, Gs, !1)
        }
      }
    }
  },
  42961: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => rs,
      g: () => Ys,
      k: () => Es,
      l: () => qs
    });
    var fs = xs(42968),
      Bs = xs(41798);
    const Gs = .35,
      Ys = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Xs = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      rs = [.95, .2, .15];
    class Es {
      constructor() {
        this.groups = []
      }
      add(ss, ds, xs, Bs, Gs) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fs.d;
        for (const fs of this.groups)
          if (Ks(fs, Bs, Gs)) return fs.cells.push(ss, ds, xs), void fs.boxes.push(Ys);
        this.groups.push({
          rgb: Bs,
          look: Gs,
          cells: [ss, ds, xs],
          boxes: [Ys]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class qs {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const ds = [];
        for (const xs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: ds
            } = ss;
            return Ks(ds, xs.rgb, xs.look) && ws(ds, xs)
          })); - 1 === ss ? ds.push(this.build(xs)) : (ds.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = ds
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const ds of ss) this.api.disposeGameMesh(ds);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: ds,
          look: xs,
          boxes: fs
        } = ss, Ys = [ds[0] + (1 - ds[0]) * Gs, ds[1] + (1 - ds[1]) * Gs, ds[2] + (1 - ds[2]) * Gs], Xs = [this.buildMesh(ss.cells, ds, xs.alpha, ((ss, ds, Bs, Gs) => {
          Ns(ss, ds, Bs, fs[Gs], xs.size, !1)
        })), this.buildMesh(ss.cells, Ys, xs.alpha, ((ss, ds, Bs, Gs) => {
          Ns(ss, ds, Bs, fs[Gs], xs.size, !0)
        }))];
        return xs.crossed && Xs.push(this.buildMesh(ss.cells, ds, .9, ((ss, ds, fs) => {
          (0, Bs.l)(ss, ds, fs, xs.size + .01, .12)
        }))), {
          group: ss,
          meshes: Xs
        }
      }
      buildMesh(ss, ds, xs, fs) {
        const Bs = [ss[0], ss[1], ss[2]],
          Gs = [],
          Ys = [];
        for (let Xs = 0; Xs < ss.length; Xs += 3) fs(Gs, Ys, [ss[Xs] - Bs[0] + .5, ss[Xs + 1] - Bs[1] + .5, ss[Xs + 2] - Bs[2] + .5], Xs / 3);
        return this.api.createGameMesh({
          positions: Gs,
          indices: Ys
        }, {
          rgb: [ds[0], ds[1], ds[2]],
          alpha: xs
        }, Bs)
      }
    }

    function Ns(ss, ds, xs, fs, Gs, Ys) {
      for (let Xs = 0; Xs < fs.length; Xs += 6) {
        const rs = [0, 0, 0],
          Es = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) rs[ss] = xs[ss] + ((fs[Xs + ss] + fs[Xs + ss + 3]) / 2 - .5) * Gs, Es[ss] = (fs[Xs + ss + 3] - fs[Xs + ss]) * Gs;
        (0, Bs.e)(ss, ds, rs, Es, Ys)
      }
    }

    function Ks(ss, ds, xs) {
      return ss.rgb[0] === ds[0] && ss.rgb[1] === ds[1] && ss.rgb[2] === ds[2] && ss.look === xs
    }

    function ws(ss, ds) {
      if (ss.cells.length !== ds.cells.length) return !1;
      for (let xs = 0; xs < ss.cells.length; xs++)
        if (ss.cells[xs] !== ds.cells[xs]) return !1;
      return ss.boxes.every(((ss, xs) => ss === ds.boxes[xs]))
    }
  },
  41767: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      let ds = fs.get(ss);
      return ds || (ds = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, fs.set(ss, ds)), ds
    }

    function Gs(ss, ds) {
      const xs = Bs(ss);
      xs.hidden !== ds && (xs.hidden = ds, ss.hidden = ds)
    }

    function Ys(ss, ds, xs) {
      const fs = Bs(ss);
      fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
    }
  },
  42968: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      e: () => Ns
    });
    var fs = xs(11351),
      Bs = xs(11378),
      Gs = xs(11392);
    const Ys = [0, 0, 0, 1, 1, 1],
      Xs = (0, Bs.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      rs = (0, Bs.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Es = (0, Bs.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      qs = [0, 1, 2, 3].map((ss => (0, Bs.b)((0, Bs.k)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Ns(ss) {
      const {
        uL: ds,
        model: xs,
        blockModel: Bs,
        meta: Ns
      } = fs.f[ss];
      return void 0 !== ds ? ds : "CentreCross" === xs ? Xs : null !== Bs && void 0 !== Bs && Bs.startsWith("torch") ? Ns.halfblockPlacement === Gs.d.side ? qs[Ns.rot - 1] : Ns.halfblockPlacement === Gs.d.top ? Es : rs : Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);