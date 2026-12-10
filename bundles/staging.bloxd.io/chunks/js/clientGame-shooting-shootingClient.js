export const id = 31;
export const ids = [31];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  7185: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1749),
      Ks = Gs(4630),
      bs = Gs(763),
      os = Gs(4592),
      Zs = Gs(5881),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        game: ws
      } = ss;
      const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        us = (0, os.f)(ws, Gs),
        Ps = (0, Ks.h)(us),
        xs = void 0 !== Ps.blurhash;
      return (0, Us.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
          loaderType: "Secondary"
        }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
          className: ns()("SchematicImage", Zs.g, {
            SchematicImageFadeIn: Ps.fadeIn && !xs
          }),
          style: (0, Zs.e)(Ps),
          children: (0, Us.jsx)(Zs.d, {
            image: Ps
          })
        }), Ps.failed && (0, Us.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Us.jsx)(cs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37331: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Us
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1781),
      Es = Gs(1773),
      Ks = Gs(2467),
      bs = Gs(2277),
      os = Gs(1481);

    function Zs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Us(ss) {
      var ws, Gs;
      let {
        title: us,
        buttonText: Us,
        onClick: Ps,
        analyticsClick: xs,
        touchPressOn: qs,
        compact: ks = !1
      } = ss;
      return (0, os.jsxs)("div", {
        className: ns()("ShopHyperOffer", {
          Compact: ks
        }),
        "data-pad-focusable": !0,
        ...(0, cs.getAnalyticsClickAttributes)(xs),
        ...qs ? (0, Es.f)(Ps, qs) : {
          onClick: Ps
        },
        children: [(0, os.jsx)(Ks.d, {
          className: "ShopHyperOfferLogo"
        }), (0, os.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, os.jsx)(bs.b, {
            text: null !== (ws = Zs(us)) && void 0 !== ws ? ws : ""
          })
        }), !ks && void 0 !== Us && (0, os.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, os.jsx)(bs.b, {
            text: null !== (Gs = Zs(Us)) && void 0 !== Gs ? Gs : ""
          })
        })]
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  7190: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        columns: ws,
        rows: Gs,
        getRowKey: ns,
        renderRow: Ks,
        className: bs
      } = ss;
      return (0, Es.jsxs)("table", {
        className: cs()("Table", bs),
        children: [(0, Es.jsx)("thead", {
          children: (0, Es.jsx)("tr", {
            children: ws.map((ss => (0, Es.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Es.jsx)("tbody", {
          children: Gs.map(((ss, ws) => (0, Es.jsx)(us.Fragment, {
            children: Ks(ss, ws)
          }, ns(ss))))
        })]
      })
    }
  },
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
  40655: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => ns,
      k: () => cs
    });
    var us = Gs(67);

    function ns(ss) {
      return Ks(ss, bs)
    }

    function cs(ss) {
      return Ks(ss, os)
    }

    function Es(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Ks(ss, ws) {
      const [, Gs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (0 === ss) return;
        const us = window.setInterval((() => {
          const us = ws(ss);
          Gs((ws => (null === ws || void 0 === ws ? void 0 : ws.endsAt) === ss && ws.value === us ? ws : {
            endsAt: ss,
            value: us
          }))
        }), 250);
        return () => {
          window.clearInterval(us)
        }
      }), [ss, ws]), ws(ss)
    }

    function bs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function os(ss) {
      return Math.max(0, Math.ceil(bs(ss)))
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  43345: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    const us = 1e3;

    function ns(ss, ws) {
      const Gs = performance.now() + ss;
      return 0 !== ws && Math.abs(Gs - ws) < us ? ws : Gs
    }
  },
  40445: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      e: () => cs,
      f: () => Ps,
      g: () => Ks,
      k: () => bs,
      m: () => xs,
      p: () => os
    });
    var us = Gs(25),
      ns = Gs(1593);
    const cs = "clientGameKillfeedChanged";
    let Es = null;

    function Ks() {
      return (0, ns.c)() ? null : Es
    }

    function bs() {
      us.j.bo(cs)
    }

    function os(ss) {
      return Es = ss, bs(), () => {
        Es === ss && (Es = null, bs())
      }
    }
    const Zs = "clientGameHeldItemLabelChanged";
    let Us = null;

    function Ps() {
      return (0, ns.c)() ? null : Us
    }

    function xs(ss) {
      return Us = ss, us.j.bo(Zs), () => {
        Us === ss && (Us = null, us.j.bo(Zs))
      }
    }
  },
  43337: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => Es
    });
    var us = Gs(25),
      ns = Gs(1683);
    class cs {
      constructor(ss, ws) {
        this.sliceEvent = ss, this.slices = ws, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, ws) {
        this.slices[ss] = ws, us.j.bo(this.sliceEvent(ss), ws, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function Es(ss, ws) {
      return (0, ns.b)(ss.sliceEvent(ws), (() => ss.get(ws)))
    }
  },
  43806: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => aw
    });
    var us = Gs(67);
    const ns = "shootingLobby",
      cs = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Es = Gs(3925),
      Ks = Gs(43605),
      bs = Gs(43602),
      os = Gs(43321),
      Zs = Gs(1294),
      Us = Gs.n(Zs),
      Ps = Gs(1656),
      xs = Gs(40655),
      qs = Gs(1389),
      ks = Gs(43325),
      Qs = Gs(43329),
      Ms = Gs(418);
    const ls = "shootingOverlays:";

    function Cs(ss, ws) {
      var Gs;
      return "tdm" === ws && Ds(ss) ? cs[ss] : null !== (Gs = (0, Ms.yb)(ss)) && void 0 !== Gs ? Gs : "#ffffff"
    }

    function ms(ss, ws) {
      return {
        "--team": Cs(ss, ws)
      }
    }
    const gs = {
        Red: `${ls}teamRed`,
        Blue: `${ls}teamBlue`
      },
      rs = {
        diamonds: `${ls}mutation_diamonds`,
        explosives: `${ls}mutation_explosives`,
        gungame: `${ls}mutation_gungame`
      };

    function Ds(ss) {
      return Object.hasOwn(cs, ss)
    }
    const ys = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Fs(ss) {
      return ys[ss]
    }
    var zs = Gs(43337),
      Os = Gs(1481);
    const Is = ["Red", "Blue"],
      es = {
        streak: `${ls}scoreIs_streak`,
        diamonds: `${ls}scoreIs_diamonds`,
        kills: `${ls}scoreIs_kills`
      };

    function Bs(ss) {
      var ws;
      let {
        store: Gs,
        variation: us
      } = ss;
      const {
        t: ns
      } = (0, qs.B)(), cs = (0, zs.c)(Gs, "leaderboard"), Es = (0, zs.c)(Gs, "hud"), [, Ks = "lobby", , bs = "normal", , , os = "", , , Zs = null] = null !== (ws = Es.wire) && void 0 !== ws ? ws : [], Ms = (0, xs.k)("match" === Ks ? Es.endsAt : 0), Cs = (0, Qs.j)(), ms = "tdm" === us, Ds = "normal" === bs ? null : rs[bs], ys = "Blue" === os ? [...Is].reverse() : Is, Bs = ss => "tdm" !== (null === Zs || void 0 === Zs ? void 0 : Zs[0]) ? 0 : "Red" === ss ? Zs[1] : Zs[2];
      return (0, Os.jsxs)(ks.j, {
        titleId: "shootingBoardTitle",
        title: ns(ms ? `${ls}teamDeathmatch` : `${ls}freeForAll`),
        className: Us()({
          ShootingBoardFfa: !ms
        }),
        meta: (0, Os.jsxs)(Os.Fragment, {
          children: [Ds && (0, Os.jsx)("span", {
            children: ns(Ds)
          }), "match" === Ks && (0, Os.jsxs)("span", {
            children: [(0, Os.jsx)(Ps.e, {
              name: "stopwatch"
            }), " ", (0, xs.d)(Ms)]
          })]
        }),
        footer: (0, Os.jsxs)(Os.Fragment, {
          children: [(0, Os.jsx)("span", {
            children: ns(es[Fs(bs)])
          }), (0, Os.jsx)("span", {
            children: ns(`${ls}kdLegend`)
          })]
        }),
        children: [ms && ys.map((ss => (0, Os.jsx)(Hs, {
          title: ns(gs[ss]),
          team: {
            id: ss,
            score: Bs(ss),
            mine: ss === os
          },
          rows: cs.filter((ws => ws[2] === ss)),
          localId: Cs
        }, ss))), !ms && (0, Os.jsx)(Hs, {
          title: ns(`${ls}players`),
          team: null,
          rows: cs,
          localId: Cs
        })]
      })
    }

    function Hs(ss) {
      let {
        title: ws,
        team: Gs,
        rows: us,
        localId: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), Es = (0, Qs.p)(), Ks = [{
        key: "name",
        header: (0, Os.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Os.jsxs)("span", {
            children: [ws, (null === Gs || void 0 === Gs ? void 0 : Gs.mine) && (0, Os.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", cs(`${ls}you`)]
            })]
          }), Gs && (0, Os.jsx)("b", {
            children: Gs.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Os.jsx)("abbr", {
          title: cs(`${ls}kills`),
          children: cs(`${ls}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Os.jsx)("abbr", {
          title: cs(`${ls}deaths`),
          children: cs(`${ls}deathsShort`)
        })
      }, {
        key: "score",
        header: cs(`${ls}score`)
      }];
      return (0, Os.jsx)(ks.g, {
        columns: Ks,
        teamStyle: Gs ? ms(Gs.id, "tdm") : void 0,
        rows: us,
        getRowKey: ss => ss[0],
        renderRow: (ss, ws) => {
          const [us, cs, Ks, bs, os, Zs, Ps] = ss, xs = ws + 1;
          return (0, Os.jsx)(ks.c, {
            playerId: us,
            name: Es(cs),
            mine: us === ns,
            dead: !Ps,
            style: Gs ? void 0 : ms(Ks, "ffa"),
            lead: !Gs && (0, Os.jsx)("span", {
              className: Us()("ShootingBoardPlace", `Place${xs}`),
              children: xs
            }),
            values: [bs, os, Zs]
          })
        }
      })
    }
    var Ts = Gs(43345);

    function hs(ss) {
      return `shooting:${ss}`
    }
    class Ss extends zs.b {
      constructor() {
        super(hs, {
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
      Wo(ss, ws) {
        switch (ss) {
          case "shootingHud":
            return this.receiveHud(ws), !0;
          case ns: {
            const ss = ws;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, Ts.c)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ss = ws;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", ws), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(ws)]), !0;
          case "shootingEvent":
            return this.receiveEvent(ws), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var ws;
        const Gs = this.get("hud"),
          us = (null === (ws = Gs.wire) || void 0 === ws ? void 0 : ws[1]) === ss[1];
        Gs.wire && !us && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ss,
          endsAt: (0, Ts.c)(ss[4], us ? Gs.endsAt : 0),
          spawnProtectionEndsAt: 0 === ss[13] ? 0 : (0, Ts.c)(ss[13], Gs.spawnProtectionEndsAt)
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
    var ts = Gs(43354),
      Rs = Gs(43357),
      Ws = Gs(43359);

    function Vs(ss) {
      var ws;
      let {
        store: Gs,
        votes: us,
        variation: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), Es = (0, zs.c)(Gs, "lobby");
      if ("lobby" !== Es.wire[0]) return null;
      const Ks = Es.wire;
      return (0, Os.jsx)(ts.e, {
        status: (0, Os.jsx)(Ls, {
          wire: Ks,
          startsAt: Es.startsAt,
          variation: ns
        }),
        cards: Ks[9].length > 0 && (0, Os.jsx)(Ws.d, {
          maps: Ks[9],
          myVoteWeight: null !== (ws = Ks[10]) && void 0 !== ws ? ws : 1,
          mapAdd: Ks[11],
          votes: us,
          imageDir: "shooting",
          mutationLabel: ss => "normal" === ss ? null : cs(rs[ss])
        })
      })
    }
    const Ls = (0, us.memo)((function(ss) {
      let {
        wire: ws,
        startsAt: Gs,
        variation: us
      } = ss;
      const {
        t: ns
      } = (0, qs.B)(), [, cs, , Es, Ks, bs, os, Zs, Us] = ws;
      return (0, Os.jsxs)(Rs.j, {
        waiting: "waiting" === cs,
        startsAt: Gs,
        children: ["tdm" === us && (0, Os.jsxs)(Os.Fragment, {
          children: [(0, Os.jsx)(Rs.c, {
            label: ns(gs.Blue),
            count: os,
            cap: Zs,
            mine: "Blue" === Us,
            style: ms("Blue", "tdm")
          }), (0, Os.jsx)(Rs.n, {
            onPad: "" !== Us
          }), (0, Os.jsx)(Rs.c, {
            label: ns(gs.Red),
            count: bs,
            cap: Zs,
            mine: "Red" === Us,
            style: ms("Red", "tdm")
          })]
        }), "ffa" === us && (0, Os.jsx)(Rs.g, {
          count: Es,
          max: Ks
        })]
      })
    }));
    var ps = Gs(22),
      vs = Gs(1730),
      Ys = Gs(40445),
      as = Gs(37527),
      fs = Gs(2437),
      Ns = Gs(43361);
    const Xs = (0, us.memo)((function(ss) {
      let {
        wire: ws,
        endsAt: Gs,
        leaderboard: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), {
        isTouchScreen: Es
      } = (0, ps.t)(["isTouchScreen"]), [Ks, bs] = (0, us.useState)(null), [os, Zs] = (0, us.useState)(null), {
        top: Us
      } = (0, as.q)(os, Ks, Es);
      (0, Ns.e)(Ks, Us);
      const [, , Ps, xs, , ks, Qs, Ms, ls, Cs, ms] = ws, gs = ks > 0 ? cs("cubeWarfareHud:firstTo", {
        target: ks
      }) : cs("cubeWarfareHud:timeLeft");
      return (0, Os.jsxs)("div", {
        ref: bs,
        className: "CubeWarfareScoreBarContainer",
        style: null === Us ? void 0 : {
          top: Us
        },
        children: [(0, Os.jsxs)("div", {
          ref: Zs,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Cs[0] && (0, Os.jsx)(ds, {
            myTeam: Qs,
            redScore: Cs[1],
            blueScore: Cs[2],
            leaderboard: ns,
            target: "diamonds" === xs ? ks : 0,
            clock: (0, Os.jsx)(As, {
              endsAt: Gs,
              label: gs
            })
          }), "ffa" === Cs[0] && (0, Os.jsx)(is, {
            myTeam: Qs,
            myScore: ls,
            myRank: Cs[1],
            playerCount: Cs[2],
            leader: Cs[3],
            second: Cs[4],
            spectating: Ms,
            target: ks,
            clock: (0, Os.jsx)(As, {
              endsAt: Gs,
              label: gs
            })
          })]
        }), null !== ms && (0, Os.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Os.jsx)("span", {
            children: cs("cubeWarfareHud:gungameKills", {
              kills: ms[0],
              target: ks
            })
          }), "" !== ms[2] && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Os.jsx)("span", {
              children: cs("cubeWarfareHud:nextWeapon")
            }), (0, Os.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Os.jsx)(fs.e, {
                itemName: ms[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === ms && "diamonds" === xs && (0, Os.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Os.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Os.jsx)(fs.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Os.jsx)("span", {
            children: cs("cubeWarfareHud:collectDiamonds")
          })]
        }), null === ms && "diamonds" !== xs && "tdm" === Ps && !Ms && (0, Os.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Os.jsx)("span", {
            children: cs("cubeWarfareHud:yourScore")
          }), (0, Os.jsx)("b", {
            children: ls
          })]
        })]
      })
    }));

    function As(ss) {
      let {
        endsAt: ws,
        label: Gs
      } = ss;
      const us = (0, xs.k)(ws);
      return (0, Os.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Os.jsx)("div", {
          className: Us()("CubeWarfareClockTime", {
            Urgent: us < 60
          }),
          children: (0, xs.d)(us)
        }), (0, Os.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Gs
        })]
      })
    }

    function ds(ss) {
      const {
        t: ws
      } = (0, qs.B)(), Gs = ws => ss.leaderboard.filter((ss => ss[2] === ws)), us = {
        team: "Red",
        name: ws(gs.Red),
        score: ss.redScore,
        members: Gs("Red")
      }, ns = {
        team: "Blue",
        name: ws(gs.Blue),
        score: ss.blueScore,
        members: Gs("Blue")
      }, [cs, Es] = "Blue" === ss.myTeam ? [ns, us] : [us, ns], Ks = (Gs, us) => (0, Os.jsxs)("div", {
        className: Us()("CubeWarfareSide", us, `Team-${Gs.team}`, {
          Mine: Gs.team === ss.myTeam
        }),
        style: ms(Gs.team, "tdm"),
        children: [Gs.team === ss.myTeam && (0, Os.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: ws("shootingOverlays:you")
        }), (0, Os.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Gs.members.map((ss => {
            let [ws, , , , , , Gs] = ss;
            return (0, Os.jsx)("span", {
              className: Us()("CubeWarfareHead", {
                Dead: !Gs
              }),
              children: (0, Os.jsx)(Qs.c, {
                playerId: ws
              })
            }, ws)
          }))
        }), (0, Os.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Os.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Os.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Gs.name
            })
          }), (0, Os.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Gs.score
          })]
        }), (0, Os.jsx)(sw, {
          score: Gs.score,
          target: ss.target
        })]
      });
      return (0, Os.jsxs)(Os.Fragment, {
        children: [Ks(cs, "Left"), ss.clock, Ks(Es, "Right")]
      })
    }

    function is(ss) {
      var ws;
      const {
        t: Gs
      } = (0, qs.B)(), us = (0, Qs.p)(), ns = null !== (ws = ss.second) && void 0 !== ws ? ws : ss.spectating || ss.playerCount > 1 ? ss.leader : null;
      return (0, Os.jsxs)(Os.Fragment, {
        children: [!ss.spectating && (0, Os.jsxs)("div", {
          className: Us()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Ms.yb)(ss.myTeam)
          },
          children: [(0, Os.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Gs("shootingOverlays:you")
          }), (0, Os.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Os.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Os.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Gs("cubeWarfareHud:rank", {
                  rank: ss.myRank
                })
              })
            }), (0, Os.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ss.myScore
            })]
          }), (0, Os.jsx)(sw, {
            score: ss.myScore,
            target: ss.target
          })]
        }), ss.clock, null !== ns && (0, Os.jsxs)("div", {
          className: Us()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Os.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Os.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Os.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ss.second ? Gs("cubeWarfareHud:second") : Gs("cubeWarfareHud:leader")
              }), (0, Os.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: us(ns[1])
              })]
            }), (0, Os.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ns[2]
            })]
          }), (0, Os.jsx)(sw, {
            score: ns[2],
            target: ss.target
          })]
        })]
      })
    }

    function sw(ss) {
      let {
        score: ws,
        target: Gs
      } = ss;
      return (0, Os.jsx)("div", {
        className: Us()("CubeWarfareStrip", {
          Progress: Gs > 0
        }),
        children: Gs > 0 && (0, Os.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,ws/Gs)})`
          }
        })
      })
    }
    var ww = Gs(40631);
    const Gw = (0, us.memo)((function(ss) {
      let {
        wire: ws
      } = ss;
      const {
        isTouchScreen: Gs
      } = (0, ps.t)(["isTouchScreen"]);
      return Gs ? (0, Os.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Os.jsx)(uw, {
          wire: ws,
          touch: !0
        })
      }) : (0, Os.jsx)(ww.h, {
        placement: "bottomLeft",
        children: (0, Os.jsx)(uw, {
          wire: ws
        })
      })
    }));

    function uw(ss) {
      let {
        wire: ws,
        touch: Gs = !1
      } = ss;
      const {
        t: us
      } = (0, qs.B)(), ns = ws[11], cs = ws[12], Es = cs.findIndex((ss => {
        let [, ws] = ss;
        return ns < ws
      }));
      return (0, Os.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Os.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Os.jsx)(Ps.e, {
            name: "crosshairs"
          }), ns]
        }), cs.map(((ss, ws) => {
          let [Ks, bs, os, Zs, xs] = ss;
          const qs = ns >= bs,
            ks = 0 === ws ? 0 : cs[ws - 1][1],
            Qs = qs ? 1 : ws === Es ? Math.max(0, (ns - ks) / (bs - ks)) : 0;
          return (0, Os.jsxs)("div", {
            className: Us()("CubeWarfarePerk", {
              Active: xs,
              Reached: qs,
              Next: ws === Es
            }),
            children: [(0, Os.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!qs && (0, Os.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Qs})`
                }
              }), (0, Os.jsx)(Ps.e, {
                name: Zs || "lock"
              })]
            }), (0, Os.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Os.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: os || us("cubeWarfareHud:tier", {
                  tier: Ks
                })
              }), (0, Os.jsxs)("small", {
                children: [qs && us(xs ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !qs && !Gs && us("cubeWarfareHud:toGo", {
                  count: bs - ns
                }), !qs && Gs && (0, Os.jsxs)(Os.Fragment, {
                  children: [(0, Os.jsx)(Ps.e, {
                    name: "crosshairs"
                  }), " ", bs]
                })]
              })]
            })]
          }, Ks)
        }))]
      })
    }
    var nw = Gs(43371);
    const Ew = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Jw(ss) {
      let {
        store: ws
      } = ss;
      const Gs = ow((0, zs.c)(ws, "kill"), 2500),
        us = (0, Qs.p)();
      return Gs ? (0, Os.jsx)(jw, {
        victimName: us(Gs.wire[2]),
        headshot: Gs.wire[4],
        killsThisLife: Gs.wire[5],
        gold: Gs.wire[6]
      }, Gs.seq) : null
    }

    function Kw(ss) {
      let {
        store: ws
      } = ss;
      const Gs = ow((0, zs.c)(ws, "tier"), 3500);
      return Gs ? (0, Os.jsx)(bw, {
        tier: Gs.wire[1],
        perk: Gs.wire[2],
        icon: Gs.wire[3]
      }, Gs.seq) : null
    }

    function jw(ss) {
      let {
        victimName: ws,
        headshot: Gs,
        killsThisLife: us,
        gold: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), Es = Ew[Math.min(us, Ew.length - 1)];
      return (0, Os.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Es && (0, Os.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: cs(Es)
        }), (0, Os.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Os.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: cs("cubeWarfareHud:eliminated")
          }), (0, Os.jsx)("span", {
            className: "CubeWarfareKillName",
            children: ws
          })]
        }), (0, Os.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [ns > 0 && (0, Os.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${ns}`, (0, Os.jsx)(Ps.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Gs && (0, Os.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Os.jsx)(Ps.e, {
              name: "crosshairs"
            }), cs("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function bw(ss) {
      let {
        tier: ws,
        perk: Gs,
        icon: us
      } = ss;
      const {
        t: ns
      } = (0, qs.B)();
      return (0, Os.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Os.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Os.jsx)(Ps.e, {
            name: us || "crosshairs"
          })
        }), (0, Os.jsxs)("div", {
          children: [(0, Os.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: ns("cubeWarfareHud:tierReached", {
              tier: ws
            })
          }), (0, Os.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Gs ? ns("cubeWarfareHud:perkActive", {
              perk: Gs
            }) : ns("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function ow(ss, ws) {
      return (0, nw.d)(ss ? ss.at + ws : 0), ss && performance.now() - ss.at < ws ? ss : null
    }
    var Zw = Gs(3882);

    function Uw() {
      var ss, ws;
      const Gs = null === (ss = (0, Zw.i)("currencyAmounts")) || void 0 === ss || null === (ws = ss.gold) || void 0 === ws ? void 0 : ws.amount,
        [ns, cs] = (0, us.useState)(0),
        Es = (0, us.useRef)(Gs);
      return (0, us.useEffect)((() => {
        void 0 !== Gs && void 0 !== Es.current && Gs > Es.current && cs((ss => ss + 1)), Es.current = Gs
      }), [Gs]), void 0 === Gs ? null : (0, Os.jsx)(ww.h, {
        placement: "statBars",
        children: (0, Os.jsxs)("div", {
          className: Us()("CubeWarfareWallet SmallTextBold", {
            Bump: ns > 0
          }),
          children: [(0, Os.jsx)(Ps.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Gs]
        }, ns)
      })
    }

    function Pw(ss) {
      let {
        endsAt: ws
      } = ss;
      return 0 === ws ? null : (0, Os.jsx)(qw, {
        endsAt: ws
      }, ws)
    }

    function xw(ss) {
      let {
        endsAt: ws
      } = ss;
      return (0, nw.d)(ws), ws <= performance.now() ? null : (0, Os.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function qw(ss) {
      let {
        endsAt: ws
      } = ss;
      const {
        t: Gs
      } = (0, qs.B)(), [ns] = (0, us.useState)((() => Math.max(0, ws - performance.now())));
      return (0, nw.d)(ws), ws <= performance.now() ? null : (0, Os.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Os.jsx)(Ps.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Os.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Gs("cubeWarfareHud:spawnProtected"), (0, Os.jsx)("small", {
            children: Gs("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Os.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${ns}ms`
          }
        })]
      })
    }
    var kw = Gs(43364),
      Qw = Gs(2280);
    const Mw = ss => {
      var ws;
      const Gs = null === (ws = ss.attributes.customAttributes) || void 0 === ws ? void 0 : ws.shotsLeft;
      return "number" === typeof Gs && ss.clipSize ? (0, Os.jsx)(lw, {
        item: ss,
        shotsLeft: Gs,
        clipSize: ss.clipSize
      }) : null
    };

    function lw(ss) {
      let {
        item: ws,
        shotsLeft: Gs,
        clipSize: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), Es = function(ss, ws, Gs) {
        const [ns, cs] = (0, us.useState)(null), Es = (0, us.useRef)(ss), Ks = (0, us.useRef)(0);
        return (0, vs.i)("middleScreenBarInitiate", (ss => {
          let {
            duration: Gs
          } = ss;
          Gs >= 400 && Es.current < ws && cs({
            key: ++Ks.current,
            ms: Gs
          })
        })), (0, vs.i)("middleScreenBarRemove", (() => {
          cs(null)
        })), (0, us.useEffect)((() => {
          const ws = ss > Es.current;
          Es.current = ss, ws && cs(null)
        }), [ss]), (0, us.useEffect)((() => {
          cs(null)
        }), [Gs]), (0, us.useEffect)((() => {
          if (!ns) return;
          const ss = window.setTimeout((() => {
            cs(null)
          }), ns.ms);
          return () => {
            window.clearTimeout(ss)
          }
        }), [ns]), ns
      }(Gs, ns, ws.instance), Ks = Gs <= Math.ceil(.25 * ns);
      return (0, Os.jsx)(ww.h, {
        placement: "statBars",
        children: (0, Os.jsxs)("div", {
          className: Us()("CubeWarfareAmmo", {
            Low: Ks,
            Reloading: null !== Es
          }),
          children: [null === Es && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Gs
            }), (0, Os.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${ns}`
            })]
          }), null !== Es && (0, Os.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [cs("cubeWarfareHud:reloading"), (0, Os.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Es.ms}ms`
              }
            }, Es.key)]
          }), (0, Os.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Os.jsx)(fs.e, {
              itemName: ws.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Ks && null === Es && (0, Os.jsx)(Qw.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function Cw(ss) {
      let {
        store: ws
      } = ss;
      const Gs = (0, zs.c)(ws, "hud"),
        ns = (0, zs.c)(ws, "leaderboard"),
        cs = (0, Qs.n)();
      ! function(ss) {
        (0, us.useEffect)((() => {
          const ws = (0, Ys.p)({
              headshot: (ws, Gs) => {
                var us;
                const ns = performance.now(),
                  cs = ss.get("killfeed").findLast((ss => {
                    let {
                      at: us,
                      wire: cs
                    } = ss;
                    return cs[0] === ws && cs[1] === Gs && ns - us < 3e3
                  }));
                return null !== (us = null === cs || void 0 === cs ? void 0 : cs.wire[3]) && void 0 !== us && us
              },
              streakLabel: ss => `\xd7${ss}`
            }),
            Gs = (0, Ys.m)(Mw);
          return () => {
            ws(), Gs()
          }
        }), [ss])
      }(ws);
      const Es = Gs.wire;
      if (!Es || "match" !== Es[1] || cs) return null;
      const Ks = !Es[7];
      return (0, Os.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Os.jsx)(Xs, {
          wire: Es,
          endsAt: Gs.endsAt,
          leaderboard: ns
        }), Ks && (0, Os.jsxs)(Os.Fragment, {
          children: [(0, Os.jsx)(Gw, {
            wire: Es
          }), (0, Os.jsx)(mw, {
            store: ws,
            protectionEndsAt: Gs.spawnProtectionEndsAt
          }), (0, Os.jsx)(Uw, {}), (0, Os.jsx)(xw, {
            endsAt: Gs.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function mw(ss) {
      let {
        store: ws,
        protectionEndsAt: Gs
      } = ss;
      const {
        isTouchScreen: us
      } = (0, ps.t)(["isTouchScreen"]), ns = (0, vs.k)("aimingOverlay", "none"), cs = (0, Os.jsx)(Pw, {
        endsAt: Gs
      }), Es = (0, Os.jsx)(Kw, {
        store: ws
      }), Ks = (0, Os.jsx)(Jw, {
        store: ws
      });
      if (!us) return (0, Os.jsxs)(kw.d, {
        place: "OverHotbar",
        children: [cs, Es, Ks]
      });
      const bs = "sniper" === ns;
      return (0, Os.jsxs)(Os.Fragment, {
        children: [(0, Os.jsxs)(kw.d, {
          place: "AboveCrosshair",
          hidden: bs,
          children: [cs, Ks]
        }), (0, Os.jsx)(kw.d, {
          place: "BelowCrosshair",
          hidden: bs,
          children: Es
        })]
      })
    }
    var gw = Gs(43386),
      rw = Gs(405),
      Dw = Gs(1733),
      yw = Gs(43393),
      Fw = Gs(43377);

    function zw(ss) {
      var ws;
      let {
        store: Gs,
        variation: us,
        state: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), Es = (0, zs.c)(Gs, "death"), Ks = (0, zs.c)(Gs, "leaderboard"), bs = (0, Qs.p)(), os = (0, Fw.e)(Es, ns.alive), [, Zs, Us, xs, ks, Ms, ms, gs, rs] = null !== os && void 0 !== os ? os : [], Ds = "player" === Zs && "" !== Us, ys = null === (ws = Ks.find((ss => ss[0] === Us))) || void 0 === ws ? void 0 : ws[2];
      return (0, Os.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Ds && ys ? Cs(ys, us) : void 0
        },
        children: [(0, Os.jsx)(yw.c, {
          killerId: Ds && null !== Us && void 0 !== Us ? Us : null,
          eyebrow: Ds && cs(`${ls}killedBy`),
          title: Ds ? bs(null !== xs && void 0 !== xs ? xs : "") : cs(Ow(Zs)),
          detail: ks && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Os.jsx)(fs.e, {
                itemName: ks,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Os.jsx)("span", {
              children: ks
            }), Ms && (0, Os.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Os.jsx)(Ps.e, {
                name: "crosshairs"
              }), " ", cs(`${ls}headshot`)]
            })]
          }),
          state: ns
        }), os && (0, Os.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Os.jsx)(Qs.i, {
            value: String(ms),
            label: cs(`${ls}killsThisLife`)
          }), (0, Os.jsx)(Qs.i, {
            icon: (0, Os.jsx)(Ps.e, {
              name: "crosshairs"
            }),
            value: String(gs),
            label: cs(`${ls}streakPoints`)
          }), (0, Os.jsx)(Qs.i, {
            icon: (0, Os.jsx)(Ps.e, {
              name: "coins"
            }),
            value: `+${rs}`,
            label: cs(`${ls}goldEarned`),
            gold: !0
          })]
        }), (0, Os.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Os.jsx)(Dw.h, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              ps.e.set({
                openEverythingMenuName: rw.u.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Os.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [cs(`${ls}changeLoadout`), (0, Os.jsx)(Qw.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Os.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: ns.status
          })]
        })]
      })
    }

    function Ow(ss) {
      switch (ss) {
        case "self":
          return `${ls}diedSelf`;
        case "void":
          return `${ls}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Iw = Gs(2365);
    const ew = [1, 0, 2],
      Bw = [`${ls}place1`, `${ls}place2`, `${ls}place3`],
      Hw = [`${ls}place1Short`, `${ls}place2Short`, `${ls}place3Short`],
      Tw = {
        streak: `${ls}reasonTimeUp_streak`,
        diamonds: `${ls}reasonTimeUp_diamonds`,
        kills: `${ls}reasonTimeUp_kills`
      },
      hw = {
        streak: null,
        diamonds: `${ls}reasonTarget_diamonds`,
        kills: `${ls}reasonTarget_kills`
      };

    function Sw(ss) {
      let {
        store: ws
      } = ss;
      const Gs = (0, zs.c)(ws, "roundEnd"),
        us = (0, zs.c)(ws, "hud").wire,
        ns = (0, Iw.f)("localPlayerAlive"),
        cs = (0, xs.k)(Gs.lobbyAt),
        Es = (0, Qs.n)();
      return "roundEnd" !== Gs.wire[0] || !us || !ns || cs <= 0 || Es ? null : (0, Os.jsx)(tw, {
        wire: Gs.wire,
        hud: us,
        lobbyAt: Gs.lobbyAt,
        secondsLeft: cs
      }, Gs.lobbyAt)
    }
    const tw = (0, us.memo)((function(ss) {
      let {
        wire: ws,
        hud: Gs,
        lobbyAt: ns,
        secondsLeft: cs
      } = ss;
      const {
        t: Es
      } = (0, qs.B)(), [Ks] = (0, us.useState)((() => Math.max(0, ns - performance.now()))), bs = (0, Qs.p)(), [, os, Zs, xs, , ks, Ms, Cs, rs, Ds, , ys, zs, Is, es, Bs, Hs, Ts] = ws, [, , hs, Ss, , ts, Rs, Ws] = Gs, Vs = "tdm" === hs, Ls = ss => ss === Rs ? Es(`${ls}teamYours`, {
        team: Es(gs[ss])
      }) : Es(gs[ss]);
      return (0, Os.jsxs)("div", {
        className: Us()("ShootingResults", "win" === os ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Ts}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Ts-Ks)}ms`
        },
        children: [(0, Os.jsx)(Qs.g, {
          children: Rw(Es, ws, Vs, Ws, bs)
        }), (0, Os.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [Vs && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Ls("Red")
            }), (0, Os.jsx)("b", {
              style: ms("Red", "tdm"),
              children: Cs
            }), (0, Os.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Os.jsx)("b", {
              style: ms("Blue", "tdm"),
              children: rs
            }), (0, Os.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Ls("Blue")
            })]
          }), !Vs && ("win" === os || "" !== ks) && (0, Os.jsxs)(Os.Fragment, {
            children: [(0, Os.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === os ? Es(`${ls}youWonWith`) : Es(`${ls}playerWonWith`, {
                name: bs(ks)
              })
            }), (0, Os.jsx)("b", {
              style: ms(xs, "ffa"),
              children: Ds
            })]
          })]
        }), (0, Os.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Ww(Es, Ms, Vs, Fs(Ss), ts)
        }), ys.length > 0 && (0, Os.jsx)("div", {
          className: "ShootingResultsPodium",
          children: ew.filter((ss => ss < ys.length)).map((ss => (0, Os.jsx)(Vw, {
            entry: ys[ss],
            place: ss,
            mvp: ys[ss][0] === zs,
            tdm: Vs
          }, ss)))
        }), !Ws && (0, Os.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Os.jsx)(Qs.i, {
            value: String(Is),
            label: Es(`${ls}kills`)
          }), (0, Os.jsx)(Qs.i, {
            value: String(es),
            label: Es(`${ls}deaths`)
          }), (0, Os.jsx)(Qs.i, {
            icon: (0, Os.jsx)(Ps.e, {
              name: "crosshairs"
            }),
            value: String(Bs),
            label: Es(`${ls}bestStreak`)
          }), (0, Os.jsx)(Qs.i, {
            icon: (0, Os.jsx)(Ps.e, {
              name: "coins"
            }),
            value: `+${Hs}`,
            label: Es(`${ls}goldEarned`),
            gold: !0
          })]
        }), (0, Os.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Os.jsx)("span", {
            children: Es(`${ls}backToLobby`, {
              seconds: String(cs)
            })
          }), (0, Os.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Os.jsx)("i", {})
          })]
        })]
      })
    }));

    function Rw(ss, ws, Gs, us, ns) {
      const [, cs, Es, Ks, , bs] = ws;
      return us && Gs ? ss(`${ls}teamWins`, {
        team: Ds(Ks) ? ss(gs[Ks]) : Ks
      }) : us ? "" === bs ? ss(`${ls}matchOver`) : ss(`${ls}playerWins`, {
        name: ns(bs)
      }) : "win" === cs ? ss(`${ls}victory`) : Gs || 0 === Es ? ss(`${ls}defeat`) : Es <= Bw.length ? ss(Bw[Es - 1]) : ss(`${ls}placeNth`, {
        place: String(Es)
      })
    }

    function Ww(ss, ws, Gs, us, ns) {
      switch (ws) {
        case "timeUp":
          return ss(Tw[us]);
        case "target": {
          const ws = hw[us];
          return ws && ns > 0 ? ss(ws, {
            target: String(ns)
          }) : ss(`${ls}reasonTarget`)
        }
        case "lastTeam":
          return ss(Gs ? `${ls}reasonLastTeam` : `${ls}reasonLastPlayer`)
      }
    }

    function Vw(ss) {
      let {
        entry: ws,
        place: Gs,
        mvp: us,
        tdm: ns
      } = ss;
      const {
        t: cs
      } = (0, qs.B)(), Es = (0, Qs.p)(), [Ks, bs, os, Zs, xs] = ws, ks = (0, Qs.j)();
      return (0, Os.jsxs)("div", {
        className: Us()("ShootingPodiumCard", `Place${Gs+1}`, {
          Mvp: us,
          Mine: Ks === ks,
          Team: ns
        }),
        style: ns ? ms(os, "tdm") : void 0,
        children: [us && (0, Os.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Os.jsx)(Ps.e, {
            name: "crown"
          })
        }), (0, Os.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Os.jsx)(Qs.c, {
            playerId: Ks
          })
        }), (0, Os.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [cs(Hw[Gs]), us && ` \xb7 ${cs(`${ls}mvp`)}`]
        }), (0, Os.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Es(bs)
        }), (0, Os.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: cs(`${ls}podiumStats`, {
            kills: String(Zs),
            score: String(xs)
          })
        })]
      })
    }

    function Lw(ss) {
      var ws, Gs;
      let {
        store: ns,
        variation: cs
      } = ss;
      const Ks = "lobby" !== (null !== (ws = null === (Gs = (0, zs.c)(ns, "hud").wire) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ws ? ws : "lobby");
      return (0, gw.c)(Ks), (0, us.useEffect)((() => (0, Es.V)((ss => (0, Os.jsx)(zw, {
        store: ns,
        variation: cs,
        state: ss
      })))), [ns, cs]), (0, Os.jsx)(Sw, {
        store: ns
      })
    }

    function pw(ss) {
      return (0, Os.jsxs)(Os.Fragment, {
        children: [(0, Os.jsx)(Cw, {
          ...ss
        }), (0, Os.jsx)(Lw, {
          ...ss
        }), (0, Os.jsx)(Vs, {
          ...ss
        })]
      })
    }
    const vw = "CubeWarfareUi",
      Yw = "CubeWarfareFfa",
      aw = function(ss, ws, Gs, cs) {
        let {
          localPlayerId: Zs
        } = cs;
        const Us = new Ss,
          Ps = "tdm" === Gs ? "tdm" : "ffa";
        let xs = null,
          qs = null,
          ks = null;
        return {
          onCreate: ss => {
            document.body.classList.add(vw), document.body.classList.toggle(Yw, "ffa" === Ps), qs = new bs.d(ss, Zs), ks = (0, os.e)(ss), xs = (0, Es.Z)((0, us.createElement)(us.Fragment, null, (0, us.createElement)(Ks.e, {
              controller: qs
            }), (0, us.createElement)(pw, {
              store: Us,
              votes: ks,
              variation: Ps
            })), {
              content: (0, us.createElement)(Bs, {
                store: Us,
                variation: Ps
              })
            })
          },
          onClose: () => {
            var ss, ws, Gs;
            document.body.classList.remove(vw, Yw), null === (ss = xs) || void 0 === ss || ss(), xs = null, null === (ws = qs) || void 0 === ws || ws.dispose(), qs = null, null === (Gs = ks) || void 0 === Gs || Gs.dispose(), ks = null
          },
          onAfterRender: (ss, ws) => {
            var Gs;
            null === (Gs = qs) || void 0 === Gs || Gs.frame(ws.cameraHeading)
          },
          onReceivedMessageFromServer: (ss, ws) => {
            if (Us.Wo(ss, ws), ss === ns) {
              var Gs;
              const ss = Us.get("lobby").wire;
              null === (Gs = ks) || void 0 === Gs || Gs.onCards("lobby" === ss[0] ? ss[9] : [])
            }
          }
        }
      }
  },
  43364: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(40631),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        place: ws,
        hidden: Gs = !1,
        children: us
      } = ss;
      return "OverHotbar" !== ws ? (0, Es.jsx)("div", {
        className: ns()("ClientGameCentreSlot", ws, {
          Hidden: Gs
        }),
        children: us
      }) : (0, Es.jsx)(cs.h, {
        children: (0, Es.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Es.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: us
          })
        })
      })
    }
  },
  43605: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(67),
      ns = Gs(1481);
    const cs = (0, us.memo)((function(ss) {
      let {
        controller: ws
      } = ss;
      return (0, ns.jsxs)("div", {
        className: "DamageFeedback",
        ref: ws.bindElement,
        children: [(0, ns.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ns.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ns.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43602: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs
    });
    var us = Gs(3897),
      ns = Gs(25);
    const cs = "DamageFeedbackArcsShown",
      Es = .45,
      Ks = .2;
    class bs {
      constructor(ss, ws) {
        let {
          arcs: Gs = !0,
          edgeGlow: us = !0,
          lowHealthShade: cs = !0,
          enabled: Es = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = ws, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.mG = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ss => {
          var ws, Gs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== ws ? ws : null, this.arcLayer = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== Gs ? Gs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Gs,
          edgeGlow: us,
          lowHealthShade: cs
        }, this.enabled = Es, this.token = ns.j.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: ws,
            lG: Gs
          } = ss;
          this.onHurt(ws, Gs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      Rm(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const ws of this.arcs) this.drawArcAngle(ws)
      }
      dispose() {
        ns.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(cs)
      }
      showCustomDamage() {
        document.body.classList.toggle(cs, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ss;
        const ws = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Gs = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.watchingId) && void 0 !== ss ? ss : null;
        Gs !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Gs);
        const ns = (0, us.f)(ws, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          cs = (0, us.f)(ws, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Es = (0, us.f)(ws, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(ns, this.readHealth) && Object.is(cs, this.readShield) && Object.is(Es, this.readMaxHealth)) return;
        if (this.readHealth = ns, this.readShield = cs, this.readMaxHealth = Es, null === ns || void 0 === ns || !Es) return this.lastHealthPool = null, this.maxHealth = null, this.mG = 1, this.dead = !1, void this.drawLow();
        const Ks = ns + (null !== cs && void 0 !== cs ? cs : 0);
        if (null !== this.lastHealthPool && Ks < this.lastHealthPool) {
          const ss = performance.now(),
            ws = (this.lastHealthPool - Ks) / Es;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ws,
            at: this.lastDrop.at
          } : {
            frac: ws,
            at: ss
          }
        }
        this.dead = ns <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ks, this.maxHealth = Es, this.mG = ns > 0 ? ns / Es : 1, this.drawLow()
      }
      onHurt(ss, ws) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Gs = Math.min(1, this.takeDamageFrac(ws) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, Gs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * Gs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ws
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ws
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = Zs((Es - this.mG) / .25),
          ws = Zs((Ks - this.mG) / .15000000000000002),
          Gs = this.mG < Es;
        this.lowLayer.classList.toggle("Active", Gs), this.lowLayer.classList.toggle("Critical", this.mG < Ks), this.lowLayer.style.opacity = String(Gs ? .55 + .3 * ss + .15 * ws : 0)
      }
      showArc(ss, ws) {
        var Gs, us;
        if (!this.arcLayer) return;
        let ns = this.arcs.find((ws => os(ws.direction, ss) < .6));
        if (!ns) {
          const ws = document.createElement("div");
          ws.className = "DamageFeedbackArc", ws.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ws), ns = {
            element: ws,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ns)
        }
        ns.direction = ss, this.drawArcAngle(ns);
        const cs = ns.fade ? Number(getComputedStyle(ns.element).opacity) : 0;
        null === (Gs = ns.fade) || void 0 === Gs || Gs.cancel(), null === (us = ns.pop) || void 0 === us || us.cancel(), ns.element.style.opacity = "1";
        const Es = ns.element.animate([{
          opacity: cs
        }, {
          opacity: 1
        }], 144);
        ns.fade = Es, ns.pop = ns.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ws
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ks = ns;
        Es.onfinish = () => {
          if (Ks.fade !== Es) return;
          const ss = Ks.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = Es.startTime, Ks.fade = ss, ss.onfinish = () => {
            Ks.fade === ss && (Ks.element.remove(), Us(this.arcs, Ks))
          }
        }
      }
      drawArcAngle(ss) {
        const ws = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(ws - ss.drawnAngle) > .005) && (ss.drawnAngle = ws, ss.element.style.rotate = `${ws}rad`)
      }
      flashEdge(ss, ws) {
        var Gs, us, ns;
        if (!this.root) return;
        let cs = this.flashes.find((ws => null === ws.angle || null === ss ? ws.angle === ss : os(ws.angle, ss) < .5));
        if (!cs) {
          const ws = document.createElement("div");
          ws.className = "DamageFeedbackFlash";
          const Gs = ws.appendChild(document.createElement("div"));
          Gs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ws, this.arcLayer), cs = {
            element: ws,
            glow: Gs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(cs)
        }
        const Es = null === (Gs = cs.animation) || void 0 === Gs || null === (us = Gs.effect) || void 0 === us ? void 0 : us.getComputedTiming().progress,
          Ks = null === Es || void 0 === Es ? 0 : cs.level * (1 - Es);
        cs.level = Math.min(1, Math.max(ws, Ks + .6 * ws)), cs.angle = ss;
        const {
          x: bs,
          y: Zs,
          rx: Ps,
          ry: xs
        } = function(ss, ws) {
          const Gs = window.innerWidth,
            us = window.innerHeight;
          if (null === ss) return {
            x: Gs / 2,
            y: us / 2,
            rx: 0,
            ry: 0
          };
          const ns = Math.sin(ss),
            cs = -Math.cos(ss),
            Es = Gs / 2 / Math.max(1e-6, Math.abs(ns)),
            Ks = us / 2 / Math.max(1e-6, Math.abs(cs)),
            bs = Math.min(Es, Ks),
            os = Math.round(Gs / 2 + ns * bs),
            Zs = Math.round(us / 2 + cs * bs),
            Us = us / 100 * (.85 + .25 * ws),
            Ps = Es <= Ks,
            xs = Math.round((Ps ? 30 : 74) * Us),
            qs = Math.round((Ps ? 58 : 26) * Us);
          return {
            x: os,
            y: Zs,
            rx: xs,
            ry: qs
          }
        }(ss, cs.level), {
          style: qs
        } = cs.glow;
        cs.glow.classList.toggle("Everywhere", null === ss), qs.setProperty("--glowX", `${bs}px`), qs.setProperty("--glowY", `${Zs}px`), qs.setProperty("--glowRx", `${Ps}px`), qs.setProperty("--glowRy", `${xs}px`), cs.element.style.transformOrigin = `${bs}px ${Zs}px`, null === (ns = cs.animation) || void 0 === ns || ns.cancel();
        const ks = cs.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: cs.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * cs.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * cs.level
        });
        cs.animation = ks;
        const Qs = cs;
        ks.onfinish = () => {
          Qs.animation === ks && (Qs.element.remove(), Us(this.flashes, Qs))
        }
      }
      clearHits() {
        for (const us of this.arcs) {
          var ss, ws;
          null === (ss = us.fade) || void 0 === ss || ss.cancel(), us.fade = null, null === (ws = us.pop) || void 0 === ws || ws.cancel(), us.element.remove()
        }
        this.arcs.length = 0;
        for (const us of this.flashes) {
          var Gs;
          null === (Gs = us.animation) || void 0 === Gs || Gs.cancel(), us.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function os(ss, ws) {
      return Math.abs(Math.atan2(Math.sin(ss - ws), Math.cos(ss - ws)))
    }

    function Zs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function Us(ss, ws) {
      const Gs = ss.indexOf(ws); - 1 !== Gs && ss.splice(Gs, 1)
    }
  },
  43354: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es
    });
    var us = Gs(2365),
      ns = Gs(43329),
      cs = Gs(1481);

    function Es(ss) {
      let {
        status: ws,
        cards: Gs
      } = ss;
      const Es = (0, us.f)("localPlayerAlive");
      return (0, ns.n)() ? null : (0, cs.jsxs)(cs.Fragment, {
        children: [ws, Es && Gs]
      })
    }
  },
  43357: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ks,
      g: () => Ms,
      j: () => xs,
      n: () => Qs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1656),
      Ks = Gs(37527),
      bs = Gs(40655),
      os = Gs(22),
      Zs = Gs(1389),
      Us = Gs(1481);
    const Ps = 10;

    function xs(ss) {
      let {
        waiting: ws,
        waitingFor: Gs,
        startsAt: ns,
        lead: cs,
        children: Es
      } = ss;
      const [bs, os] = (0, us.useState)(null), [Zs, Ps] = (0, us.useState)(null), {
        top: xs
      } = (0, Ks.q)(bs, Zs);
      return (0, Us.jsx)("div", {
        ref: Ps,
        className: "LobbyStatusContainer",
        style: null === xs ? void 0 : {
          top: xs
        },
        children: (0, Us.jsxs)("div", {
          ref: os,
          className: "LobbyStatus",
          children: [(0, Us.jsx)(qs, {
            waiting: ws,
            waitingFor: Gs,
            startsAt: ns,
            lead: cs
          }), void 0 !== Es && (0, Us.jsx)("div", {
            className: "LobbyStatusRow",
            children: Es
          })]
        })
      })
    }

    function qs(ss) {
      let {
        waiting: ws,
        waitingFor: Gs,
        startsAt: us,
        lead: ns
      } = ss;
      const {
        t: Es
      } = (0, Zs.B)(), Ks = (0, bs.k)(ws ? 0 : us);
      return (0, Us.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== ns && (0, Us.jsx)("span", {
          className: "LobbyCountdownLead",
          children: ns
        }), ws && (0, Us.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === Gs ? Es("clientGameLobby:waiting") : Es(1 === Gs ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: Gs
          })
        }), !ws && (0, Us.jsxs)(Us.Fragment, {
          children: [(0, Us.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Es("clientGameLobby:startingIn")
          }), (0, Us.jsx)("span", {
            className: cs()("LobbyCountdownTime", {
              Soon: Ks < Ps
            }),
            children: (0, bs.d)(Ks)
          })]
        })]
      })
    }

    function ks(ss) {
      let {
        count: ws,
        cap: Gs,
        mine: us,
        style: ns,
        label: Es,
        className: Ks,
        title: bs
      } = ss;
      const {
        t: os
      } = (0, Zs.B)();
      return (0, Us.jsxs)("span", {
        className: cs()("LobbyPad", Ks, {
          Mine: us,
          Full: ws >= Gs
        }),
        style: ns,
        title: bs,
        children: [Es, (0, Us.jsx)("span", {
          className: "LobbyPadCount",
          children: os("clientGameLobby:teamCount", {
            count: ws,
            cap: Gs
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        onPad: ws
      } = ss;
      const {
        t: Gs
      } = (0, Zs.B)(), {
        isTouchScreen: us
      } = (0, os.t)(["isTouchScreen"]);
      return (0, Us.jsx)("span", {
        className: "LobbyTeamHint",
        children: Gs(us ? "clientGameLobby:teamHintTouch" : ws ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ms(ss) {
      let {
        count: ws,
        max: Gs
      } = ss;
      const {
        t: us
      } = (0, Zs.B)();
      return (0, Us.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Us.jsx)(Es.e, {
          name: "user-group"
        }), us("clientGameLobby:players", {
          count: ws,
          max: Gs
        })]
      })
    }
  },
  43321: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => bs
    });
    var us = Gs(43323),
      ns = Gs(42455),
      cs = Gs(25);
    const Es = "clientGame:mapVote";
    class Ks {
      constructor(ss, ws) {
        this.bo = ss, this.api = ws, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ss => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: ss
          }), this.flush()
        }, this.addMap = (ss, ws) => {
          this.api.sendMessageToServer(us.f, {
            lobbyMapKey: ss,
            shownPrice: ws
          })
        }, this.showAddMap = ss => {
          this.api.sendMessageToServer(us.j, {
            shown: ss
          })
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
        const ws = ss.map((ss => ss[0])).join("\n");
        if (ws !== this.cardsKey) return this.cardsKey = ws, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Gs = this.view.pending;
        if (null === Gs) return;
        const us = ss.find((ss => ss[0] === Gs));
        (!us || us[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(us.n, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), ns.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.bo(ss)
      }
    }

    function bs(ss) {
      return new Ks((ss => {
        cs.j.bo(Es, ss, !0)
      }), ss)
    }
  },
  43359: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => xw
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(43323),
      Ks = Gs(40631),
      bs = Gs(1656),
      os = Gs(37331),
      Zs = Gs(2396),
      Us = Gs(2384),
      Ps = Gs(7185),
      xs = Gs(3841),
      qs = Gs(2280),
      ks = Gs(6342),
      Qs = Gs(4772),
      Ms = Gs(1730),
      ls = Gs(1490),
      Cs = Gs(1505),
      ms = Gs(22),
      gs = Gs(2365),
      rs = Gs(1389),
      Ds = Gs(1773),
      ys = Gs(43321),
      Fs = Gs(924),
      zs = Gs(129);
    const Os = {
      [Es.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Fs.t
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Is(ss) {
      var ws;
      let Gs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Os;
      return null !== (ws = (0, zs.b)(Gs, ss)) && void 0 !== ws ? ws : null
    }
    var es = Gs(42455),
      Bs = Gs(2010),
      Hs = Gs(4308);
    var Ts = Gs(3850),
      hs = Gs(2309),
      Ss = Gs(1546),
      ts = Gs(1449),
      Rs = Gs(4230),
      Ws = Gs(1481);
    const Vs = 1e4,
      Ls = 6e4;
    let ps = null;

    function vs() {
      var ss, ws;
      return null !== (ss = null === (ws = Is(Es.c)) || void 0 === ws ? void 0 : ws.price) && void 0 !== ss ? ss : null
    }

    function Ys(ss, ws, Gs, ns) {
      const {
        t: cs
      } = (0, rs.B)(), [Ks, bs] = (0, us.useState)(!1), [os, Zs] = (0, us.useState)(!1), Us = ns && "open" === (null === ss || void 0 === ss ? void 0 : ss[0]) ? ss[1] : null, Ps = ns && "pending" === (null === ss || void 0 === ss ? void 0 : ss[0]);
      (0, us.useEffect)((() => {
        if (!ns) return;
        ws.showAddMap(!0);
        const ss = setInterval((() => {
          ws.showAddMap(!0)
        }), Vs);
        return () => {
          clearInterval(ss), ws.showAddMap(!1)
        }
      }), [ns, ws]), (0, us.useEffect)((() => {
        if (!os) return;
        const ss = setTimeout((() => {
          Zs(!1)
        }), es.b);
        return () => {
          clearTimeout(ss)
        }
      }), [os, ss]);
      const xs = Ps || void 0 !== ss && null !== ss && "open" !== ss[0];
      (0, us.useEffect)((() => {
        xs && os && Zs(!1)
      }), [xs, os]), (0, us.useEffect)((() => {
        null === Us && bs(!1)
      }), [Us]);
      return {
        maps: Us,
        adding: Ps || os,
        pickerOpen: Ks && null !== Us,
        pressAdd: () => {
          (0, Bs.d)({
            id: "map_vote.add_map"
          }), bs(!0)
        },
        pressBack: () => {
          (0, Bs.d)({
            id: "map_vote.add_map_back"
          }), bs(!1)
        },
        buy: ss => {
          const [us, ns, Ks] = ss;
          (0, Bs.d)({
            id: "map_vote.add_map_pick",
            value: us
          });
          const os = function() {
            var ss, ws;
            const Gs = null !== (ss = null === (ws = Rs.premiumCurrencyWalletStore.getState().data) || void 0 === ws ? void 0 : ws.balance) && void 0 !== ss ? ss : null,
              us = vs();
            if (null === Gs || null === us) return null;
            return Gs < us ? "short" : "decline"
          }();
          (async function(ss, ws, Gs) {
            const us = Is(ss);
            return null === us ? null : await (0, Hs.j)(ws, Gs, us.price, `inGameItem:${ss}`) ? us.price : null
          })(Es.c, cs("mapPick:confirmTitle", {
            map: ns
          }), (0, Ws.jsx)(as, {
            name: ns,
            src: `/textures/games/${Gs}/${Ks}`
          })).then((ss => {
            (0, Bs.d)({
              id: "map_vote.add_map_confirm",
              value: null !== ss ? "buy" : null !== os && void 0 !== os ? os : "unknown"
            }), null !== ss && (bs(!1), Zs(!0), ws.addMap(us, ss))
          }))
        }
      }
    }

    function as(ss) {
      let {
        name: ws,
        src: Gs
      } = ss;
      const {
        t: us
      } = (0, rs.B)();
      return (0, Ws.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Ws.jsx)("img", {
          alt: "",
          src: Gs
        }), (0, Ws.jsx)("div", {
          className: "MapAddConfirmName",
          children: ws
        }), (0, Ws.jsx)("div", {
          className: "MapAddConfirmText",
          children: us("mapPick:confirmText")
        })]
      })
    }

    function fs(ss) {
      let {
        price: ws
      } = ss;
      return (0, Ws.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Ws.jsx)(Ts.e, {}), ws]
      })
    }

    function Ns(ss) {
      let {
        adding: ws,
        price: Gs,
        onOpen: us
      } = ss;
      const {
        t: ns
      } = (0, rs.B)();
      return (0, Ws.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: ws,
        ...(0, Ds.f)(us, "pointerup"),
        children: [(0, Ws.jsx)(bs.e, {
          name: "plus"
        }), ns(ws ? "mapPick:adding" : "mapPick:addMapShort"), !ws && (0, Ws.jsx)(fs, {
          price: Gs
        })]
      })
    }

    function Xs(ss) {
      let {
        maps: ws,
        imageDir: Gs,
        onPick: us,
        onBack: ns
      } = ss;
      const {
        t: cs
      } = (0, rs.B)();
      return (0, Ws.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Ws.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Ws.jsx)("span", {
            className: "MapVoteTitle",
            children: cs("mapPick:pickTitle")
          }), (0, Ws.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Ds.f)(ns, "pointerup"),
            children: [(0, Ws.jsx)(bs.e, {
              name: "arrow-left"
            }), cs("mapPick:back")]
          })]
        }), (0, Ws.jsx)("div", {
          className: "MapAddPickerMaps",
          children: ws.map((ss => {
            const [ws, ns, cs] = ss;
            return (0, Ws.jsx)(As, {
              name: ns,
              src: `/textures/games/${Gs}/${cs}`,
              onPick: () => {
                us(ss)
              }
            }, ws)
          }))
        })]
      })
    }

    function As(ss) {
      let {
        name: ws,
        src: Gs,
        onPick: ns
      } = ss;
      const [cs, Es] = (0, us.useState)(!1);
      return (0, Ws.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Ds.f)(ns, "pointerup"),
        children: [(0, Ws.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !cs && (0, Ws.jsx)("img", {
            alt: "",
            src: Gs,
            onError: () => {
              Es(!0)
            }
          })
        }), (0, Ws.jsx)("span", {
          className: "MapAddPickerMapName",
          children: ws
        })]
      })
    }

    function ds(ss) {
      var ws;
      let {
        addedBy: Gs
      } = ss;
      const {
        t: us
      } = (0, rs.B)(), ns = null === (ws = (0, gs.f)("players").byId[Gs]) || void 0 === ws ? void 0 : ws.name, cs = ns ? us("mapPick:addedBy", {
        player: (0, ts.g)(ns, hs.gameBridge.latest("hiddenPlayerNames"))
      }) : us("mapPick:addedTag");
      return (0, Ws.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Ws.jsx)(bs.e, {
          name: "plus"
        }), (0, Ws.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: cs
        })]
      })
    }
    var is = Gs(4020),
      sw = Gs(2459),
      ww = Gs(5733),
      Gw = Gs(1307),
      uw = Gs(25);
    const nw = 4,
      Ew = 1e3,
      Jw = [".LobbyStatus"],
      Kw = [...Jw, ".ChatIconWrapper", ".ChatInputWrapper"],
      jw = [...Kw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      bw = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ow = [...bw, ".HotBarContainer.Touch .TouchInventoryKey"];
    const Zw = "mapVoteStrip",
      Uw = 8;

    function Pw() {
      const ss = (0, ls.p)();
      return 1 === ss.length && ss[0] === Zw && ((0, ls.t)(Zw), !0)
    }

    function xw(ss) {
      var ws, Gs, ns, Ps, xs;
      let {
        maps: ls,
        myVoteWeight: gs,
        votes: zs,
        imageDir: Os,
        mutationLabel: Is,
        className: es,
        mapAdd: Hs
      } = ss;
      const {
        t: Ts
      } = (0, rs.B)(), hs = gs > 1, ts = (0, Zs.g)(), Rs = !hs && ts, [Vs, as] = (0, us.useState)(null), fs = (0, Ms.k)(ys.d, zs.getView()), {
        isTouchScreen: As,
        openInGameMenuName: ds,
        openEverythingMenuName: Uw,
        loadingOverlayVisible: xw
      } = (0, ms.t)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), kw = function(ss, ws) {
        const [Gs, ns] = (0, us.useState)(null);
        return (0, us.useLayoutEffect)((() => {
          if (!ss) return;
          const Gs = () => {
            const Gs = ss.getBoundingClientRect(),
              us = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const ws = ss.getBoundingClientRect(),
                  us = (ws.left + ws.right) / 2,
                  ns = (0, sw.c)(ss) && !ss.closest(".HudPreviewStage");
                return ws.width > 0 && ws.height > 0 && us > Gs.left && us < Gs.right && ns ? [ws] : []
              })),
              cs = ws && matchMedia("(orientation: portrait)").matches,
              Es = ws && ((0, Gw.l)(window.innerWidth, window.innerHeight) || matchMedia(Gw.g).matches);
            let Ks = cs ? Kw : Jw;
            Es && (Ks = jw);
            let bs = 0;
            for (const ss of us(Ks)) bs = Math.max(bs, ss.bottom);
            let os = cs && !Es ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of us(Es ? bw : ow)) os = Math.min(os, ss.top);
            const Zs = {
              top: bs + nw,
              bottom: Math.max(bs + nw, os - nw)
            };
            ns((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === Zs.top && ss.bottom === Zs.bottom ? ss : Zs))
          };
          let us = 0;
          const cs = () => {
            cancelAnimationFrame(us), us = requestAnimationFrame(Gs)
          };
          Gs();
          const Es = setInterval(Gs, Ew);
          window.addEventListener("resize", cs);
          const Ks = [(0, uw.n)(is.f, cs), (0, uw.n)(ww.d, cs)];
          return () => {
            clearInterval(Es), cancelAnimationFrame(us), window.removeEventListener("resize", cs);
            for (const ss of Ks) ss()
          }
        }), [ss, ws]), Gs
      }(Vs, As), Qw = function() {
        const ss = !1,
          [ws, Gs] = (0, us.useState)(!0 === ps);
        return (0, us.useEffect)((() => {
          let ss = !0;
          return (0, Ss.m)(Fs.t, {
            maxAgeMs: Ls
          }).catch((() => null)).then((ws => {
            ps = null !== ws && void 0 !== ws ? ws : ps, ss && Gs(!0 === ps)
          })), () => {
            ss = !1
          }
        }), [ss]), ws
      }(), Mw = Ys(Hs, zs, Os, Qw), lw = vs(), Cw = Qw && null !== lw && (null !== Mw.maps || Mw.adding), mw = null !== ds || null !== Uw;
      ! function(ss) {
        const ws = (0, us.useRef)(!1);
        (0, us.useEffect)((() => {
          ss && !ws.current && (ws.current = !0, (0, Bs.d)({
            id: "map_vote.add_map_shown"
          }))
        }), [ss])
      }(Cw && !Mw.adding && !fs.hidden && !xw && !mw);
      const gw = (0, Qs.e)(),
        rw = !As && !fs.hidden && !mw && !gw;
      (0, ks.d)(!0, rw, Zw, !0);
      const Dw = rw && !xw;
      (0, us.useEffect)((() => {
        if (!Dw) return;
        const ss = ss => {
          var ws;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (ws = (0, Cs.cb)().gameRender()) || void 0 === ws ? void 0 : ws.canvas) && Pw() && zs.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [Dw, zs]);
      const yw = Rs && !xw;
      (0, us.useEffect)((() => {
        yw && (0, Us.e)()
      }), [yw]);
      const Fw = null !== (ws = null !== (Gs = fs.pending) && void 0 !== Gs ? Gs : null === (ns = ls.find((ss => ss[6]))) || void 0 === ns ? void 0 : ns[0]) && void 0 !== ws ? ws : null,
        zw = null !== (Ps = null === (xs = ls.find((ss => ss[0] === Fw))) || void 0 === xs ? void 0 : xs[1]) && void 0 !== Ps ? Ps : null;
      return xw ? null : fs.hidden ? (0, Ws.jsx)(Ks.h, {
        children: (0, Ws.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ds.f)((() => {
            zs.setHidden(!1)
          }), "pointerup"),
          children: [(0, Ws.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Ts("clientGameLobby:mapVote")
          }), (0, Ws.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== zw && void 0 !== zw ? zw : Ts("clientGameLobby:notVoted")
          }), !As && (0, Ws.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Ts("clientGameLobby:voteInShop"), (0, Ws.jsx)(qs.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Ws.jsx)(bs.e, {
            name: "angle-up"
          })]
        })
      }) : (0, Ws.jsx)("div", {
        className: cs()("MapVoteOverlay", {
          Touch: As
        }),
        style: null === kw ? void 0 : {
          top: kw.top,
          height: kw.bottom - kw.top
        },
        children: (0, Ws.jsxs)("div", {
          ref: as,
          className: cs()("MapVoteStrip", es, {
            Touch: As
          }),
          children: [(0, Ws.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Ws.jsx)("span", {
              className: "MapVoteTitle",
              children: Ts("clientGameLobby:voteTitle")
            }), (0, Ws.jsx)("span", {
              className: "MapVoteHint",
              children: Ts("clientGameLobby:voteHint")
            }), Rs && (0, Ws.jsx)(os.d, {
              title: Ts("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Us.d)()
              }
            }), Cw && (0, Ws.jsx)(Ns, {
              adding: Mw.adding,
              price: lw,
              onOpen: () => {
                Mw.adding || Mw.pressAdd()
              }
            }), (0, Ws.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ds.f)((() => {
                zs.setHidden(!0)
              }), "pointerup"),
              children: [Ts("clientGameLobby:hide"), (0, Ws.jsx)(bs.e, {
                name: "angle-down"
              })]
            })]
          }), hs && (0, Ws.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Ts("hyperMapVote:yourVoteCounts")
          }), Mw.pickerOpen && null !== Mw.maps && (0, Ws.jsx)(Xs, {
            maps: Mw.maps,
            imageDir: Os,
            onPick: Mw.buy,
            onBack: Mw.pressBack
          }), (0, Ws.jsx)("div", {
            className: "MapVoteCards",
            hidden: Mw.pickerOpen,
            style: {
              "--map-cards": ls.length
            },
            children: ls.map(((ss, ws) => (0, Ws.jsx)(qw, {
              map: ss,
              chance: (0, Es.q)(ls, ws),
              mine: Fw === ss[0],
              onVote: ss => {
                zs.vote(ss), Pw()
              },
              showHeads: !As,
              imageDir: Os,
              mutationLabel: Is(ss[3]),
              addShown: Qw
            }, ss[0])))
          })]
        })
      })
    }

    function qw(ss) {
      let {
        map: ws,
        chance: Gs,
        mine: ns,
        onVote: Es,
        showHeads: Ks,
        imageDir: os,
        mutationLabel: Zs,
        addShown: Us
      } = ss;
      const {
        t: xs
      } = (0, rs.B)(), [qs, ks, Qs, , Ms, , , ls, Cs, ms] = ws, [gs, ys] = (0, us.useState)(!1);
      return (0, Ws.jsxs)("button", {
        type: "button",
        className: cs()("MapVoteCard", {
          Mine: ns
        }),
        "aria-pressed": ns,
        ...(0, Ds.f)((() => {
          ns || Es(qs)
        }), "pointerup"),
        children: [(0, Ws.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== Cs && (0, Ws.jsx)(Ps.c, {
            game: {
              schematicId: Cs
            }
          }), null === Cs && !gs && (0, Ws.jsx)("img", {
            alt: "",
            src: `/textures/games/${os}/${Qs}`,
            onError: () => {
              ys(!0)
            }
          }), Ms && (0, Ws.jsx)("span", {
            className: "MapVoteCardNew",
            children: xs("clientGameLobby:new")
          }), ms && Us && (0, Ws.jsx)(ds, {
            addedBy: ms
          }), null !== Zs && (0, Ws.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Zs
          }), !ns && (0, Ws.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: xs("clientGameLobby:vote")
          }), ns && (0, Ws.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Ws.jsx)(bs.e, {
              name: "check"
            })
          })]
        }), (0, Ws.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Ws.jsx)("span", {
            className: "MapVoteCardName",
            children: ks
          }), (0, Ws.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [ls.length, (0, Ws.jsx)(bs.e, {
              name: "user"
            })]
          })]
        }), (0, Ws.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Ws.jsx)("i", {
            style: {
              width: `${Gs}%`
            }
          })
        }), (0, Ws.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ks && (0, Ws.jsx)(kw, {
            voters: ls
          }), (0, Ws.jsx)("span", {
            className: "MapVoteCardChance",
            children: xs("clientGameLobby:chance", {
              percent: Gs
            })
          })]
        })]
      })
    }

    function kw(ss) {
      let {
        voters: ws
      } = ss;
      const Gs = (0, gs.f)("players");
      return (0, Ws.jsx)("span", {
        className: "MapVoteCardHeads",
        children: ws.slice(0, Uw).map((ss => {
          var ws;
          const us = null === (ws = Gs.byId[ss]) || void 0 === ws ? void 0 : ws.cosmetics;
          return us && (0, Ws.jsx)(xs.e, {
            cosmetics: us
          }, ss)
        }))
      })
    }
  },
  43325: (ss, ws, Gs) => {
    Gs.d(ws, {
      j: () => Ps,
      c: () => qs,
      g: () => xs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1733),
      Ks = Gs(6336),
      bs = Gs(7190),
      os = Gs(3925),
      Zs = Gs(43329),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        titleId: ws,
        title: Gs,
        meta: us,
        leading: bs,
        className: Zs,
        children: Ps,
        footer: xs
      } = ss;
      return (0, Us.jsx)(Ks.b, {
        close: os.s,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Us.jsxs)("section", {
          className: ns()("MatchBoard", Zs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ws,
          children: [(0, Us.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [bs, (0, Us.jsxs)("h2", {
              id: ws,
              className: "SmallTextBold",
              children: [(0, Us.jsx)(cs.e, {
                name: "list"
              }), Gs]
            }), (0, Us.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: us
            }), (0, Us.jsx)(Es.n, {
              className: "MatchBoardClose",
              onClick: os.s
            })]
          }), (0, Us.jsx)("div", {
            className: "MatchBoardColumns",
            children: Ps
          }), xs && (0, Us.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: xs
          })]
        })
      })
    }

    function xs(ss) {
      let {
        columns: ws,
        teamStyle: Gs,
        rows: us,
        getRowKey: cs,
        renderRow: Es,
        className: Ks
      } = ss;
      return (0, Us.jsx)("div", {
        className: ns()("MatchBoardColumn", Ks),
        style: Gs,
        children: (0, Us.jsx)(bs.d, {
          className: ns()("MatchBoardTable", {
            Team: void 0 !== Gs
          }),
          columns: ws,
          rows: us,
          getRowKey: cs,
          renderRow: Es
        })
      })
    }

    function qs(ss) {
      let {
        playerId: ws,
        name: Gs,
        mine: us,
        dead: cs,
        values: Es,
        lead: Ks,
        note: bs,
        style: os
      } = ss;
      return (0, Us.jsxs)("tr", {
        className: ns()({
          Mine: us,
          Dead: cs
        }),
        style: os,
        children: [(0, Us.jsx)("td", {
          children: (0, Us.jsxs)("span", {
            className: "MatchBoardName",
            children: [Ks, (0, Us.jsx)(Zs.c, {
              playerId: ws
            }), (0, Us.jsx)("span", {
              className: "MatchBoardNameText",
              children: Gs
            }), bs && (0, Us.jsx)("small", {
              className: "MatchBoardNote",
              children: bs
            })]
          })
        }), Es.map(((ss, ws) => (0, Us.jsx)("td", {
          children: ss
        }, ws)))]
      })
    }
  },
  43400: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1481);
    const Ks = 19,
      bs = 2 * Math.PI * Ks;

    function os(ss) {
      let {
        secondsLeft: ws,
        totalSeconds: Gs,
        done: us,
        className: os
      } = ss;
      const Zs = Gs > 0 ? Math.min(1, ws / Gs) : 0;
      return (0, Es.jsxs)("div", {
        className: ns()("MatchCountdownRing", os),
        children: [(0, Es.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Es.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Ks
          }), (0, Es.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Ks,
            strokeDasharray: bs,
            strokeDashoffset: bs * (1 - (us ? 0 : Zs))
          })]
        }), (0, Es.jsxs)("b", {
          className: "FullyFancyText",
          children: [us && (0, Es.jsx)(cs.e, {
            name: "check"
          }), !us && ws]
        })]
      })
    }
  },
  43393: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1656),
      ns = Gs(43400),
      cs = Gs(43329),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        killerId: ws,
        eyebrow: Gs,
        title: Ks,
        detail: bs,
        state: os
      } = ss;
      return (0, Es.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== ws && (0, Es.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Es.jsx)(cs.c, {
            playerId: ws
          })
        }), null === ws && (0, Es.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Es.jsx)(us.e, {
            name: "skull"
          })
        }), (0, Es.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Gs && (0, Es.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Gs
          }), (0, Es.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ks
          }), bs && (0, Es.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: bs
          })]
        }), (0, Es.jsx)(ns.d, {
          secondsLeft: os.secondsLeft,
          totalSeconds: os.totalSeconds,
          done: os.alive || os.secondsLeft <= 0
        })]
      })
    }
  },
  43329: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => ks,
      i: () => qs,
      j: () => Ps,
      n: () => xs,
      p: () => Zs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(2365),
      Ks = Gs(3841),
      bs = Gs(1449),
      os = Gs(1481);

    function Zs() {
      const ss = (0, Es.f)("hiddenPlayerNames");
      return (0, us.useCallback)((ws => "" === ws ? "" : (0, bs.g)(ws, ss)), [ss])
    }

    function Us(ss) {
      var ws;
      let {
        playerId: Gs
      } = ss;
      const us = null === (ws = (0, Es.f)("players").byId[Gs]) || void 0 === ws ? void 0 : ws.cosmetics;
      return (0, os.jsx)(Ks.e, {
        cosmetics: null !== us && void 0 !== us ? us : {}
      })
    }

    function Ps() {
      return (0, Es.e)("players", (ss => ss.localId))
    }

    function xs() {
      return (0, Es.e)("connectedGame", (ss => ss.replay))
    }

    function qs(ss) {
      let {
        icon: ws,
        value: Gs,
        label: us,
        gold: ns = !1
      } = ss;
      return (0, os.jsxs)("div", {
        className: "MatchStat",
        children: [(0, os.jsxs)("b", {
          className: cs()("FullyFancyText", {
            Gold: ns
          }),
          children: [ws, Gs]
        }), (0, os.jsx)("span", {
          className: "SmallTextBold",
          children: us
        })]
      })
    }

    function ks(ss) {
      let {
        children: ws
      } = ss;
      return (0, os.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: ws
      })
    }
  },
  43386: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(67),
      ns = Gs(3925);

    function cs(ss) {
      (0, us.useEffect)((() => {
        if (!ss) return;
        const ws = (0, ns.N)(ns.I);
        return () => {
          ws(), (0, ns.p)()
        }
      }), [ss])
    }
  },
  43377: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      e: () => Es
    });
    var us = Gs(67);
    const ns = 3e3;

    function cs(ss, ws) {
      return ss >= ws - ns
    }

    function Es(ss, ws) {
      var Gs;
      const ns = (0, us.useRef)(performance.now()),
        Es = (0, us.useRef)(ws);
      !ws && Es.current && (ns.current = performance.now()), Es.current = ws;
      const Ks = (0, us.useRef)(null);
      return ss && cs(ss.at, ns.current) && (Ks.current = {
        diedAt: ns.current,
        wire: ss.wire
      }), (null === (Gs = Ks.current) || void 0 === Gs ? void 0 : Gs.diedAt) === ns.current ? Ks.current.wire : null
    }
  },
  43361: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(67),
      ns = Gs(37527),
      cs = Gs(2090);
    const Es = "--clientGameKillfeedOffset",
      Ks = .3;

    function bs(ss, ws) {
      (0, us.useLayoutEffect)((() => {
        if (!ss || null === ws) return;
        let Gs = null;
        const us = ss => {
            Gs = ss, null === ss ? document.body.style.removeProperty(Es) : document.body.style.setProperty(Es, `${ss}px`)
          },
          bs = () => {
            var ws;
            const Es = document.querySelector(".InGameUi .Killfeed");
            if (!Es) return void us(null);
            const bs = Ks * (0, cs.getRemInPx)(),
              os = Es.getBoundingClientRect().top - (null !== (ws = Gs) && void 0 !== ws ? ws : bs);
            us(Math.max(Math.ceil(bs), Math.ceil(ss.getBoundingClientRect().bottom + ns.d - os)))
          },
          os = new ResizeObserver(bs);
        os.observe(ss);
        const Zs = document.querySelector(`.InGameUi .${ns.i}`);
        return Zs && os.observe(Zs), bs(), window.addEventListener("resize", bs), () => {
          os.disconnect(), window.removeEventListener("resize", bs), us(null)
        }
      }), [ss, ws])
    }
  },
  43371: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(67);

    function ns(ss) {
      const [ws, Gs] = (0, us.useReducer)((ss => ss + 1), 0);
      (0, us.useEffect)((() => {
        const ws = ss - performance.now();
        if (0 === ss || ws <= 0) return;
        const us = window.setTimeout(Gs, Math.ceil(ws));
        return () => {
          window.clearTimeout(us)
        }
      }), [ss, ws])
    }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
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

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  43323: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      f: () => cs,
      j: () => Es,
      n: () => us,
      q: () => ns
    });
    const us = "lobbyMapVote";

    function ns(ss, ws) {
      const Gs = ss.reduce(((ss, ws) => ss + ws[5]), 0);
      return 0 === Gs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[ws][5] / Gs * 100)
    }
    const cs = "lobbyMapAdd",
      Es = "lobbyMapAddShown",
      Ks = "addMapToVote"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);