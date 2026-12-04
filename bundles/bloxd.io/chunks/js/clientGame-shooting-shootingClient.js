export const id = 31;
export const ids = [31];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  6597: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1796),
      gs = qs(5353),
      vs = qs(830),
      Fs = qs(4367),
      zs = qs(5374),
      Xs = qs(1552);

    function ds(ss) {
      let {
        game: Ms
      } = ss;
      const qs = (0, vs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ps = (0, Fs.e)(Ms, qs),
        ds = (0, gs.g)(Ps),
        os = void 0 !== ds.blurhash;
      return (0, Xs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ds.isLoading && !os && (0, Xs.jsx)(bs.c, {
          loaderType: "Secondary"
        }), !ds.failed && (null !== ds.src || os) && (0, Xs.jsx)("div", {
          className: as()("SchematicImage", zs.l, {
            SchematicImageFadeIn: ds.fadeIn && !os
          }),
          style: (0, zs.i)(ds),
          children: (0, Xs.jsx)(zs.e, {
            image: ds
          })
        }), ds.failed && (0, Xs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Xs.jsx)(Ys.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36435: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1814),
      as = qs(1812),
      Ys = qs(2522),
      bs = qs(2334),
      gs = qs(1552);

    function vs(ss) {
      return Array.isArray(ss) ? ss.map((ss => "object" === typeof ss && "style" in ss && ss.style ? {
        ...ss,
        style: {
          ...ss.style,
          colour: void 0,
          color: void 0
        }
      } : ss)) : ss
    }

    function Fs(ss) {
      var Ms, qs;
      let {
        title: Fs,
        buttonText: zs,
        onClick: Xs,
        analyticsClick: ds,
        touchPressOn: os
      } = ss;
      return (0, gs.jsxs)("div", {
        className: "ShopHyperOffer",
        "data-pad-focusable": !0,
        ...(0, Ps.getAnalyticsClickAttributes)(ds),
        ...os ? (0, as.h)(Xs, os) : {
          onClick: Xs
        },
        children: [(0, gs.jsx)(Ys.b, {
          className: "ShopHyperOfferLogo"
        }), (0, gs.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, gs.jsx)(bs.c, {
            text: null !== (Ms = vs(Fs)) && void 0 !== Ms ? Ms : ""
          })
        }), (0, gs.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, gs.jsx)(bs.c, {
            text: null !== (qs = vs(zs)) && void 0 !== qs ? qs : ""
          })
        })]
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  6604: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1552);

    function gs(ss) {
      let {
        columns: Ms,
        rows: qs,
        getRowKey: as,
        renderRow: gs,
        className: vs
      } = ss;
      return (0, bs.jsxs)("table", {
        className: Ys()("Table", vs),
        children: [(0, bs.jsx)("thead", {
          children: (0, bs.jsx)("tr", {
            children: Ms.map((ss => (0, bs.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, bs.jsx)("tbody", {
          children: qs.map(((ss, Ms) => (0, bs.jsx)(Ps.Fragment, {
            children: gs(ss, Ms)
          }, as(ss))))
        })]
      })
    }
  },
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
  39622: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      l: () => Ys
    });
    var Ps = qs(60);

    function as(ss) {
      return gs(ss, vs)
    }

    function Ys(ss) {
      return gs(ss, Fs)
    }

    function bs(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function gs(ss, Ms) {
      const [, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (0 === ss) return;
        const Ps = window.setInterval((() => {
          const Ps = Ms(ss);
          qs((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.endsAt) === ss && Ms.value === Ps ? Ms : {
            endsAt: ss,
            value: Ps
          }))
        }), 250);
        return () => {
          window.clearInterval(Ps)
        }
      }), [ss, Ms]), Ms(ss)
    }

    function vs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Fs(ss) {
      return Math.max(0, Math.ceil(vs(ss)))
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  42412: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as
    });
    const Ps = 1e3;

    function as(ss, Ms) {
      const qs = performance.now() + ss;
      return 0 !== Ms && Math.abs(qs - Ms) < Ps ? Ms : qs
    }
  },
  39512: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      f: () => Ys,
      g: () => ds,
      h: () => gs,
      k: () => vs,
      n: () => os,
      p: () => Fs
    });
    var Ps = qs(28),
      as = qs(1654);
    const Ys = "clientGameKillfeedChanged";
    let bs = null;

    function gs() {
      return (0, as.h)() ? null : bs
    }

    function vs() {
      Ps.l.ez(Ys)
    }

    function Fs(ss) {
      return bs = ss, vs(), () => {
        bs === ss && (bs = null, vs())
      }
    }
    const zs = "clientGameHeldItemLabelChanged";
    let Xs = null;

    function ds() {
      return (0, as.h)() ? null : Xs
    }

    function os(ss) {
      return Xs = ss, Ps.l.ez(zs), () => {
        Xs === ss && (Xs = null, Ps.l.ez(zs))
      }
    }
  },
  42409: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      f: () => bs
    });
    var Ps = qs(28),
      as = qs(1745);
    class Ys {
      constructor(ss, Ms) {
        this.sliceEvent = ss, this.slices = Ms, this.seq = 0
      }
      get(ss) {
        return this.slices[ss]
      }
      set(ss, Ms) {
        this.slices[ss] = Ms, Ps.l.ez(this.sliceEvent(ss), Ms, !0)
      }
      entry(ss) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: ss
        }
      }
    }

    function bs(ss, Ms) {
      return (0, as.b)(ss.sliceEvent(Ms), (() => ss.get(Ms)))
    }
  },
  42824: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => hM
    });
    var Ps = qs(60);
    const as = "shootingLobby",
      Ys = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var bs = qs(3841),
      gs = qs(42644),
      vs = qs(42637),
      Fs = qs(42386),
      zs = qs(1345),
      Xs = qs.n(zs),
      ds = qs(1713),
      os = qs(39622),
      Bs = qs(1467),
      Os = qs(42397),
      is = qs(42401),
      Ds = qs(450);
    const ts = "shootingOverlays:";

    function Gs(ss, Ms) {
      var qs;
      return "tdm" === Ms && Ws(ss) ? Ys[ss] : null !== (qs = (0, Ds.Bb)(ss)) && void 0 !== qs ? qs : "#ffffff"
    }

    function Zs(ss, Ms) {
      return {
        "--team": Gs(ss, Ms)
      }
    }
    const Us = {
        Red: `${ts}teamRed`,
        Blue: `${ts}teamBlue`
      },
      Qs = {
        diamonds: `${ts}mutation_diamonds`,
        explosives: `${ts}mutation_explosives`,
        gungame: `${ts}mutation_gungame`
      };

    function Ws(ss) {
      return Object.hasOwn(Ys, ss)
    }
    const Es = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function cs(ss) {
      return Es[ss]
    }
    var Ss = qs(42409),
      ps = qs(1552);
    const Hs = ["Red", "Blue"],
      Ks = {
        streak: `${ts}scoreIs_streak`,
        diamonds: `${ts}scoreIs_diamonds`,
        kills: `${ts}scoreIs_kills`
      };

    function ns(ss) {
      var Ms;
      let {
        store: qs,
        variation: Ps
      } = ss;
      const {
        t: as
      } = (0, Bs.H)(), Ys = (0, Ss.f)(qs, "leaderboard"), bs = (0, Ss.f)(qs, "hud"), [, gs = "lobby", , vs = "normal", , , Fs = "", , , zs = null] = null !== (Ms = bs.wire) && void 0 !== Ms ? Ms : [], Ds = (0, os.l)("match" === gs ? bs.endsAt : 0), Gs = (0, is.j)(), Zs = "tdm" === Ps, Ws = "normal" === vs ? null : Qs[vs], Es = "Blue" === Fs ? [...Hs].reverse() : Hs, ns = ss => "tdm" !== (null === zs || void 0 === zs ? void 0 : zs[0]) ? 0 : "Red" === ss ? zs[1] : zs[2];
      return (0, ps.jsxs)(Os.i, {
        titleId: "shootingBoardTitle",
        title: as(Zs ? `${ts}teamDeathmatch` : `${ts}freeForAll`),
        className: Xs()({
          ShootingBoardFfa: !Zs
        }),
        meta: (0, ps.jsxs)(ps.Fragment, {
          children: [Ws && (0, ps.jsx)("span", {
            children: as(Ws)
          }), "match" === gs && (0, ps.jsxs)("span", {
            children: [(0, ps.jsx)(ds.c, {
              name: "stopwatch"
            }), " ", (0, os.d)(Ds)]
          })]
        }),
        footer: (0, ps.jsxs)(ps.Fragment, {
          children: [(0, ps.jsx)("span", {
            children: as(Ks[cs(vs)])
          }), (0, ps.jsx)("span", {
            children: as(`${ts}kdLegend`)
          })]
        }),
        children: [Zs && Es.map((ss => (0, ps.jsx)(Is, {
          title: as(Us[ss]),
          team: {
            id: ss,
            score: ns(ss),
            mine: ss === Fs
          },
          rows: Ys.filter((Ms => Ms[2] === ss)),
          localId: Gs
        }, ss))), !Zs && (0, ps.jsx)(Is, {
          title: as(`${ts}players`),
          team: null,
          rows: Ys,
          localId: Gs
        })]
      })
    }

    function Is(ss) {
      let {
        title: Ms,
        team: qs,
        rows: Ps,
        localId: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = (0, is.p)(), gs = [{
        key: "name",
        header: (0, ps.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, ps.jsxs)("span", {
            children: [Ms, (null === qs || void 0 === qs ? void 0 : qs.mine) && (0, ps.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ys(`${ts}you`)]
            })]
          }), qs && (0, ps.jsx)("b", {
            children: qs.score
          })]
        })
      }, {
        key: "kills",
        header: (0, ps.jsx)("abbr", {
          title: Ys(`${ts}kills`),
          children: Ys(`${ts}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, ps.jsx)("abbr", {
          title: Ys(`${ts}deaths`),
          children: Ys(`${ts}deathsShort`)
        })
      }, {
        key: "score",
        header: Ys(`${ts}score`)
      }];
      return (0, ps.jsx)(Os.f, {
        columns: gs,
        teamStyle: qs ? Zs(qs.id, "tdm") : void 0,
        rows: Ps,
        getRowKey: ss => ss[0],
        renderRow: (ss, Ms) => {
          const [Ps, Ys, gs, vs, Fs, zs, ds] = ss, os = Ms + 1;
          return (0, ps.jsx)(Os.e, {
            playerId: Ps,
            name: bs(Ys),
            mine: Ps === as,
            dead: !ds,
            style: qs ? void 0 : Zs(gs, "ffa"),
            lead: !qs && (0, ps.jsx)("span", {
              className: Xs()("ShootingBoardPlace", `Place${os}`),
              children: os
            }),
            values: [vs, Fs, zs]
          })
        }
      })
    }
    var ks = qs(42412);

    function xs(ss) {
      return `shooting:${ss}`
    }
    class Ls extends Ss.d {
      constructor() {
        super(xs, {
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
      BX(ss, Ms) {
        switch (ss) {
          case "shootingHud":
            return this.receiveHud(Ms), !0;
          case as: {
            const ss = Ms;
            return this.set("lobby", {
              wire: ss,
              startsAt: "lobby" === ss[0] ? (0, ks.c)(ss[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const ss = Ms;
            return this.set("roundEnd", {
              wire: ss,
              lobbyAt: "roundEnd" === ss[0] ? performance.now() + ss[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Ms), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Ms)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Ms), !0;
          default:
            return !1
        }
      }
      receiveHud(ss) {
        var Ms;
        const qs = this.get("hud"),
          Ps = (null === (Ms = qs.wire) || void 0 === Ms ? void 0 : Ms[1]) === ss[1];
        qs.wire && !Ps && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: ss,
          endsAt: (0, ks.c)(ss[4], Ps ? qs.endsAt : 0),
          spawnProtectionEndsAt: 0 === ss[13] ? 0 : (0, ks.c)(ss[13], qs.spawnProtectionEndsAt)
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
    var Ts = qs(42416),
      ls = qs(42420),
      As = qs(42424);

    function fs(ss) {
      var Ms;
      let {
        store: qs,
        votes: Ps,
        variation: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = (0, Ss.f)(qs, "lobby");
      if ("lobby" !== bs.wire[0]) return null;
      const gs = bs.wire;
      return (0, ps.jsx)(Ts.d, {
        status: (0, ps.jsx)(Rs, {
          wire: gs,
          startsAt: bs.startsAt,
          variation: as
        }),
        cards: gs[9].length > 0 && (0, ps.jsx)(As.e, {
          maps: gs[9],
          myVoteWeight: null !== (Ms = gs[10]) && void 0 !== Ms ? Ms : 1,
          votes: Ps,
          imageDir: "shooting",
          mutationLabel: ss => "normal" === ss ? null : Ys(Qs[ss])
        })
      })
    }
    const Rs = (0, Ps.memo)((function(ss) {
      let {
        wire: Ms,
        startsAt: qs,
        variation: Ps
      } = ss;
      const {
        t: as
      } = (0, Bs.H)(), [, Ys, , bs, gs, vs, Fs, zs, Xs] = Ms;
      return (0, ps.jsxs)(ls.i, {
        waiting: "waiting" === Ys,
        startsAt: qs,
        children: ["tdm" === Ps && (0, ps.jsxs)(ps.Fragment, {
          children: [(0, ps.jsx)(ls.d, {
            label: as(Us.Blue),
            count: Fs,
            cap: zs,
            mine: "Blue" === Xs,
            style: Zs("Blue", "tdm")
          }), (0, ps.jsx)(ls.k, {
            onPad: "" !== Xs
          }), (0, ps.jsx)(ls.d, {
            label: as(Us.Red),
            count: vs,
            cap: zs,
            mine: "Red" === Xs,
            style: Zs("Red", "tdm")
          })]
        }), "ffa" === Ps && (0, ps.jsx)(ls.g, {
          count: bs,
          max: gs
        })]
      })
    }));
    var ys = qs(25),
      Cs = qs(1777),
      es = qs(39512),
      hs = qs(36604),
      Ns = qs(2500),
      us = qs(42427);
    const Vs = (0, Ps.memo)((function(ss) {
      let {
        wire: Ms,
        endsAt: qs,
        leaderboard: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), {
        isTouchScreen: bs
      } = (0, ys.p)(["isTouchScreen"]), [gs, vs] = (0, Ps.useState)(null), [Fs, zs] = (0, Ps.useState)(null), {
        top: Xs
      } = (0, hs.o)(Fs, gs, bs);
      (0, us.b)(gs, Xs);
      const [, , ds, os, , Os, is, Ds, ts, Gs, Zs] = Ms, Us = Os > 0 ? Ys("cubeWarfareHud:firstTo", {
        target: Os
      }) : Ys("cubeWarfareHud:timeLeft");
      return (0, ps.jsxs)("div", {
        ref: vs,
        className: "CubeWarfareScoreBarContainer",
        style: null === Xs ? void 0 : {
          top: Xs
        },
        children: [(0, ps.jsxs)("div", {
          ref: zs,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === Gs[0] && (0, ps.jsx)(rs, {
            myTeam: is,
            redScore: Gs[1],
            blueScore: Gs[2],
            leaderboard: as,
            target: "diamonds" === os ? Os : 0,
            clock: (0, ps.jsx)(ws, {
              endsAt: qs,
              label: Us
            })
          }), "ffa" === Gs[0] && (0, ps.jsx)(ms, {
            myTeam: is,
            myScore: ts,
            myRank: Gs[1],
            playerCount: Gs[2],
            leader: Gs[3],
            second: Gs[4],
            spectating: Ds,
            target: Os,
            clock: (0, ps.jsx)(ws, {
              endsAt: qs,
              label: Us
            })
          })]
        }), null !== Zs && (0, ps.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, ps.jsx)("span", {
            children: Ys("cubeWarfareHud:gungameKills", {
              kills: Zs[0],
              target: Os
            })
          }), "" !== Zs[2] && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, ps.jsx)("span", {
              children: Ys("cubeWarfareHud:nextWeapon")
            }), (0, ps.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, ps.jsx)(Ns.b, {
                itemName: Zs[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Zs && "diamonds" === os && (0, ps.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, ps.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, ps.jsx)(Ns.b, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, ps.jsx)("span", {
            children: Ys("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Zs && "diamonds" !== os && "tdm" === ds && !Ds && (0, ps.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, ps.jsx)("span", {
            children: Ys("cubeWarfareHud:yourScore")
          }), (0, ps.jsx)("b", {
            children: ts
          })]
        })]
      })
    }));

    function ws(ss) {
      let {
        endsAt: Ms,
        label: qs
      } = ss;
      const Ps = (0, os.l)(Ms);
      return (0, ps.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, ps.jsx)("div", {
          className: Xs()("CubeWarfareClockTime", {
            Urgent: Ps < 60
          }),
          children: (0, os.d)(Ps)
        }), (0, ps.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: qs
        })]
      })
    }

    function rs(ss) {
      const {
        t: Ms
      } = (0, Bs.H)(), qs = Ms => ss.leaderboard.filter((ss => ss[2] === Ms)), Ps = {
        team: "Red",
        name: Ms(Us.Red),
        score: ss.redScore,
        members: qs("Red")
      }, as = {
        team: "Blue",
        name: Ms(Us.Blue),
        score: ss.blueScore,
        members: qs("Blue")
      }, [Ys, bs] = "Blue" === ss.myTeam ? [as, Ps] : [Ps, as], gs = (qs, Ps) => (0, ps.jsxs)("div", {
        className: Xs()("CubeWarfareSide", Ps, `Team-${qs.team}`, {
          Mine: qs.team === ss.myTeam
        }),
        style: Zs(qs.team, "tdm"),
        children: [qs.team === ss.myTeam && (0, ps.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Ms("shootingOverlays:you")
        }), (0, ps.jsx)("div", {
          className: "CubeWarfareHeads",
          children: qs.members.map((ss => {
            let [Ms, , , , , , qs] = ss;
            return (0, ps.jsx)("span", {
              className: Xs()("CubeWarfareHead", {
                Dead: !qs
              }),
              children: (0, ps.jsx)(is.d, {
                playerId: Ms
              })
            }, Ms)
          }))
        }), (0, ps.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, ps.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, ps.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: qs.name
            })
          }), (0, ps.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: qs.score
          })]
        }), (0, ps.jsx)(sM, {
          score: qs.score,
          target: ss.target
        })]
      });
      return (0, ps.jsxs)(ps.Fragment, {
        children: [gs(Ys, "Left"), ss.clock, gs(bs, "Right")]
      })
    }

    function ms(ss) {
      var Ms;
      const {
        t: qs
      } = (0, Bs.H)(), Ps = (0, is.p)(), as = null !== (Ms = ss.second) && void 0 !== Ms ? Ms : ss.spectating || ss.playerCount > 1 ? ss.leader : null;
      return (0, ps.jsxs)(ps.Fragment, {
        children: [!ss.spectating && (0, ps.jsxs)("div", {
          className: Xs()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, Ds.Bb)(ss.myTeam)
          },
          children: [(0, ps.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: qs("shootingOverlays:you")
          }), (0, ps.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ps.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, ps.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: qs("cubeWarfareHud:rank", {
                  rank: ss.myRank
                })
              })
            }), (0, ps.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: ss.myScore
            })]
          }), (0, ps.jsx)(sM, {
            score: ss.myScore,
            target: ss.target
          })]
        }), ss.clock, null !== as && (0, ps.jsxs)("div", {
          className: Xs()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, ps.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, ps.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, ps.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== ss.second ? qs("cubeWarfareHud:second") : qs("cubeWarfareHud:leader")
              }), (0, ps.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Ps(as[1])
              })]
            }), (0, ps.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: as[2]
            })]
          }), (0, ps.jsx)(sM, {
            score: as[2],
            target: ss.target
          })]
        })]
      })
    }

    function sM(ss) {
      let {
        score: Ms,
        target: qs
      } = ss;
      return (0, ps.jsx)("div", {
        className: Xs()("CubeWarfareStrip", {
          Progress: qs > 0
        }),
        children: qs > 0 && (0, ps.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Ms/qs)})`
          }
        })
      })
    }
    var MM = qs(39585);
    const qM = (0, Ps.memo)((function(ss) {
      let {
        wire: Ms
      } = ss;
      const {
        isTouchScreen: qs
      } = (0, ys.p)(["isTouchScreen"]);
      return qs ? (0, ps.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, ps.jsx)(PM, {
          wire: Ms,
          touch: !0
        })
      }) : (0, ps.jsx)(MM.g, {
        placement: "bottomLeft",
        children: (0, ps.jsx)(PM, {
          wire: Ms
        })
      })
    }));

    function PM(ss) {
      let {
        wire: Ms,
        touch: qs = !1
      } = ss;
      const {
        t: Ps
      } = (0, Bs.H)(), as = Ms[11], Ys = Ms[12], bs = Ys.findIndex((ss => {
        let [, Ms] = ss;
        return as < Ms
      }));
      return (0, ps.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, ps.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, ps.jsx)(ds.c, {
            name: "crosshairs"
          }), as]
        }), Ys.map(((ss, Ms) => {
          let [gs, vs, Fs, zs, os] = ss;
          const Bs = as >= vs,
            Os = 0 === Ms ? 0 : Ys[Ms - 1][1],
            is = Bs ? 1 : Ms === bs ? Math.max(0, (as - Os) / (vs - Os)) : 0;
          return (0, ps.jsxs)("div", {
            className: Xs()("CubeWarfarePerk", {
              Active: os,
              Reached: Bs,
              Next: Ms === bs
            }),
            children: [(0, ps.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Bs && (0, ps.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${is})`
                }
              }), (0, ps.jsx)(ds.c, {
                name: zs || "lock"
              })]
            }), (0, ps.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, ps.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: Fs || Ps("cubeWarfareHud:tier", {
                  tier: gs
                })
              }), (0, ps.jsxs)("small", {
                children: [Bs && Ps(os ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Bs && !qs && Ps("cubeWarfareHud:toGo", {
                  count: vs - as
                }), !Bs && qs && (0, ps.jsxs)(ps.Fragment, {
                  children: [(0, ps.jsx)(ds.c, {
                    name: "crosshairs"
                  }), " ", vs]
                })]
              })]
            })]
          }, gs)
        }))]
      })
    }
    var aM = qs(42442);
    const YM = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function bM(ss) {
      let {
        store: Ms
      } = ss;
      const qs = zM((0, Ss.f)(Ms, "kill"), 2500),
        Ps = (0, is.p)();
      return qs ? (0, ps.jsx)(vM, {
        victimName: Ps(qs.wire[2]),
        headshot: qs.wire[4],
        killsThisLife: qs.wire[5],
        gold: qs.wire[6]
      }, qs.seq) : null
    }

    function gM(ss) {
      let {
        store: Ms
      } = ss;
      const qs = zM((0, Ss.f)(Ms, "tier"), 3500);
      return qs ? (0, ps.jsx)(FM, {
        tier: qs.wire[1],
        perk: qs.wire[2],
        icon: qs.wire[3]
      }, qs.seq) : null
    }

    function vM(ss) {
      let {
        victimName: Ms,
        headshot: qs,
        killsThisLife: Ps,
        gold: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = YM[Math.min(Ps, YM.length - 1)];
      return (0, ps.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [bs && (0, ps.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Ys(bs)
        }), (0, ps.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, ps.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Ys("cubeWarfareHud:eliminated")
          }), (0, ps.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Ms
          })]
        }), (0, ps.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [as > 0 && (0, ps.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${as}`, (0, ps.jsx)(ds.c, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), qs && (0, ps.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, ps.jsx)(ds.c, {
              name: "crosshairs"
            }), Ys("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function FM(ss) {
      let {
        tier: Ms,
        perk: qs,
        icon: Ps
      } = ss;
      const {
        t: as
      } = (0, Bs.H)();
      return (0, ps.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, ps.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, ps.jsx)(ds.c, {
            name: Ps || "crosshairs"
          })
        }), (0, ps.jsxs)("div", {
          children: [(0, ps.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: as("cubeWarfareHud:tierReached", {
              tier: Ms
            })
          }), (0, ps.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: qs ? as("cubeWarfareHud:perkActive", {
              perk: qs
            }) : as("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function zM(ss, Ms) {
      return (0, aM.e)(ss ? ss.at + Ms : 0), ss && performance.now() - ss.at < Ms ? ss : null
    }
    var XM = qs(3819);

    function dM() {
      var ss, Ms;
      const qs = null === (ss = (0, XM.i)("currencyAmounts")) || void 0 === ss || null === (Ms = ss.gold) || void 0 === Ms ? void 0 : Ms.amount,
        [as, Ys] = (0, Ps.useState)(0),
        bs = (0, Ps.useRef)(qs);
      return (0, Ps.useEffect)((() => {
        void 0 !== qs && void 0 !== bs.current && qs > bs.current && Ys((ss => ss + 1)), bs.current = qs
      }), [qs]), void 0 === qs ? null : (0, ps.jsx)(MM.g, {
        placement: "statBars",
        children: (0, ps.jsxs)("div", {
          className: Xs()("CubeWarfareWallet SmallTextBold", {
            Bump: as > 0
          }),
          children: [(0, ps.jsx)(ds.c, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), qs]
        }, as)
      })
    }

    function oM(ss) {
      let {
        endsAt: Ms
      } = ss;
      return 0 === Ms ? null : (0, ps.jsx)(OM, {
        endsAt: Ms
      }, Ms)
    }

    function BM(ss) {
      let {
        endsAt: Ms
      } = ss;
      return (0, aM.e)(Ms), Ms <= performance.now() ? null : (0, ps.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function OM(ss) {
      let {
        endsAt: Ms
      } = ss;
      const {
        t: qs
      } = (0, Bs.H)(), [as] = (0, Ps.useState)((() => Math.max(0, Ms - performance.now())));
      return (0, aM.e)(Ms), Ms <= performance.now() ? null : (0, ps.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, ps.jsx)(ds.c, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, ps.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [qs("cubeWarfareHud:spawnProtected"), (0, ps.jsx)("small", {
            children: qs("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, ps.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${as}ms`
          }
        })]
      })
    }
    var JM = qs(42436),
      iM = qs(2336);
    const DM = ss => {
      var Ms;
      const qs = null === (Ms = ss.attributes.customAttributes) || void 0 === Ms ? void 0 : Ms.shotsLeft;
      return "number" === typeof qs && ss.clipSize ? (0, ps.jsx)(tM, {
        item: ss,
        shotsLeft: qs,
        clipSize: ss.clipSize
      }) : null
    };

    function tM(ss) {
      let {
        item: Ms,
        shotsLeft: qs,
        clipSize: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = function(ss, Ms, qs) {
        const [as, Ys] = (0, Ps.useState)(null), bs = (0, Ps.useRef)(ss), gs = (0, Ps.useRef)(0);
        return (0, Cs.f)("middleScreenBarInitiate", (ss => {
          let {
            duration: qs
          } = ss;
          qs >= 400 && bs.current < Ms && Ys({
            key: ++gs.current,
            ms: qs
          })
        })), (0, Cs.f)("middleScreenBarRemove", (() => {
          Ys(null)
        })), (0, Ps.useEffect)((() => {
          const Ms = ss > bs.current;
          bs.current = ss, Ms && Ys(null)
        }), [ss]), (0, Ps.useEffect)((() => {
          Ys(null)
        }), [qs]), (0, Ps.useEffect)((() => {
          if (!as) return;
          const ss = window.setTimeout((() => {
            Ys(null)
          }), as.ms);
          return () => {
            window.clearTimeout(ss)
          }
        }), [as]), as
      }(qs, as, Ms.instance), gs = qs <= Math.ceil(.25 * as);
      return (0, ps.jsx)(MM.g, {
        placement: "statBars",
        children: (0, ps.jsxs)("div", {
          className: Xs()("CubeWarfareAmmo", {
            Low: gs,
            Reloading: null !== bs
          }),
          children: [null === bs && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: qs
            }), (0, ps.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${as}`
            })]
          }), null !== bs && (0, ps.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Ys("cubeWarfareHud:reloading"), (0, ps.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${bs.ms}ms`
              }
            }, bs.key)]
          }), (0, ps.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, ps.jsx)(Ns.b, {
              itemName: Ms.name,
              amount: 0,
              gunTransform: "none"
            })
          }), gs && null === bs && (0, ps.jsx)(iM.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function GM(ss) {
      let {
        store: Ms
      } = ss;
      const qs = (0, Ss.f)(Ms, "hud"),
        as = (0, Ss.f)(Ms, "leaderboard"),
        Ys = (0, is.l)();
      ! function(ss) {
        (0, Ps.useEffect)((() => {
          const Ms = (0, es.p)({
              headshot: (Ms, qs) => {
                var Ps;
                const as = performance.now(),
                  Ys = ss.get("killfeed").findLast((ss => {
                    let {
                      at: Ps,
                      wire: Ys
                    } = ss;
                    return Ys[0] === Ms && Ys[1] === qs && as - Ps < 3e3
                  }));
                return null !== (Ps = null === Ys || void 0 === Ys ? void 0 : Ys.wire[3]) && void 0 !== Ps && Ps
              },
              streakLabel: ss => `\xd7${ss}`
            }),
            qs = (0, es.n)(DM);
          return () => {
            Ms(), qs()
          }
        }), [ss])
      }(Ms);
      const bs = qs.wire;
      if (!bs || "match" !== bs[1] || Ys) return null;
      const gs = !bs[7];
      return (0, ps.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, ps.jsx)(Vs, {
          wire: bs,
          endsAt: qs.endsAt,
          leaderboard: as
        }), gs && (0, ps.jsxs)(ps.Fragment, {
          children: [(0, ps.jsx)(qM, {
            wire: bs
          }), (0, ps.jsx)(ZM, {
            store: Ms,
            protectionEndsAt: qs.spawnProtectionEndsAt
          }), (0, ps.jsx)(dM, {}), (0, ps.jsx)(BM, {
            endsAt: qs.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function ZM(ss) {
      let {
        store: Ms,
        protectionEndsAt: qs
      } = ss;
      const {
        isTouchScreen: Ps
      } = (0, ys.p)(["isTouchScreen"]), as = (0, Cs.i)("aimingOverlay", "none"), Ys = (0, ps.jsx)(oM, {
        endsAt: qs
      }), bs = (0, ps.jsx)(gM, {
        store: Ms
      }), gs = (0, ps.jsx)(bM, {
        store: Ms
      });
      if (!Ps) return (0, ps.jsxs)(JM.c, {
        place: "OverHotbar",
        children: [Ys, bs, gs]
      });
      const vs = "sniper" === as;
      return (0, ps.jsxs)(ps.Fragment, {
        children: [(0, ps.jsxs)(JM.c, {
          place: "AboveCrosshair",
          hidden: vs,
          children: [Ys, gs]
        }), (0, ps.jsx)(JM.c, {
          place: "BelowCrosshair",
          hidden: vs,
          children: bs
        })]
      })
    }
    var UM = qs(42457),
      QM = qs(436),
      WM = qs(1785),
      EM = qs(42461),
      cM = qs(42450);

    function SM(ss) {
      var Ms;
      let {
        store: qs,
        variation: Ps,
        state: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = (0, Ss.f)(qs, "death"), gs = (0, Ss.f)(qs, "leaderboard"), vs = (0, is.p)(), Fs = (0, cM.d)(bs, as.alive), [, zs, Xs, os, Os, Ds, Zs, Us, Qs] = null !== Fs && void 0 !== Fs ? Fs : [], Ws = "player" === zs && "" !== Xs, Es = null === (Ms = gs.find((ss => ss[0] === Xs))) || void 0 === Ms ? void 0 : Ms[2];
      return (0, ps.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Ws && Es ? Gs(Es, Ps) : void 0
        },
        children: [(0, ps.jsx)(EM.b, {
          killerId: Ws && null !== Xs && void 0 !== Xs ? Xs : null,
          eyebrow: Ws && Ys(`${ts}killedBy`),
          title: Ws ? vs(null !== os && void 0 !== os ? os : "") : Ys(pM(zs)),
          detail: Os && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, ps.jsx)(Ns.b, {
                itemName: Os,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, ps.jsx)("span", {
              children: Os
            }), Ds && (0, ps.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, ps.jsx)(ds.c, {
                name: "crosshairs"
              }), " ", Ys(`${ts}headshot`)]
            })]
          }),
          state: as
        }), Fs && (0, ps.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, ps.jsx)(is.i, {
            value: String(Zs),
            label: Ys(`${ts}killsThisLife`)
          }), (0, ps.jsx)(is.i, {
            icon: (0, ps.jsx)(ds.c, {
              name: "crosshairs"
            }),
            value: String(Us),
            label: Ys(`${ts}streakPoints`)
          }), (0, ps.jsx)(is.i, {
            icon: (0, ps.jsx)(ds.c, {
              name: "coins"
            }),
            value: `+${Qs}`,
            label: Ys(`${ts}goldEarned`),
            gold: !0
          })]
        }), (0, ps.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, ps.jsx)(WM.c, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              ys.d.set({
                openEverythingMenuName: QM.q.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, ps.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Ys(`${ts}changeLoadout`), (0, ps.jsx)(iM.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, ps.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: as.status
          })]
        })]
      })
    }

    function pM(ss) {
      switch (ss) {
        case "self":
          return `${ts}diedSelf`;
        case "void":
          return `${ts}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var HM = qs(2431);
    const KM = [1, 0, 2],
      nM = [`${ts}place1`, `${ts}place2`, `${ts}place3`],
      IM = [`${ts}place1Short`, `${ts}place2Short`, `${ts}place3Short`],
      kM = {
        streak: `${ts}reasonTimeUp_streak`,
        diamonds: `${ts}reasonTimeUp_diamonds`,
        kills: `${ts}reasonTimeUp_kills`
      },
      xM = {
        streak: null,
        diamonds: `${ts}reasonTarget_diamonds`,
        kills: `${ts}reasonTarget_kills`
      };

    function LM(ss) {
      let {
        store: Ms
      } = ss;
      const qs = (0, Ss.f)(Ms, "roundEnd"),
        Ps = (0, Ss.f)(Ms, "hud").wire,
        as = (0, HM.h)("localPlayerAlive"),
        Ys = (0, os.l)(qs.lobbyAt),
        bs = (0, is.l)();
      return "roundEnd" !== qs.wire[0] || !Ps || !as || Ys <= 0 || bs ? null : (0, ps.jsx)(TM, {
        wire: qs.wire,
        hud: Ps,
        lobbyAt: qs.lobbyAt,
        secondsLeft: Ys
      }, qs.lobbyAt)
    }
    const TM = (0, Ps.memo)((function(ss) {
      let {
        wire: Ms,
        hud: qs,
        lobbyAt: as,
        secondsLeft: Ys
      } = ss;
      const {
        t: bs
      } = (0, Bs.H)(), [gs] = (0, Ps.useState)((() => Math.max(0, as - performance.now()))), vs = (0, is.p)(), [, Fs, zs, os, , Os, Ds, Gs, Qs, Ws, , Es, Ss, Hs, Ks, ns, Is, ks] = Ms, [, , xs, Ls, , Ts, ls, As] = qs, fs = "tdm" === xs, Rs = ss => ss === ls ? bs(`${ts}teamYours`, {
        team: bs(Us[ss])
      }) : bs(Us[ss]);
      return (0, ps.jsxs)("div", {
        className: Xs()("ShootingResults", "win" === Fs ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${ks}ms`,
          "--lobbyElapsedMs": `${Math.max(0,ks-gs)}ms`
        },
        children: [(0, ps.jsx)(is.g, {
          children: lM(bs, Ms, fs, As, vs)
        }), (0, ps.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [fs && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Rs("Red")
            }), (0, ps.jsx)("b", {
              style: Zs("Red", "tdm"),
              children: Gs
            }), (0, ps.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, ps.jsx)("b", {
              style: Zs("Blue", "tdm"),
              children: Qs
            }), (0, ps.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Rs("Blue")
            })]
          }), !fs && ("win" === Fs || "" !== Os) && (0, ps.jsxs)(ps.Fragment, {
            children: [(0, ps.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === Fs ? bs(`${ts}youWonWith`) : bs(`${ts}playerWonWith`, {
                name: vs(Os)
              })
            }), (0, ps.jsx)("b", {
              style: Zs(os, "ffa"),
              children: Ws
            })]
          })]
        }), (0, ps.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: AM(bs, Ds, fs, cs(Ls), Ts)
        }), Es.length > 0 && (0, ps.jsx)("div", {
          className: "ShootingResultsPodium",
          children: KM.filter((ss => ss < Es.length)).map((ss => (0, ps.jsx)(fM, {
            entry: Es[ss],
            place: ss,
            mvp: Es[ss][0] === Ss,
            tdm: fs
          }, ss)))
        }), !As && (0, ps.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, ps.jsx)(is.i, {
            value: String(Hs),
            label: bs(`${ts}kills`)
          }), (0, ps.jsx)(is.i, {
            value: String(Ks),
            label: bs(`${ts}deaths`)
          }), (0, ps.jsx)(is.i, {
            icon: (0, ps.jsx)(ds.c, {
              name: "crosshairs"
            }),
            value: String(ns),
            label: bs(`${ts}bestStreak`)
          }), (0, ps.jsx)(is.i, {
            icon: (0, ps.jsx)(ds.c, {
              name: "coins"
            }),
            value: `+${Is}`,
            label: bs(`${ts}goldEarned`),
            gold: !0
          })]
        }), (0, ps.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, ps.jsx)("span", {
            children: bs(`${ts}backToLobby`, {
              seconds: String(Ys)
            })
          }), (0, ps.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, ps.jsx)("i", {})
          })]
        })]
      })
    }));

    function lM(ss, Ms, qs, Ps, as) {
      const [, Ys, bs, gs, , vs] = Ms;
      return Ps && qs ? ss(`${ts}teamWins`, {
        team: Ws(gs) ? ss(Us[gs]) : gs
      }) : Ps ? "" === vs ? ss(`${ts}matchOver`) : ss(`${ts}playerWins`, {
        name: as(vs)
      }) : "win" === Ys ? ss(`${ts}victory`) : qs || 0 === bs ? ss(`${ts}defeat`) : bs <= nM.length ? ss(nM[bs - 1]) : ss(`${ts}placeNth`, {
        place: String(bs)
      })
    }

    function AM(ss, Ms, qs, Ps, as) {
      switch (Ms) {
        case "timeUp":
          return ss(kM[Ps]);
        case "target": {
          const Ms = xM[Ps];
          return Ms && as > 0 ? ss(Ms, {
            target: String(as)
          }) : ss(`${ts}reasonTarget`)
        }
        case "lastTeam":
          return ss(qs ? `${ts}reasonLastTeam` : `${ts}reasonLastPlayer`)
      }
    }

    function fM(ss) {
      let {
        entry: Ms,
        place: qs,
        mvp: Ps,
        tdm: as
      } = ss;
      const {
        t: Ys
      } = (0, Bs.H)(), bs = (0, is.p)(), [gs, vs, Fs, zs, os] = Ms, Os = (0, is.j)();
      return (0, ps.jsxs)("div", {
        className: Xs()("ShootingPodiumCard", `Place${qs+1}`, {
          Mvp: Ps,
          Mine: gs === Os,
          Team: as
        }),
        style: as ? Zs(Fs, "tdm") : void 0,
        children: [Ps && (0, ps.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, ps.jsx)(ds.c, {
            name: "crown"
          })
        }), (0, ps.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, ps.jsx)(is.d, {
            playerId: gs
          })
        }), (0, ps.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Ys(IM[qs]), Ps && ` \xb7 ${Ys(`${ts}mvp`)}`]
        }), (0, ps.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: bs(vs)
        }), (0, ps.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Ys(`${ts}podiumStats`, {
            kills: String(zs),
            score: String(os)
          })
        })]
      })
    }

    function RM(ss) {
      var Ms, qs;
      let {
        store: as,
        variation: Ys
      } = ss;
      const gs = "lobby" !== (null !== (Ms = null === (qs = (0, Ss.f)(as, "hud").wire) || void 0 === qs ? void 0 : qs[1]) && void 0 !== Ms ? Ms : "lobby");
      return (0, UM.e)(gs), (0, Ps.useEffect)((() => (0, bs.K)((ss => (0, ps.jsx)(SM, {
        store: as,
        variation: Ys,
        state: ss
      })))), [as, Ys]), (0, ps.jsx)(LM, {
        store: as
      })
    }

    function yM(ss) {
      return (0, ps.jsxs)(ps.Fragment, {
        children: [(0, ps.jsx)(GM, {
          ...ss
        }), (0, ps.jsx)(RM, {
          ...ss
        }), (0, ps.jsx)(fs, {
          ...ss
        })]
      })
    }
    const CM = "CubeWarfareUi",
      eM = "CubeWarfareFfa",
      hM = function(ss, Ms, qs, Ys) {
        let {
          localPlayerId: zs
        } = Ys;
        const Xs = new Ls,
          ds = "tdm" === qs ? "tdm" : "ffa";
        let os = null,
          Bs = null,
          Os = null;
        return {
          onCreate: ss => {
            document.body.classList.add(CM), document.body.classList.toggle(eM, "ffa" === ds), Bs = new vs.e(ss, zs), Os = (0, Fs.f)(ss), os = (0, bs.L)((0, Ps.createElement)(Ps.Fragment, null, (0, Ps.createElement)(gs.b, {
              controller: Bs
            }), (0, Ps.createElement)(yM, {
              store: Xs,
              votes: Os,
              variation: ds
            })), {
              content: (0, Ps.createElement)(ns, {
                store: Xs,
                variation: ds
              })
            })
          },
          onClose: () => {
            var ss, Ms, qs;
            document.body.classList.remove(CM, eM), null === (ss = os) || void 0 === ss || ss(), os = null, null === (Ms = Bs) || void 0 === Ms || Ms.dispose(), Bs = null, null === (qs = Os) || void 0 === qs || qs.dispose(), Os = null
          },
          onAfterRender: (ss, Ms) => {
            var qs;
            null === (qs = Bs) || void 0 === qs || qs.frame(Ms.cameraHeading)
          },
          onReceivedMessageFromServer: (ss, Ms) => {
            if (Xs.BX(ss, Ms), ss === as) {
              var qs;
              const ss = Xs.get("lobby").wire;
              null === (qs = Os) || void 0 === qs || qs.onCards("lobby" === ss[0] ? ss[9] : [])
            }
          }
        }
      }
  },
  42436: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(39585),
      bs = qs(1552);

    function gs(ss) {
      let {
        place: Ms,
        hidden: qs = !1,
        children: Ps
      } = ss;
      return "OverHotbar" !== Ms ? (0, bs.jsx)("div", {
        className: as()("ClientGameCentreSlot", Ms, {
          Hidden: qs
        }),
        children: Ps
      }) : (0, bs.jsx)(Ys.g, {
        children: (0, bs.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, bs.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Ps
          })
        })
      })
    }
  },
  42644: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(60),
      as = qs(1552);
    const Ys = (0, Ps.memo)((function(ss) {
      let {
        controller: Ms
      } = ss;
      return (0, as.jsxs)("div", {
        className: "DamageFeedback",
        ref: Ms.bindElement,
        children: [(0, as.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, as.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, as.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42637: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs
    });
    var Ps = qs(28);
    const as = "DamageFeedbackArcsShown",
      Ys = .45,
      bs = .2;
    class gs {
      constructor(ss, Ms) {
        let {
          arcs: qs = !0,
          edgeGlow: as = !0,
          lowHealthShade: Ys = !0,
          enabled: bs = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ss, this.localPlayerId = Ms, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.MY = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ss => {
          var Ms, qs;
          this.clearHits(), this.root = ss, this.lowLayer = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackLow")) && void 0 !== Ms ? Ms : null, this.arcLayer = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.querySelector(".DamageFeedbackArcs")) && void 0 !== qs ? qs : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: qs,
          edgeGlow: as,
          lowHealthShade: Ys
        }, this.enabled = bs, this.token = Ps.l.subscribe("damagedByOtherPlayer", (ss => {
          let {
            direction: Ms,
            ma: qs
          } = ss;
          this.onHurt(Ms, qs)
        })), this.syncHealth(), this.showCustomDamage()
      }
      WU(ss) {
        ss !== this.enabled && (this.enabled = ss, this.showCustomDamage(), ss || this.clearHits(), this.showRoot())
      }
      frame(ss) {
        this.syncHealth(), this.cameraHeading = ss;
        for (const Ms of this.arcs) this.drawArcAngle(Ms)
      }
      dispose() {
        Ps.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(as)
      }
      showCustomDamage() {
        document.body.classList.toggle(as, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ss = this.api.getClientOption(this.localPlayerId, "_health"),
          Ms = this.api.getClientOption(this.localPlayerId, "_shield"),
          qs = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ss, this.readHealth) && Object.is(Ms, this.readShield) && Object.is(qs, this.readMaxHealth)) return;
        if (this.readHealth = ss, this.readShield = Ms, this.readMaxHealth = qs, null === ss || void 0 === ss || !qs) return this.lastHealthPool = null, this.maxHealth = null, this.MY = 1, this.dead = !1, void this.drawLow();
        const Ps = ss + (null !== Ms && void 0 !== Ms ? Ms : 0);
        if (null !== this.lastHealthPool && Ps < this.lastHealthPool) {
          const ss = performance.now(),
            Ms = (this.lastHealthPool - Ps) / qs;
          this.lastDrop = ss - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Ms,
            at: this.lastDrop.at
          } : {
            frac: Ms,
            at: ss
          }
        }
        this.dead = ss <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ps, this.maxHealth = qs, this.MY = ss > 0 ? ss / qs : 1, this.drawLow()
      }
      onHurt(ss, Ms) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const qs = Math.min(1, this.takeDamageFrac(Ms) / .3);
        null !== ss && this.parts.arcs && this.showArc(ss, qs), this.parts.edgeGlow && this.flashEdge(null === ss ? null : ss - this.cameraHeading, .4 + .6 * qs)
      }
      takeDamageFrac(ss) {
        if (void 0 !== ss && this.maxHealth) return ss / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Ms
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Ms
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ss = Fs((Ys - this.MY) / .25),
          Ms = Fs((bs - this.MY) / .15000000000000002),
          qs = this.MY < Ys;
        this.lowLayer.classList.toggle("Active", qs), this.lowLayer.classList.toggle("Critical", this.MY < bs), this.lowLayer.style.opacity = String(qs ? .55 + .3 * ss + .15 * Ms : 0)
      }
      showArc(ss, Ms) {
        var qs, Ps;
        if (!this.arcLayer) return;
        let as = this.arcs.find((Ms => vs(Ms.direction, ss) < .6));
        if (!as) {
          const Ms = document.createElement("div");
          Ms.className = "DamageFeedbackArc", Ms.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Ms), as = {
            element: Ms,
            direction: ss,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(as)
        }
        as.direction = ss, this.drawArcAngle(as);
        const Ys = as.fade ? Number(getComputedStyle(as.element).opacity) : 0;
        null === (qs = as.fade) || void 0 === qs || qs.cancel(), null === (Ps = as.pop) || void 0 === Ps || Ps.cancel(), as.element.style.opacity = "1";
        const bs = as.element.animate([{
          opacity: Ys
        }, {
          opacity: 1
        }], 144);
        as.fade = bs, as.pop = as.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Ms
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gs = as;
        bs.onfinish = () => {
          if (gs.fade !== bs) return;
          const ss = gs.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ss.startTime = bs.startTime, gs.fade = ss, ss.onfinish = () => {
            gs.fade === ss && (gs.element.remove(), zs(this.arcs, gs))
          }
        }
      }
      drawArcAngle(ss) {
        const Ms = ss.direction - this.cameraHeading;
        (null === ss.drawnAngle || Math.abs(Ms - ss.drawnAngle) > .005) && (ss.drawnAngle = Ms, ss.element.style.rotate = `${Ms}rad`)
      }
      flashEdge(ss, Ms) {
        var qs, Ps, as;
        if (!this.root) return;
        let Ys = this.flashes.find((Ms => null === Ms.angle || null === ss ? Ms.angle === ss : vs(Ms.angle, ss) < .5));
        if (!Ys) {
          const Ms = document.createElement("div");
          Ms.className = "DamageFeedbackFlash";
          const qs = Ms.appendChild(document.createElement("div"));
          qs.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Ms, this.arcLayer), Ys = {
            element: Ms,
            glow: qs,
            angle: ss,
            level: 0,
            animation: null
          }, this.flashes.push(Ys)
        }
        const bs = null === (qs = Ys.animation) || void 0 === qs || null === (Ps = qs.effect) || void 0 === Ps ? void 0 : Ps.getComputedTiming().progress,
          gs = null === bs || void 0 === bs ? 0 : Ys.level * (1 - bs);
        Ys.level = Math.min(1, Math.max(Ms, gs + .6 * Ms)), Ys.angle = ss;
        const {
          x: Fs,
          y: Xs,
          rx: ds,
          ry: os
        } = function(ss, Ms) {
          const qs = window.innerWidth,
            Ps = window.innerHeight;
          if (null === ss) return {
            x: qs / 2,
            y: Ps / 2,
            rx: 0,
            ry: 0
          };
          const as = Math.sin(ss),
            Ys = -Math.cos(ss),
            bs = qs / 2 / Math.max(1e-6, Math.abs(as)),
            gs = Ps / 2 / Math.max(1e-6, Math.abs(Ys)),
            vs = Math.min(bs, gs),
            Fs = Math.round(qs / 2 + as * vs),
            zs = Math.round(Ps / 2 + Ys * vs),
            Xs = Ps / 100 * (.85 + .25 * Ms),
            ds = bs <= gs,
            os = Math.round((ds ? 30 : 74) * Xs),
            Bs = Math.round((ds ? 58 : 26) * Xs);
          return {
            x: Fs,
            y: zs,
            rx: os,
            ry: Bs
          }
        }(ss, Ys.level), {
          style: Bs
        } = Ys.glow;
        Ys.glow.classList.toggle("Everywhere", null === ss), Bs.setProperty("--glowX", `${Fs}px`), Bs.setProperty("--glowY", `${Xs}px`), Bs.setProperty("--glowRx", `${ds}px`), Bs.setProperty("--glowRy", `${os}px`), Ys.element.style.transformOrigin = `${Fs}px ${Xs}px`, null === (as = Ys.animation) || void 0 === as || as.cancel();
        const Os = Ys.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ys.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ys.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ys.level
        });
        Ys.animation = Os;
        const is = Ys;
        Os.onfinish = () => {
          is.animation === Os && (is.element.remove(), zs(this.flashes, is))
        }
      }
      clearHits() {
        for (const Ps of this.arcs) {
          var ss, Ms;
          null === (ss = Ps.fade) || void 0 === ss || ss.cancel(), Ps.fade = null, null === (Ms = Ps.pop) || void 0 === Ms || Ms.cancel(), Ps.element.remove()
        }
        this.arcs.length = 0;
        for (const Ps of this.flashes) {
          var qs;
          null === (qs = Ps.animation) || void 0 === qs || qs.cancel(), Ps.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function vs(ss, Ms) {
      return Math.abs(Math.atan2(Math.sin(ss - Ms), Math.cos(ss - Ms)))
    }

    function Fs(ss) {
      return Math.max(0, Math.min(1, ss))
    }

    function zs(ss, Ms) {
      const qs = ss.indexOf(Ms); - 1 !== qs && ss.splice(qs, 1)
    }
  },
  42416: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(2431),
      as = qs(42401),
      Ys = qs(1552);

    function bs(ss) {
      let {
        status: Ms,
        cards: qs
      } = ss;
      const bs = (0, Ps.h)("localPlayerAlive");
      return (0, as.l)() ? null : (0, Ys.jsxs)(Ys.Fragment, {
        children: [Ms, bs && qs]
      })
    }
  },
  42420: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      g: () => Ds,
      i: () => os,
      k: () => is
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1713),
      gs = qs(36604),
      vs = qs(39622),
      Fs = qs(25),
      zs = qs(1467),
      Xs = qs(1552);
    const ds = 10;

    function os(ss) {
      let {
        waiting: Ms,
        startsAt: qs,
        children: as
      } = ss;
      const [Ys, bs] = (0, Ps.useState)(null), [vs, Fs] = (0, Ps.useState)(null), {
        top: zs
      } = (0, gs.o)(Ys, vs);
      return (0, Xs.jsx)("div", {
        ref: Fs,
        className: "LobbyStatusContainer",
        style: null === zs ? void 0 : {
          top: zs
        },
        children: (0, Xs.jsxs)("div", {
          ref: bs,
          className: "LobbyStatus",
          children: [(0, Xs.jsx)(Bs, {
            waiting: Ms,
            startsAt: qs
          }), void 0 !== as && (0, Xs.jsx)("div", {
            className: "LobbyStatusRow",
            children: as
          })]
        })
      })
    }

    function Bs(ss) {
      let {
        waiting: Ms,
        startsAt: qs
      } = ss;
      const {
        t: Ps
      } = (0, zs.H)(), as = (0, vs.l)(Ms ? 0 : qs);
      return (0, Xs.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Ms && (0, Xs.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Ps("clientGameLobby:waiting")
        }), !Ms && (0, Xs.jsxs)(Xs.Fragment, {
          children: [(0, Xs.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Ps("clientGameLobby:startingIn")
          }), (0, Xs.jsx)("span", {
            className: Ys()("LobbyCountdownTime", {
              Soon: as < ds
            }),
            children: (0, vs.d)(as)
          })]
        })]
      })
    }

    function Os(ss) {
      let {
        count: Ms,
        cap: qs,
        mine: Ps,
        style: as,
        label: bs,
        className: gs,
        title: vs
      } = ss;
      const {
        t: Fs
      } = (0, zs.H)();
      return (0, Xs.jsxs)("span", {
        className: Ys()("LobbyPad", gs, {
          Mine: Ps,
          Full: Ms >= qs
        }),
        style: as,
        title: vs,
        children: [bs, (0, Xs.jsx)("span", {
          className: "LobbyPadCount",
          children: Fs("clientGameLobby:teamCount", {
            count: Ms,
            cap: qs
          })
        })]
      })
    }

    function is(ss) {
      let {
        onPad: Ms
      } = ss;
      const {
        t: qs
      } = (0, zs.H)(), {
        isTouchScreen: Ps
      } = (0, Fs.p)(["isTouchScreen"]);
      return (0, Xs.jsx)("span", {
        className: "LobbyTeamHint",
        children: qs(Ps ? "clientGameLobby:teamHintTouch" : Ms ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function Ds(ss) {
      let {
        count: Ms,
        max: qs
      } = ss;
      const {
        t: Ps
      } = (0, zs.H)();
      return (0, Xs.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Xs.jsx)(bs.c, {
          name: "user-group"
        }), Ps("clientGameLobby:players", {
          count: Ms,
          max: qs
        })]
      })
    }
  },
  42386: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      f: () => vs
    });
    var Ps = qs(42389),
      as = qs(41539),
      Ys = qs(28);
    const bs = "clientGame:mapVote";
    class gs {
      constructor(ss, Ms) {
        this.ez = ss, this.api = Ms, this.view = {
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
        const Ms = ss.map((ss => ss[0])).join("\n");
        if (Ms !== this.cardsKey) return this.cardsKey = Ms, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const qs = this.view.pending;
        if (null === qs) return;
        const Ps = ss.find((ss => ss[0] === qs));
        (!Ps || Ps[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const ss = this.view.pending;
        this.unsent && null !== ss && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Ps.b, {
          lobbyMapKey: ss
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== ss || this.set({
            ...this.view,
            pending: null
          })
        }), as.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(ss) {
        this.view = ss, this.ez(ss)
      }
    }

    function vs(ss) {
      return new gs((ss => {
        Ys.l.ez(bs, ss, !0)
      }), ss)
    }
  },
  42424: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Cs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(42389),
      gs = qs(39585),
      vs = qs(1713),
      Fs = qs(36435),
      zs = qs(2453),
      Xs = qs(2446),
      ds = qs(6597),
      os = qs(3729),
      Bs = qs(2336),
      Os = qs(5881),
      is = qs(4107),
      Ds = qs(1777),
      ts = qs(1567),
      Gs = qs(1576),
      Zs = qs(25),
      Us = qs(2431),
      Qs = qs(1467),
      Ws = qs(1812),
      Es = qs(42386),
      cs = qs(3933),
      Ss = qs(2514),
      ps = qs(5226),
      Hs = qs(1359),
      Ks = qs(28);
    const ns = 4,
      Is = 1e3,
      ks = [".LobbyStatus"],
      xs = [...ks, ".ChatIconWrapper", ".ChatInputWrapper"],
      Ls = [...xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ts = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ls = [...Ts, ".HotBarContainer.Touch .TouchInventoryKey"];
    var As = qs(1552);
    const fs = "mapVoteStrip",
      Rs = 8;

    function ys() {
      const ss = (0, ts.q)();
      return 1 === ss.length && ss[0] === fs && ((0, ts.u)(fs), !0)
    }

    function Cs(ss) {
      var Ms, qs, as, ds, os;
      let {
        maps: ts,
        myVoteWeight: Us,
        votes: Rs,
        imageDir: Cs,
        mutationLabel: hs,
        className: Ns
      } = ss;
      const {
        t: us
      } = (0, Qs.H)(), Vs = Us > 1, ws = (0, zs.g)(), rs = !Vs && ws, [ms, sM] = (0, Ps.useState)(null), MM = (0, Ds.i)(Es.c, Rs.getView()), {
        isTouchScreen: qM,
        openInGameMenuName: PM,
        openEverythingMenuName: aM,
        loadingOverlayVisible: YM
      } = (0, Zs.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), bM = function(ss, Ms) {
        const [qs, as] = (0, Ps.useState)(null);
        return (0, Ps.useLayoutEffect)((() => {
          if (!ss) return;
          const qs = () => {
            const qs = ss.getBoundingClientRect(),
              Ps = ss => [...document.querySelectorAll(ss.join(","))].flatMap((ss => {
                const Ms = ss.getBoundingClientRect(),
                  Ps = (Ms.left + Ms.right) / 2,
                  as = (0, Ss.c)(ss) && !ss.closest(".HudPreviewStage");
                return Ms.width > 0 && Ms.height > 0 && Ps > qs.left && Ps < qs.right && as ? [Ms] : []
              })),
              Ys = Ms && matchMedia("(orientation: portrait)").matches,
              bs = Ms && ((0, Hs.g)(window.innerWidth, window.innerHeight) || matchMedia(Hs.b).matches);
            let gs = Ys ? xs : ks;
            bs && (gs = Ls);
            let vs = 0;
            for (const ss of Ps(gs)) vs = Math.max(vs, ss.bottom);
            let Fs = Ys && !bs ? window.innerHeight / 2 : window.innerHeight;
            for (const ss of Ps(bs ? Ts : ls)) Fs = Math.min(Fs, ss.top);
            const zs = {
              top: vs + ns,
              bottom: Math.max(vs + ns, Fs - ns)
            };
            as((ss => (null === ss || void 0 === ss ? void 0 : ss.top) === zs.top && ss.bottom === zs.bottom ? ss : zs))
          };
          let Ps = 0;
          const Ys = () => {
            cancelAnimationFrame(Ps), Ps = requestAnimationFrame(qs)
          };
          qs();
          const bs = setInterval(qs, Is);
          window.addEventListener("resize", Ys);
          const gs = [(0, Ks.o)(cs.c, Ys), (0, Ks.o)(ps.c, Ys)];
          return () => {
            clearInterval(bs), cancelAnimationFrame(Ps), window.removeEventListener("resize", Ys);
            for (const ss of gs) ss()
          }
        }), [ss, Ms]), qs
      }(ms, qM), gM = null !== PM || null !== aM, vM = (0, is.c)(), FM = !qM && !MM.hidden && !gM && !vM;
      (0, Os.c)(!0, FM, fs, !0);
      const zM = FM && !YM;
      (0, Ps.useEffect)((() => {
        if (!zM) return;
        const ss = ss => {
          var Ms;
          ss.isTrusted && "mouse" === ss.pointerType && ss.target === (null === (Ms = (0, Gs.Z)().gameRender()) || void 0 === Ms ? void 0 : Ms.canvas) && ys() && Rs.setHidden(!0)
        };
        return window.addEventListener("pointerdown", ss, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", ss, {
            capture: !0
          })
        }
      }), [zM, Rs]);
      const XM = rs && !YM;
      (0, Ps.useEffect)((() => {
        XM && (0, Xs.c)()
      }), [XM]);
      const dM = null !== (Ms = null !== (qs = MM.pending) && void 0 !== qs ? qs : null === (as = ts.find((ss => ss[6]))) || void 0 === as ? void 0 : as[0]) && void 0 !== Ms ? Ms : null,
        oM = null !== (ds = null === (os = ts.find((ss => ss[0] === dM))) || void 0 === os ? void 0 : os[1]) && void 0 !== ds ? ds : null;
      return YM ? null : MM.hidden ? (0, As.jsx)(gs.g, {
        children: (0, As.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Ws.h)((() => {
            Rs.setHidden(!1)
          }), "pointerup"),
          children: [(0, As.jsx)("span", {
            className: "MapVoteChipLabel",
            children: us("clientGameLobby:mapVote")
          }), (0, As.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== oM && void 0 !== oM ? oM : us("clientGameLobby:notVoted")
          }), !qM && (0, As.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [us("clientGameLobby:voteInShop"), (0, As.jsx)(Bs.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, As.jsx)(vs.c, {
            name: "angle-up"
          })]
        })
      }) : (0, As.jsx)("div", {
        className: Ys()("MapVoteOverlay", {
          Touch: qM
        }),
        style: null === bM ? void 0 : {
          top: bM.top,
          height: bM.bottom - bM.top
        },
        children: (0, As.jsxs)("div", {
          ref: sM,
          className: Ys()("MapVoteStrip", Ns, {
            Touch: qM
          }),
          children: [(0, As.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, As.jsx)("span", {
              className: "MapVoteTitle",
              children: us("clientGameLobby:voteTitle")
            }), (0, As.jsx)("span", {
              className: "MapVoteHint",
              children: us("clientGameLobby:voteHint")
            }), (0, As.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Ws.h)((() => {
                Rs.setHidden(!0)
              }), "pointerup"),
              children: [us("clientGameLobby:hide"), (0, As.jsx)(vs.c, {
                name: "angle-down"
              })]
            })]
          }), Vs && (0, As.jsx)("div", {
            className: "MapVoteHyperLine",
            children: us("hyperMapVote:yourVoteCounts")
          }), (0, As.jsxs)("div", {
            className: "MapVoteCards",
            style: {
              "--map-cards": ts.length
            },
            children: [ts.map(((ss, Ms) => (0, As.jsx)(es, {
              map: ss,
              chance: (0, bs.c)(ts, Ms),
              mine: dM === ss[0],
              onVote: ss => {
                Rs.vote(ss), ys()
              },
              showHeads: !qM,
              imageDir: Cs,
              mutationLabel: hs(ss[3])
            }, ss[0]))), rs && (0, As.jsx)(Fs.d, {
              title: us("hyperMapVote:popupTitle"),
              buttonText: us("homePage:getHyperRank"),
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Xs.b)()
              }
            })]
          })]
        })
      })
    }

    function es(ss) {
      let {
        map: Ms,
        chance: qs,
        mine: as,
        onVote: bs,
        showHeads: gs,
        imageDir: Fs,
        mutationLabel: zs
      } = ss;
      const {
        t: Xs
      } = (0, Qs.H)(), [os, Bs, Os, , is, , , Ds, ts] = Ms, [Gs, Zs] = (0, Ps.useState)(!1);
      return (0, As.jsxs)("button", {
        type: "button",
        className: Ys()("MapVoteCard", {
          Mine: as
        }),
        "aria-pressed": as,
        ...(0, Ws.h)((() => {
          as || bs(os)
        }), "pointerup"),
        children: [(0, As.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ts && (0, As.jsx)(ds.e, {
            game: {
              schematicId: ts
            }
          }), null === ts && !Gs && (0, As.jsx)("img", {
            alt: "",
            src: `/textures/games/${Fs}/${Os}`,
            onError: () => {
              Zs(!0)
            }
          }), is && (0, As.jsx)("span", {
            className: "MapVoteCardNew",
            children: Xs("clientGameLobby:new")
          }), null !== zs && (0, As.jsx)("span", {
            className: "MapVoteCardMutation",
            children: zs
          }), !as && (0, As.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Xs("clientGameLobby:vote")
          }), as && (0, As.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, As.jsx)(vs.c, {
              name: "check"
            })
          })]
        }), (0, As.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, As.jsx)("span", {
            className: "MapVoteCardName",
            children: Bs
          }), (0, As.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [Ds.length, (0, As.jsx)(vs.c, {
              name: "user"
            })]
          })]
        }), (0, As.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, As.jsx)("i", {
            style: {
              width: `${qs}%`
            }
          })
        }), (0, As.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [gs && (0, As.jsx)(hs, {
            voters: Ds
          }), (0, As.jsx)("span", {
            className: "MapVoteCardChance",
            children: Xs("clientGameLobby:chance", {
              percent: qs
            })
          })]
        })]
      })
    }

    function hs(ss) {
      let {
        voters: Ms
      } = ss;
      const qs = (0, Us.h)("players");
      return (0, As.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Ms.slice(0, Rs).map((ss => {
          var Ms;
          const Ps = null === (Ms = qs.byId[ss]) || void 0 === Ms ? void 0 : Ms.cosmetics;
          return Ps && (0, As.jsx)(os.c, {
            cosmetics: Ps
          }, ss)
        }))
      })
    }
  },
  42397: (ss, Ms, qs) => {
    qs.d(Ms, {
      i: () => ds,
      e: () => Bs,
      f: () => os
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1785),
      gs = qs(5876),
      vs = qs(6604),
      Fs = qs(3841),
      zs = qs(42401),
      Xs = qs(1552);

    function ds(ss) {
      let {
        titleId: Ms,
        title: qs,
        meta: Ps,
        leading: vs,
        className: zs,
        children: ds,
        footer: os
      } = ss;
      return (0, Xs.jsx)(gs.b, {
        close: Fs.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Xs.jsxs)("section", {
          className: as()("MatchBoard", zs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ms,
          children: [(0, Xs.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [vs, (0, Xs.jsxs)("h2", {
              id: Ms,
              className: "SmallTextBold",
              children: [(0, Xs.jsx)(Ys.c, {
                name: "list"
              }), qs]
            }), (0, Xs.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Ps
            }), (0, Xs.jsx)(bs.f, {
              className: "MatchBoardClose",
              onClick: Fs.o
            })]
          }), (0, Xs.jsx)("div", {
            className: "MatchBoardColumns",
            children: ds
          }), os && (0, Xs.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: os
          })]
        })
      })
    }

    function os(ss) {
      let {
        columns: Ms,
        teamStyle: qs,
        rows: Ps,
        getRowKey: Ys,
        renderRow: bs,
        className: gs
      } = ss;
      return (0, Xs.jsx)("div", {
        className: as()("MatchBoardColumn", gs),
        style: qs,
        children: (0, Xs.jsx)(vs.e, {
          className: as()("MatchBoardTable", {
            Team: void 0 !== qs
          }),
          columns: Ms,
          rows: Ps,
          getRowKey: Ys,
          renderRow: bs
        })
      })
    }

    function Bs(ss) {
      let {
        playerId: Ms,
        name: qs,
        mine: Ps,
        dead: Ys,
        values: bs,
        lead: gs,
        note: vs,
        style: Fs
      } = ss;
      return (0, Xs.jsxs)("tr", {
        className: as()({
          Mine: Ps,
          Dead: Ys
        }),
        style: Fs,
        children: [(0, Xs.jsx)("td", {
          children: (0, Xs.jsxs)("span", {
            className: "MatchBoardName",
            children: [gs, (0, Xs.jsx)(zs.d, {
              playerId: Ms
            }), (0, Xs.jsx)("span", {
              className: "MatchBoardNameText",
              children: qs
            }), vs && (0, Xs.jsx)("small", {
              className: "MatchBoardNote",
              children: vs
            })]
          })
        }), bs.map(((ss, Ms) => (0, Xs.jsx)("td", {
          children: ss
        }, Ms)))]
      })
    }
  },
  42465: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1713),
      bs = qs(1552);
    const gs = 19,
      vs = 2 * Math.PI * gs;

    function Fs(ss) {
      let {
        secondsLeft: Ms,
        totalSeconds: qs,
        done: Ps,
        className: Fs
      } = ss;
      const zs = qs > 0 ? Math.min(1, Ms / qs) : 0;
      return (0, bs.jsxs)("div", {
        className: as()("MatchCountdownRing", Fs),
        children: [(0, bs.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, bs.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: gs
          }), (0, bs.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: gs,
            strokeDasharray: vs,
            strokeDashoffset: vs * (1 - (Ps ? 0 : zs))
          })]
        }), (0, bs.jsxs)("b", {
          className: "FullyFancyText",
          children: [Ps && (0, bs.jsx)(Ys.c, {
            name: "check"
          }), !Ps && Ms]
        })]
      })
    }
  },
  42461: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(1713),
      as = qs(42465),
      Ys = qs(42401),
      bs = qs(1552);

    function gs(ss) {
      let {
        killerId: Ms,
        eyebrow: qs,
        title: gs,
        detail: vs,
        state: Fs
      } = ss;
      return (0, bs.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Ms && (0, bs.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, bs.jsx)(Ys.d, {
            playerId: Ms
          })
        }), null === Ms && (0, bs.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, bs.jsx)(Ps.c, {
            name: "skull"
          })
        }), (0, bs.jsxs)("div", {
          className: "MatchDeathWho",
          children: [qs && (0, bs.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: qs
          }), (0, bs.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: gs
          }), vs && (0, bs.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: vs
          })]
        }), (0, bs.jsx)(as.d, {
          secondsLeft: Fs.secondsLeft,
          totalSeconds: Fs.totalSeconds,
          done: Fs.alive || Fs.secondsLeft <= 0
        })]
      })
    }
  },
  42401: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs,
      g: () => Os,
      i: () => Bs,
      j: () => ds,
      l: () => os,
      p: () => zs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(2431),
      gs = qs(3729),
      vs = qs(1519),
      Fs = qs(1552);

    function zs() {
      const ss = (0, bs.h)("hiddenPlayerNames");
      return (0, Ps.useCallback)((Ms => "" === Ms ? "" : (0, vs.d)(Ms, ss)), [ss])
    }

    function Xs(ss) {
      var Ms;
      let {
        playerId: qs
      } = ss;
      const Ps = null === (Ms = (0, bs.h)("players").byId[qs]) || void 0 === Ms ? void 0 : Ms.cosmetics;
      return (0, Fs.jsx)(gs.c, {
        cosmetics: null !== Ps && void 0 !== Ps ? Ps : {}
      })
    }

    function ds() {
      return (0, bs.f)("players", (ss => ss.localId))
    }

    function os() {
      return (0, bs.f)("connectedGame", (ss => ss.replay))
    }

    function Bs(ss) {
      let {
        icon: Ms,
        value: qs,
        label: Ps,
        gold: as = !1
      } = ss;
      return (0, Fs.jsxs)("div", {
        className: "MatchStat",
        children: [(0, Fs.jsxs)("b", {
          className: Ys()("FullyFancyText", {
            Gold: as
          }),
          children: [Ms, qs]
        }), (0, Fs.jsx)("span", {
          className: "SmallTextBold",
          children: Ps
        })]
      })
    }

    function Os(ss) {
      let {
        children: Ms
      } = ss;
      return (0, Fs.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Ms
      })
    }
  },
  42457: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(60),
      as = qs(3841);

    function Ys(ss) {
      (0, Ps.useEffect)((() => {
        if (!ss) return;
        const Ms = (0, as.H)(as.A);
        return () => {
          Ms(), (0, as.n)()
        }
      }), [ss])
    }
  },
  42450: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      d: () => bs
    });
    var Ps = qs(60);
    const as = 3e3;

    function Ys(ss, Ms) {
      return ss >= Ms - as
    }

    function bs(ss, Ms) {
      var qs;
      const as = (0, Ps.useRef)(performance.now()),
        bs = (0, Ps.useRef)(Ms);
      !Ms && bs.current && (as.current = performance.now()), bs.current = Ms;
      const gs = (0, Ps.useRef)(null);
      return ss && Ys(ss.at, as.current) && (gs.current = {
        diedAt: as.current,
        wire: ss.wire
      }), (null === (qs = gs.current) || void 0 === qs ? void 0 : qs.diedAt) === as.current ? gs.current.wire : null
    }
  },
  42427: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => vs
    });
    var Ps = qs(60),
      as = qs(36604),
      Ys = qs(2114);
    const bs = "--clientGameKillfeedOffset",
      gs = .3;

    function vs(ss, Ms) {
      (0, Ps.useLayoutEffect)((() => {
        if (!ss || null === Ms) return;
        let qs = null;
        const Ps = ss => {
            qs = ss, null === ss ? document.body.style.removeProperty(bs) : document.body.style.setProperty(bs, `${ss}px`)
          },
          vs = () => {
            var Ms;
            const bs = document.querySelector(".InGameUi .Killfeed");
            if (!bs) return void Ps(null);
            const vs = gs * (0, Ys.getRemInPx)(),
              Fs = bs.getBoundingClientRect().top - (null !== (Ms = qs) && void 0 !== Ms ? Ms : vs);
            Ps(Math.max(Math.ceil(vs), Math.ceil(ss.getBoundingClientRect().bottom + as.c - Fs)))
          },
          Fs = new ResizeObserver(vs);
        Fs.observe(ss);
        const zs = document.querySelector(`.InGameUi .${as.g}`);
        return zs && Fs.observe(zs), vs(), window.addEventListener("resize", vs), () => {
          Fs.disconnect(), window.removeEventListener("resize", vs), Ps(null)
        }
      }), [ss, Ms])
    }
  },
  42442: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(60);

    function as(ss) {
      const [Ms, qs] = (0, Ps.useReducer)((ss => ss + 1), 0);
      (0, Ps.useEffect)((() => {
        const Ms = ss - performance.now();
        if (0 === ss || Ms <= 0) return;
        const Ps = window.setTimeout(qs, Math.ceil(Ms));
        return () => {
          window.clearTimeout(Ps)
        }
      }), [ss, Ms])
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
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

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  42389: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => as
    });
    const Ps = "lobbyMapVote";

    function as(ss, Ms) {
      const qs = ss.reduce(((ss, Ms) => ss + Ms[5]), 0);
      return 0 === qs ? 0 === ss.length ? 0 : Math.round(100 / ss.length) : Math.round(ss[Ms][5] / qs * 100)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);