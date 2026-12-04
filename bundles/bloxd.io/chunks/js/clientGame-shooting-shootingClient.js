export const id = 31;
export const ids = [31];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  6705: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1787),
      Xs = xs(5402),
      rs = xs(803),
      Es = xs(4400),
      qs = xs(5422),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        game: ds
      } = ss;
      const xs = (0, rs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fs = (0, Es.e)(ds, xs),
        Ks = (0, Xs.d)(fs),
        ws = void 0 !== Ks.blurhash;
      return (0, Ns.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ks.isLoading && !ws && (0, Ns.jsx)(Ys.d, {
          loaderType: "Secondary"
        }), !Ks.failed && (null !== Ks.src || ws) && (0, Ns.jsx)("div", {
          className: Bs()("SchematicImage", qs.m, {
            SchematicImageFadeIn: Ks.fadeIn && !ws
          }),
          style: (0, qs.i)(Ks),
          children: (0, Ns.jsx)(qs.e, {
            image: Ks
          })
        }), Ks.failed && (0, Ns.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ns.jsx)(Gs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36681: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Es
    });
    var fs = xs(1807),
      Bs = xs(1805),
      Gs = xs(2515),
      Ys = xs(2307),
      Xs = xs(1518);

    function rs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Es(ss) {
      var ds, xs;
      let {
        title: Es,
        buttonText: qs,
        onClick: Ns,
        analyticsClick: Ks,
        touchPressOn: ws
      } = ss;
      return (0, Xs.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, fs.getAnalyticsClickAttributes)(Ks),
        ...ws ? (0, Bs.f)(Ns, ws) : {
          onClick: Ns
        },
        children: [(0, Xs.jsx)(Gs.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Xs.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Xs.jsx)(Ys.e, {
            text: null !== (ds = rs(Es)) && void 0 !== ds ? ds : ""
          })
        }), (0, Xs.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Xs.jsx)(Ys.e, {
            text: null !== (xs = rs(qs)) && void 0 !== xs ? xs : ""
          })
        })]
      })
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  6708: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        columns: ds,
        rows: xs,
        getRowKey: Bs,
        renderRow: Xs,
        className: rs
      } = ss;
      return (0, Ys.jsxs)("table", {
        className: Gs()("Table", rs),
        children: [(0, Ys.jsx)("thead", {
          children: (0, Ys.jsx)("tr", {
            children: ds.map((ss => (0, Ys.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ys.jsx)("tbody", {
          children: xs.map(((ss, ds) => (0, Ys.jsx)(fs.Fragment, {
            children: Xs(ss, ds)
          }, Bs(ss))))
        })]
      })
    }
  },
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
  39838: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      f: () => Gs
    });
    var fs = xs(66);

    function Bs(ss) {
      return Xs(ss, rs)
    }

    function Gs(ss) {
      return Xs(ss, Es)
    }

    function Ys(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Xs(ss, ds) {
      const [, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (0 === ss) return;
        const fs = window.setInterval((() => {
          const fs = ds(ss);
          xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
            endsAt: ss,
            value: fs
          }))
        }), 250);
        return () => {
          window.clearInterval(fs)
        }
      }), [ss, ds]), ds(ss)
    }

    function rs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Es(ss) {
      return Math.max(0, Math.ceil(rs(ss)))
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  42627: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    const fs = 1e3;

    function Bs(ss, ds) {
      const xs = performance.now() + ss;
      return 0 !== ds && Math.abs(xs - ds) < fs ? ds : xs
    }
  },
  39711: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      d: () => Gs,
      e: () => Ks,
      f: () => Xs,
      g: () => rs,
      i: () => ws,
      k: () => Es
    });
    var fs = xs(19),
      Bs = xs(1621);
    const Gs = "clientGameKillfeedChanged";
    let Ys = null;

    function Xs() {
      return (0, Bs.e)() ? null : Ys
    }

    function rs() {
      fs.k.EE(Gs)
    }

    function Es(ss) {
      return Ys = ss, rs(), () => {
        Ys === ss && (Ys = null, rs())
      }
    }
    const qs = "clientGameHeldItemLabelChanged";
    let Ns = null;

    function Ks() {
      return (0, Bs.e)() ? null : Ns
    }

    function ws(ss) {
      return Ns = ss, fs.k.EE(qs), () => {
        Ns === ss && (Ns = null, fs.k.EE(qs))
      }
    }
  },
  42624: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      d: () => Ys
    });
    var fs = xs(19),
      Bs = xs(1713);
    class Gs {
      constructor(ss, ds) {
        this.sliceEvent = ss, this.slices = ds, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, ds) {
        this.slices[ss] = ds, fs.k.EE(this.sliceEvent(ss), ds, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function Ys(ss, ds) {
      return (0, Bs.b)(ss.sliceEvent(ds), (() => ss.get(ds)))
    }
  },
  43054: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Qj
    });
    var fs = xs(66);
    const Bs = "shootingLobby",
      Gs = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Ys = xs(3872),
      Xs = xs(42871),
      rs = xs(42866),
      Es = xs(42597),
      qs = xs(1311),
      Ns = xs.n(qs),
      Ks = xs(1676),
      ws = xs(39838),
      Ls = xs(1418),
      Vs = xs(42610),
      Fs = xs(42617),
      is = xs(456);
    const Os = "shootingOverlays:";

    function ps(ss, ds) {
      var xs;
      return "tdm" === ds && Rs(ss) ? Gs[ss] : null !== (xs = (0, is.Mb)(ss)) && void 0 !== xs ? xs : "#ffffff"
    }

    function us(ss, ds) {
      return {
        "--team": ps(ss, ds)
      }
    }
    const gs = {
        Red: `${Os}teamRed`,
        Blue: `${Os}teamBlue`
      },
      es = {
        diamonds: `${Os}mutation_diamonds`,
        explosives: `${Os}mutation_explosives`,
        gungame: `${Os}mutation_gungame`
      };

    function Rs(ss) {
      return Object.hasOwn(Gs, ss)
    }
    const Ss = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function bs(ss) {
      return Ss[ss]
    }
    var Ws = xs(42624),
      cs = xs(1518);
    const Hs = ["Red", "Blue"],
      vs = {
        streak: `${Os}scoreIs_streak`,
        diamonds: `${Os}scoreIs_diamonds`,
        kills: `${Os}scoreIs_kills`
      };

    function Us(ss) {
      var ds;
      let {
        store: xs,
        variation: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ls.I)(), Gs = (0, Ws.d)(xs, "leaderboard"), Ys = (0, Ws.d)(xs, "hud"), [, Xs = "lobby", , rs = "normal", , , Es = "", , , qs = null] = null !== (ds = Ys.wire) && void 0 !== ds ? ds : [], is = (0, ws.f)("match" === Xs ? Ys.endsAt : 0), ps = (0, Fs.l)(), us = "tdm" === fs, Rs = "normal" === rs ? null : es[rs], Ss = "Blue" === Es ? [...Hs].reverse() : Hs, Us = ss => "tdm" !== (null === qs || void 0 === qs ? void 0 : qs[0]) ? 0 : "Red" === ss ? qs[1] : qs[2];
      return (0, cs.jsxs)(Vs.k, {
        titleId: "shootingBoardTitle",
        title: Bs(us ? `${Os}teamDeathmatch` : `${Os}freeForAll`),
        className: Ns()({
          ShootingBoardFfa: !us
        }),
        meta: (0, cs.jsxs)(cs.Fragment, {
          children: [Rs && (0, cs.jsx)("span", {
            children: Bs(Rs)
          }), "match" === Xs && (0, cs.jsxs)("span", {
            children: [(0, cs.jsx)(Ks.e, {
              name: "stopwatch"
            }), " ", (0, ws.b)(is)]
          })]
        }),
        footer: (0, cs.jsxs)(cs.Fragment, {
          children: [(0, cs.jsx)("span", {
            children: Bs(vs[bs(rs)])
          }), (0, cs.jsx)("span", {
            children: Bs(`${Os}kdLegend`)
          })]
        }),
        children: [us && Ss.map((ss => (0, cs.jsx)(Ts, {
          title: Bs(gs[ss]),
          team: {
            id: ss,
            score: Us(ss),
            mine: ss === Es
          },
          rows: Gs.filter((ds => ds[2] === ss)),
          localId: ps
        }, ss))), !us && (0, cs.jsx)(Ts, {
          title: Bs(`${Os}players`),
          team: null,
          rows: Gs,
          localId: ps
        })]
      })
    }

    function Ts(ss) {
      let {
        title: ds,
        team: xs,
        rows: fs,
        localId: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = (0, Fs.r)(), Xs = [{
        key: "name",
        header: (0, cs.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, cs.jsxs)("span", {
            children: [ds, (null === xs || void 0 === xs ? void 0 : xs.mine) && (0, cs.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Gs(`${Os}you`)]
            })]
          }), xs && (0, cs.jsx)("b", {
            children: xs.score
          })]
        })
      }, {
        key: "kills",
        header: (0, cs.jsx)("abbr", {
          title: Gs(`${Os}kills`),
          children: Gs(`${Os}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, cs.jsx)("abbr", {
          title: Gs(`${Os}deaths`),
          children: Gs(`${Os}deathsShort`)
        })
      }, {
        key: "score",
        header: Gs(`${Os}score`)
      }];
      return (0, cs.jsx)(Vs.h, {
        columns: Xs,
        teamStyle: xs ? us(xs.id, "tdm") : void 0,
        rows: fs,
        getRowKey: ss => ss[0],
        renderRow: (ss, ds) => {
          const [fs, Gs, Xs, rs, Es, qs, Ks] = ss, ws = ds + 1;
          return (0, cs.jsx)(Vs.d, {
            playerId: fs,
            name: Ys(Gs),
            mine: fs === Bs,
            dead: !Ks,
            style: xs ? void 0 : us(Xs, "ffa"),
            lead: !xs && (0, cs.jsx)("span", {
              className: Ns()("ShootingBoardPlace", `Place${ws}`),
              children: ws
            }),
            values: [rs, Es, qs]
          })
        }
      })
    }
    var ys = xs(42627);

    function Zs(ss) {
      return `shooting:${ss}`
    }
    class Cs extends Ws.c {
      constructor() {
        super(Zs, {
          hud: {
            wire: null,
            endsAt: 0,
            spawnProtectionEndsAt: 0
          },
          lobby: {
            wire: ["none"],
            startsAt: 0
          },
          roundEnd: {
            wire: ["none"],
            lobbyAt: 0
          },
          leaderboard: [],
          killfeed: [],
          kill: null,
          tier: null,
          death: null
        })
      }
      ZE(ss, ds) {
        switch (ss) {
          case "shootingHud":
            return this.receiveHud(ds), !0;
          case Bs: {
            const ss = ds;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, ys.c)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ss = ds;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", ds), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(ds)]), !0;
          case "shootingEvent":
            return this.receiveEvent(ds), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var ds;
        const xs = this.get("hud"),
          fs = (null === (ds = xs.wire) || void 0 === ds ? void 0 : ds[1]) === ss[1];
        xs.wire && !fs && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ss,
          endsAt: (0, ys.c)(ss[4], fs ? xs.endsAt : 0),
          spawnProtectionEndsAt: 0 === ss[13] ? 0 : (0, ys.c)(ss[13], xs.spawnProtectionEndsAt)
        })
      }
      receiveEvent(ss) {
        switch (ss[0]) {
          case "kill":
            this.set("kill", this.entry(ss));
            break;
          case "tier":
            this.set("tier", this.entry(ss));
            break;
          case "death":
            this.set("death", this.entry(ss))
        }
      }
    }
    var As = xs(42636),
      zs = xs(42641),
      as = xs(42648);

    function ls(ss) {
      var ds;
      let {
        store: xs,
        votes: fs,
        variation: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = (0, Ws.d)(xs, "lobby");
      if ("lobby" !== Ys.wire[0]) return null;
      const Xs = Ys.wire;
      return (0, cs.jsx)(As.b, {
        status: (0, cs.jsx)(os, {
          wire: Xs,
          startsAt: Ys.startsAt,
          variation: Bs
        }),
        cards: Xs[9].length > 0 && (0, cs.jsx)(as.d, {
          maps: Xs[9],
          myVoteWeight: null !== (ds = Xs[10]) && void 0 !== ds ? ds : 1,
          votes: fs,
          imageDir: "shooting",
          mutationLabel: ss => "normal" === ss ? null : Gs(es[ss])
        })
      })
    }
    const os = (0, fs.memo)((function(ss) {
      let {
        wire: ds,
        startsAt: xs,
        variation: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ls.I)(), [, Gs, , Ys, Xs, rs, Es, qs, Ns] = ds;
      return (0, cs.jsxs)(zs.g, {
        waiting: "waiting" === Gs,
        startsAt: xs,
        children: ["tdm" === fs && (0, cs.jsxs)(cs.Fragment, {
          children: [(0, cs.jsx)(zs.c, {
            label: Bs(gs.Blue),
            count: Es,
            cap: qs,
            mine: "Blue" === Ns,
            style: us("Blue", "tdm")
          }), (0, cs.jsx)(zs.k, {
            onPad: "" !== Ns
          }), (0, cs.jsx)(zs.c, {
            label: Bs(gs.Red),
            count: rs,
            cap: qs,
            mine: "Red" === Ns,
            style: us("Red", "tdm")
          })]
        }), "ffa" === fs && (0, cs.jsx)(zs.f, {
          count: Ys,
          max: Xs
        })]
      })
    }));
    var ms = xs(16),
      Is = xs(1765),
      Qs = xs(39711),
      ks = xs(36875),
      Ps = xs(2492),
      ns = xs(42654);
    const Ms = (0, fs.memo)((function(ss) {
      let {
        wire: ds,
        endsAt: xs,
        leaderboard: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), {
        isTouchScreen: Ys
      } = (0, ms.o)(["isTouchScreen"]), [Xs, rs] = (0, fs.useState)(null), [Es, qs] = (0, fs.useState)(null), Ns = (0, ks.s)(Es, Xs, Ys);
      (0, ns.c)(Xs, Ns);
      const [, , Ks, ws, , Vs, Fs, is, Os, ps, us] = ds, gs = Vs > 0 ? Gs("cubeWarfareHud:firstTo", {
        target: Vs
      }) : Gs("cubeWarfareHud:timeLeft");
      return (0, cs.jsxs)("div", {
        ref: rs,
        className: "CubeWarfareScoreBarContainer",
        style: null === Ns ? void 0 : {
          top: Ns
        },
        children: [(0, cs.jsxs)("div", {
          ref: qs,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === ps[0] && (0, cs.jsx)(hs, {
            myTeam: Fs,
            redScore: ps[1],
            blueScore: ps[2],
            leaderboard: Bs,
            target: "diamonds" === ws ? Vs : 0,
            clock: (0, cs.jsx)(ts, {
              endsAt: xs,
              label: gs
            })
          }), "ffa" === ps[0] && (0, cs.jsx)(Ds, {
            myTeam: Fs,
            myScore: Os,
            myRank: ps[1],
            playerCount: ps[2],
            leader: ps[3],
            second: ps[4],
            spectating: is,
            target: Vs,
            clock: (0, cs.jsx)(ts, {
              endsAt: xs,
              label: gs
            })
          })]
        }), null !== us && (0, cs.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, cs.jsx)("span", {
            children: Gs("cubeWarfareHud:gungameKills", {
              kills: us[0],
              target: Vs
            })
          }), "" !== us[2] && (0, cs.jsxs)(cs.Fragment, {
            children: [(0, cs.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, cs.jsx)("span", {
              children: Gs("cubeWarfareHud:nextWeapon")
            }), (0, cs.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, cs.jsx)(Ps.d, {
                itemName: us[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === us && "diamonds" === ws && (0, cs.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, cs.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, cs.jsx)(Ps.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, cs.jsx)("span", {
            children: Gs("cubeWarfareHud:collectDiamonds")
          })]
        }), null === us && "diamonds" !== ws && "tdm" === Ks && !is && (0, cs.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, cs.jsx)("span", {
            children: Gs("cubeWarfareHud:yourScore")
          }), (0, cs.jsx)("b", {
            children: Os
          })]
        })]
      })
    }));

    function ts(ss) {
      let {
        endsAt: ds,
        label: xs
      } = ss;
      const fs = (0, ws.f)(ds);
      return (0, cs.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, cs.jsx)("div", {
          className: Ns()("CubeWarfareClockTime", {
            Urgent: fs < 60
          }),
          children: (0, ws.b)(fs)
        }), (0, cs.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: xs
        })]
      })
    }

    function hs(ss) {
      const {
        t: ds
      } = (0, Ls.I)(), xs = ds => ss.leaderboard.filter((ss => ss[2] === ds)), fs = {
        team: "Red",
        name: ds(gs.Red),
        score: ss.redScore,
        members: xs("Red")
      }, Bs = {
        team: "Blue",
        name: ds(gs.Blue),
        score: ss.blueScore,
        members: xs("Blue")
      }, [Gs, Ys] = "Blue" === ss.myTeam ? [Bs, fs] : [fs, Bs], Xs = (xs, fs) => (0, cs.jsxs)("div", {
        className: Ns()("CubeWarfareSide", fs, `Team-${xs.team}`, {
          Mine: xs.team === ss.myTeam
        }),
        style: us(xs.team, "tdm"),
        children: [xs.team === ss.myTeam && (0, cs.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: ds("shootingOverlays:you")
        }), (0, cs.jsx)("div", {
          className: "CubeWarfareHeads",
          children: xs.members.map((ss => {
            let [ds, , , , , , xs] = ss;
            return (0, cs.jsx)("span", {
              className: Ns()("CubeWarfareHead", {
                Dead: !xs
              }),
              children: (0, cs.jsx)(Fs.e, {
                playerId: ds
              })
            }, ds)
          }))
        }), (0, cs.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, cs.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, cs.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: xs.name
            })
          }), (0, cs.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: xs.score
          })]
        }), (0, cs.jsx)(sj, {
          score: xs.score,
          target: ss.target
        })]
      });
      return (0, cs.jsxs)(cs.Fragment, {
        children: [Xs(Gs, "Left"), ss.clock, Xs(Ys, "Right")]
      })
    }

    function Ds(ss) {
      var ds;
      const {
        t: xs
      } = (0, Ls.I)(), fs = (0, Fs.r)(), Bs = null !== (ds = ss.second) && void 0 !== ds ? ds : ss.spectating || ss.playerCount > 1 ? ss.leader : null;
      return (0, cs.jsxs)(cs.Fragment, {
        children: [!ss.spectating && (0, cs.jsxs)("div", {
          className: Ns()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, is.Mb)(ss.myTeam)
          },
          children: [(0, cs.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: xs("shootingOverlays:you")
          }), (0, cs.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, cs.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, cs.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: xs("cubeWarfareHud:rank", {
                  rank: ss.myRank
                })
              })
            }), (0, cs.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ss.myScore
            })]
          }), (0, cs.jsx)(sj, {
            score: ss.myScore,
            target: ss.target
          })]
        }), ss.clock, null !== Bs && (0, cs.jsxs)("div", {
          className: Ns()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, cs.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, cs.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, cs.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ss.second ? xs("cubeWarfareHud:second") : xs("cubeWarfareHud:leader")
              }), (0, cs.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: fs(Bs[1])
              })]
            }), (0, cs.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Bs[2]
            })]
          }), (0, cs.jsx)(sj, {
            score: Bs[2],
            target: ss.target
          })]
        })]
      })
    }

    function sj(ss) {
      let {
        score: ds,
        target: xs
      } = ss;
      return (0, cs.jsx)("div", {
        className: Ns()("CubeWarfareStrip", {
          Progress: xs > 0
        }),
        children: xs > 0 && (0, cs.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,ds/xs)})`
          }
        })
      })
    }
    var jj = xs(39810);
    const dj = (0, fs.memo)((function(ss) {
      let {
        wire: ds
      } = ss;
      const {
        isTouchScreen: xs
      } = (0, ms.o)(["isTouchScreen"]);
      return xs ? (0, cs.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, cs.jsx)(xj, {
          wire: ds,
          touch: !0
        })
      }) : (0, cs.jsx)(jj.h, {
        placement: "bottomLeft",
        children: (0, cs.jsx)(xj, {
          wire: ds
        })
      })
    }));

    function xj(ss) {
      let {
        wire: ds,
        touch: xs = !1
      } = ss;
      const {
        t: fs
      } = (0, Ls.I)(), Bs = ds[11], Gs = ds[12], Ys = Gs.findIndex((ss => {
        let [, ds] = ss;
        return Bs < ds
      }));
      return (0, cs.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, cs.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, cs.jsx)(Ks.e, {
            name: "crosshairs"
          }), Bs]
        }), Gs.map(((ss, ds) => {
          let [Xs, rs, Es, qs, ws] = ss;
          const Ls = Bs >= rs,
            Vs = 0 === ds ? 0 : Gs[ds - 1][1],
            Fs = Ls ? 1 : ds === Ys ? Math.max(0, (Bs - Vs) / (rs - Vs)) : 0;
          return (0, cs.jsxs)("div", {
            className: Ns()("CubeWarfarePerk", {
              Active: ws,
              Reached: Ls,
              Next: ds === Ys
            }),
            children: [(0, cs.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Ls && (0, cs.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Fs})`
                }
              }), (0, cs.jsx)(Ks.e, {
                name: qs || "lock"
              })]
            }), (0, cs.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, cs.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Es || fs("cubeWarfareHud:tier", {
                  tier: Xs
                })
              }), (0, cs.jsxs)("small", {
                children: [Ls && fs(ws ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Ls && !xs && fs("cubeWarfareHud:toGo", {
                  count: rs - Bs
                }), !Ls && xs && (0, cs.jsxs)(cs.Fragment, {
                  children: [(0, cs.jsx)(Ks.e, {
                    name: "crosshairs"
                  }), " ", rs]
                })]
              })]
            })]
          }, Xs)
        }))]
      })
    }
    var fj = xs(42669);
    const Jj = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Bj(ss) {
      let {
        store: ds
      } = ss;
      const xs = rj((0, Ws.d)(ds, "kill"), 2500),
        fs = (0, Fs.r)();
      return xs ? (0, cs.jsx)(Yj, {
        victimName: fs(xs.wire[2]),
        headshot: xs.wire[4],
        killsThisLife: xs.wire[5],
        gold: xs.wire[6]
      }, xs.seq) : null
    }

    function Gj(ss) {
      let {
        store: ds
      } = ss;
      const xs = rj((0, Ws.d)(ds, "tier"), 3500);
      return xs ? (0, cs.jsx)(Xj, {
        tier: xs.wire[1],
        perk: xs.wire[2],
        icon: xs.wire[3]
      }, xs.seq) : null
    }

    function Yj(ss) {
      let {
        victimName: ds,
        headshot: xs,
        killsThisLife: fs,
        gold: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = Jj[Math.min(fs, Jj.length - 1)];
      return (0, cs.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Ys && (0, cs.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Gs(Ys)
        }), (0, cs.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, cs.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Gs("cubeWarfareHud:eliminated")
          }), (0, cs.jsx)("span", {
            className: "CubeWarfareKillName",
            children: ds
          })]
        }), (0, cs.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Bs > 0 && (0, cs.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Bs}`, (0, cs.jsx)(Ks.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), xs && (0, cs.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, cs.jsx)(Ks.e, {
              name: "crosshairs"
            }), Gs("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Xj(ss) {
      let {
        tier: ds,
        perk: xs,
        icon: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ls.I)();
      return (0, cs.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, cs.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, cs.jsx)(Ks.e, {
            name: fs || "crosshairs"
          })
        }), (0, cs.jsxs)("div", {
          children: [(0, cs.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Bs("cubeWarfareHud:tierReached", {
              tier: ds
            })
          }), (0, cs.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: xs ? Bs("cubeWarfareHud:perkActive", {
              perk: xs
            }) : Bs("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function rj(ss, ds) {
      return (0, fj.c)(ss ? ss.at + ds : 0), ss && performance.now() - ss.at < ds ? ss : null
    }
    var Ej = xs(3847);

    function qj() {
      var ss, ds;
      const xs = null === (ss = (0, Ej.g)("currencyAmounts")) || void 0 === ss || null === (ds = ss.gold) || void 0 === ds ? void 0 : ds.amount,
        [Bs, Gs] = (0, fs.useState)(0),
        Ys = (0, fs.useRef)(xs);
      return (0, fs.useEffect)((() => {
        void 0 !== xs && void 0 !== Ys.current && xs > Ys.current && Gs((ss => ss + 1)), Ys.current = xs
      }), [xs]), void 0 === xs ? null : (0, cs.jsx)(jj.h, {
        placement: "statBars",
        children: (0, cs.jsxs)("div", {
          className: Ns()("CubeWarfareWallet SmallTextBold", {
            Bump: Bs > 0
          }),
          children: [(0, cs.jsx)(Ks.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), xs]
        }, Bs)
      })
    }

    function Nj(ss) {
      let {
        endsAt: ds
      } = ss;
      return 0 === ds ? null : (0, cs.jsx)(wj, {
        endsAt: ds
      }, ds)
    }

    function Kj(ss) {
      let {
        endsAt: ds
      } = ss;
      return (0, fj.c)(ds), ds <= performance.now() ? null : (0, cs.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function wj(ss) {
      let {
        endsAt: ds
      } = ss;
      const {
        t: xs
      } = (0, Ls.I)(), [Bs] = (0, fs.useState)((() => Math.max(0, ds - performance.now())));
      return (0, fj.c)(ds), ds <= performance.now() ? null : (0, cs.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, cs.jsx)(Ks.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, cs.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [xs("cubeWarfareHud:spawnProtected"), (0, cs.jsx)("small", {
            children: xs("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, cs.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Bs}ms`
          }
        })]
      })
    }
    var Lj = xs(42663),
      Vj = xs(2314);
    const Fj = ss => {
      var ds;
      const xs = null === (ds = ss.attributes.customAttributes) || void 0 === ds ? void 0 : ds.shotsLeft;
      return "number" === typeof xs && ss.clipSize ? (0, cs.jsx)(ij, {
        item: ss,
        shotsLeft: xs,
        clipSize: ss.clipSize
      }) : null
    };

    function ij(ss) {
      let {
        item: ds,
        shotsLeft: xs,
        clipSize: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = function(ss, ds, xs) {
        const [Bs, Gs] = (0, fs.useState)(null), Ys = (0, fs.useRef)(ss), Xs = (0, fs.useRef)(0);
        return (0, Is.e)("middleScreenBarInitiate", (ss => {
          let {
            duration: xs
          } = ss;
          xs >= 400 && Ys.current < ds && Gs({
            key: ++Xs.current,
            ms: xs
          })
        })), (0, Is.e)("middleScreenBarRemove", (() => {
          Gs(null)
        })), (0, fs.useEffect)((() => {
          const ds = ss > Ys.current;
          Ys.current = ss, ds && Gs(null)
        }), [ss]), (0, fs.useEffect)((() => {
          Gs(null)
        }), [xs]), (0, fs.useEffect)((() => {
          if (!Bs) return;
          const ss = window.setTimeout((() => {
            Gs(null)
          }), Bs.ms);
          return () => {
            window.clearTimeout(ss)
          }
        }), [Bs]), Bs
      }(xs, Bs, ds.instance), Xs = xs <= Math.ceil(.25 * Bs);
      return (0, cs.jsx)(jj.h, {
        placement: "statBars",
        children: (0, cs.jsxs)("div", {
          className: Ns()("CubeWarfareAmmo", {
            Low: Xs,
            Reloading: null !== Ys
          }),
          children: [null === Ys && (0, cs.jsxs)(cs.Fragment, {
            children: [(0, cs.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: xs
            }), (0, cs.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Bs}`
            })]
          }), null !== Ys && (0, cs.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Gs("cubeWarfareHud:reloading"), (0, cs.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Ys.ms}ms`
              }
            }, Ys.key)]
          }), (0, cs.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, cs.jsx)(Ps.d, {
              itemName: ds.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Xs && null === Ys && (0, cs.jsx)(Vj.d, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Oj(ss) {
      let {
        store: ds
      } = ss;
      const xs = (0, Ws.d)(ds, "hud"),
        Bs = (0, Ws.d)(ds, "leaderboard"),
        Gs = (0, Fs.n)();
      ! function(ss) {
        (0, fs.useEffect)((() => {
          const ds = (0, Qs.k)({
              headshot: (ds, xs) => {
                var fs;
                const Bs = performance.now(),
                  Gs = ss.get("killfeed").findLast((ss => {
                    let {
                      at: fs,
                      wire: Gs
                    } = ss;
                    return Gs[0] === ds && Gs[1] === xs && Bs - fs < 3e3
                  }));
                return null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.wire[3]) && void 0 !== fs && fs
              },
              streakLabel: ss => `\xd7${ss}`
            }),
            xs = (0, Qs.i)(Fj);
          return () => {
            ds(), xs()
          }
        }), [ss])
      }(ds);
      const Ys = xs.wire;
      if (!Ys || "match" !== Ys[1] || Gs) return null;
      const Xs = !Ys[7];
      return (0, cs.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, cs.jsx)(Ms, {
          wire: Ys,
          endsAt: xs.endsAt,
          leaderboard: Bs
        }), Xs && (0, cs.jsxs)(cs.Fragment, {
          children: [(0, cs.jsx)(dj, {
            wire: Ys
          }), (0, cs.jsx)(pj, {
            store: ds,
            protectionEndsAt: xs.spawnProtectionEndsAt
          }), (0, cs.jsx)(qj, {}), (0, cs.jsx)(Kj, {
            endsAt: xs.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function pj(ss) {
      let {
        store: ds,
        protectionEndsAt: xs
      } = ss;
      const {
        isTouchScreen: fs
      } = (0, ms.o)(["isTouchScreen"]), Bs = (0, Is.f)("aimingOverlay", "none"), Gs = (0, cs.jsx)(Nj, {
        endsAt: xs
      }), Ys = (0, cs.jsx)(Gj, {
        store: ds
      }), Xs = (0, cs.jsx)(Bj, {
        store: ds
      });
      if (!fs) return (0, cs.jsxs)(Lj.b, {
        place: "OverHotbar",
        children: [Gs, Ys, Xs]
      });
      const rs = "sniper" === Bs;
      return (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsxs)(Lj.b, {
          place: "AboveCrosshair",
          hidden: rs,
          children: [Gs, Xs]
        }), (0, cs.jsx)(Lj.b, {
          place: "BelowCrosshair",
          hidden: rs,
          children: Ys
        })]
      })
    }
    var uj = xs(42679),
      gj = xs(447),
      ej = xs(1774),
      Rj = xs(42682),
      Sj = xs(42673);

    function bj(ss) {
      var ds;
      let {
        store: xs,
        variation: fs,
        state: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = (0, Ws.d)(xs, "death"), Xs = (0, Ws.d)(xs, "leaderboard"), rs = (0, Fs.r)(), Es = (0, Sj.e)(Ys, Bs.alive), [, qs, Ns, ws, Vs, is, us, gs, es] = null !== Es && void 0 !== Es ? Es : [], Rs = "player" === qs && "" !== Ns, Ss = null === (ds = Xs.find((ss => ss[0] === Ns))) || void 0 === ds ? void 0 : ds[2];
      return (0, cs.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Rs && Ss ? ps(Ss, fs) : void 0
        },
        children: [(0, cs.jsx)(Rj.c, {
          killerId: Rs && null !== Ns && void 0 !== Ns ? Ns : null,
          eyebrow: Rs && Gs(`${Os}killedBy`),
          title: Rs ? rs(null !== ws && void 0 !== ws ? ws : "") : Gs(Wj(qs)),
          detail: Vs && (0, cs.jsxs)(cs.Fragment, {
            children: [(0, cs.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, cs.jsx)(Ps.d, {
                itemName: Vs,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, cs.jsx)("span", {
              children: Vs
            }), is && (0, cs.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, cs.jsx)(Ks.e, {
                name: "crosshairs"
              }), " ", Gs(`${Os}headshot`)]
            })]
          }),
          state: Bs
        }), Es && (0, cs.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, cs.jsx)(Fs.i, {
            value: String(us),
            label: Gs(`${Os}killsThisLife`)
          }), (0, cs.jsx)(Fs.i, {
            icon: (0, cs.jsx)(Ks.e, {
              name: "crosshairs"
            }),
            value: String(gs),
            label: Gs(`${Os}streakPoints`)
          }), (0, cs.jsx)(Fs.i, {
            icon: (0, cs.jsx)(Ks.e, {
              name: "coins"
            }),
            value: `+${es}`,
            label: Gs(`${Os}goldEarned`),
            gold: !0
          })]
        }), (0, cs.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, cs.jsx)(ej.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              ms.c.set({
                openEverythingMenuName: gj.u.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, cs.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Gs(`${Os}changeLoadout`), (0, cs.jsx)(Vj.d, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, cs.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Bs.status
          })]
        })]
      })
    }

    function Wj(ss) {
      switch (ss) {
        case "self":
          return `${Os}diedSelf`;
        case "void":
          return `${Os}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var cj = xs(2421);
    const Hj = [1, 0, 2],
      vj = [`${Os}place1`, `${Os}place2`, `${Os}place3`],
      Uj = [`${Os}place1Short`, `${Os}place2Short`, `${Os}place3Short`],
      Tj = {
        streak: `${Os}reasonTimeUp_streak`,
        diamonds: `${Os}reasonTimeUp_diamonds`,
        kills: `${Os}reasonTimeUp_kills`
      },
      yj = {
        streak: null,
        diamonds: `${Os}reasonTarget_diamonds`,
        kills: `${Os}reasonTarget_kills`
      };

    function Zj(ss) {
      let {
        store: ds
      } = ss;
      const xs = (0, Ws.d)(ds, "roundEnd"),
        fs = (0, Ws.d)(ds, "hud").wire,
        Bs = (0, cj.j)("localPlayerAlive"),
        Gs = (0, ws.f)(xs.lobbyAt),
        Ys = (0, Fs.n)();
      return "roundEnd" !== xs.wire[0] || !fs || !Bs || Gs <= 0 || Ys ? null : (0, cs.jsx)(Cj, {
        wire: xs.wire,
        hud: fs,
        lobbyAt: xs.lobbyAt,
        secondsLeft: Gs
      }, xs.lobbyAt)
    }
    const Cj = (0, fs.memo)((function(ss) {
      let {
        wire: ds,
        hud: xs,
        lobbyAt: Bs,
        secondsLeft: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ls.I)(), [Xs] = (0, fs.useState)((() => Math.max(0, Bs - performance.now()))), rs = (0, Fs.r)(), [, Es, qs, ws, , Vs, is, ps, es, Rs, , Ss, Ws, Hs, vs, Us, Ts, ys] = ds, [, , Zs, Cs, , As, zs, as] = xs, ls = "tdm" === Zs, os = ss => ss === zs ? Ys(`${Os}teamYours`, {
        team: Ys(gs[ss])
      }) : Ys(gs[ss]);
      return (0, cs.jsxs)("div", {
        className: Ns()("ShootingResults", "win" === Es ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ys}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ys-Xs)}ms`
        },
        children: [(0, cs.jsx)(Fs.g, {
          children: Aj(Ys, ds, ls, as, rs)
        }), (0, cs.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [ls && (0, cs.jsxs)(cs.Fragment, {
            children: [(0, cs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: os("Red")
            }), (0, cs.jsx)("b", {
              style: us("Red", "tdm"),
              children: ps
            }), (0, cs.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, cs.jsx)("b", {
              style: us("Blue", "tdm"),
              children: es
            }), (0, cs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: os("Blue")
            })]
          }), !ls && ("win" === Es || "" !== Vs) && (0, cs.jsxs)(cs.Fragment, {
            children: [(0, cs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Es ? Ys(`${Os}youWonWith`) : Ys(`${Os}playerWonWith`, {
                name: rs(Vs)
              })
            }), (0, cs.jsx)("b", {
              style: us(ws, "ffa"),
              children: Rs
            })]
          })]
        }), (0, cs.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: zj(Ys, is, ls, bs(Cs), As)
        }), Ss.length > 0 && (0, cs.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Hj.filter((ss => ss < Ss.length)).map((ss => (0, cs.jsx)(aj, {
            entry: Ss[ss],
            place: ss,
            mvp: Ss[ss][0] === Ws,
            tdm: ls
          }, ss)))
        }), !as && (0, cs.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, cs.jsx)(Fs.i, {
            value: String(Hs),
            label: Ys(`${Os}kills`)
          }), (0, cs.jsx)(Fs.i, {
            value: String(vs),
            label: Ys(`${Os}deaths`)
          }), (0, cs.jsx)(Fs.i, {
            icon: (0, cs.jsx)(Ks.e, {
              name: "crosshairs"
            }),
            value: String(Us),
            label: Ys(`${Os}bestStreak`)
          }), (0, cs.jsx)(Fs.i, {
            icon: (0, cs.jsx)(Ks.e, {
              name: "coins"
            }),
            value: `+${Ts}`,
            label: Ys(`${Os}goldEarned`),
            gold: !0
          })]
        }), (0, cs.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, cs.jsx)("span", {
            children: Ys(`${Os}backToLobby`, {
              seconds: String(Gs)
            })
          }), (0, cs.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, cs.jsx)("i", {})
          })]
        })]
      })
    }));

    function Aj(ss, ds, xs, fs, Bs) {
      const [, Gs, Ys, Xs, , rs] = ds;
      return fs && xs ? ss(`${Os}teamWins`, {
        team: Rs(Xs) ? ss(gs[Xs]) : Xs
      }) : fs ? "" === rs ? ss(`${Os}matchOver`) : ss(`${Os}playerWins`, {
        name: Bs(rs)
      }) : "win" === Gs ? ss(`${Os}victory`) : xs || 0 === Ys ? ss(`${Os}defeat`) : Ys <= vj.length ? ss(vj[Ys - 1]) : ss(`${Os}placeNth`, {
        place: String(Ys)
      })
    }

    function zj(ss, ds, xs, fs, Bs) {
      switch (ds) {
        case "timeUp":
          return ss(Tj[fs]);
        case "target": {
          const ds = yj[fs];
          return ds && Bs > 0 ? ss(ds, {
            target: String(Bs)
          }) : ss(`${Os}reasonTarget`)
        }
        case "lastTeam":
          return ss(xs ? `${Os}reasonLastTeam` : `${Os}reasonLastPlayer`)
      }
    }

    function aj(ss) {
      let {
        entry: ds,
        place: xs,
        mvp: fs,
        tdm: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ls.I)(), Ys = (0, Fs.r)(), [Xs, rs, Es, qs, ws] = ds, Vs = (0, Fs.l)();
      return (0, cs.jsxs)("div", {
        className: Ns()("ShootingPodiumCard", `Place${xs+1}`, {
          Mvp: fs,
          Mine: Xs === Vs,
          Team: Bs
        }),
        style: Bs ? us(Es, "tdm") : void 0,
        children: [fs && (0, cs.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, cs.jsx)(Ks.e, {
            name: "crown"
          })
        }), (0, cs.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, cs.jsx)(Fs.e, {
            playerId: Xs
          })
        }), (0, cs.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Gs(Uj[xs]), fs && ` \xb7 ${Gs(`${Os}mvp`)}`]
        }), (0, cs.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Ys(rs)
        }), (0, cs.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Gs(`${Os}podiumStats`, {
            kills: String(qs),
            score: String(ws)
          })
        })]
      })
    }

    function lj(ss) {
      var ds, xs;
      let {
        store: Bs,
        variation: Gs
      } = ss;
      const Xs = "lobby" !== (null !== (ds = null === (xs = (0, Ws.d)(Bs, "hud").wire) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : "lobby");
      return (0, uj.d)(Xs), (0, fs.useEffect)((() => (0, Ys.O)((ss => (0, cs.jsx)(bj, {
        store: Bs,
        variation: Gs,
        state: ss
      })))), [Bs, Gs]), (0, cs.jsx)(Zj, {
        store: Bs
      })
    }

    function oj(ss) {
      return (0, cs.jsxs)(cs.Fragment, {
        children: [(0, cs.jsx)(Oj, {
          ...ss
        }), (0, cs.jsx)(lj, {
          ...ss
        }), (0, cs.jsx)(ls, {
          ...ss
        })]
      })
    }
    const mj = "CubeWarfareUi",
      Ij = "CubeWarfareFfa",
      Qj = function(ss, ds, xs, Gs) {
        let {
          localPlayerId: qs
        } = Gs;
        const Ns = new Cs,
          Ks = "tdm" === xs ? "tdm" : "ffa";
        let ws = null,
          Ls = null,
          Vs = null;
        return {
          onCreate: ss => {
            document.body.classList.add(mj), document.body.classList.toggle(Ij, "ffa" === Ks), Ls = new rs.b(ss, qs), Vs = (0, Es.g)(ss), ws = (0, Ys.P)((0, fs.createElement)(fs.Fragment, null, (0, fs.createElement)(Xs.e, {
              controller: Ls
            }), (0, fs.createElement)(oj, {
              store: Ns,
              votes: Vs,
              variation: Ks
            })), {
              content: (0, fs.createElement)(Us, {
                store: Ns,
                variation: Ks
              })
            })
          },
          onClose: () => {
            var ss, ds, xs;
            document.body.classList.remove(mj, Ij), null === (ss = ws) || void 0 === ss || ss(), ws = null, null === (ds = Ls) || void 0 === ds || ds.dispose(), Ls = null, null === (xs = Vs) || void 0 === xs || xs.dispose(), Vs = null
          },
          onAfterRender: (ss, ds) => {
            var xs;
            null === (xs = Ls) || void 0 === xs || xs.frame(ds.cameraHeading)
          },
          onReceivedMessageFromServer: (ss, ds) => {
            if (Ns.ZE(ss, ds), ss === Bs) {
              var xs;
              const ss = Ns.get("lobby").wire;
              null === (xs = Vs) || void 0 === xs || xs.onCards("lobby" === ss[0] ? ss[9] : [])
            }
          }
        }
      }
  },
  42663: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(39810),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        place: ds,
        hidden: xs = !1,
        children: fs
      } = ss;
      return "OverHotbar" !== ds ? (0, Ys.jsx)("div", {
        className: Bs()("ClientGameCentreSlot", ds, {
          Hidden: xs
        }),
        children: fs
      }) : (0, Ys.jsx)(Gs.h, {
        children: (0, Ys.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ys.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: fs
          })
        })
      })
    }
  },
  42871: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(66),
      Bs = xs(1518);
    const Gs = (0, fs.memo)((function(ss) {
      let {
        controller: ds
      } = ss;
      return (0, Bs.jsxs)("div", {
        className: "DamageFeedback",
        ref: ds.bindElement,
        children: [(0, Bs.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Bs.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Bs.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42866: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs
    });
    var fs = xs(19);
    const Bs = "DamageFeedbackArcsShown",
      Gs = .45,
      Ys = .2;
    class Xs {
      constructor(ss, ds) {
        let {
          arcs: xs = !0,
          edgeGlow: Bs = !0,
          lowHealthShade: Gs = !0,
          enabled: Ys = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = ds, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.lJ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var ds, xs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== ds ? ds : null, this.arcLayer = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== xs ? xs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: xs,
          edgeGlow: Bs,
          lowHealthShade: Gs
        }, this.enabled = Ys, this.token = fs.k.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: ds,
            zJ: xs
          } = ss;
          this.onHurt(ds, xs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      dW(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const ds of this.arcs) this.drawArcAngle(ds)
      }
      dispose() {
        fs.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Bs)
      }
      showCustomDamage() {
        document.body.classList.toggle(Bs, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          ds = this.api.getClientOption(this.localPlayerId, "_shield"),
          xs = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(ds, this.readShield) && Object.is(xs, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = ds, this.readMaxHealth = xs, null === ss || void 0 === ss || !xs) return this.lastHealthPool = null, this.maxHealth = null, this.lJ = 1, this.dead = !1, void this.drawLow();
        const fs = ss + (null !== ds && void 0 !== ds ? ds : 0);
        if (null !== this.lastHealthPool && fs < this.lastHealthPool) {
          const ss = performance.now(),
            ds = (this.lastHealthPool - fs) / xs;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ds,
            at: this.lastDrop.at
          } : {
            frac: ds,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = fs, this.maxHealth = xs, this.lJ = ss > 0 ? ss / xs : 1, this.drawLow()
      }
      onHurt(ss, ds) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const xs = Math.min(1, this.takeDamageFrac(ds) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, xs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * xs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ds
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ds
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = Es((Gs - this.lJ) / .25),
          ds = Es((Ys - this.lJ) / .15000000000000002),
          xs = this.lJ < Gs;
        this.lowLayer.classList.toggle("Active", xs), this.lowLayer.classList.toggle("Critical", this.lJ < Ys), this.lowLayer.style.opacity = String(xs ? .55 + .3 * ss + .15 * ds : 0)
      }
      showArc(ss, ds) {
        var xs, fs;
        if (!this.arcLayer) return;
        let Bs = this.arcs.find((ds => rs(ds.direction, ss) < .6));
        if (!Bs) {
          const ds = document.createElement("div");
          ds.className = "DamageFeedbackArc", ds.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ds), Bs = {
            element: ds,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Bs)
        }
        Bs.direction = ss, this.drawArcAngle(Bs);
        const Gs = Bs.fade ? Number(getComputedStyle(Bs.element).opacity) : 0;
        null === (xs = Bs.fade) || void 0 === xs || xs.cancel(), null === (fs = Bs.pop) || void 0 === fs || fs.cancel(), Bs.element.style.opacity = "1";
        const Ys = Bs.element.animate([{
          opacity: Gs
        }, {
          opacity: 1
        }], 144);
        Bs.fade = Ys, Bs.pop = Bs.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ds
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Xs = Bs;
        Ys.onfinish = () => {
          if (Xs.fade !== Ys) return;
          const ss = Xs.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Ys.startTime, Xs.fade = ss, ss.onfinish = () => {
            Xs.fade === ss && (Xs.element.remove(), qs(this.arcs, Xs))
          }
        }
      }
      drawArcAngle(ss) {
        const ds = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(ds - ss.drawnAngle) > .005) && (ss.drawnAngle = ds, ss.element.style.rotate = `${ds}rad`)
      }
      flashEdge(ss, ds) {
        var xs, fs, Bs;
        if (!this.root) return;
        let Gs = this.flashes.find((ds => null === ds.angle || null === ss ? ds.angle === ss : rs(ds.angle, ss) < .5));
        if (!Gs) {
          const ds = document.createElement("div");
          ds.className = "DamageFeedbackFlash";
          const xs = ds.appendChild(document.createElement("div"));
          xs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ds, this.arcLayer), Gs = {
            element: ds,
            glow: xs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Gs)
        }
        const Ys = null === (xs = Gs.animation) || void 0 === xs || null === (fs = xs.effect) || void 0 === fs ? void 0 : fs.getComputedTiming().progress,
          Xs = null === Ys || void 0 === Ys ? 0 : Gs.level * (1 - Ys);
        Gs.level = Math.min(1, Math.max(ds, Xs + .6 * ds)), Gs.angle = ss;
        const {
          x: Es,
          y: Ns,
          rx: Ks,
          ry: ws
        } = function(ss, ds) {
          const xs = window.innerWidth,
            fs = window.innerHeight;
          if (null === ss) return {
            x: xs / 2,
            y: fs / 2,
            rx: 0,
            ry: 0
          };
          const Bs = Math.sin(ss),
            Gs = -Math.cos(ss),
            Ys = xs / 2 / Math.max(1e-6, Math.abs(Bs)),
            Xs = fs / 2 / Math.max(1e-6, Math.abs(Gs)),
            rs = Math.min(Ys, Xs),
            Es = Math.round(xs / 2 + Bs * rs),
            qs = Math.round(fs / 2 + Gs * rs),
            Ns = fs / 100 * (.85 + .25 * ds),
            Ks = Ys <= Xs,
            ws = Math.round((Ks ? 30 : 74) * Ns),
            Ls = Math.round((Ks ? 58 : 26) * Ns);
          return {
            x: Es,
            y: qs,
            rx: ws,
            ry: Ls
          }
        }(ss, Gs.level), {
          style: Ls
        } = Gs.glow;
        Gs.glow.classList.toggle("Everywhere", null === ss), Ls.setProperty("--glowX", `${Es}px`), Ls.setProperty("--glowY", `${Ns}px`), Ls.setProperty("--glowRx", `${Ks}px`), Ls.setProperty("--glowRy", `${ws}px`), Gs.element.style.transformOrigin = `${Es}px ${Ns}px`, null === (Bs = Gs.animation) || void 0 === Bs || Bs.cancel();
        const Vs = Gs.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Gs.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Gs.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Gs.level
        });
        Gs.animation = Vs;
        const Fs = Gs;
        Vs.onfinish = () => {
          Fs.animation === Vs && (Fs.element.remove(), qs(this.flashes, Fs))
        }
      }
      clearHits() {
        for (const fs of this.arcs) {
          var ss, ds;
          null === (ss = fs.fade) || void 0 === ss || ss.cancel(), fs.fade = null, null === (ds = fs.pop) || void 0 === ds || ds.cancel(), fs.element.remove()
        }
        this.arcs.length = 0;
        for (const fs of this.flashes) {
          var xs;
          null === (xs = fs.animation) || void 0 === xs || xs.cancel(), fs.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function rs(ss, ds) {
      return Math.abs(Math.atan2(Math.sin(ss - ds), Math.cos(ss - ds)))
    }

    function Es(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function qs(ss, ds) {
      const xs = ss.indexOf(ds); - 1 !== xs && ss.splice(xs, 1)
    }
  },
  42636: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(2421),
      Bs = xs(42617),
      Gs = xs(1518);

    function Ys(ss) {
      let {
        status: ds,
        cards: xs
      } = ss;
      const Ys = (0, fs.j)("localPlayerAlive");
      return (0, Bs.n)() ? null : (0, Gs.jsxs)(Gs.Fragment, {
        children: [ds, Ys && xs]
      })
    }
  },
  42641: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs,
      f: () => is,
      g: () => ws,
      k: () => Fs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(1676),
      Xs = xs(36875),
      rs = xs(39838),
      Es = xs(16),
      qs = xs(1418),
      Ns = xs(1518);
    const Ks = 10;

    function ws(ss) {
      let {
        waiting: ds,
        startsAt: xs,
        children: Bs
      } = ss;
      const [Gs, Ys] = (0, fs.useState)(null), [rs, Es] = (0, fs.useState)(null), qs = (0, Xs.s)(Gs, rs);
      return (0, Ns.jsx)("div", {
        ref: Es,
        className: "LobbyStatusContainer",
        style: null === qs ? void 0 : {
          top: qs
        },
        children: (0, Ns.jsxs)("div", {
          ref: Ys,
          className: "LobbyStatus",
          children: [(0, Ns.jsx)(Ls, {
            waiting: ds,
            startsAt: xs
          }), void 0 !== Bs && (0, Ns.jsx)("div", {
            className: "LobbyStatusRow",
            children: Bs
          })]
        })
      })
    }

    function Ls(ss) {
      let {
        waiting: ds,
        startsAt: xs
      } = ss;
      const {
        t: fs
      } = (0, qs.I)(), Bs = (0, rs.f)(ds ? 0 : xs);
      return (0, Ns.jsxs)("div", {
        className: "LobbyCountdown",
        children: [ds && (0, Ns.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: fs("clientGameLobby:waiting")
        }), !ds && (0, Ns.jsxs)(Ns.Fragment, {
          children: [(0, Ns.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: fs("clientGameLobby:startingIn")
          }), (0, Ns.jsx)("span", {
            className: Gs()("LobbyCountdownTime", {
              Soon: Bs < Ks
            }),
            children: (0, rs.b)(Bs)
          })]
        })]
      })
    }

    function Vs(ss) {
      let {
        count: ds,
        cap: xs,
        mine: fs,
        style: Bs,
        label: Ys,
        className: Xs,
        title: rs
      } = ss;
      const {
        t: Es
      } = (0, qs.I)();
      return (0, Ns.jsxs)("span", {
        className: Gs()("LobbyPad", Xs, {
          Mine: fs,
          Full: ds >= xs
        }),
        style: Bs,
        title: rs,
        children: [Ys, (0, Ns.jsx)("span", {
          className: "LobbyPadCount",
          children: Es("clientGameLobby:teamCount", {
            count: ds,
            cap: xs
          })
        })]
      })
    }

    function Fs(ss) {
      let {
        onPad: ds
      } = ss;
      const {
        t: xs
      } = (0, qs.I)(), {
        isTouchScreen: fs
      } = (0, Es.o)(["isTouchScreen"]);
      return (0, Ns.jsx)("span", {
        className: "LobbyTeamHint",
        children: xs(fs ? "clientGameLobby:teamHintTouch" : ds ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function is(ss) {
      let {
        count: ds,
        max: xs
      } = ss;
      const {
        t: fs
      } = (0, qs.I)();
      return (0, Ns.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Ns.jsx)(Ys.e, {
          name: "user-group"
        }), fs("clientGameLobby:players", {
          count: ds,
          max: xs
        })]
      })
    }
  },
  42597: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      g: () => rs
    });
    var fs = xs(42601),
      Bs = xs(41751),
      Gs = xs(19);
    const Ys = "clientGame:mapVote";
    class Xs {
      constructor(ss, ds) {
        this.EE = ss, this.api = ds, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ss => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ss
          }), this.flush()
        }, this.setHidden = ss => {
          this.set({
            ...this.view,
            hidden: ss
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(ss) {
        const ds = ss.map((ss => ss[0])).join("\n");
        if (ds !== this.cardsKey) return this.cardsKey = ds, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const xs = this.view.pending;
        if (null === xs) return;
        const fs = ss.find((ss => ss[0] === xs));
        (!fs || fs[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(fs.b, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), Bs.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.EE(ss)
      }
    }

    function rs(ss) {
      return new Xs((ss => {
        Gs.k.EE(Ys, ss, !0)
      }), ss)
    }
  },
  42648: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Is
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(42601),
      Xs = xs(39810),
      rs = xs(1676),
      Es = xs(36681),
      qs = xs(2450),
      Ns = xs(2441),
      Ks = xs(6705),
      ws = xs(3745),
      Ls = xs(2314),
      Vs = xs(5948),
      Fs = xs(4126),
      is = xs(1765),
      Os = xs(1530),
      ps = xs(1536),
      us = xs(16),
      gs = xs(2421),
      es = xs(1418),
      Rs = xs(1805),
      Ss = xs(42597),
      bs = xs(3953),
      Ws = xs(2509),
      cs = xs(5282),
      Hs = xs(1325),
      vs = xs(19);
    const Us = 4,
      Ts = 1e3,
      ys = [".LobbyStatus"],
      Zs = [...ys, ".ChatIconWrapper", ".ChatInputWrapper"],
      Cs = [...Zs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      As = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      zs = [...As, ".HotBarContainer.Touch .TouchInventoryKey"];
    var as = xs(1518);
    const ls = "mapVoteStrip",
      os = 8;

    function ms() {
      const ss = (0, Os.p)();
      return 1 === ss.length && ss[0] === ls && ((0, Os.q)(ls), !0)
    }

    function Is(ss) {
      var ds, xs, Bs, Ks, ws;
      let {
        maps: Os,
        myVoteWeight: gs,
        votes: os,
        imageDir: Is,
        mutationLabel: ks,
        className: Ps
      } = ss;
      const {
        t: ns
      } = (0, es.I)(), Ms = gs > 1, ts = (0, qs.f)(), hs = !Ms && ts, [Ds, sj] = (0, fs.useState)(null), jj = (0, is.f)(Ss.d, os.getView()), {
        isTouchScreen: dj,
        openInGameMenuName: xj,
        openEverythingMenuName: fj,
        loadingOverlayVisible: Jj
      } = (0, us.o)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Bj = function(ss, ds) {
        const [xs, Bs] = (0, fs.useState)(null);
        return (0, fs.useLayoutEffect)((() => {
          if (!ss) return;
          const xs = () => {
            const xs = ss.getBoundingClientRect(),
              fs = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const ds = ss.getBoundingClientRect(),
                  fs = (ds.left + ds.right) / 2,
                  Bs = (0, Ws.e)(ss) && !ss.closest(".HudPreviewStage");
                return ds.width > 0 && ds.height > 0 && fs > xs.left && fs < xs.right && Bs ? [ds] : []
              })),
              Gs = ds && matchMedia("(orientation: portrait)").matches,
              Ys = ds && ((0, Hs.h)(window.innerWidth, window.innerHeight) || matchMedia(Hs.d).matches);
            let Xs = Gs ? Zs : ys;
            Ys && (Xs = Cs);
            let rs = 0;
            for (const ss of fs(Xs)) rs = Math.max(rs, ss.bottom);
            let Es = Gs && !Ys ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of fs(Ys ? As : zs)) Es = Math.min(Es, ss.top);
            const qs = {
              top: rs + Us,
              bottom: Math.max(rs + Us, Es - Us)
            };
            Bs((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === qs.top && ss.bottom === qs.bottom ? ss : qs))
          };
          let fs = 0;
          const Gs = () => {
            cancelAnimationFrame(fs), fs = requestAnimationFrame(xs)
          };
          xs();
          const Ys = setInterval(xs, Ts);
          window.addEventListener("resize", Gs);
          const Xs = [(0, vs.m)(bs.e, Gs), (0, vs.m)(cs.b, Gs)];
          return () => {
            clearInterval(Ys), cancelAnimationFrame(fs), window.removeEventListener("resize", Gs);
            for (const ss of Xs) ss()
          }
        }), [ss, ds]), xs
      }(Ds, dj), Gj = null !== xj || null !== fj, Yj = (0, Fs.b)(), Xj = !dj && !jj.hidden && !Gj && !Yj;
      (0, Vs.c)(!0, Xj, ls, !0);
      const rj = Xj && !Jj;
      (0, fs.useEffect)((() => {
        if (!rj) return;
        const ss = ss => {
          var ds;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (ds = (0, ps.bb)().gameRender()) || void 0 === ds ? void 0 : ds.canvas) && ms() && os.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [rj, os]);
      const Ej = hs && !Jj;
      (0, fs.useEffect)((() => {
        Ej && (0, Ns.e)()
      }), [Ej]);
      const qj = null !== (ds = null !== (xs = jj.pending) && void 0 !== xs ? xs : null === (Bs = Os.find((ss => ss[6]))) || void 0 === Bs ? void 0 : Bs[0]) && void 0 !== ds ? ds : null,
        Nj = null !== (Ks = null === (ws = Os.find((ss => ss[0] === qj))) || void 0 === ws ? void 0 : ws[1]) && void 0 !== Ks ? Ks : null;
      return Jj ? null : jj.hidden ? (0, as.jsx)(Xs.h, {
        children: (0, as.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Rs.f)((() => {
            os.setHidden(!1)
          }), "pointerup"),
          children: [(0, as.jsx)("span", {
            className: "MapVoteChipLabel",
            children: ns("clientGameLobby:mapVote")
          }), (0, as.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Nj && void 0 !== Nj ? Nj : ns("clientGameLobby:notVoted")
          }), !dj && (0, as.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [ns("clientGameLobby:voteInShop"), (0, as.jsx)(Ls.d, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, as.jsx)(rs.e, {
            name: "angle-up"
          })]
        })
      }) : (0, as.jsx)("div", {
        className: Gs()("MapVoteOverlay", {
          Touch: dj
        }),
        style: null === Bj ? void 0 : {
          top: Bj.top,
          height: Bj.bottom - Bj.top
        },
        children: (0, as.jsxs)("div", {
          ref: sj,
          className: Gs()("MapVoteStrip", Ps, {
            Touch: dj
          }),
          children: [(0, as.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, as.jsx)("span", {
              className: "MapVoteTitle",
              children: ns("clientGameLobby:voteTitle")
            }), (0, as.jsx)("span", {
              className: "MapVoteHint",
              children: ns("clientGameLobby:voteHint")
            }), (0, as.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Rs.f)((() => {
                os.setHidden(!0)
              }), "pointerup"),
              children: [ns("clientGameLobby:hide"), (0, as.jsx)(rs.e, {
                name: "angle-down"
              })]
            })]
          }), Ms && (0, as.jsx)("div", {
            className: "MapVoteHyperLine",
            children: ns("hyperMapVote:yourVoteCounts")
          }), (0, as.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": Os.length
            },
            children: [Os.map(((ss, ds) => (0, as.jsx)(Qs, {
              map: ss,
              chance: (0, Ys.f)(Os, ds),
              mine: qj === ss[0],
              onVote: ss => {
                os.vote(ss), ms()
              },
              showHeads: !dj,
              imageDir: Is,
              mutationLabel: ks(ss[3])
            }, ss[0]))), hs && (0, as.jsx)(Es.d, {
              title: ns("hyperMapVote:popupTitle"),
              buttonText: ns("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Ns.b)()
              }
            })]
          })]
        })
      })
    }

    function Qs(ss) {
      let {
        map: ds,
        chance: xs,
        mine: Bs,
        onVote: Ys,
        showHeads: Xs,
        imageDir: Es,
        mutationLabel: qs
      } = ss;
      const {
        t: Ns
      } = (0, es.I)(), [ws, Ls, Vs, , Fs, , , is, Os] = ds, [ps, us] = (0, fs.useState)(!1);
      return (0, as.jsxs)("button", {
        type: "button",
        className: Gs()("MapVoteCard", {
          Mine: Bs
        }),
        "aria-pressed": Bs,
        ...(0, Rs.f)((() => {
          Bs || Ys(ws)
        }), "pointerup"),
        children: [(0, as.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Os && (0, as.jsx)(Ks.b, {
            game: {
              schematicId: Os
            }
          }), null === Os && !ps && (0, as.jsx)("img", {
            alt: "",
            src: `/textures/games/${Es}/${Vs}`,
            onError: () => {
              us(!0)
            }
          }), Fs && (0, as.jsx)("span", {
            className: "MapVoteCardNew",
            children: Ns("clientGameLobby:new")
          }), null !== qs && (0, as.jsx)("span", {
            className: "MapVoteCardMutation",
            children: qs
          }), !Bs && (0, as.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Ns("clientGameLobby:vote")
          }), Bs && (0, as.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, as.jsx)(rs.e, {
              name: "check"
            })
          })]
        }), (0, as.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, as.jsx)("span", {
            className: "MapVoteCardName",
            children: Ls
          }), (0, as.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [is.length, (0, as.jsx)(rs.e, {
              name: "user"
            })]
          })]
        }), (0, as.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, as.jsx)("i", {
            style: {
              width: `${xs}%`
            }
          })
        }), (0, as.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Xs && (0, as.jsx)(ks, {
            voters: is
          }), (0, as.jsx)("span", {
            className: "MapVoteCardChance",
            children: Ns("clientGameLobby:chance", {
              percent: xs
            })
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        voters: ds
      } = ss;
      const xs = (0, gs.j)("players");
      return (0, as.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ds.slice(0, os).map((ss => {
          var ds;
          const fs = null === (ds = xs.byId[ss]) || void 0 === ds ? void 0 : ds.cosmetics;
          return fs && (0, as.jsx)(ws.e, {
            cosmetics: fs
          }, ss)
        }))
      })
    }
  },
  42610: (ss, ds, xs) => {
    xs.d(ds, {
      k: () => Ks,
      d: () => Ls,
      h: () => ws
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1774),
      Xs = xs(5944),
      rs = xs(6708),
      Es = xs(3872),
      qs = xs(42617),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        titleId: ds,
        title: xs,
        meta: fs,
        leading: rs,
        className: qs,
        children: Ks,
        footer: ws
      } = ss;
      return (0, Ns.jsx)(Xs.e, {
        close: Es.q,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Ns.jsxs)("section", {
          className: Bs()("MatchBoard", qs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ds,
          children: [(0, Ns.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [rs, (0, Ns.jsxs)("h2", {
              id: ds,
              className: "SmallTextBold",
              children: [(0, Ns.jsx)(Gs.e, {
                name: "list"
              }), xs]
            }), (0, Ns.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: fs
            }), (0, Ns.jsx)(Ys.i, {
              className: "MatchBoardClose",
              onClick: Es.q
            })]
          }), (0, Ns.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ks
          }), ws && (0, Ns.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: ws
          })]
        })
      })
    }

    function ws(ss) {
      let {
        columns: ds,
        teamStyle: xs,
        rows: fs,
        getRowKey: Gs,
        renderRow: Ys,
        className: Xs
      } = ss;
      return (0, Ns.jsx)("div", {
        className: Bs()("MatchBoardColumn", Xs),
        style: xs,
        children: (0, Ns.jsx)(rs.b, {
          className: Bs()("MatchBoardTable", {
            Team: void 0 !== xs
          }),
          columns: ds,
          rows: fs,
          getRowKey: Gs,
          renderRow: Ys
        })
      })
    }

    function Ls(ss) {
      let {
        playerId: ds,
        name: xs,
        mine: fs,
        dead: Gs,
        values: Ys,
        lead: Xs,
        note: rs,
        style: Es
      } = ss;
      return (0, Ns.jsxs)("tr", {
        className: Bs()({
          Mine: fs,
          Dead: Gs
        }),
        style: Es,
        children: [(0, Ns.jsx)("td", {
          children: (0, Ns.jsxs)("span", {
            className: "MatchBoardName",
            children: [Xs, (0, Ns.jsx)(qs.e, {
              playerId: ds
            }), (0, Ns.jsx)("span", {
              className: "MatchBoardNameText",
              children: xs
            }), rs && (0, Ns.jsx)("small", {
              className: "MatchBoardNote",
              children: rs
            })]
          })
        }), Ys.map(((ss, ds) => (0, Ns.jsx)("td", {
          children: ss
        }, ds)))]
      })
    }
  },
  42687: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1676),
      Ys = xs(1518);
    const Xs = 19,
      rs = 2 * Math.PI * Xs;

    function Es(ss) {
      let {
        secondsLeft: ds,
        totalSeconds: xs,
        done: fs,
        className: Es
      } = ss;
      const qs = xs > 0 ? Math.min(1, ds / xs) : 0;
      return (0, Ys.jsxs)("div", {
        className: Bs()("MatchCountdownRing", Es),
        children: [(0, Ys.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ys.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Xs
          }), (0, Ys.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Xs,
            strokeDasharray: rs,
            strokeDashoffset: rs * (1 - (fs ? 0 : qs))
          })]
        }), (0, Ys.jsxs)("b", {
          className: "FullyFancyText",
          children: [fs && (0, Ys.jsx)(Gs.e, {
            name: "check"
          }), !fs && ds]
        })]
      })
    }
  },
  42682: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(1676),
      Bs = xs(42687),
      Gs = xs(42617),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        killerId: ds,
        eyebrow: xs,
        title: Xs,
        detail: rs,
        state: Es
      } = ss;
      return (0, Ys.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== ds && (0, Ys.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ys.jsx)(Gs.e, {
            playerId: ds
          })
        }), null === ds && (0, Ys.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ys.jsx)(fs.e, {
            name: "skull"
          })
        }), (0, Ys.jsxs)("div", {
          className: "MatchDeathWho",
          children: [xs && (0, Ys.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: xs
          }), (0, Ys.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Xs
          }), rs && (0, Ys.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: rs
          })]
        }), (0, Ys.jsx)(Bs.c, {
          secondsLeft: Es.secondsLeft,
          totalSeconds: Es.totalSeconds,
          done: Es.alive || Es.secondsLeft <= 0
        })]
      })
    }
  },
  42617: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      g: () => Vs,
      i: () => Ls,
      l: () => Ks,
      n: () => ws,
      r: () => qs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(2421),
      Xs = xs(3745),
      rs = xs(1492),
      Es = xs(1518);

    function qs() {
      const ss = (0, Ys.j)("hiddenPlayerNames");
      return (0, fs.useCallback)((ds => "" === ds ? "" : (0, rs.e)(ds, ss)), [ss])
    }

    function Ns(ss) {
      var ds;
      let {
        playerId: xs
      } = ss;
      const fs = null === (ds = (0, Ys.j)("players").byId[xs]) || void 0 === ds ? void 0 : ds.cosmetics;
      return (0, Es.jsx)(Xs.e, {
        cosmetics: null !== fs && void 0 !== fs ? fs : {}
      })
    }

    function Ks() {
      return (0, Ys.h)("players", (ss => ss.localId))
    }

    function ws() {
      return (0, Ys.h)("connectedGame", (ss => ss.replay))
    }

    function Ls(ss) {
      let {
        icon: ds,
        value: xs,
        label: fs,
        gold: Bs = !1
      } = ss;
      return (0, Es.jsxs)("div", {
        className: "MatchStat",
        children: [(0, Es.jsxs)("b", {
          className: Gs()("FullyFancyText", {
            Gold: Bs
          }),
          children: [ds, xs]
        }), (0, Es.jsx)("span", {
          className: "SmallTextBold",
          children: fs
        })]
      })
    }

    function Vs(ss) {
      let {
        children: ds
      } = ss;
      return (0, Es.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ds
      })
    }
  },
  42679: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    var fs = xs(66),
      Bs = xs(3872);

    function Gs(ss) {
      (0, fs.useEffect)((() => {
        if (!ss) return;
        const ds = (0, Bs.J)(Bs.D);
        return () => {
          ds(), (0, Bs.p)()
        }
      }), [ss])
    }
  },
  42673: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Ys
    });
    var fs = xs(66);
    const Bs = 3e3;

    function Gs(ss, ds) {
      return ss >= ds - Bs
    }

    function Ys(ss, ds) {
      var xs;
      const Bs = (0, fs.useRef)(performance.now()),
        Ys = (0, fs.useRef)(ds);
      !ds && Ys.current && (Bs.current = performance.now()), Ys.current = ds;
      const Xs = (0, fs.useRef)(null);
      return ss && Gs(ss.at, Bs.current) && (Xs.current = {
        diedAt: Bs.current,
        wire: ss.wire
      }), (null === (xs = Xs.current) || void 0 === xs ? void 0 : xs.diedAt) === Bs.current ? Xs.current.wire : null
    }
  },
  42654: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => rs
    });
    var fs = xs(66),
      Bs = xs(36875),
      Gs = xs(2102);
    const Ys = "--clientGameKillfeedOffset",
      Xs = .3;

    function rs(ss, ds) {
      (0, fs.useLayoutEffect)((() => {
        if (!ss || null === ds) return;
        let xs = null;
        const fs = ss => {
            xs = ss, null === ss ? document.body.style.removeProperty(Ys) : document.body.style.setProperty(Ys, `${ss}px`)
          },
          rs = () => {
            var ds;
            const Ys = document.querySelector(".InGameUi .Killfeed");
            if (!Ys) return void fs(null);
            const rs = Xs * (0, Gs.getRemInPx)(),
              Es = Ys.getBoundingClientRect().top - (null !== (ds = xs) && void 0 !== ds ? ds : rs);
            fs(Math.max(Math.ceil(rs), Math.ceil(ss.getBoundingClientRect().bottom + Bs.c - Es)))
          },
          Es = new ResizeObserver(rs);
        Es.observe(ss);
        const qs = document.querySelector(`.InGameUi .${Bs.k}`);
        return qs && Es.observe(qs), rs(), window.addEventListener("resize", rs), () => {
          Es.disconnect(), window.removeEventListener("resize", rs), fs(null)
        }
      }), [ss, ds])
    }
  },
  42669: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(66);

    function Bs(ss) {
      const [ds, xs] = (0, fs.useReducer)((ss => ss + 1), 0);
      (0, fs.useEffect)((() => {
        const ds = ss - performance.now();
        if (0 === ss || ds <= 0) return;
        const fs = window.setTimeout(xs, Math.ceil(ds));
        return () => {
          window.clearTimeout(fs)
        }
      }), [ss, ds])
    }
  },
  42601: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      f: () => Bs
    });
    const fs = "lobbyMapVote";

    function Bs(ss, ds) {
      const xs = ss.reduce(((ss, ds) => ss + ds[5]), 0);
      return 0 === xs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[ds][5] / xs * 100)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);