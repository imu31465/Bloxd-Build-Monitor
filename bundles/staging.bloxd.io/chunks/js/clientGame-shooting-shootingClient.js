export const id = 31;
export const ids = [31];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  6763: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1778),
      Os = ts(5448),
      zs = ts(763),
      hs = ts(4445),
      ps = ts(5469),
      xs = ts(1516);

    function Ds(ss) {
      let {
        game: Cs
      } = ss;
      const ts = (0, zs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        ks = (0, hs.f)(Cs, ts),
        Ds = (0, Os.f)(ks),
        qs = void 0 !== Ds.blurhash;
      return (0, xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ds.isLoading && !qs && (0, xs.jsx)(Ps.b, {
          loaderType: "Secondary"
        }), !Ds.failed && (null !== Ds.src || qs) && (0, xs.jsx)("div", {
          className: os()("SchematicImage", ps.l, {
            SchematicImageFadeIn: Ds.fadeIn && !qs
          }),
          style: (0, ps.i)(Ds),
          children: (0, xs.jsx)(ps.e, {
            image: Ds
          })
        }), Ds.failed && (0, xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xs.jsx)(Es.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36532: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(1803),
      os = ts(1801),
      Es = ts(2500),
      Ps = ts(2295),
      Os = ts(1516);

    function zs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function hs(ss) {
      var Cs, ts;
      let {
        title: hs,
        buttonText: ps,
        onClick: xs,
        analyticsClick: Ds,
        touchPressOn: qs
      } = ss;
      return (0, Os.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, ks.getAnalyticsClickAttributes)(Ds),
        ...qs ? (0, os.i)(xs, qs) : {
          onClick: xs
        },
        children: [(0, Os.jsx)(Es.c, {
          className: "ShopHyperOfferLogo"
        }), (0, Os.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Os.jsx)(Ps.c, {
            text: null !== (Cs = zs(hs)) && void 0 !== Cs ? Cs : ""
          })
        }), (0, Os.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Os.jsx)(Ps.c, {
            text: null !== (ts = zs(ps)) && void 0 !== ts ? ts : ""
          })
        })]
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  6768: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1516);

    function Os(ss) {
      let {
        columns: Cs,
        rows: ts,
        getRowKey: os,
        renderRow: Os,
        className: zs
      } = ss;
      return (0, Ps.jsxs)("table", {
        className: Es()("Table", zs),
        children: [(0, Ps.jsx)("thead", {
          children: (0, Ps.jsx)("tr", {
            children: Cs.map((ss => (0, Ps.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ps.jsx)("tbody", {
          children: ts.map(((ss, Cs) => (0, Ps.jsx)(ks.Fragment, {
            children: Os(ss, Cs)
          }, os(ss))))
        })]
      })
    }
  },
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
  39738: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      i: () => os,
      l: () => Es
    });
    var ks = ts(49);

    function os(ss) {
      return Os(ss, zs)
    }

    function Es(ss) {
      return Os(ss, hs)
    }

    function Ps(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Os(ss, Cs) {
      const [, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        if (0 === ss) return;
        const ks = window.setInterval((() => {
          const ks = Cs(ss);
          ts((Cs => (null === Cs || void 0 === Cs ? void 0 : Cs.endsAt) === ss && Cs.value === ks ? Cs : {
            endsAt: ss,
            value: ks
          }))
        }), 250);
        return () => {
          window.clearInterval(ks)
        }
      }), [ss, Cs]), Cs(ss)
    }

    function zs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function hs(ss) {
      return Math.max(0, Math.ceil(zs(ss)))
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  42483: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    const ks = 1e3;

    function os(ss, Cs) {
      const ts = performance.now() + ss;
      return 0 !== Cs && Math.abs(ts - Cs) < ks ? Cs : ts
    }
  },
  39613: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      i: () => Es,
      k: () => Ds,
      m: () => Os,
      o: () => zs,
      s: () => qs,
      v: () => hs
    });
    var ks = ts(14),
      os = ts(1619);
    const Es = "clientGameKillfeedChanged";
    let Ps = null;

    function Os() {
      return (0, os.d)() ? null : Ps
    }

    function zs() {
      ks.j.vx(Es)
    }

    function hs(ss) {
      return Ps = ss, zs(), () => {
        Ps === ss && (Ps = null, zs())
      }
    }
    const ps = "clientGameHeldItemLabelChanged";
    let xs = null;

    function Ds() {
      return (0, os.d)() ? null : xs
    }

    function qs(ss) {
      return xs = ss, ks.j.vx(ps), () => {
        xs === ss && (xs = null, ks.j.vx(ps))
      }
    }
  },
  42474: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      f: () => Ps
    });
    var ks = ts(14),
      os = ts(1707);
    class Es {
      constructor(ss, Cs) {
        this.sliceEvent = ss, this.slices = Cs, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, Cs) {
        this.slices[ss] = Cs, ks.j.vx(this.sliceEvent(ss), Cs, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function Ps(ss, Cs) {
      return (0, os.d)(ss.sliceEvent(Cs), (() => ss.get(Cs)))
    }
  },
  42901: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => JC
    });
    var ks = ts(49);
    const os = "shootingLobby",
      Es = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Ps = ts(3865),
      Os = ts(42732),
      zs = ts(42724),
      hs = ts(42455),
      ps = ts(1325),
      xs = ts.n(ps),
      Ds = ts(1679),
      qs = ts(39738),
      fs = ts(1428),
      Hs = ts(42465),
      Ts = ts(42467),
      Ms = ts(404);
    const ws = "shootingOverlays:";

    function Xs(ss, Cs) {
      var ts;
      return "tdm" === Cs && ns(ss) ? Es[ss] : null !== (ts = (0, Ms.Ib)(ss)) && void 0 !== ts ? ts : "#ffffff"
    }

    function As(ss, Cs) {
      return {
        "--team": Xs(ss, Cs)
      }
    }
    const Ss = {
        Red: `${ws}teamRed`,
        Blue: `${ws}teamBlue`
      },
      us = {
        diamonds: `${ws}mutation_diamonds`,
        explosives: `${ws}mutation_explosives`,
        gungame: `${ws}mutation_gungame`
      };

    function ns(ss) {
      return Object.hasOwn(Es, ss)
    }
    const vs = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function ls(ss) {
      return vs[ss]
    }
    var Vs = ts(42474),
      Gs = ts(1516);
    const as = ["Red", "Blue"],
      Fs = {
        streak: `${ws}scoreIs_streak`,
        diamonds: `${ws}scoreIs_diamonds`,
        kills: `${ws}scoreIs_kills`
      };

    function Bs(ss) {
      var Cs;
      let {
        store: ts,
        variation: ks
      } = ss;
      const {
        t: os
      } = (0, fs.F)(), Es = (0, Vs.f)(ts, "leaderboard"), Ps = (0, Vs.f)(ts, "hud"), [, Os = "lobby", , zs = "normal", , , hs = "", , , ps = null] = null !== (Cs = Ps.wire) && void 0 !== Cs ? Cs : [], Ms = (0, qs.l)("match" === Os ? Ps.endsAt : 0), Xs = (0, Ts.m)(), As = "tdm" === ks, ns = "normal" === zs ? null : us[zs], vs = "Blue" === hs ? [...as].reverse() : as, Bs = ss => "tdm" !== (null === ps || void 0 === ps ? void 0 : ps[0]) ? 0 : "Red" === ss ? ps[1] : ps[2];
      return (0, Gs.jsxs)(Hs.g, {
        titleId: "shootingBoardTitle",
        title: os(As ? `${ws}teamDeathmatch` : `${ws}freeForAll`),
        className: xs()({
          ShootingBoardFfa: !As
        }),
        meta: (0, Gs.jsxs)(Gs.Fragment, {
          children: [ns && (0, Gs.jsx)("span", {
            children: os(ns)
          }), "match" === Os && (0, Gs.jsxs)("span", {
            children: [(0, Gs.jsx)(Ds.c, {
              name: "stopwatch"
            }), " ", (0, qs.e)(Ms)]
          })]
        }),
        footer: (0, Gs.jsxs)(Gs.Fragment, {
          children: [(0, Gs.jsx)("span", {
            children: os(Fs[ls(zs)])
          }), (0, Gs.jsx)("span", {
            children: os(`${ws}kdLegend`)
          })]
        }),
        children: [As && vs.map((ss => (0, Gs.jsx)(bs, {
          title: os(Ss[ss]),
          team: {
            id: ss,
            score: Bs(ss),
            mine: ss === hs
          },
          rows: Es.filter((Cs => Cs[2] === ss)),
          localId: Xs
        }, ss))), !As && (0, Gs.jsx)(bs, {
          title: os(`${ws}players`),
          team: null,
          rows: Es,
          localId: Xs
        })]
      })
    }

    function bs(ss) {
      let {
        title: Cs,
        team: ts,
        rows: ks,
        localId: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = (0, Ts.o)(), Os = [{
        key: "name",
        header: (0, Gs.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Gs.jsxs)("span", {
            children: [Cs, (null === ts || void 0 === ts ? void 0 : ts.mine) && (0, Gs.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Es(`${ws}you`)]
            })]
          }), ts && (0, Gs.jsx)("b", {
            children: ts.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Gs.jsx)("abbr", {
          title: Es(`${ws}kills`),
          children: Es(`${ws}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Gs.jsx)("abbr", {
          title: Es(`${ws}deaths`),
          children: Es(`${ws}deathsShort`)
        })
      }, {
        key: "score",
        header: Es(`${ws}score`)
      }];
      return (0, Gs.jsx)(Hs.c, {
        columns: Os,
        teamStyle: ts ? As(ts.id, "tdm") : void 0,
        rows: ks,
        getRowKey: ss => ss[0],
        renderRow: (ss, Cs) => {
          const [ks, Es, Os, zs, hs, ps, Ds] = ss, qs = Cs + 1;
          return (0, Gs.jsx)(Hs.b, {
            playerId: ks,
            name: Ps(Es),
            mine: ks === os,
            dead: !Ds,
            style: ts ? void 0 : As(Os, "ffa"),
            lead: !ts && (0, Gs.jsx)("span", {
              className: xs()("ShootingBoardPlace", `Place${qs}`),
              children: qs
            }),
            values: [zs, hs, ps]
          })
        }
      })
    }
    var cs = ts(42483);

    function Ks(ss) {
      return `shooting:${ss}`
    }
    class Rs extends Vs.b {
      constructor() {
        super(Ks, {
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
      sD(ss, Cs) {
        switch (ss) {
          case "shootingHud":
            return this.receiveHud(Cs), !0;
          case os: {
            const ss = Cs;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, cs.b)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ss = Cs;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Cs), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Cs)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Cs), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var Cs;
        const ts = this.get("hud"),
          ks = (null === (Cs = ts.wire) || void 0 === Cs ? void 0 : Cs[1]) === ss[1];
        ts.wire && !ks && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ss,
          endsAt: (0, cs.b)(ss[4], ks ? ts.endsAt : 0),
          spawnProtectionEndsAt: 0 === ss[13] ? 0 : (0, cs.b)(ss[13], ts.spawnProtectionEndsAt)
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
    var Ls = ts(42485),
      gs = ts(42490),
      Us = ts(42497);

    function ys(ss) {
      var Cs;
      let {
        store: ts,
        votes: ks,
        variation: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = (0, Vs.f)(ts, "lobby");
      if ("lobby" !== Ps.wire[0]) return null;
      const Os = Ps.wire;
      return (0, Gs.jsx)(Ls.e, {
        status: (0, Gs.jsx)(Ws, {
          wire: Os,
          startsAt: Ps.startsAt,
          variation: os
        }),
        cards: Os[9].length > 0 && (0, Gs.jsx)(Us.b, {
          maps: Os[9],
          myVoteWeight: null !== (Cs = Os[10]) && void 0 !== Cs ? Cs : 1,
          votes: ks,
          imageDir: "shooting",
          mutationLabel: ss => "normal" === ss ? null : Es(us[ss])
        })
      })
    }
    const Ws = (0, ks.memo)((function(ss) {
      let {
        wire: Cs,
        startsAt: ts,
        variation: ks
      } = ss;
      const {
        t: os
      } = (0, fs.F)(), [, Es, , Ps, Os, zs, hs, ps, xs] = Cs;
      return (0, Gs.jsxs)(gs.k, {
        waiting: "waiting" === Es,
        startsAt: ts,
        children: ["tdm" === ks && (0, Gs.jsxs)(Gs.Fragment, {
          children: [(0, Gs.jsx)(gs.d, {
            label: os(Ss.Blue),
            count: hs,
            cap: ps,
            mine: "Blue" === xs,
            style: As("Blue", "tdm")
          }), (0, Gs.jsx)(gs.o, {
            onPad: "" !== xs
          }), (0, Gs.jsx)(gs.d, {
            label: os(Ss.Red),
            count: zs,
            cap: ps,
            mine: "Red" === xs,
            style: As("Red", "tdm")
          })]
        }), "ffa" === ks && (0, Gs.jsx)(gs.g, {
          count: Ps,
          max: Os
        })]
      })
    }));
    var is = ts(12),
      rs = ts(1762),
      Zs = ts(39613),
      Qs = ts(36715),
      Is = ts(2477),
      Ys = ts(42500);
    const ds = (0, ks.memo)((function(ss) {
      let {
        wire: Cs,
        endsAt: ts,
        leaderboard: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), {
        isTouchScreen: Ps
      } = (0, is.j)(["isTouchScreen"]), [Os, zs] = (0, ks.useState)(null), [hs, ps] = (0, ks.useState)(null), {
        top: xs
      } = (0, Qs.l)(hs, Os, Ps);
      (0, Ys.b)(Os, xs);
      const [, , Ds, qs, , Hs, Ts, Ms, ws, Xs, As] = Cs, Ss = Hs > 0 ? Es("cubeWarfareHud:firstTo", {
        target: Hs
      }) : Es("cubeWarfareHud:timeLeft");
      return (0, Gs.jsxs)("div", {
        ref: zs,
        className: "CubeWarfareScoreBarContainer",
        style: null === xs ? void 0 : {
          top: xs
        },
        children: [(0, Gs.jsxs)("div", {
          ref: ps,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Xs[0] && (0, Gs.jsx)(Ns, {
            myTeam: Ts,
            redScore: Xs[1],
            blueScore: Xs[2],
            leaderboard: os,
            target: "diamonds" === qs ? Hs : 0,
            clock: (0, Gs.jsx)(es, {
              endsAt: ts,
              label: Ss
            })
          }), "ffa" === Xs[0] && (0, Gs.jsx)(ms, {
            myTeam: Ts,
            myScore: ws,
            myRank: Xs[1],
            playerCount: Xs[2],
            leader: Xs[3],
            second: Xs[4],
            spectating: Ms,
            target: Hs,
            clock: (0, Gs.jsx)(es, {
              endsAt: ts,
              label: Ss
            })
          })]
        }), null !== As && (0, Gs.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Gs.jsx)("span", {
            children: Es("cubeWarfareHud:gungameKills", {
              kills: As[0],
              target: Hs
            })
          }), "" !== As[2] && (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Gs.jsx)("span", {
              children: Es("cubeWarfareHud:nextWeapon")
            }), (0, Gs.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Gs.jsx)(Is.c, {
                itemName: As[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === As && "diamonds" === qs && (0, Gs.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Gs.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Gs.jsx)(Is.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Gs.jsx)("span", {
            children: Es("cubeWarfareHud:collectDiamonds")
          })]
        }), null === As && "diamonds" !== qs && "tdm" === Ds && !Ms && (0, Gs.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Gs.jsx)("span", {
            children: Es("cubeWarfareHud:yourScore")
          }), (0, Gs.jsx)("b", {
            children: ws
          })]
        })]
      })
    }));

    function es(ss) {
      let {
        endsAt: Cs,
        label: ts
      } = ss;
      const ks = (0, qs.l)(Cs);
      return (0, Gs.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Gs.jsx)("div", {
          className: xs()("CubeWarfareClockTime", {
            Urgent: ks < 60
          }),
          children: (0, qs.e)(ks)
        }), (0, Gs.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: ts
        })]
      })
    }

    function Ns(ss) {
      const {
        t: Cs
      } = (0, fs.F)(), ts = Cs => ss.leaderboard.filter((ss => ss[2] === Cs)), ks = {
        team: "Red",
        name: Cs(Ss.Red),
        score: ss.redScore,
        members: ts("Red")
      }, os = {
        team: "Blue",
        name: Cs(Ss.Blue),
        score: ss.blueScore,
        members: ts("Blue")
      }, [Es, Ps] = "Blue" === ss.myTeam ? [os, ks] : [ks, os], Os = (ts, ks) => (0, Gs.jsxs)("div", {
        className: xs()("CubeWarfareSide", ks, `Team-${ts.team}`, {
          Mine: ts.team === ss.myTeam
        }),
        style: As(ts.team, "tdm"),
        children: [ts.team === ss.myTeam && (0, Gs.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Cs("shootingOverlays:you")
        }), (0, Gs.jsx)("div", {
          className: "CubeWarfareHeads",
          children: ts.members.map((ss => {
            let [Cs, , , , , , ts] = ss;
            return (0, Gs.jsx)("span", {
              className: xs()("CubeWarfareHead", {
                Dead: !ts
              }),
              children: (0, Gs.jsx)(Ts.e, {
                playerId: Cs
              })
            }, Cs)
          }))
        }), (0, Gs.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Gs.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Gs.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: ts.name
            })
          }), (0, Gs.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: ts.score
          })]
        }), (0, Gs.jsx)(sC, {
          score: ts.score,
          target: ss.target
        })]
      });
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [Os(Es, "Left"), ss.clock, Os(Ps, "Right")]
      })
    }

    function ms(ss) {
      var Cs;
      const {
        t: ts
      } = (0, fs.F)(), ks = (0, Ts.o)(), os = null !== (Cs = ss.second) && void 0 !== Cs ? Cs : ss.spectating || ss.playerCount > 1 ? ss.leader : null;
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [!ss.spectating && (0, Gs.jsxs)("div", {
          className: xs()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Ms.Ib)(ss.myTeam)
          },
          children: [(0, Gs.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: ts("shootingOverlays:you")
          }), (0, Gs.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Gs.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Gs.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: ts("cubeWarfareHud:rank", {
                  rank: ss.myRank
                })
              })
            }), (0, Gs.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ss.myScore
            })]
          }), (0, Gs.jsx)(sC, {
            score: ss.myScore,
            target: ss.target
          })]
        }), ss.clock, null !== os && (0, Gs.jsxs)("div", {
          className: xs()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Gs.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Gs.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Gs.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ss.second ? ts("cubeWarfareHud:second") : ts("cubeWarfareHud:leader")
              }), (0, Gs.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: ks(os[1])
              })]
            }), (0, Gs.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: os[2]
            })]
          }), (0, Gs.jsx)(sC, {
            score: os[2],
            target: ss.target
          })]
        })]
      })
    }

    function sC(ss) {
      let {
        score: Cs,
        target: ts
      } = ss;
      return (0, Gs.jsx)("div", {
        className: xs()("CubeWarfareStrip", {
          Progress: ts > 0
        }),
        children: ts > 0 && (0, Gs.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Cs/ts)})`
          }
        })
      })
    }
    var CC = ts(39694);
    const tC = (0, ks.memo)((function(ss) {
      let {
        wire: Cs
      } = ss;
      const {
        isTouchScreen: ts
      } = (0, is.j)(["isTouchScreen"]);
      return ts ? (0, Gs.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Gs.jsx)(kC, {
          wire: Cs,
          touch: !0
        })
      }) : (0, Gs.jsx)(CC.d, {
        placement: "bottomLeft",
        children: (0, Gs.jsx)(kC, {
          wire: Cs
        })
      })
    }));

    function kC(ss) {
      let {
        wire: Cs,
        touch: ts = !1
      } = ss;
      const {
        t: ks
      } = (0, fs.F)(), os = Cs[11], Es = Cs[12], Ps = Es.findIndex((ss => {
        let [, Cs] = ss;
        return os < Cs
      }));
      return (0, Gs.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Gs.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Gs.jsx)(Ds.c, {
            name: "crosshairs"
          }), os]
        }), Es.map(((ss, Cs) => {
          let [Os, zs, hs, ps, qs] = ss;
          const fs = os >= zs,
            Hs = 0 === Cs ? 0 : Es[Cs - 1][1],
            Ts = fs ? 1 : Cs === Ps ? Math.max(0, (os - Hs) / (zs - Hs)) : 0;
          return (0, Gs.jsxs)("div", {
            className: xs()("CubeWarfarePerk", {
              Active: qs,
              Reached: fs,
              Next: Cs === Ps
            }),
            children: [(0, Gs.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!fs && (0, Gs.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Ts})`
                }
              }), (0, Gs.jsx)(Ds.c, {
                name: ps || "lock"
              })]
            }), (0, Gs.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Gs.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: hs || ks("cubeWarfareHud:tier", {
                  tier: Os
                })
              }), (0, Gs.jsxs)("small", {
                children: [fs && ks(qs ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !fs && !ts && ks("cubeWarfareHud:toGo", {
                  count: zs - os
                }), !fs && ts && (0, Gs.jsxs)(Gs.Fragment, {
                  children: [(0, Gs.jsx)(Ds.c, {
                    name: "crosshairs"
                  }), " ", zs]
                })]
              })]
            })]
          }, Os)
        }))]
      })
    }
    var oC = ts(42509);
    const EC = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function PC(ss) {
      let {
        store: Cs
      } = ss;
      const ts = pC((0, Vs.f)(Cs, "kill"), 2500),
        ks = (0, Ts.o)();
      return ts ? (0, Gs.jsx)(zC, {
        victimName: ks(ts.wire[2]),
        headshot: ts.wire[4],
        killsThisLife: ts.wire[5],
        gold: ts.wire[6]
      }, ts.seq) : null
    }

    function OC(ss) {
      let {
        store: Cs
      } = ss;
      const ts = pC((0, Vs.f)(Cs, "tier"), 3500);
      return ts ? (0, Gs.jsx)(hC, {
        tier: ts.wire[1],
        perk: ts.wire[2],
        icon: ts.wire[3]
      }, ts.seq) : null
    }

    function zC(ss) {
      let {
        victimName: Cs,
        headshot: ts,
        killsThisLife: ks,
        gold: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = EC[Math.min(ks, EC.length - 1)];
      return (0, Gs.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Ps && (0, Gs.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Es(Ps)
        }), (0, Gs.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Gs.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Es("cubeWarfareHud:eliminated")
          }), (0, Gs.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Cs
          })]
        }), (0, Gs.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [os > 0 && (0, Gs.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${os}`, (0, Gs.jsx)(Ds.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), ts && (0, Gs.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Gs.jsx)(Ds.c, {
              name: "crosshairs"
            }), Es("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function hC(ss) {
      let {
        tier: Cs,
        perk: ts,
        icon: ks
      } = ss;
      const {
        t: os
      } = (0, fs.F)();
      return (0, Gs.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Gs.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Gs.jsx)(Ds.c, {
            name: ks || "crosshairs"
          })
        }), (0, Gs.jsxs)("div", {
          children: [(0, Gs.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: os("cubeWarfareHud:tierReached", {
              tier: Cs
            })
          }), (0, Gs.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: ts ? os("cubeWarfareHud:perkActive", {
              perk: ts
            }) : os("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function pC(ss, Cs) {
      return (0, oC.b)(ss ? ss.at + Cs : 0), ss && performance.now() - ss.at < Cs ? ss : null
    }
    var xC = ts(3846);

    function DC() {
      var ss, Cs;
      const ts = null === (ss = (0, xC.i)("currencyAmounts")) || void 0 === ss || null === (Cs = ss.gold) || void 0 === Cs ? void 0 : Cs.amount,
        [os, Es] = (0, ks.useState)(0),
        Ps = (0, ks.useRef)(ts);
      return (0, ks.useEffect)((() => {
        void 0 !== ts && void 0 !== Ps.current && ts > Ps.current && Es((ss => ss + 1)), Ps.current = ts
      }), [ts]), void 0 === ts ? null : (0, Gs.jsx)(CC.d, {
        placement: "statBars",
        children: (0, Gs.jsxs)("div", {
          className: xs()("CubeWarfareWallet SmallTextBold", {
            Bump: os > 0
          }),
          children: [(0, Gs.jsx)(Ds.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), ts]
        }, os)
      })
    }

    function qC(ss) {
      let {
        endsAt: Cs
      } = ss;
      return 0 === Cs ? null : (0, Gs.jsx)(HC, {
        endsAt: Cs
      }, Cs)
    }

    function fC(ss) {
      let {
        endsAt: Cs
      } = ss;
      return (0, oC.b)(Cs), Cs <= performance.now() ? null : (0, Gs.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function HC(ss) {
      let {
        endsAt: Cs
      } = ss;
      const {
        t: ts
      } = (0, fs.F)(), [os] = (0, ks.useState)((() => Math.max(0, Cs - performance.now())));
      return (0, oC.b)(Cs), Cs <= performance.now() ? null : (0, Gs.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Gs.jsx)(Ds.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Gs.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [ts("cubeWarfareHud:spawnProtected"), (0, Gs.jsx)("small", {
            children: ts("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Gs.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${os}ms`
          }
        })]
      })
    }
    var TC = ts(42505),
      MC = ts(2301);
    const wC = ss => {
      var Cs;
      const ts = null === (Cs = ss.attributes.customAttributes) || void 0 === Cs ? void 0 : Cs.shotsLeft;
      return "number" === typeof ts && ss.clipSize ? (0, Gs.jsx)(XC, {
        item: ss,
        shotsLeft: ts,
        clipSize: ss.clipSize
      }) : null
    };

    function XC(ss) {
      let {
        item: Cs,
        shotsLeft: ts,
        clipSize: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = function(ss, Cs, ts) {
        const [os, Es] = (0, ks.useState)(null), Ps = (0, ks.useRef)(ss), Os = (0, ks.useRef)(0);
        return (0, rs.e)("middleScreenBarInitiate", (ss => {
          let {
            duration: ts
          } = ss;
          ts >= 400 && Ps.current < Cs && Es({
            key: ++Os.current,
            ms: ts
          })
        })), (0, rs.e)("middleScreenBarRemove", (() => {
          Es(null)
        })), (0, ks.useEffect)((() => {
          const Cs = ss > Ps.current;
          Ps.current = ss, Cs && Es(null)
        }), [ss]), (0, ks.useEffect)((() => {
          Es(null)
        }), [ts]), (0, ks.useEffect)((() => {
          if (!os) return;
          const ss = window.setTimeout((() => {
            Es(null)
          }), os.ms);
          return () => {
            window.clearTimeout(ss)
          }
        }), [os]), os
      }(ts, os, Cs.instance), Os = ts <= Math.ceil(.25 * os);
      return (0, Gs.jsx)(CC.d, {
        placement: "statBars",
        children: (0, Gs.jsxs)("div", {
          className: xs()("CubeWarfareAmmo", {
            Low: Os,
            Reloading: null !== Ps
          }),
          children: [null === Ps && (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: ts
            }), (0, Gs.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${os}`
            })]
          }), null !== Ps && (0, Gs.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Es("cubeWarfareHud:reloading"), (0, Gs.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Ps.ms}ms`
              }
            }, Ps.key)]
          }), (0, Gs.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Gs.jsx)(Is.c, {
              itemName: Cs.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Os && null === Ps && (0, Gs.jsx)(MC.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function AC(ss) {
      let {
        store: Cs
      } = ss;
      const ts = (0, Vs.f)(Cs, "hud"),
        os = (0, Vs.f)(Cs, "leaderboard"),
        Es = (0, Ts.n)();
      ! function(ss) {
        (0, ks.useEffect)((() => {
          const Cs = (0, Zs.v)({
              headshot: (Cs, ts) => {
                var ks;
                const os = performance.now(),
                  Es = ss.get("killfeed").findLast((ss => {
                    let {
                      at: ks,
                      wire: Es
                    } = ss;
                    return Es[0] === Cs && Es[1] === ts && os - ks < 3e3
                  }));
                return null !== (ks = null === Es || void 0 === Es ? void 0 : Es.wire[3]) && void 0 !== ks && ks
              },
              streakLabel: ss => `\xd7${ss}`
            }),
            ts = (0, Zs.s)(wC);
          return () => {
            Cs(), ts()
          }
        }), [ss])
      }(Cs);
      const Ps = ts.wire;
      if (!Ps || "match" !== Ps[1] || Es) return null;
      const Os = !Ps[7];
      return (0, Gs.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Gs.jsx)(ds, {
          wire: Ps,
          endsAt: ts.endsAt,
          leaderboard: os
        }), Os && (0, Gs.jsxs)(Gs.Fragment, {
          children: [(0, Gs.jsx)(tC, {
            wire: Ps
          }), (0, Gs.jsx)(SC, {
            store: Cs,
            protectionEndsAt: ts.spawnProtectionEndsAt
          }), (0, Gs.jsx)(DC, {}), (0, Gs.jsx)(fC, {
            endsAt: ts.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function SC(ss) {
      let {
        store: Cs,
        protectionEndsAt: ts
      } = ss;
      const {
        isTouchScreen: ks
      } = (0, is.j)(["isTouchScreen"]), os = (0, rs.g)("aimingOverlay", "none"), Es = (0, Gs.jsx)(qC, {
        endsAt: ts
      }), Ps = (0, Gs.jsx)(OC, {
        store: Cs
      }), Os = (0, Gs.jsx)(PC, {
        store: Cs
      });
      if (!ks) return (0, Gs.jsxs)(TC.e, {
        place: "OverHotbar",
        children: [Es, Ps, Os]
      });
      const zs = "sniper" === os;
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsxs)(TC.e, {
          place: "AboveCrosshair",
          hidden: zs,
          children: [Es, Os]
        }), (0, Gs.jsx)(TC.e, {
          place: "BelowCrosshair",
          hidden: zs,
          children: Ps
        })]
      })
    }
    var uC = ts(42524),
      nC = ts(392),
      vC = ts(1766),
      lC = ts(42529),
      VC = ts(42517);

    function GC(ss) {
      var Cs;
      let {
        store: ts,
        variation: ks,
        state: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = (0, Vs.f)(ts, "death"), Os = (0, Vs.f)(ts, "leaderboard"), zs = (0, Ts.o)(), hs = (0, VC.d)(Ps, os.alive), [, ps, xs, qs, Hs, Ms, As, Ss, us] = null !== hs && void 0 !== hs ? hs : [], ns = "player" === ps && "" !== xs, vs = null === (Cs = Os.find((ss => ss[0] === xs))) || void 0 === Cs ? void 0 : Cs[2];
      return (0, Gs.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": ns && vs ? Xs(vs, ks) : void 0
        },
        children: [(0, Gs.jsx)(lC.c, {
          killerId: ns && null !== xs && void 0 !== xs ? xs : null,
          eyebrow: ns && Es(`${ws}killedBy`),
          title: ns ? zs(null !== qs && void 0 !== qs ? qs : "") : Es(aC(ps)),
          detail: Hs && (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Gs.jsx)(Is.c, {
                itemName: Hs,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Gs.jsx)("span", {
              children: Hs
            }), Ms && (0, Gs.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Gs.jsx)(Ds.c, {
                name: "crosshairs"
              }), " ", Es(`${ws}headshot`)]
            })]
          }),
          state: os
        }), hs && (0, Gs.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Gs.jsx)(Ts.k, {
            value: String(As),
            label: Es(`${ws}killsThisLife`)
          }), (0, Gs.jsx)(Ts.k, {
            icon: (0, Gs.jsx)(Ds.c, {
              name: "crosshairs"
            }),
            value: String(Ss),
            label: Es(`${ws}streakPoints`)
          }), (0, Gs.jsx)(Ts.k, {
            icon: (0, Gs.jsx)(Ds.c, {
              name: "coins"
            }),
            value: `+${us}`,
            label: Es(`${ws}goldEarned`),
            gold: !0
          })]
        }), (0, Gs.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Gs.jsx)(vC.c, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              is.c.set({
                openEverythingMenuName: nC.l.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Gs.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Es(`${ws}changeLoadout`), (0, Gs.jsx)(MC.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Gs.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: os.status
          })]
        })]
      })
    }

    function aC(ss) {
      switch (ss) {
        case "self":
          return `${ws}diedSelf`;
        case "void":
          return `${ws}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var FC = ts(2418);
    const BC = [1, 0, 2],
      bC = [`${ws}place1`, `${ws}place2`, `${ws}place3`],
      cC = [`${ws}place1Short`, `${ws}place2Short`, `${ws}place3Short`],
      KC = {
        streak: `${ws}reasonTimeUp_streak`,
        diamonds: `${ws}reasonTimeUp_diamonds`,
        kills: `${ws}reasonTimeUp_kills`
      },
      RC = {
        streak: null,
        diamonds: `${ws}reasonTarget_diamonds`,
        kills: `${ws}reasonTarget_kills`
      };

    function LC(ss) {
      let {
        store: Cs
      } = ss;
      const ts = (0, Vs.f)(Cs, "roundEnd"),
        ks = (0, Vs.f)(Cs, "hud").wire,
        os = (0, FC.g)("localPlayerAlive"),
        Es = (0, qs.l)(ts.lobbyAt),
        Ps = (0, Ts.n)();
      return "roundEnd" !== ts.wire[0] || !ks || !os || Es <= 0 || Ps ? null : (0, Gs.jsx)(gC, {
        wire: ts.wire,
        hud: ks,
        lobbyAt: ts.lobbyAt,
        secondsLeft: Es
      }, ts.lobbyAt)
    }
    const gC = (0, ks.memo)((function(ss) {
      let {
        wire: Cs,
        hud: ts,
        lobbyAt: os,
        secondsLeft: Es
      } = ss;
      const {
        t: Ps
      } = (0, fs.F)(), [Os] = (0, ks.useState)((() => Math.max(0, os - performance.now()))), zs = (0, Ts.o)(), [, hs, ps, qs, , Hs, Ms, Xs, us, ns, , vs, Vs, as, Fs, Bs, bs, cs] = Cs, [, , Ks, Rs, , Ls, gs, Us] = ts, ys = "tdm" === Ks, Ws = ss => ss === gs ? Ps(`${ws}teamYours`, {
        team: Ps(Ss[ss])
      }) : Ps(Ss[ss]);
      return (0, Gs.jsxs)("div", {
        className: xs()("ShootingResults", "win" === hs ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${cs}ms`,
          "--lobbyElapsedMs": `${Math.max(0,cs-Os)}ms`
        },
        children: [(0, Gs.jsx)(Ts.h, {
          children: UC(Ps, Cs, ys, Us, zs)
        }), (0, Gs.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [ys && (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Ws("Red")
            }), (0, Gs.jsx)("b", {
              style: As("Red", "tdm"),
              children: Xs
            }), (0, Gs.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Gs.jsx)("b", {
              style: As("Blue", "tdm"),
              children: us
            }), (0, Gs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Ws("Blue")
            })]
          }), !ys && ("win" === hs || "" !== Hs) && (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === hs ? Ps(`${ws}youWonWith`) : Ps(`${ws}playerWonWith`, {
                name: zs(Hs)
              })
            }), (0, Gs.jsx)("b", {
              style: As(qs, "ffa"),
              children: ns
            })]
          })]
        }), (0, Gs.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: yC(Ps, Ms, ys, ls(Rs), Ls)
        }), vs.length > 0 && (0, Gs.jsx)("div", {
          className: "ShootingResultsPodium",
          children: BC.filter((ss => ss < vs.length)).map((ss => (0, Gs.jsx)(WC, {
            entry: vs[ss],
            place: ss,
            mvp: vs[ss][0] === Vs,
            tdm: ys
          }, ss)))
        }), !Us && (0, Gs.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Gs.jsx)(Ts.k, {
            value: String(as),
            label: Ps(`${ws}kills`)
          }), (0, Gs.jsx)(Ts.k, {
            value: String(Fs),
            label: Ps(`${ws}deaths`)
          }), (0, Gs.jsx)(Ts.k, {
            icon: (0, Gs.jsx)(Ds.c, {
              name: "crosshairs"
            }),
            value: String(Bs),
            label: Ps(`${ws}bestStreak`)
          }), (0, Gs.jsx)(Ts.k, {
            icon: (0, Gs.jsx)(Ds.c, {
              name: "coins"
            }),
            value: `+${bs}`,
            label: Ps(`${ws}goldEarned`),
            gold: !0
          })]
        }), (0, Gs.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Gs.jsx)("span", {
            children: Ps(`${ws}backToLobby`, {
              seconds: String(Es)
            })
          }), (0, Gs.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Gs.jsx)("i", {})
          })]
        })]
      })
    }));

    function UC(ss, Cs, ts, ks, os) {
      const [, Es, Ps, Os, , zs] = Cs;
      return ks && ts ? ss(`${ws}teamWins`, {
        team: ns(Os) ? ss(Ss[Os]) : Os
      }) : ks ? "" === zs ? ss(`${ws}matchOver`) : ss(`${ws}playerWins`, {
        name: os(zs)
      }) : "win" === Es ? ss(`${ws}victory`) : ts || 0 === Ps ? ss(`${ws}defeat`) : Ps <= bC.length ? ss(bC[Ps - 1]) : ss(`${ws}placeNth`, {
        place: String(Ps)
      })
    }

    function yC(ss, Cs, ts, ks, os) {
      switch (Cs) {
        case "timeUp":
          return ss(KC[ks]);
        case "target": {
          const Cs = RC[ks];
          return Cs && os > 0 ? ss(Cs, {
            target: String(os)
          }) : ss(`${ws}reasonTarget`)
        }
        case "lastTeam":
          return ss(ts ? `${ws}reasonLastTeam` : `${ws}reasonLastPlayer`)
      }
    }

    function WC(ss) {
      let {
        entry: Cs,
        place: ts,
        mvp: ks,
        tdm: os
      } = ss;
      const {
        t: Es
      } = (0, fs.F)(), Ps = (0, Ts.o)(), [Os, zs, hs, ps, qs] = Cs, Hs = (0, Ts.m)();
      return (0, Gs.jsxs)("div", {
        className: xs()("ShootingPodiumCard", `Place${ts+1}`, {
          Mvp: ks,
          Mine: Os === Hs,
          Team: os
        }),
        style: os ? As(hs, "tdm") : void 0,
        children: [ks && (0, Gs.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Gs.jsx)(Ds.c, {
            name: "crown"
          })
        }), (0, Gs.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Gs.jsx)(Ts.e, {
            playerId: Os
          })
        }), (0, Gs.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Es(cC[ts]), ks && ` \xb7 ${Es(`${ws}mvp`)}`]
        }), (0, Gs.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Ps(zs)
        }), (0, Gs.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Es(`${ws}podiumStats`, {
            kills: String(ps),
            score: String(qs)
          })
        })]
      })
    }

    function iC(ss) {
      var Cs, ts;
      let {
        store: os,
        variation: Es
      } = ss;
      const Os = "lobby" !== (null !== (Cs = null === (ts = (0, Vs.f)(os, "hud").wire) || void 0 === ts ? void 0 : ts[1]) && void 0 !== Cs ? Cs : "lobby");
      return (0, uC.c)(Os), (0, ks.useEffect)((() => (0, Ps.P)((ss => (0, Gs.jsx)(GC, {
        store: os,
        variation: Es,
        state: ss
      })))), [os, Es]), (0, Gs.jsx)(LC, {
        store: os
      })
    }

    function rC(ss) {
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsx)(AC, {
          ...ss
        }), (0, Gs.jsx)(iC, {
          ...ss
        }), (0, Gs.jsx)(ys, {
          ...ss
        })]
      })
    }
    const ZC = "CubeWarfareUi",
      QC = "CubeWarfareFfa",
      JC = function(ss, Cs, ts, Es) {
        let {
          localPlayerId: ps
        } = Es;
        const xs = new Rs,
          Ds = "tdm" === ts ? "tdm" : "ffa";
        let qs = null,
          fs = null,
          Hs = null;
        return {
          onCreate: ss => {
            document.body.classList.add(ZC), document.body.classList.toggle(QC, "ffa" === Ds), fs = new zs.b(ss, ps), Hs = (0, hs.e)(ss), qs = (0, Ps.S)((0, ks.createElement)(ks.Fragment, null, (0, ks.createElement)(Os.b, {
              controller: fs
            }), (0, ks.createElement)(rC, {
              store: xs,
              votes: Hs,
              variation: Ds
            })), {
              content: (0, ks.createElement)(Bs, {
                store: xs,
                variation: Ds
              })
            })
          },
          onClose: () => {
            var ss, Cs, ts;
            document.body.classList.remove(ZC, QC), null === (ss = qs) || void 0 === ss || ss(), qs = null, null === (Cs = fs) || void 0 === Cs || Cs.dispose(), fs = null, null === (ts = Hs) || void 0 === ts || ts.dispose(), Hs = null
          },
          onAfterRender: (ss, Cs) => {
            var ts;
            null === (ts = fs) || void 0 === ts || ts.frame(Cs.cameraHeading)
          },
          onReceivedMessageFromServer: (ss, Cs) => {
            if (xs.sD(ss, Cs), ss === os) {
              var ts;
              const ss = xs.get("lobby").wire;
              null === (ts = Hs) || void 0 === ts || ts.onCards("lobby" === ss[0] ? ss[9] : [])
            }
          }
        }
      }
  },
  42505: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(39694),
      Ps = ts(1516);

    function Os(ss) {
      let {
        place: Cs,
        hidden: ts = !1,
        children: ks
      } = ss;
      return "OverHotbar" !== Cs ? (0, Ps.jsx)("div", {
        className: os()("ClientGameCentreSlot", Cs, {
          Hidden: ts
        }),
        children: ks
      }) : (0, Ps.jsx)(Es.d, {
        children: (0, Ps.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Ps.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: ks
          })
        })
      })
    }
  },
  42732: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(49),
      os = ts(1516);
    const Es = (0, ks.memo)((function(ss) {
      let {
        controller: Cs
      } = ss;
      return (0, os.jsxs)("div", {
        className: "DamageFeedback",
        ref: Cs.bindElement,
        children: [(0, os.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, os.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, os.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42724: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os
    });
    var ks = ts(14);
    const os = "DamageFeedbackArcsShown",
      Es = .45,
      Ps = .2;
    class Os {
      constructor(ss, Cs) {
        let {
          arcs: ts = !0,
          edgeGlow: os = !0,
          lowHealthShade: Es = !0,
          enabled: Ps = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = Cs, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.nE = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var Cs, ts;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== Cs ? Cs : null, this.arcLayer = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== ts ? ts : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: ts,
          edgeGlow: os,
          lowHealthShade: Es
        }, this.enabled = Ps, this.token = ks.j.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: Cs,
            SE: ts
          } = ss;
          this.onHurt(Cs, ts)
        })), this.syncHealth(), this.showCustomDamage()
      }
      wG(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const Cs of this.arcs) this.drawArcAngle(Cs)
      }
      dispose() {
        ks.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(os)
      }
      showCustomDamage() {
        document.body.classList.toggle(os, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          Cs = this.api.getClientOption(this.localPlayerId, "_shield"),
          ts = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(Cs, this.readShield) && Object.is(ts, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = Cs, this.readMaxHealth = ts, null === ss || void 0 === ss || !ts) return this.lastHealthPool = null, this.maxHealth = null, this.nE = 1, this.dead = !1, void this.drawLow();
        const ks = ss + (null !== Cs && void 0 !== Cs ? Cs : 0);
        if (null !== this.lastHealthPool && ks < this.lastHealthPool) {
          const ss = performance.now(),
            Cs = (this.lastHealthPool - ks) / ts;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Cs,
            at: this.lastDrop.at
          } : {
            frac: Cs,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = ks, this.maxHealth = ts, this.nE = ss > 0 ? ss / ts : 1, this.drawLow()
      }
      onHurt(ss, Cs) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const ts = Math.min(1, this.takeDamageFrac(Cs) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, ts), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * ts)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Cs
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Cs
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = hs((Es - this.nE) / .25),
          Cs = hs((Ps - this.nE) / .15000000000000002),
          ts = this.nE < Es;
        this.lowLayer.classList.toggle("Active", ts), this.lowLayer.classList.toggle("Critical", this.nE < Ps), this.lowLayer.style.opacity = String(ts ? .55 + .3 * ss + .15 * Cs : 0)
      }
      showArc(ss, Cs) {
        var ts, ks;
        if (!this.arcLayer) return;
        let os = this.arcs.find((Cs => zs(Cs.direction, ss) < .6));
        if (!os) {
          const Cs = document.createElement("div");
          Cs.className = "DamageFeedbackArc", Cs.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Cs), os = {
            element: Cs,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(os)
        }
        os.direction = ss, this.drawArcAngle(os);
        const Es = os.fade ? Number(getComputedStyle(os.element).opacity) : 0;
        null === (ts = os.fade) || void 0 === ts || ts.cancel(), null === (ks = os.pop) || void 0 === ks || ks.cancel(), os.element.style.opacity = "1";
        const Ps = os.element.animate([{
          opacity: Es
        }, {
          opacity: 1
        }], 144);
        os.fade = Ps, os.pop = os.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Cs
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Os = os;
        Ps.onfinish = () => {
          if (Os.fade !== Ps) return;
          const ss = Os.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Ps.startTime, Os.fade = ss, ss.onfinish = () => {
            Os.fade === ss && (Os.element.remove(), ps(this.arcs, Os))
          }
        }
      }
      drawArcAngle(ss) {
        const Cs = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(Cs - ss.drawnAngle) > .005) && (ss.drawnAngle = Cs, ss.element.style.rotate = `${Cs}rad`)
      }
      flashEdge(ss, Cs) {
        var ts, ks, os;
        if (!this.root) return;
        let Es = this.flashes.find((Cs => null === Cs.angle || null === ss ? Cs.angle === ss : zs(Cs.angle, ss) < .5));
        if (!Es) {
          const Cs = document.createElement("div");
          Cs.className = "DamageFeedbackFlash";
          const ts = Cs.appendChild(document.createElement("div"));
          ts.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Cs, this.arcLayer), Es = {
            element: Cs,
            glow: ts,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Es)
        }
        const Ps = null === (ts = Es.animation) || void 0 === ts || null === (ks = ts.effect) || void 0 === ks ? void 0 : ks.getComputedTiming().progress,
          Os = null === Ps || void 0 === Ps ? 0 : Es.level * (1 - Ps);
        Es.level = Math.min(1, Math.max(Cs, Os + .6 * Cs)), Es.angle = ss;
        const {
          x: hs,
          y: xs,
          rx: Ds,
          ry: qs
        } = function(ss, Cs) {
          const ts = window.innerWidth,
            ks = window.innerHeight;
          if (null === ss) return {
            x: ts / 2,
            y: ks / 2,
            rx: 0,
            ry: 0
          };
          const os = Math.sin(ss),
            Es = -Math.cos(ss),
            Ps = ts / 2 / Math.max(1e-6, Math.abs(os)),
            Os = ks / 2 / Math.max(1e-6, Math.abs(Es)),
            zs = Math.min(Ps, Os),
            hs = Math.round(ts / 2 + os * zs),
            ps = Math.round(ks / 2 + Es * zs),
            xs = ks / 100 * (.85 + .25 * Cs),
            Ds = Ps <= Os,
            qs = Math.round((Ds ? 30 : 74) * xs),
            fs = Math.round((Ds ? 58 : 26) * xs);
          return {
            x: hs,
            y: ps,
            rx: qs,
            ry: fs
          }
        }(ss, Es.level), {
          style: fs
        } = Es.glow;
        Es.glow.classList.toggle("Everywhere", null === ss), fs.setProperty("--glowX", `${hs}px`), fs.setProperty("--glowY", `${xs}px`), fs.setProperty("--glowRx", `${Ds}px`), fs.setProperty("--glowRy", `${qs}px`), Es.element.style.transformOrigin = `${hs}px ${xs}px`, null === (os = Es.animation) || void 0 === os || os.cancel();
        const Hs = Es.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Es.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Es.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Es.level
        });
        Es.animation = Hs;
        const Ts = Es;
        Hs.onfinish = () => {
          Ts.animation === Hs && (Ts.element.remove(), ps(this.flashes, Ts))
        }
      }
      clearHits() {
        for (const ks of this.arcs) {
          var ss, Cs;
          null === (ss = ks.fade) || void 0 === ss || ss.cancel(), ks.fade = null, null === (Cs = ks.pop) || void 0 === Cs || Cs.cancel(), ks.element.remove()
        }
        this.arcs.length = 0;
        for (const ks of this.flashes) {
          var ts;
          null === (ts = ks.animation) || void 0 === ts || ts.cancel(), ks.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function zs(ss, Cs) {
      return Math.abs(Math.atan2(Math.sin(ss - Cs), Math.cos(ss - Cs)))
    }

    function hs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function ps(ss, Cs) {
      const ts = ss.indexOf(Cs); - 1 !== ts && ss.splice(ts, 1)
    }
  },
  42485: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(2418),
      os = ts(42467),
      Es = ts(1516);

    function Ps(ss) {
      let {
        status: Cs,
        cards: ts
      } = ss;
      const Ps = (0, ks.g)("localPlayerAlive");
      return (0, os.n)() ? null : (0, Es.jsxs)(Es.Fragment, {
        children: [Cs, Ps && ts]
      })
    }
  },
  42490: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Hs,
      g: () => Ms,
      k: () => qs,
      o: () => Ts
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(1679),
      Os = ts(36715),
      zs = ts(39738),
      hs = ts(12),
      ps = ts(1428),
      xs = ts(1516);
    const Ds = 10;

    function qs(ss) {
      let {
        waiting: Cs,
        startsAt: ts,
        children: os
      } = ss;
      const [Es, Ps] = (0, ks.useState)(null), [zs, hs] = (0, ks.useState)(null), {
        top: ps
      } = (0, Os.l)(Es, zs);
      return (0, xs.jsx)("div", {
        ref: hs,
        className: "LobbyStatusContainer",
        style: null === ps ? void 0 : {
          top: ps
        },
        children: (0, xs.jsxs)("div", {
          ref: Ps,
          className: "LobbyStatus",
          children: [(0, xs.jsx)(fs, {
            waiting: Cs,
            startsAt: ts
          }), void 0 !== os && (0, xs.jsx)("div", {
            className: "LobbyStatusRow",
            children: os
          })]
        })
      })
    }

    function fs(ss) {
      let {
        waiting: Cs,
        startsAt: ts
      } = ss;
      const {
        t: ks
      } = (0, ps.F)(), os = (0, zs.l)(Cs ? 0 : ts);
      return (0, xs.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Cs && (0, xs.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: ks("clientGameLobby:waiting")
        }), !Cs && (0, xs.jsxs)(xs.Fragment, {
          children: [(0, xs.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: ks("clientGameLobby:startingIn")
          }), (0, xs.jsx)("span", {
            className: Es()("LobbyCountdownTime", {
              Soon: os < Ds
            }),
            children: (0, zs.e)(os)
          })]
        })]
      })
    }

    function Hs(ss) {
      let {
        count: Cs,
        cap: ts,
        mine: ks,
        style: os,
        label: Ps,
        className: Os,
        title: zs
      } = ss;
      const {
        t: hs
      } = (0, ps.F)();
      return (0, xs.jsxs)("span", {
        className: Es()("LobbyPad", Os, {
          Mine: ks,
          Full: Cs >= ts
        }),
        style: os,
        title: zs,
        children: [Ps, (0, xs.jsx)("span", {
          className: "LobbyPadCount",
          children: hs("clientGameLobby:teamCount", {
            count: Cs,
            cap: ts
          })
        })]
      })
    }

    function Ts(ss) {
      let {
        onPad: Cs
      } = ss;
      const {
        t: ts
      } = (0, ps.F)(), {
        isTouchScreen: ks
      } = (0, hs.j)(["isTouchScreen"]);
      return (0, xs.jsx)("span", {
        className: "LobbyTeamHint",
        children: ts(ks ? "clientGameLobby:teamHintTouch" : Cs ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ms(ss) {
      let {
        count: Cs,
        max: ts
      } = ss;
      const {
        t: ks
      } = (0, ps.F)();
      return (0, xs.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, xs.jsx)(Ps.c, {
          name: "user-group"
        }), ks("clientGameLobby:players", {
          count: Cs,
          max: ts
        })]
      })
    }
  },
  42455: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      e: () => zs
    });
    var ks = ts(42460),
      os = ts(41608),
      Es = ts(14);
    const Ps = "clientGame:mapVote";
    class Os {
      constructor(ss, Cs) {
        this.vx = ss, this.api = Cs, this.view = {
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
        const Cs = ss.map((ss => ss[0])).join("\n");
        if (Cs !== this.cardsKey) return this.cardsKey = Cs, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const ts = this.view.pending;
        if (null === ts) return;
        const ks = ss.find((ss => ss[0] === ts));
        (!ks || ks[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(ks.b, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), os.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.vx(ss)
      }
    }

    function zs(ss) {
      return new Os((ss => {
        Es.j.vx(Ps, ss, !0)
      }), ss)
    }
  },
  42497: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => rs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(42460),
      Os = ts(39694),
      zs = ts(1679),
      hs = ts(36532),
      ps = ts(2438),
      xs = ts(2429),
      Ds = ts(6763),
      qs = ts(3733),
      fs = ts(2301),
      Hs = ts(5982),
      Ts = ts(4159),
      Ms = ts(1762),
      ws = ts(1528),
      Xs = ts(1540),
      As = ts(12),
      Ss = ts(2418),
      us = ts(1428),
      ns = ts(1801),
      vs = ts(42455),
      ls = ts(3959),
      Vs = ts(2491),
      Gs = ts(5334),
      as = ts(1334),
      Fs = ts(14);
    const Bs = 4,
      bs = 1e3,
      cs = [".LobbyStatus"],
      Ks = [...cs, ".ChatIconWrapper", ".ChatInputWrapper"],
      Rs = [...Ks, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ls = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      gs = [...Ls, ".HotBarContainer.Touch .TouchInventoryKey"];
    var Us = ts(1516);
    const ys = "mapVoteStrip",
      Ws = 8;

    function is() {
      const ss = (0, ws.l)();
      return 1 === ss.length && ss[0] === ys && ((0, ws.p)(ys), !0)
    }

    function rs(ss) {
      var Cs, ts, os, Ds, qs;
      let {
        maps: ws,
        myVoteWeight: Ss,
        votes: Ws,
        imageDir: rs,
        mutationLabel: Qs,
        className: Is
      } = ss;
      const {
        t: Ys
      } = (0, us.F)(), ds = Ss > 1, es = (0, ps.c)(), Ns = !ds && es, [ms, sC] = (0, ks.useState)(null), CC = (0, Ms.g)(vs.c, Ws.getView()), {
        isTouchScreen: tC,
        openInGameMenuName: kC,
        openEverythingMenuName: oC,
        loadingOverlayVisible: EC
      } = (0, As.j)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), PC = function(ss, Cs) {
        const [ts, os] = (0, ks.useState)(null);
        return (0, ks.useLayoutEffect)((() => {
          if (!ss) return;
          const ts = () => {
            const ts = ss.getBoundingClientRect(),
              ks = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const Cs = ss.getBoundingClientRect(),
                  ks = (Cs.left + Cs.right) / 2,
                  os = (0, Vs.c)(ss) && !ss.closest(".HudPreviewStage");
                return Cs.width > 0 && Cs.height > 0 && ks > ts.left && ks < ts.right && os ? [Cs] : []
              })),
              Es = Cs && matchMedia("(orientation: portrait)").matches,
              Ps = Cs && ((0, as.h)(window.innerWidth, window.innerHeight) || matchMedia(as.c).matches);
            let Os = Es ? Ks : cs;
            Ps && (Os = Rs);
            let zs = 0;
            for (const ss of ks(Os)) zs = Math.max(zs, ss.bottom);
            let hs = Es && !Ps ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of ks(Ps ? Ls : gs)) hs = Math.min(hs, ss.top);
            const ps = {
              top: zs + Bs,
              bottom: Math.max(zs + Bs, hs - Bs)
            };
            os((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === ps.top && ss.bottom === ps.bottom ? ss : ps))
          };
          let ks = 0;
          const Es = () => {
            cancelAnimationFrame(ks), ks = requestAnimationFrame(ts)
          };
          ts();
          const Ps = setInterval(ts, bs);
          window.addEventListener("resize", Es);
          const Os = [(0, Fs.l)(ls.g, Es), (0, Fs.l)(Gs.d, Es)];
          return () => {
            clearInterval(Ps), cancelAnimationFrame(ks), window.removeEventListener("resize", Es);
            for (const ss of Os) ss()
          }
        }), [ss, Cs]), ts
      }(ms, tC), OC = null !== kC || null !== oC, zC = (0, Ts.b)(), hC = !tC && !CC.hidden && !OC && !zC;
      (0, Hs.e)(!0, hC, ys, !0);
      const pC = hC && !EC;
      (0, ks.useEffect)((() => {
        if (!pC) return;
        const ss = ss => {
          var Cs;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (Cs = (0, Xs.V)().gameRender()) || void 0 === Cs ? void 0 : Cs.canvas) && is() && Ws.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [pC, Ws]);
      const xC = Ns && !EC;
      (0, ks.useEffect)((() => {
        xC && (0, xs.d)()
      }), [xC]);
      const DC = null !== (Cs = null !== (ts = CC.pending) && void 0 !== ts ? ts : null === (os = ws.find((ss => ss[6]))) || void 0 === os ? void 0 : os[0]) && void 0 !== Cs ? Cs : null,
        qC = null !== (Ds = null === (qs = ws.find((ss => ss[0] === DC))) || void 0 === qs ? void 0 : qs[1]) && void 0 !== Ds ? Ds : null;
      return EC ? null : CC.hidden ? (0, Us.jsx)(Os.d, {
        children: (0, Us.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, ns.i)((() => {
            Ws.setHidden(!1)
          }), "pointerup"),
          children: [(0, Us.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ys("clientGameLobby:mapVote")
          }), (0, Us.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== qC && void 0 !== qC ? qC : Ys("clientGameLobby:notVoted")
          }), !tC && (0, Us.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ys("clientGameLobby:voteInShop"), (0, Us.jsx)(fs.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Us.jsx)(zs.c, {
            name: "angle-up"
          })]
        })
      }) : (0, Us.jsx)("div", {
        className: Es()("MapVoteOverlay", {
          Touch: tC
        }),
        style: null === PC ? void 0 : {
          top: PC.top,
          height: PC.bottom - PC.top
        },
        children: (0, Us.jsxs)("div", {
          ref: sC,
          className: Es()("MapVoteStrip", Is, {
            Touch: tC
          }),
          children: [(0, Us.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Us.jsx)("span", {
              className: "MapVoteTitle",
              children: Ys("clientGameLobby:voteTitle")
            }), (0, Us.jsx)("span", {
              className: "MapVoteHint",
              children: Ys("clientGameLobby:voteHint")
            }), (0, Us.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, ns.i)((() => {
                Ws.setHidden(!0)
              }), "pointerup"),
              children: [Ys("clientGameLobby:hide"), (0, Us.jsx)(zs.c, {
                name: "angle-down"
              })]
            })]
          }), ds && (0, Us.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ys("hyperMapVote:yourVoteCounts")
          }), (0, Us.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": ws.length
            },
            children: [ws.map(((ss, Cs) => (0, Us.jsx)(Zs, {
              map: ss,
              chance: (0, Ps.d)(ws, Cs),
              mine: DC === ss[0],
              onVote: ss => {
                Ws.vote(ss), is()
              },
              showHeads: !tC,
              imageDir: rs,
              mutationLabel: Qs(ss[3])
            }, ss[0]))), Ns && (0, Us.jsx)(hs.c, {
              title: Ys("hyperMapVote:popupTitle"),
              buttonText: Ys("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, xs.b)()
              }
            })]
          })]
        })
      })
    }

    function Zs(ss) {
      let {
        map: Cs,
        chance: ts,
        mine: os,
        onVote: Ps,
        showHeads: Os,
        imageDir: hs,
        mutationLabel: ps
      } = ss;
      const {
        t: xs
      } = (0, us.F)(), [qs, fs, Hs, , Ts, , , Ms, ws] = Cs, [Xs, As] = (0, ks.useState)(!1);
      return (0, Us.jsxs)("button", {
        type: "button",
        className: Es()("MapVoteCard", {
          Mine: os
        }),
        "aria-pressed": os,
        ...(0, ns.i)((() => {
          os || Ps(qs)
        }), "pointerup"),
        children: [(0, Us.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ws && (0, Us.jsx)(Ds.c, {
            game: {
              schematicId: ws
            }
          }), null === ws && !Xs && (0, Us.jsx)("img", {
            alt: "",
            src: `/textures/games/${hs}/${Hs}`,
            onError: () => {
              As(!0)
            }
          }), Ts && (0, Us.jsx)("span", {
            className: "MapVoteCardNew",
            children: xs("clientGameLobby:new")
          }), null !== ps && (0, Us.jsx)("span", {
            className: "MapVoteCardMutation",
            children: ps
          }), !os && (0, Us.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: xs("clientGameLobby:vote")
          }), os && (0, Us.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Us.jsx)(zs.c, {
              name: "check"
            })
          })]
        }), (0, Us.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Us.jsx)("span", {
            className: "MapVoteCardName",
            children: fs
          }), (0, Us.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Ms.length, (0, Us.jsx)(zs.c, {
              name: "user"
            })]
          })]
        }), (0, Us.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Us.jsx)("i", {
            style: {
              width: `${ts}%`
            }
          })
        }), (0, Us.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Os && (0, Us.jsx)(Qs, {
            voters: Ms
          }), (0, Us.jsx)("span", {
            className: "MapVoteCardChance",
            children: xs("clientGameLobby:chance", {
              percent: ts
            })
          })]
        })]
      })
    }

    function Qs(ss) {
      let {
        voters: Cs
      } = ss;
      const ts = (0, Ss.g)("players");
      return (0, Us.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Cs.slice(0, Ws).map((ss => {
          var Cs;
          const ks = null === (Cs = ts.byId[ss]) || void 0 === Cs ? void 0 : Cs.cosmetics;
          return ks && (0, Us.jsx)(qs.b, {
            cosmetics: ks
          }, ss)
        }))
      })
    }
  },
  42465: (ss, Cs, ts) => {
    ts.d(Cs, {
      g: () => Ds,
      b: () => fs,
      c: () => qs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1766),
      Os = ts(5972),
      zs = ts(6768),
      hs = ts(3865),
      ps = ts(42467),
      xs = ts(1516);

    function Ds(ss) {
      let {
        titleId: Cs,
        title: ts,
        meta: ks,
        leading: zs,
        className: ps,
        children: Ds,
        footer: qs
      } = ss;
      return (0, xs.jsx)(Os.c, {
        close: hs.r,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, xs.jsxs)("section", {
          className: os()("MatchBoard", ps),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Cs,
          children: [(0, xs.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [zs, (0, xs.jsxs)("h2", {
              id: Cs,
              className: "SmallTextBold",
              children: [(0, xs.jsx)(Es.c, {
                name: "list"
              }), ts]
            }), (0, xs.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: ks
            }), (0, xs.jsx)(Ps.e, {
              className: "MatchBoardClose",
              onClick: hs.r
            })]
          }), (0, xs.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ds
          }), qs && (0, xs.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: qs
          })]
        })
      })
    }

    function qs(ss) {
      let {
        columns: Cs,
        teamStyle: ts,
        rows: ks,
        getRowKey: Es,
        renderRow: Ps,
        className: Os
      } = ss;
      return (0, xs.jsx)("div", {
        className: os()("MatchBoardColumn", Os),
        style: ts,
        children: (0, xs.jsx)(zs.d, {
          className: os()("MatchBoardTable", {
            Team: void 0 !== ts
          }),
          columns: Cs,
          rows: ks,
          getRowKey: Es,
          renderRow: Ps
        })
      })
    }

    function fs(ss) {
      let {
        playerId: Cs,
        name: ts,
        mine: ks,
        dead: Es,
        values: Ps,
        lead: Os,
        note: zs,
        style: hs
      } = ss;
      return (0, xs.jsxs)("tr", {
        className: os()({
          Mine: ks,
          Dead: Es
        }),
        style: hs,
        children: [(0, xs.jsx)("td", {
          children: (0, xs.jsxs)("span", {
            className: "MatchBoardName",
            children: [Os, (0, xs.jsx)(ps.e, {
              playerId: Cs
            }), (0, xs.jsx)("span", {
              className: "MatchBoardNameText",
              children: ts
            }), zs && (0, xs.jsx)("small", {
              className: "MatchBoardNote",
              children: zs
            })]
          })
        }), Ps.map(((ss, Cs) => (0, xs.jsx)("td", {
          children: ss
        }, Cs)))]
      })
    }
  },
  42534: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1679),
      Ps = ts(1516);
    const Os = 19,
      zs = 2 * Math.PI * Os;

    function hs(ss) {
      let {
        secondsLeft: Cs,
        totalSeconds: ts,
        done: ks,
        className: hs
      } = ss;
      const ps = ts > 0 ? Math.min(1, Cs / ts) : 0;
      return (0, Ps.jsxs)("div", {
        className: os()("MatchCountdownRing", hs),
        children: [(0, Ps.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Ps.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Os
          }), (0, Ps.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Os,
            strokeDasharray: zs,
            strokeDashoffset: zs * (1 - (ks ? 0 : ps))
          })]
        }), (0, Ps.jsxs)("b", {
          className: "FullyFancyText",
          children: [ks && (0, Ps.jsx)(Es.c, {
            name: "check"
          }), !ks && Cs]
        })]
      })
    }
  },
  42529: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os
    });
    var ks = ts(1679),
      os = ts(42534),
      Es = ts(42467),
      Ps = ts(1516);

    function Os(ss) {
      let {
        killerId: Cs,
        eyebrow: ts,
        title: Os,
        detail: zs,
        state: hs
      } = ss;
      return (0, Ps.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Cs && (0, Ps.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Ps.jsx)(Es.e, {
            playerId: Cs
          })
        }), null === Cs && (0, Ps.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Ps.jsx)(ks.c, {
            name: "skull"
          })
        }), (0, Ps.jsxs)("div", {
          className: "MatchDeathWho",
          children: [ts && (0, Ps.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: ts
          }), (0, Ps.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Os
          }), zs && (0, Ps.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: zs
          })]
        }), (0, Ps.jsx)(os.c, {
          secondsLeft: hs.secondsLeft,
          totalSeconds: hs.totalSeconds,
          done: hs.alive || hs.secondsLeft <= 0
        })]
      })
    }
  },
  42467: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs,
      h: () => Hs,
      k: () => fs,
      m: () => Ds,
      n: () => qs,
      o: () => ps
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(2418),
      Os = ts(3733),
      zs = ts(1469),
      hs = ts(1516);

    function ps() {
      const ss = (0, Ps.g)("hiddenPlayerNames");
      return (0, ks.useCallback)((Cs => "" === Cs ? "" : (0, zs.e)(Cs, ss)), [ss])
    }

    function xs(ss) {
      var Cs;
      let {
        playerId: ts
      } = ss;
      const ks = null === (Cs = (0, Ps.g)("players").byId[ts]) || void 0 === Cs ? void 0 : Cs.cosmetics;
      return (0, hs.jsx)(Os.b, {
        cosmetics: null !== ks && void 0 !== ks ? ks : {}
      })
    }

    function Ds() {
      return (0, Ps.d)("players", (ss => ss.localId))
    }

    function qs() {
      return (0, Ps.d)("connectedGame", (ss => ss.replay))
    }

    function fs(ss) {
      let {
        icon: Cs,
        value: ts,
        label: ks,
        gold: os = !1
      } = ss;
      return (0, hs.jsxs)("div", {
        className: "MatchStat",
        children: [(0, hs.jsxs)("b", {
          className: Es()("FullyFancyText", {
            Gold: os
          }),
          children: [Cs, ts]
        }), (0, hs.jsx)("span", {
          className: "SmallTextBold",
          children: ks
        })]
      })
    }

    function Hs(ss) {
      let {
        children: Cs
      } = ss;
      return (0, hs.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Cs
      })
    }
  },
  42524: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(49),
      os = ts(3865);

    function Es(ss) {
      (0, ks.useEffect)((() => {
        if (!ss) return;
        const Cs = (0, os.I)(os.F);
        return () => {
          Cs(), (0, os.o)()
        }
      }), [ss])
    }
  },
  42517: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      d: () => Ps
    });
    var ks = ts(49);
    const os = 3e3;

    function Es(ss, Cs) {
      return ss >= Cs - os
    }

    function Ps(ss, Cs) {
      var ts;
      const os = (0, ks.useRef)(performance.now()),
        Ps = (0, ks.useRef)(Cs);
      !Cs && Ps.current && (os.current = performance.now()), Ps.current = Cs;
      const Os = (0, ks.useRef)(null);
      return ss && Es(ss.at, os.current) && (Os.current = {
        diedAt: os.current,
        wire: ss.wire
      }), (null === (ts = Os.current) || void 0 === ts ? void 0 : ts.diedAt) === os.current ? Os.current.wire : null
    }
  },
  42500: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(49),
      os = ts(36715),
      Es = ts(2083);
    const Ps = "--clientGameKillfeedOffset",
      Os = .3;

    function zs(ss, Cs) {
      (0, ks.useLayoutEffect)((() => {
        if (!ss || null === Cs) return;
        let ts = null;
        const ks = ss => {
            ts = ss, null === ss ? document.body.style.removeProperty(Ps) : document.body.style.setProperty(Ps, `${ss}px`)
          },
          zs = () => {
            var Cs;
            const Ps = document.querySelector(".InGameUi .Killfeed");
            if (!Ps) return void ks(null);
            const zs = Os * (0, Es.getRemInPx)(),
              hs = Ps.getBoundingClientRect().top - (null !== (Cs = ts) && void 0 !== Cs ? Cs : zs);
            ks(Math.max(Math.ceil(zs), Math.ceil(ss.getBoundingClientRect().bottom + os.d - hs)))
          },
          hs = new ResizeObserver(zs);
        hs.observe(ss);
        const ps = document.querySelector(`.InGameUi .${os.f}`);
        return ps && hs.observe(ps), zs(), window.addEventListener("resize", zs), () => {
          hs.disconnect(), window.removeEventListener("resize", zs), ks(null)
        }
      }), [ss, Cs])
    }
  },
  42509: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(49);

    function os(ss) {
      const [Cs, ts] = (0, ks.useReducer)((ss => ss + 1), 0);
      (0, ks.useEffect)((() => {
        const Cs = ss - performance.now();
        if (0 === ss || Cs <= 0) return;
        const ks = window.setTimeout(ts, Math.ceil(Cs));
        return () => {
          window.clearTimeout(ks)
        }
      }), [ss, Cs])
    }
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  42460: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks,
      d: () => os
    });
    const ks = "lobbyMapVote";

    function os(ss, Cs) {
      const ts = ss.reduce(((ss, Cs) => ss + Cs[5]), 0);
      return 0 === ts ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[Cs][5] / ts * 100)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);