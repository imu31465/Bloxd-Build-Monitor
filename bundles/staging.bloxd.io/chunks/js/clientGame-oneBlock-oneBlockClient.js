export const id = 27;
export const ids = [27];
export const modules = {
  36715: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      f: () => hs,
      j: () => ps,
      l: () => Hs
    });
    var ks = ts(49),
      os = ts(5037),
      Es = ts(3959),
      Ps = ts(14);
    const Os = 8,
      zs = "InGameHeaderContainer",
      hs = "TopRightElements";

    function ps(ss) {
      const [Cs] = (0, os.b)(), [ts, Es] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = document.querySelector(`.${zs}`),
          ts = document.querySelector(`.${hs}`),
          ks = () => {
            const ks = ss.getBoundingClientRect(),
              os = Cs ? Cs.getBoundingClientRect().right : 0,
              Ps = ts ? ts.getBoundingClientRect().left : window.innerWidth,
              zs = ks.left < os + Os,
              hs = ks.right > Ps - Os;
            Es(zs || hs)
          };
        ks();
        const os = new ResizeObserver(ks);
        return os.observe(ss), Cs && os.observe(Cs), ts && os.observe(ts), () => {
          os.disconnect()
        }
      }), [ss, Cs]), ts
    }
    const xs = `.InGameUi .${zs}`,
      Ds = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qs = 1e3,
      fs = {
        top: null,
        bottom: null
      };

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [os, zs] = (0, ks.useState)(fs), hs = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const ks = new ResizeObserver((() => {
          fs()
        }));
        ks.observe(ss), Cs && Cs !== ss && ks.observe(Cs);
        let os = [];

        function ps(ss, Cs) {
          zs((ts => ts.top === ss && ts.bottom === Cs ? ts : {
            top: ss,
            bottom: Cs
          }))
        }

        function fs() {
          var Es, Ps, zs;
          const hs = ss.getBoundingClientRect(),
            qs = Math.ceil(hs.bottom),
            fs = function() {
              const ss = Ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Cs of ss) os.includes(Cs) || ks.observe(Cs);
              for (const Cs of os) ss.includes(Cs) || ks.unobserve(Cs);
              return os = ss, ss
            }(),
            Hs = fs.filter((ss => {
              const Cs = ss.getBoundingClientRect();
              return Cs.width > 0 && Cs.height > 0 && hs.left < Cs.right + Os && hs.right > Cs.left - Os
            }));
          if (0 === Hs.length && !ts) return void ps(null, qs);
          const Ts = fs.find((ss => ss.matches(xs))),
            Ms = Math.max(null !== (Es = null === Ts || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().bottom) && void 0 !== Es ? Es : 0, ...Hs.map((ss => ss.getBoundingClientRect().bottom))),
            ws = null !== (Ps = null === Cs || void 0 === Cs || null === (zs = Cs.offsetParent) || void 0 === zs ? void 0 : zs.getBoundingClientRect().top) && void 0 !== Ps ? Ps : 0;
          ps(Math.ceil(Ms + Os / 2) - Math.round(ws), qs)
        }
        hs.current = fs;
        const Hs = setInterval(fs, qs);
        fs(), window.addEventListener("resize", fs);
        const Ts = (0, Ps.l)(Es.g, fs);
        return () => {
          hs.current = null, ks.disconnect(), clearInterval(Hs), window.removeEventListener("resize", fs), Ts()
        }
      }), [ss, Cs, ts]), (0, ks.useLayoutEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.call(hs)
      }), [os.top]), os
    }
  },
  41655: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => Ps,
      h: () => Os,
      k: () => hs,
      m: () => xs,
      q: () => Ds,
      r: () => ps
    });
    const ks = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      os = [0, 1, 2, 0, 2, 3],
      Es = [4, 5];

    function Ps(ss, Cs, ts, ks, os) {
      for (let Ps = 0; Ps < 6; Ps++) Es.includes(Ps) === os && qs(ss, Cs, ts, ks, Ps)
    }

    function Os(ss, Cs, ts, ks) {
      for (let os = 0; os < 6; os++) qs(ss, Cs, ts, ks, os)
    }

    function zs(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < 3; Es++) {
        const [Ps, zs] = [(Es + 1) % 3, (Es + 2) % 3];
        for (const hs of [-1, 1])
          for (const ps of [-1, 1]) {
            const xs = [ts[0], ts[1], ts[2]];
            xs[Ps] += hs * ks[Ps] / 2, xs[zs] += ps * ks[zs] / 2;
            const Ds = [os, os, os];
            Ds[Es] = ks[Es] + os, Os(ss, Cs, xs, Ds)
          }
      }
    }

    function hs(ss, Cs, ts, Es, Ps) {
      for (let Os = 0; Os < 6; Os++)
        for (const zs of [0, 1]) {
          const [hs, ps, xs] = [zs + 2, zs + 1, (zs + 3) % 4], Ds = ss.length / 3;
          for (const [Cs, os] of [
              [zs, ps],
              [hs, ps],
              [hs, xs],
              [zs, xs]
            ])
            for (let zs = 0; zs < 3; zs++) {
              const hs = ks[3 * (4 * Os + Cs) + zs],
                ps = ks[3 * (4 * Os + os) + zs];
              ss.push((hs + (ps - hs) * Ps) * Es / 2 + ts[zs])
            }
          for (const ss of os) Cs.push(Ds + ss)
        }
    }

    function ps(ss, Cs, ts) {
      const ks = [Cs[0] - ss[0], Cs[1] - ss[1], Cs[2] - ss[2]],
        os = [(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2],
        Es = [];
      for (let Ps = 0; Ps < 3; Ps++) {
        const Os = (Ps + 1) % 3,
          zs = (Ps + 2) % 3;
        for (const hs of [ss[Os], Cs[Os]])
          for (const ps of [ss[zs], Cs[zs]]) {
            const ss = [0, 0, 0],
              Cs = [ts, ts, ts];
            ss[Ps] = os[Ps], Cs[Ps] = ks[Ps] + ts, ss[Os] = hs, ss[zs] = ps, Es.push([ss, Cs])
          }
      }
      return Es
    }

    function xs(ss, Cs, ts) {
      const ks = Cs[0][0],
        os = [],
        Es = [];
      for (const [Ps, zs] of Cs) Os(os, Es, [Ps[0] - ks[0], Ps[1] - ks[1], Ps[2] - ks[2]], zs);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function Ds(ss, Cs, ts, ks) {
      const os = [],
        Es = [];
      for (const [Ps, zs, hs, ps, xs, Ds] of Cs) Os(os, Es, [ps + .5, xs + .5, Ds + .5], [Ps, zs, hs]);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function qs(ss, Cs, ts, Es, Ps) {
      let [Os, zs, hs] = ts, [ps, xs, Ds] = Es;
      const qs = ss.length / 3;
      for (let os = 4 * Ps; os < 4 * Ps + 4; os++) ss.push(ks[3 * os] * ps / 2 + Os, ks[3 * os + 1] * xs / 2 + zs, ks[3 * os + 2] * Ds / 2 + hs);
      for (const ks of os) Cs.push(qs + ks)
    }
  },
  42808: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Rs
    });
    var ks = ts(49),
      os = ts(3865),
      Es = ts(42813);
    const Ps = [1, .62, .05],
      Os = [.35, .45, .55, .65, .55, .45].map((ss => ({
        size: .85,
        alpha: ss,
        crossed: !1
      })));
    class zs {
      constructor(ss) {
        this.api = ss, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Es.n(ss)
      }
      sD(ss) {
        this.cells = ss, this.shown = "", 0 === ss.length && this.meshes.dispose()
      }
      afterRender(ss) {
        if (0 === this.cells.length) return;
        this.pulseMs += ss;
        const Cs = Os[Math.floor(this.pulseMs / 160) % Os.length],
          ts = new Es.l,
          ks = [];
        for (let Es = 0; Es < this.cells.length; Es += 3) {
          const [ss, os, Os] = [this.cells[Es], this.cells[Es + 1], this.cells[Es + 2]];
          this.api.isBlockInLoadedChunk(ss, os, Os) && 0 === this.api.getBlockId(ss, os, Os) && (ts.add(ss, os, Os, Ps, Cs), ks.push(ss, os, Os))
        }
        const os = `${Os.indexOf(Cs)}|${ks.join(",")}`;
        os !== this.shown && (this.shown = os, this.meshes.show(ts.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var hs = ts(14),
      ps = ts(41629);
    const xs = "obQuestCardChanged",
      Ds = "obBlockPop",
      qs = "obPhaseParty";
    class fs {
      constructor(ss) {
        this.getOneBlockPos = ss, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ss) {
        null === this.holdTimeout ? (this.card = ss, hs.j.vx(xs, ss, !0), "task" === ss[0] && ss[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ss = this.pending;
          this.pending = null, null !== ss && this.receiveCard(ss)
        }), 1e3))) : this.pending = ss
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ss) {
        hs.j.vx(Ds, ss, !0)
      }
      receiveParty(ss) {
        hs.j.vx(qs, ss, !0)
      }
      setPointer(ss) {
        this.pointer = ss
      }
      afterRender(ss) {
        const Cs = this.pointer;
        if (null === Cs) return;
        const ts = this.getOneBlockPos(),
          ks = null === ts ? null : ss.projectWorldPosToViewport([ts[0] + .5, ts[1] + 1.9, ts[2] + .5]),
          os = null !== ks && ks.x >= 0 && ks.x <= 100 && ks.y >= 0 && ks.y <= 100;
        (0, ps.f)(Cs, !os), os && (0, ps.d)(Cs, Math.round(100 * ks.x) / 100, Math.round(100 * ks.y) / 100)
      }
    }
    var Hs = ts(2477),
      Ts = ts(1762),
      Ms = ts(1428),
      ws = ts(1516);
    let Xs = 1;

    function As() {
      const [ss, Cs] = (0, ks.useState)([]), [ts, os] = (0, ks.useState)(null);
      return (0, Ts.e)(Ds, (() => {
        const ss = {
          id: Xs++,
          driftRem: 6 * (Math.random() - .5)
        };
        Cs((Cs => [...Cs.slice(-4), ss])), setTimeout((() => {
          Cs((Cs => Cs.filter((Cs => Cs.id !== ss.id))))
        }), 900)
      })), (0, Ts.e)(qs, (ss => {
        os({
          id: Xs++,
          wire: ss
        })
      })), (0, ws.jsxs)(ws.Fragment, {
        children: [(0, ws.jsx)("div", {
          className: "OBBlockPops",
          children: ss.map((ss => (0, ws.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ss.driftRem}rem`
            },
            children: (0, ws.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ss.id)))
        }), null !== ts && (0, ws.jsx)(us, {
          wire: ts.wire,
          onDone: () => {
            os((ss => (null === ss || void 0 === ss ? void 0 : ss.id) === ts.id ? null : ss))
          }
        }, ts.id)]
      })
    }
    const Ss = {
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

    function us(ss) {
      let {
        wire: Cs,
        onDone: ts
      } = ss;
      const {
        t: os
      } = (0, Ms.F)(), [Es, Ps, Os, zs] = Cs, hs = Object.hasOwn(Ss, Es) ? os(Ss[Es]) : Es, ps = (0, ks.useRef)(ts);
      return ps.current = ts, (0, ks.useEffect)((() => {
        const ss = setTimeout((() => {
          ps.current()
        }), 5200);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, ws.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, ws.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ss, Cs) => (0, ws.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Cs % 100 + "%",
              "--ob-confetti-delay": Cs % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Cs % 2 === 0 ? 1 : -1)
            }
          }, Cs)))
        }), (0, ws.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Ps
          },
          children: [(0, ws.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: os("oneblockGame:obPartyUnlocked", {
              phase: hs
            })
          }), Os.length > 0 && (0, ws.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, ws.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: os("oneblockGame:obPartyNewBlocks")
            }), Os.map((ss => (0, ws.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ws.jsx)(Hs.c, {
                itemName: ss,
                amount: 1
              })
            }, ss)))]
          }), zs && (0, ws.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, ws.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ws.jsx)(Hs.c, {
                itemName: "Chest",
                amount: 1
              })
            }), os("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var ns = ts(1325),
      vs = ts.n(ns),
      ls = ts(36715);
    const Vs = {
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

    function Gs(ss) {
      let {
        hud: Cs
      } = ss;
      const ts = (0, Ts.g)(xs, Cs.getCard());
      if ("none" === ts[0] || void 0 === Vs[ts[1]]) return null;
      const [, ks, os, Es, Ps, Os, zs, hs, ps, Ds] = ts;
      return (0, ws.jsxs)(ws.Fragment, {
        children: [(0, ws.jsx)(as, {
          task: Vs[ks],
          progress: os,
          goal: Es,
          completed: Ps,
          mineFirst: Os,
          pickBlockKey: Ds,
          plains: "reach_plains" === ks ? null : {
            blocksMined: zs,
            plainsAt: hs
          },
          touch: ps
        }, ks), "mine_1" === ks && 0 === os && !Ps && (0, ws.jsx)(Bs, {
          hud: Cs
        })]
      })
    }

    function as(ss) {
      let {
        task: Cs,
        progress: ts,
        goal: os,
        completed: Es,
        mineFirst: Ps,
        pickBlockKey: Os,
        plains: zs,
        touch: hs
      } = ss;
      const {
        t: ps
      } = (0, Ms.F)(), [xs, Ds] = (0, ks.useState)(null), qs = (0, ls.j)(xs);
      let fs = ps(hs && Cs.touchKey ? Cs.touchKey : Cs.key);
      return null !== Os ? fs = ps("oneblockGame:obPickABlock", {
        key: Os
      }) : Ps > 0 && (fs = ps("oneblockGame:obMineFirst", {
        count: Ps
      })), (0, ws.jsx)("div", {
        className: vs()("OBQuestCardContainer", {
          Below: qs
        }),
        children: (0, ws.jsxs)("div", {
          ref: Ds,
          className: vs()("OBQuestCard", {
            Completed: Es,
            Short: Ps > 0 || null !== Os
          }),
          role: "status",
          children: [(0, ws.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, ws.jsx)(Hs.c, {
              itemName: Cs.icon,
              amount: 1
            }), Es && (0, ws.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, ws.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, ws.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: fs
            }), os > 1 && (0, ws.jsx)(Fs, {
              className: "OBQuestCardTaskBar",
              progress: ts,
              goal: os
            }), null !== zs && zs.blocksMined < zs.plainsAt && (0, ws.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, ws.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: ps("oneblockGame:obCardPlainsIn", {
                  count: zs.plainsAt - zs.blocksMined
                })
              }), (0, ws.jsx)(Fs, {
                className: "OBQuestCardPlainsBar",
                progress: zs.blocksMined,
                goal: zs.plainsAt,
                hideCount: !0
              })]
            })]
          }), Es && (0, ws.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Fs(ss) {
      let {
        className: Cs,
        progress: ts,
        goal: ks,
        hideCount: os = !1
      } = ss;
      const Es = Math.min(ts, ks);
      return (0, ws.jsxs)("div", {
        className: vs()("OBQuestCardBar", Cs),
        children: [(0, ws.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ks,
          "aria-valuenow": Es,
          children: (0, ws.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${ks>0?Es/ks:0})`
            }
          })
        }), !os && (0, ws.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Es, "/", ks]
        })]
      })
    }

    function Bs(ss) {
      let {
        hud: Cs
      } = ss;
      return (0, ws.jsx)("div", {
        ref: ss => {
          Cs.setPointer(ss)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, ws.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const bs = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const cs = 6400;

    function Ks(ss, Cs) {
      const ts = Math.ceil((ss - 3200) / cs);
      if (ts !== Math.ceil((Cs - 3200) / cs) || ts <= 0) return null;
      const ks = ts * cs + 6;
      return [ks, 10, ks]
    }
    const Rs = function(ss, Cs, ts, Es) {
      let Ps, {
          localPlayerId: Os
        } = Es,
        hs = [],
        ps = null,
        xs = null;
      const Ds = new fs((() => {
        const ss = Ps.getPositionView(Os);
        return null === ss ? null : Ks(ss[0], ss[2])
      }));
      return {
        onCreate: ss => {
          Ps = ss, ps = new zs(Ps), xs = (0, os.S)((0, ks.createElement)(ks.Fragment, null, (0, ks.createElement)(Gs, {
            hud: Ds
          }), (0, ks.createElement)(As)))
        },
        onClose: () => {
          var ss, Cs;
          null === (ss = xs) || void 0 === ss || ss(), Ds.dispose(), null === (Cs = ps) || void 0 === Cs || Cs.dispose(), ps = null
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          if ("oneBlockNextBlocks" === ss) hs = Cs.blocks.map((ss => Ps.blockNameToBlockId(ss)));
          else if ("obQuestCard" === ss) Ds.receiveCard(Cs);
          else if ("obGhostLedge" === ss) {
            var ts;
            null === (ts = ps) || void 0 === ts || ts.sD(Cs)
          } else "obBlockPop" === ss ? Ds.receivePop(Cs) : "obPhaseParty" === ss && Ds.receiveParty(Cs)
        },
        onAfterRender: (ss, Cs) => {
          var ts;
          null === (ts = ps) || void 0 === ts || ts.afterRender(ss), Ds.afterRender(Cs)
        },
        kD: () => {
          if (0 === hs.length) return;
          const ss = Ps.getPositionView(Os),
            Cs = Ks(ss[0], ss[2]);
          if (!Cs) return;
          const [ts, ks, os] = Cs;
          if (Ps.isBlockInLoadedChunk(ts, ks, os) && 0 === Ps.getBlockId(ts, ks, os)) {
            const ss = hs.shift();
            Ps.setBlockId(ts, ks, os, ss)
          }
        },
        onPlayerAltAction: (ss, Cs, ts, ks, os, Es) => {
          ! function(ss, Cs, ts, ks) {
            if (!ts || "Mesh" !== ss.getEntityType(ts)) return !1;
            const os = bs[ss.getEntityName(ts)];
            !!os && ss.openShop(Cs, ks, os)
          }(Ps, ss, Es, !1)
        }
      }
    }
  },
  42813: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      f: () => zs,
      j: () => Ps,
      l: () => hs,
      n: () => ps
    });
    var ks = ts(42819),
      os = ts(41655);
    const Es = .35,
      Ps = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Os = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      zs = [.95, .2, .15];
    class hs {
      constructor() {
        this.groups = []
      }
      add(ss, Cs, ts, os, Es) {
        let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ks.e;
        for (const ks of this.groups)
          if (Ds(ks, os, Es)) return ks.cells.push(ss, Cs, ts), void ks.boxes.push(Ps);
        this.groups.push({
          rgb: os,
          look: Es,
          cells: [ss, Cs, ts],
          boxes: [Ps]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class ps {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const Cs = [];
        for (const ts of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: Cs
            } = ss;
            return Ds(Cs, ts.rgb, ts.look) && qs(Cs, ts)
          })); - 1 === ss ? Cs.push(this.build(ts)) : (Cs.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = Cs
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const Cs of ss) this.api.disposeGameMesh(Cs);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: Cs,
          look: ts,
          boxes: ks
        } = ss, Ps = [Cs[0] + (1 - Cs[0]) * Es, Cs[1] + (1 - Cs[1]) * Es, Cs[2] + (1 - Cs[2]) * Es], Os = [this.buildMesh(ss.cells, Cs, ts.alpha, ((ss, Cs, os, Es) => {
          xs(ss, Cs, os, ks[Es], ts.size, !1)
        })), this.buildMesh(ss.cells, Ps, ts.alpha, ((ss, Cs, os, Es) => {
          xs(ss, Cs, os, ks[Es], ts.size, !0)
        }))];
        return ts.crossed && Os.push(this.buildMesh(ss.cells, Cs, .9, ((ss, Cs, ks) => {
          (0, os.k)(ss, Cs, ks, ts.size + .01, .12)
        }))), {
          group: ss,
          meshes: Os
        }
      }
      buildMesh(ss, Cs, ts, ks) {
        const os = [ss[0], ss[1], ss[2]],
          Es = [],
          Ps = [];
        for (let Os = 0; Os < ss.length; Os += 3) ks(Es, Ps, [ss[Os] - os[0] + .5, ss[Os + 1] - os[1] + .5, ss[Os + 2] - os[2] + .5], Os / 3);
        return this.api.createGameMesh({
          positions: Es,
          indices: Ps
        }, {
          rgb: [Cs[0], Cs[1], Cs[2]],
          alpha: ts
        }, os)
      }
    }

    function xs(ss, Cs, ts, ks, Es, Ps) {
      for (let Os = 0; Os < ks.length; Os += 6) {
        const zs = [0, 0, 0],
          hs = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) zs[ss] = ts[ss] + ((ks[Os + ss] + ks[Os + ss + 3]) / 2 - .5) * Es, hs[ss] = (ks[Os + ss + 3] - ks[Os + ss]) * Es;
        (0, os.d)(ss, Cs, zs, hs, Ps)
      }
    }

    function Ds(ss, Cs, ts) {
      return ss.rgb[0] === Cs[0] && ss.rgb[1] === Cs[1] && ss.rgb[2] === Cs[2] && ss.look === ts
    }

    function qs(ss, Cs) {
      if (ss.cells.length !== Cs.cells.length) return !1;
      for (let ts = 0; ts < ss.cells.length; ts++)
        if (ss.cells[ts] !== Cs.cells[ts]) return !1;
      return ss.boxes.every(((ss, ts) => ss === Cs.boxes[ts]))
    }
  },
  41629: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss) {
      let Cs = ks.get(ss);
      return Cs || (Cs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, ks.set(ss, Cs)), Cs
    }

    function Es(ss, Cs) {
      const ts = os(ss);
      ts.hidden !== Cs && (ts.hidden = Cs, ss.hidden = Cs)
    }

    function Ps(ss, Cs, ts) {
      const ks = os(ss);
      ks.x === Cs && ks.y === ts || (ks.x = Cs, ks.y = ts, ss.style.translate = `${Cs}vw ${ts}vh`)
    }
  },
  42819: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      f: () => xs
    });
    var ks = ts(11557),
      os = ts(11580),
      Es = ts(11597);
    const Ps = [0, 0, 0, 1, 1, 1],
      Os = (0, os.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      zs = (0, os.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      hs = (0, os.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      ps = [0, 1, 2, 3].map((ss => (0, os.d)((0, os.o)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function xs(ss) {
      const {
        gT: Cs,
        model: ts,
        blockModel: os,
        meta: xs
      } = ks.g[ss];
      return void 0 !== Cs ? Cs : "CentreCross" === ts ? Os : null !== os && void 0 !== os && os.startsWith("torch") ? xs.halfblockPlacement === Es.d.side ? ps[xs.rot - 1] : xs.halfblockPlacement === Es.d.top ? hs : zs : Ps
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);