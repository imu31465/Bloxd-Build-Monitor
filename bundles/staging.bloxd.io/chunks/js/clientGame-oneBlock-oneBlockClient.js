export const id = 27;
export const ids = [27];
export const modules = {
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  41571: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      f: () => bs,
      i: () => gs,
      k: () => Fs,
      l: () => Xs,
      o: () => ds,
      q: () => zs
    });
    const Ps = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      as = [0, 1, 2, 0, 2, 3],
      Ys = [4, 5];

    function bs(ss, Ms, qs, Ps, as) {
      for (let bs = 0; bs < 6; bs++) Ys.includes(bs) === as && os(ss, Ms, qs, Ps, bs)
    }

    function gs(ss, Ms, qs, Ps) {
      for (let as = 0; as < 6; as++) os(ss, Ms, qs, Ps, as)
    }

    function vs(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < 3; Ys++) {
        const [bs, vs] = [(Ys + 1) % 3, (Ys + 2) % 3];
        for (const Fs of [-1, 1])
          for (const zs of [-1, 1]) {
            const Xs = [qs[0], qs[1], qs[2]];
            Xs[bs] += Fs * Ps[bs] / 2, Xs[vs] += zs * Ps[vs] / 2;
            const ds = [as, as, as];
            ds[Ys] = Ps[Ys] + as, gs(ss, Ms, Xs, ds)
          }
      }
    }

    function Fs(ss, Ms, qs, Ys, bs) {
      for (let gs = 0; gs < 6; gs++)
        for (const vs of [0, 1]) {
          const [Fs, zs, Xs] = [vs + 2, vs + 1, (vs + 3) % 4], ds = ss.length / 3;
          for (const [Ms, as] of [
              [vs, zs],
              [Fs, zs],
              [Fs, Xs],
              [vs, Xs]
            ])
            for (let vs = 0; vs < 3; vs++) {
              const Fs = Ps[3 * (4 * gs + Ms) + vs],
                zs = Ps[3 * (4 * gs + as) + vs];
              ss.push((Fs + (zs - Fs) * bs) * Ys / 2 + qs[vs])
            }
          for (const ss of as) Ms.push(ds + ss)
        }
    }

    function zs(ss, Ms, qs) {
      const Ps = [Ms[0] - ss[0], Ms[1] - ss[1], Ms[2] - ss[2]],
        as = [(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2],
        Ys = [];
      for (let bs = 0; bs < 3; bs++) {
        const gs = (bs + 1) % 3,
          vs = (bs + 2) % 3;
        for (const Fs of [ss[gs], Ms[gs]])
          for (const zs of [ss[vs], Ms[vs]]) {
            const ss = [0, 0, 0],
              Ms = [qs, qs, qs];
            ss[bs] = as[bs], Ms[bs] = Ps[bs] + qs, ss[gs] = Fs, ss[vs] = zs, Ys.push([ss, Ms])
          }
      }
      return Ys
    }

    function Xs(ss, Ms, qs) {
      const Ps = Ms[0][0],
        as = [],
        Ys = [];
      for (const [bs, vs] of Ms) gs(as, Ys, [bs[0] - Ps[0], bs[1] - Ps[1], bs[2] - Ps[2]], vs);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function ds(ss, Ms, qs, Ps) {
      const as = [],
        Ys = [];
      for (const [bs, vs, Fs, zs, Xs, ds] of Ms) gs(as, Ys, [zs + .5, Xs + .5, ds + .5], [bs, vs, Fs]);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function os(ss, Ms, qs, Ys, bs) {
      let [gs, vs, Fs] = qs, [zs, Xs, ds] = Ys;
      const os = ss.length / 3;
      for (let as = 4 * bs; as < 4 * bs + 4; as++) ss.push(Ps[3 * as] * zs / 2 + gs, Ps[3 * as + 1] * Xs / 2 + vs, Ps[3 * as + 2] * ds / 2 + Fs);
      for (const Ps of as) Ms.push(os + Ps)
    }
  },
  42740: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ls
    });
    var Ps = qs(60),
      as = qs(3841),
      Ys = qs(42744);
    const bs = [1, .62, .05],
      gs = [.35, .45, .55, .65, .55, .45].map((ss => ({
        size: .85,
        alpha: ss,
        crossed: !1
      })));
    class vs {
      constructor(ss) {
        this.api = ss, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Ys.p(ss)
      }
      BX(ss) {
        this.cells = ss, this.shown = "", 0 === ss.length && this.meshes.dispose()
      }
      afterRender(ss) {
        if (0 === this.cells.length) return;
        this.pulseMs += ss;
        const Ms = gs[Math.floor(this.pulseMs / 160) % gs.length],
          qs = new Ys.m,
          Ps = [];
        for (let Ys = 0; Ys < this.cells.length; Ys += 3) {
          const [ss, as, gs] = [this.cells[Ys], this.cells[Ys + 1], this.cells[Ys + 2]];
          this.api.isBlockInLoadedChunk(ss, as, gs) && 0 === this.api.getBlockId(ss, as, gs) && (qs.add(ss, as, gs, bs, Ms), Ps.push(ss, as, gs))
        }
        const as = `${gs.indexOf(Ms)}|${Ps.join(",")}`;
        as !== this.shown && (this.shown = as, this.meshes.show(qs.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var Fs = qs(28),
      zs = qs(41551);
    const Xs = "obQuestCardChanged",
      ds = "obBlockPop",
      os = "obPhaseParty";
    class Bs {
      constructor(ss) {
        this.getOneBlockPos = ss, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ss) {
        null === this.holdTimeout ? (this.card = ss, Fs.l.ez(Xs, ss, !0), "task" === ss[0] && ss[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ss = this.pending;
          this.pending = null, null !== ss && this.receiveCard(ss)
        }), 1e3))) : this.pending = ss
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ss) {
        Fs.l.ez(ds, ss, !0)
      }
      receiveParty(ss) {
        Fs.l.ez(os, ss, !0)
      }
      setPointer(ss) {
        this.pointer = ss
      }
      afterRender(ss) {
        const Ms = this.pointer;
        if (null === Ms) return;
        const qs = this.getOneBlockPos(),
          Ps = null === qs ? null : ss.projectWorldPosToViewport([qs[0] + .5, qs[1] + 1.9, qs[2] + .5]),
          as = null !== Ps && Ps.x >= 0 && Ps.x <= 100 && Ps.y >= 0 && Ps.y <= 100;
        (0, zs.g)(Ms, !as), as && (0, zs.e)(Ms, Math.round(100 * Ps.x) / 100, Math.round(100 * Ps.y) / 100)
      }
    }
    var Os = qs(2500),
      is = qs(1777),
      Ds = qs(1467),
      ts = qs(1552);
    let Gs = 1;

    function Zs() {
      const [ss, Ms] = (0, Ps.useState)([]), [qs, as] = (0, Ps.useState)(null);
      return (0, is.f)(ds, (() => {
        const ss = {
          id: Gs++,
          driftRem: 6 * (Math.random() - .5)
        };
        Ms((Ms => [...Ms.slice(-4), ss])), setTimeout((() => {
          Ms((Ms => Ms.filter((Ms => Ms.id !== ss.id))))
        }), 900)
      })), (0, is.f)(os, (ss => {
        as({
          id: Gs++,
          wire: ss
        })
      })), (0, ts.jsxs)(ts.Fragment, {
        children: [(0, ts.jsx)("div", {
          className: "OBBlockPops",
          children: ss.map((ss => (0, ts.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ss.driftRem}rem`
            },
            children: (0, ts.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ss.id)))
        }), null !== qs && (0, ts.jsx)(Qs, {
          wire: qs.wire,
          onDone: () => {
            as((ss => (null === ss || void 0 === ss ? void 0 : ss.id) === qs.id ? null : ss))
          }
        }, qs.id)]
      })
    }
    const Us = {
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

    function Qs(ss) {
      let {
        wire: Ms,
        onDone: qs
      } = ss;
      const {
        t: as
      } = (0, Ds.H)(), [Ys, bs, gs, vs] = Ms, Fs = Object.hasOwn(Us, Ys) ? as(Us[Ys]) : Ys, zs = (0, Ps.useRef)(qs);
      return zs.current = qs, (0, Ps.useEffect)((() => {
        const ss = setTimeout((() => {
          zs.current()
        }), 5200);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, ts.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, ts.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ss, Ms) => (0, ts.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Ms % 100 + "%",
              "--ob-confetti-delay": Ms % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Ms % 2 === 0 ? 1 : -1)
            }
          }, Ms)))
        }), (0, ts.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": bs
          },
          children: [(0, ts.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: as("oneblockGame:obPartyUnlocked", {
              phase: Fs
            })
          }), gs.length > 0 && (0, ts.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, ts.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: as("oneblockGame:obPartyNewBlocks")
            }), gs.map((ss => (0, ts.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ts.jsx)(Os.b, {
                itemName: ss,
                amount: 1
              })
            }, ss)))]
          }), vs && (0, ts.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, ts.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ts.jsx)(Os.b, {
                itemName: "Chest",
                amount: 1
              })
            }), as("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Ws = qs(1345),
      Es = qs.n(Ws),
      cs = qs(36604);
    const Ss = {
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

    function ps(ss) {
      let {
        hud: Ms
      } = ss;
      const qs = (0, is.i)(Xs, Ms.getCard());
      if ("none" === qs[0] || void 0 === Ss[qs[1]]) return null;
      const [, Ps, as, Ys, bs, gs, vs, Fs, zs, ds] = qs;
      return (0, ts.jsxs)(ts.Fragment, {
        children: [(0, ts.jsx)(Hs, {
          task: Ss[Ps],
          progress: as,
          goal: Ys,
          completed: bs,
          mineFirst: gs,
          pickBlockKey: ds,
          plains: "reach_plains" === Ps ? null : {
            blocksMined: vs,
            plainsAt: Fs
          },
          touch: zs
        }, Ps), "mine_1" === Ps && 0 === as && !bs && (0, ts.jsx)(ns, {
          hud: Ms
        })]
      })
    }

    function Hs(ss) {
      let {
        task: Ms,
        progress: qs,
        goal: as,
        completed: Ys,
        mineFirst: bs,
        pickBlockKey: gs,
        plains: vs,
        touch: Fs
      } = ss;
      const {
        t: zs
      } = (0, Ds.H)(), [Xs, ds] = (0, Ps.useState)(null), os = (0, cs.k)(Xs);
      let Bs = zs(Fs && Ms.touchKey ? Ms.touchKey : Ms.key);
      return null !== gs ? Bs = zs("oneblockGame:obPickABlock", {
        key: gs
      }) : bs > 0 && (Bs = zs("oneblockGame:obMineFirst", {
        count: bs
      })), (0, ts.jsx)("div", {
        className: Es()("OBQuestCardContainer", {
          Below: os
        }),
        children: (0, ts.jsxs)("div", {
          ref: ds,
          className: Es()("OBQuestCard", {
            Completed: Ys,
            Short: bs > 0 || null !== gs
          }),
          role: "status",
          children: [(0, ts.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, ts.jsx)(Os.b, {
              itemName: Ms.icon,
              amount: 1
            }), Ys && (0, ts.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, ts.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, ts.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: Bs
            }), as > 1 && (0, ts.jsx)(Ks, {
              className: "OBQuestCardTaskBar",
              progress: qs,
              goal: as
            }), null !== vs && vs.blocksMined < vs.plainsAt && (0, ts.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, ts.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: zs("oneblockGame:obCardPlainsIn", {
                  count: vs.plainsAt - vs.blocksMined
                })
              }), (0, ts.jsx)(Ks, {
                className: "OBQuestCardPlainsBar",
                progress: vs.blocksMined,
                goal: vs.plainsAt,
                hideCount: !0
              })]
            })]
          }), Ys && (0, ts.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function Ks(ss) {
      let {
        className: Ms,
        progress: qs,
        goal: Ps,
        hideCount: as = !1
      } = ss;
      const Ys = Math.min(qs, Ps);
      return (0, ts.jsxs)("div", {
        className: Es()("OBQuestCardBar", Ms),
        children: [(0, ts.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ps,
          "aria-valuenow": Ys,
          children: (0, ts.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Ps>0?Ys/Ps:0})`
            }
          })
        }), !as && (0, ts.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Ys, "/", Ps]
        })]
      })
    }

    function ns(ss) {
      let {
        hud: Ms
      } = ss;
      return (0, ts.jsx)("div", {
        ref: ss => {
          Ms.setPointer(ss)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, ts.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Is = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const ks = 6400;

    function xs(ss, Ms) {
      const qs = Math.ceil((ss - 3200) / ks);
      if (qs !== Math.ceil((Ms - 3200) / ks) || qs <= 0) return null;
      const Ps = qs * ks + 6;
      return [Ps, 10, Ps]
    }
    const Ls = function(ss, Ms, qs, Ys) {
      let bs, {
          localPlayerId: gs
        } = Ys,
        Fs = [],
        zs = null,
        Xs = null;
      const ds = new Bs((() => {
        const ss = bs.getPositionView(gs);
        return null === ss ? null : xs(ss[0], ss[2])
      }));
      return {
        onCreate: ss => {
          bs = ss, zs = new vs(bs), Xs = (0, as.L)((0, Ps.createElement)(Ps.Fragment, null, (0, Ps.createElement)(ps, {
            hud: ds
          }), (0, Ps.createElement)(Zs)))
        },
        onClose: () => {
          var ss, Ms;
          null === (ss = Xs) || void 0 === ss || ss(), ds.dispose(), null === (Ms = zs) || void 0 === Ms || Ms.dispose(), zs = null
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          if ("oneBlockNextBlocks" === ss) Fs = Ms.blocks.map((ss => bs.blockNameToBlockId(ss)));
          else if ("obQuestCard" === ss) ds.receiveCard(Ms);
          else if ("obGhostLedge" === ss) {
            var qs;
            null === (qs = zs) || void 0 === qs || qs.BX(Ms)
          } else "obBlockPop" === ss ? ds.receivePop(Ms) : "obPhaseParty" === ss && ds.receiveParty(Ms)
        },
        onAfterRender: (ss, Ms) => {
          var qs;
          null === (qs = zs) || void 0 === qs || qs.afterRender(ss), ds.afterRender(Ms)
        },
        iX: () => {
          if (0 === Fs.length) return;
          const ss = bs.getPositionView(gs),
            Ms = xs(ss[0], ss[2]);
          if (!Ms) return;
          const [qs, Ps, as] = Ms;
          if (bs.isBlockInLoadedChunk(qs, Ps, as) && 0 === bs.getBlockId(qs, Ps, as)) {
            const ss = Fs.shift();
            bs.setBlockId(qs, Ps, as, ss)
          }
        },
        onPlayerAltAction: (ss, Ms, qs, Ps, as, Ys) => {
          ! function(ss, Ms, qs, Ps) {
            if (!qs || "Mesh" !== ss.getEntityType(qs)) return !1;
            const as = Is[ss.getEntityName(qs)];
            !!as && ss.openShop(Ms, Ps, as)
          }(bs, ss, Ys, !1)
        }
      }
    }
  },
  42744: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      f: () => vs,
      i: () => bs,
      m: () => Fs,
      p: () => zs
    });
    var Ps = qs(42751),
      as = qs(41571);
    const Ys = .35,
      bs = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gs = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      vs = [.95, .2, .15];
    class Fs {
      constructor() {
        this.groups = []
      }
      add(ss, Ms, qs, as, Ys) {
        let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ps.c;
        for (const Ps of this.groups)
          if (ds(Ps, as, Ys)) return Ps.cells.push(ss, Ms, qs), void Ps.boxes.push(bs);
        this.groups.push({
          rgb: as,
          look: Ys,
          cells: [ss, Ms, qs],
          boxes: [bs]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class zs {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const Ms = [];
        for (const qs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: Ms
            } = ss;
            return ds(Ms, qs.rgb, qs.look) && os(Ms, qs)
          })); - 1 === ss ? Ms.push(this.build(qs)) : (Ms.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = Ms
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const Ms of ss) this.api.disposeGameMesh(Ms);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: Ms,
          look: qs,
          boxes: Ps
        } = ss, bs = [Ms[0] + (1 - Ms[0]) * Ys, Ms[1] + (1 - Ms[1]) * Ys, Ms[2] + (1 - Ms[2]) * Ys], gs = [this.buildMesh(ss.cells, Ms, qs.alpha, ((ss, Ms, as, Ys) => {
          Xs(ss, Ms, as, Ps[Ys], qs.size, !1)
        })), this.buildMesh(ss.cells, bs, qs.alpha, ((ss, Ms, as, Ys) => {
          Xs(ss, Ms, as, Ps[Ys], qs.size, !0)
        }))];
        return qs.crossed && gs.push(this.buildMesh(ss.cells, Ms, .9, ((ss, Ms, Ps) => {
          (0, as.k)(ss, Ms, Ps, qs.size + .01, .12)
        }))), {
          group: ss,
          meshes: gs
        }
      }
      buildMesh(ss, Ms, qs, Ps) {
        const as = [ss[0], ss[1], ss[2]],
          Ys = [],
          bs = [];
        for (let gs = 0; gs < ss.length; gs += 3) Ps(Ys, bs, [ss[gs] - as[0] + .5, ss[gs + 1] - as[1] + .5, ss[gs + 2] - as[2] + .5], gs / 3);
        return this.api.createGameMesh({
          positions: Ys,
          indices: bs
        }, {
          rgb: [Ms[0], Ms[1], Ms[2]],
          alpha: qs
        }, as)
      }
    }

    function Xs(ss, Ms, qs, Ps, Ys, bs) {
      for (let gs = 0; gs < Ps.length; gs += 6) {
        const vs = [0, 0, 0],
          Fs = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) vs[ss] = qs[ss] + ((Ps[gs + ss] + Ps[gs + ss + 3]) / 2 - .5) * Ys, Fs[ss] = (Ps[gs + ss + 3] - Ps[gs + ss]) * Ys;
        (0, as.f)(ss, Ms, vs, Fs, bs)
      }
    }

    function ds(ss, Ms, qs) {
      return ss.rgb[0] === Ms[0] && ss.rgb[1] === Ms[1] && ss.rgb[2] === Ms[2] && ss.look === qs
    }

    function os(ss, Ms) {
      if (ss.cells.length !== Ms.cells.length) return !1;
      for (let qs = 0; qs < ss.cells.length; qs++)
        if (ss.cells[qs] !== Ms.cells[qs]) return !1;
      return ss.boxes.every(((ss, qs) => ss === Ms.boxes[qs]))
    }
  },
  41551: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss) {
      let Ms = Ps.get(ss);
      return Ms || (Ms = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ps.set(ss, Ms)), Ms
    }

    function Ys(ss, Ms) {
      const qs = as(ss);
      qs.hidden !== Ms && (qs.hidden = Ms, ss.hidden = Ms)
    }

    function bs(ss, Ms, qs) {
      const Ps = as(ss);
      Ps.x === Ms && Ps.y === qs || (Ps.x = Ms, Ps.y = qs, ss.style.translate = `${Ms}vw ${qs}vh`)
    }
  },
  42751: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => Xs
    });
    var Ps = qs(11282),
      as = qs(11313),
      Ys = qs(11331);
    const bs = [0, 0, 0, 1, 1, 1],
      gs = (0, as.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      vs = (0, as.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Fs = (0, as.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      zs = [0, 1, 2, 3].map((ss => (0, as.b)((0, as.o)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Xs(ss) {
      const {
        ZJ: Ms,
        model: qs,
        blockModel: as,
        meta: Xs
      } = Ps.i[ss];
      return void 0 !== Ms ? Ms : "CentreCross" === qs ? gs : null !== as && void 0 !== as && as.startsWith("torch") ? Xs.halfblockPlacement === Ys.c.side ? zs[Xs.rot - 1] : Xs.halfblockPlacement === Ys.c.top ? Fs : vs : bs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);