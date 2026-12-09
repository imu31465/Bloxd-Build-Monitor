export const id = 31;
export const ids = [31];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  7235: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1771),
      Ut = ht(4685),
      Gt = ht(781),
      et = ht(4649),
      kt = ht(5950),
      mt = ht(1504);

    function Tt(tt) {
      let {
        game: pt
      } = tt;
      const ht = (0, Gt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Lt = (0, et.h)(pt, ht),
        Tt = (0, Ut.d)(Lt),
        Ot = void 0 !== Tt.blurhash;
      return (0, mt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Tt.isLoading && !Ot && (0, mt.jsx)(bt.b, {
          loaderType: "Secondary"
        }), !Tt.failed && (null !== Tt.src || Ot) && (0, mt.jsx)("div", {
          className: Rt()("SchematicImage", kt.l, {
            SchematicImageFadeIn: Tt.fadeIn && !Ot
          }),
          style: (0, kt.h)(Tt),
          children: (0, mt.jsx)(kt.e, {
            image: Tt
          })
        }), Tt.failed && (0, mt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, mt.jsx)(At.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  37449: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1797),
      bt = ht(1790),
      Ut = ht(2521),
      Gt = ht(2353),
      et = ht(1504);

    function kt(tt) {
      return Array.isArray(tt) ? tt.map((tt => "object" === typeof tt && "style" in tt && tt.style ? {
        ...tt,
        style: {
          ...tt.style,
          colour: void 0,
          color: void 0
        }
      } : tt)) : tt
    }

    function mt(tt) {
      var pt, ht;
      let {
        title: Lt,
        buttonText: mt,
        onClick: Tt,
        analyticsClick: Ot,
        touchPressOn: rt,
        compact: ft = !1
      } = tt;
      return (0, et.jsxs)("div", {
        className: Rt()("ShopHyperOffer", {
          Compact: ft
        }),
        "data-pad-focusable": !0,
        ...(0, At.getAnalyticsClickAttributes)(Ot),
        ...rt ? (0, bt.g)(Tt, rt) : {
          onClick: Tt
        },
        children: [(0, et.jsx)(Ut.d, {
          className: "ShopHyperOfferLogo"
        }), (0, et.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, et.jsx)(Gt.c, {
            text: null !== (pt = kt(Lt)) && void 0 !== pt ? pt : ""
          })
        }), !ft && void 0 !== mt && (0, et.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, et.jsx)(Gt.c, {
            text: null !== (ht = kt(mt)) && void 0 !== ht ? ht : ""
          })
        })]
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  7243: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1504);

    function Ut(tt) {
      let {
        columns: pt,
        rows: ht,
        getRowKey: Rt,
        renderRow: Ut,
        className: Gt
      } = tt;
      return (0, bt.jsxs)("table", {
        className: At()("Table", Gt),
        children: [(0, bt.jsx)("thead", {
          children: (0, bt.jsx)("tr", {
            children: pt.map((tt => (0, bt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, bt.jsx)("tbody", {
          children: ht.map(((tt, pt) => (0, bt.jsx)(Lt.Fragment, {
            children: Ut(tt, pt)
          }, Rt(tt))))
        })]
      })
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  40803: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      l: () => At
    });
    var Lt = ht(64);

    function Rt(tt) {
      return Ut(tt, Gt)
    }

    function At(tt) {
      return Ut(tt, et)
    }

    function bt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Ut(tt, pt) {
      const [, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (0 === tt) return;
        const Lt = window.setInterval((() => {
          const Lt = pt(tt);
          ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
            endsAt: tt,
            value: Lt
          }))
        }), 250);
        return () => {
          window.clearInterval(Lt)
        }
      }), [tt, pt]), pt(tt)
    }

    function Gt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function et(tt) {
      return Math.max(0, Math.ceil(Gt(tt)))
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  43669: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt
    });
    const Lt = 1e3;

    function Rt(tt, pt) {
      const ht = performance.now() + tt;
      return 0 !== pt && Math.abs(ht - pt) < Lt ? pt : ht
    }
  },
  40585: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      f: () => At,
      i: () => Tt,
      j: () => Ut,
      k: () => Gt,
      o: () => Ot,
      r: () => et
    });
    var Lt = ht(26),
      Rt = ht(1613);
    const At = "clientGameKillfeedChanged";
    let bt = null;

    function Ut() {
      return (0, Rt.e)() ? null : bt
    }

    function Gt() {
      Lt.m.bm(At)
    }

    function et(tt) {
      return bt = tt, Gt(), () => {
        bt === tt && (bt = null, Gt())
      }
    }
    const kt = "clientGameHeldItemLabelChanged";
    let mt = null;

    function Tt() {
      return (0, Rt.e)() ? null : mt
    }

    function Ot(tt) {
      return mt = tt, Lt.m.bm(kt), () => {
        mt === tt && (mt = null, Lt.m.bm(kt))
      }
    }
  },
  43665: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => bt
    });
    var Lt = ht(26),
      Rt = ht(1706);
    class At {
      constructor(tt, pt) {
        this.sliceEvent = tt, this.slices = pt, this.seq = 0
      }
      get(tt) {
        return this.slices[tt]
      }
      set(tt, pt) {
        this.slices[tt] = pt, Lt.m.bm(this.sliceEvent(tt), pt, !0)
      }
      entry(tt) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: tt
        }
      }
    }

    function bt(tt, pt) {
      return (0, Rt.c)(tt.sliceEvent(pt), (() => tt.get(pt)))
    }
  },
  44117: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Hp
    });
    var Lt = ht(64);
    const Rt = "shootingLobby",
      At = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var bt = ht(3981),
      Ut = ht(43914),
      Gt = ht(43910),
      et = ht(43637),
      kt = ht(1330),
      mt = ht.n(kt),
      Tt = ht(1679),
      Ot = ht(40803),
      rt = ht(1418),
      ft = ht(43650),
      Kt = ht(43656),
      it = ht(432);
    const qt = "shootingOverlays:";

    function ot(tt, pt) {
      var ht;
      return "tdm" === pt && Bt(tt) ? At[tt] : null !== (ht = (0, it.vb)(tt)) && void 0 !== ht ? ht : "#ffffff"
    }

    function It(tt, pt) {
      return {
        "--team": ot(tt, pt)
      }
    }
    const Qt = {
        Red: `${qt}teamRed`,
        Blue: `${qt}teamBlue`
      },
      Yt = {
        diamonds: `${qt}mutation_diamonds`,
        explosives: `${qt}mutation_explosives`,
        gungame: `${qt}mutation_gungame`
      };

    function Bt(tt) {
      return Object.hasOwn(At, tt)
    }
    const Dt = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Mt(tt) {
      return Dt[tt]
    }
    var Ct = ht(43665),
      jt = ht(1504);
    const lt = ["Red", "Blue"],
      Xt = {
        streak: `${qt}scoreIs_streak`,
        diamonds: `${qt}scoreIs_diamonds`,
        kills: `${qt}scoreIs_kills`
      };

    function st(tt) {
      var pt;
      let {
        store: ht,
        variation: Lt
      } = tt;
      const {
        t: Rt
      } = (0, rt.A)(), At = (0, Ct.g)(ht, "leaderboard"), bt = (0, Ct.g)(ht, "hud"), [, Ut = "lobby", , Gt = "normal", , , et = "", , , kt = null] = null !== (pt = bt.wire) && void 0 !== pt ? pt : [], it = (0, Ot.l)("match" === Ut ? bt.endsAt : 0), ot = (0, Kt.e)(), It = "tdm" === Lt, Bt = "normal" === Gt ? null : Yt[Gt], Dt = "Blue" === et ? [...lt].reverse() : lt, st = tt => "tdm" !== (null === kt || void 0 === kt ? void 0 : kt[0]) ? 0 : "Red" === tt ? kt[1] : kt[2];
      return (0, jt.jsxs)(ft.k, {
        titleId: "shootingBoardTitle",
        title: Rt(It ? `${qt}teamDeathmatch` : `${qt}freeForAll`),
        className: mt()({
          ShootingBoardFfa: !It
        }),
        meta: (0, jt.jsxs)(jt.Fragment, {
          children: [Bt && (0, jt.jsx)("span", {
            children: Rt(Bt)
          }), "match" === Ut && (0, jt.jsxs)("span", {
            children: [(0, jt.jsx)(Tt.e, {
              name: "stopwatch"
            }), " ", (0, Ot.e)(it)]
          })]
        }),
        footer: (0, jt.jsxs)(jt.Fragment, {
          children: [(0, jt.jsx)("span", {
            children: Rt(Xt[Mt(Gt)])
          }), (0, jt.jsx)("span", {
            children: Rt(`${qt}kdLegend`)
          })]
        }),
        children: [It && Dt.map((tt => (0, jt.jsx)(dt, {
          title: Rt(Qt[tt]),
          team: {
            id: tt,
            score: st(tt),
            mine: tt === et
          },
          rows: At.filter((pt => pt[2] === tt)),
          localId: ot
        }, tt))), !It && (0, jt.jsx)(dt, {
          title: Rt(`${qt}players`),
          team: null,
          rows: At,
          localId: ot
        })]
      })
    }

    function dt(tt) {
      let {
        title: pt,
        team: ht,
        rows: Lt,
        localId: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), bt = (0, Kt.k)(), Ut = [{
        key: "name",
        header: (0, jt.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, jt.jsxs)("span", {
            children: [pt, (null === ht || void 0 === ht ? void 0 : ht.mine) && (0, jt.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", At(`${qt}you`)]
            })]
          }), ht && (0, jt.jsx)("b", {
            children: ht.score
          })]
        })
      }, {
        key: "kills",
        header: (0, jt.jsx)("abbr", {
          title: At(`${qt}kills`),
          children: At(`${qt}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, jt.jsx)("abbr", {
          title: At(`${qt}deaths`),
          children: At(`${qt}deathsShort`)
        })
      }, {
        key: "score",
        header: At(`${qt}score`)
      }];
      return (0, jt.jsx)(ft.g, {
        columns: Ut,
        teamStyle: ht ? It(ht.id, "tdm") : void 0,
        rows: Lt,
        getRowKey: tt => tt[0],
        renderRow: (tt, pt) => {
          const [Lt, At, Ut, Gt, et, kt, Tt] = tt, Ot = pt + 1;
          return (0, jt.jsx)(ft.e, {
            playerId: Lt,
            name: bt(At),
            mine: Lt === Rt,
            dead: !Tt,
            style: ht ? void 0 : It(Ut, "ffa"),
            lead: !ht && (0, jt.jsx)("span", {
              className: mt()("ShootingBoardPlace", `Place${Ot}`),
              children: Ot
            }),
            values: [Gt, et, kt]
          })
        }
      })
    }
    var Wt = ht(43669);

    function ut(tt) {
      return `shooting:${tt}`
    }
    class Pt extends Ct.c {
      constructor() {
        super(ut, {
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
      dm(tt, pt) {
        switch (tt) {
          case "shootingHud":
            return this.receiveHud(pt), !0;
          case Rt: {
            const tt = pt;
            return this.set("lobby", {
              wire: tt,
              startsAt: "lobby" === tt[0] ? (0, Wt.e)(tt[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const tt = pt;
            return this.set("roundEnd", {
              wire: tt,
              lobbyAt: "roundEnd" === tt[0] ? performance.now() + tt[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", pt), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(pt)]), !0;
          case "shootingEvent":
            return this.receiveEvent(pt), !0;
          default:
            return !1
        }
      }
      receiveHud(tt) {
        var pt;
        const ht = this.get("hud"),
          Lt = (null === (pt = ht.wire) || void 0 === pt ? void 0 : pt[1]) === tt[1];
        ht.wire && !Lt && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: tt,
          endsAt: (0, Wt.e)(tt[4], Lt ? ht.endsAt : 0),
          spawnProtectionEndsAt: 0 === tt[13] ? 0 : (0, Wt.e)(tt[13], ht.spawnProtectionEndsAt)
        })
      }
      receiveEvent(tt) {
        switch (tt[0]) {
          case "kill":
            this.set("kill", this.entry(tt));
            break;
          case "tier":
            this.set("tier", this.entry(tt));
            break;
          case "death":
            this.set("death", this.entry(tt))
        }
      }
    }
    var gt = ht(43674),
      Ft = ht(43677),
      nt = ht(43686);

    function vt(tt) {
      var pt;
      let {
        store: ht,
        votes: Lt,
        variation: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), bt = (0, Ct.g)(ht, "lobby");
      if ("lobby" !== bt.wire[0]) return null;
      const Ut = bt.wire;
      return (0, jt.jsx)(gt.e, {
        status: (0, jt.jsx)(Zt, {
          wire: Ut,
          startsAt: bt.startsAt,
          variation: Rt
        }),
        cards: Ut[9].length > 0 && (0, jt.jsx)(nt.c, {
          maps: Ut[9],
          myVoteWeight: null !== (pt = Ut[10]) && void 0 !== pt ? pt : 1,
          mapAdd: Ut[11],
          votes: Lt,
          imageDir: "shooting",
          mutationLabel: tt => "normal" === tt ? null : At(Yt[tt])
        })
      })
    }
    const Zt = (0, Lt.memo)((function(tt) {
      let {
        wire: pt,
        startsAt: ht,
        variation: Lt
      } = tt;
      const {
        t: Rt
      } = (0, rt.A)(), [, At, , bt, Ut, Gt, et, kt, mt] = pt;
      return (0, jt.jsxs)(Ft.j, {
        waiting: "waiting" === At,
        startsAt: ht,
        children: ["tdm" === Lt && (0, jt.jsxs)(jt.Fragment, {
          children: [(0, jt.jsx)(Ft.e, {
            label: Rt(Qt.Blue),
            count: et,
            cap: kt,
            mine: "Blue" === mt,
            style: It("Blue", "tdm")
          }), (0, jt.jsx)(Ft.m, {
            onPad: "" !== mt
          }), (0, jt.jsx)(Ft.e, {
            label: Rt(Qt.Red),
            count: Gt,
            cap: kt,
            mine: "Red" === mt,
            style: It("Red", "tdm")
          })]
        }), "ffa" === Lt && (0, jt.jsx)(Ft.g, {
          count: bt,
          max: Ut
        })]
      })
    }));
    var yt = ht(22),
      Nt = ht(1760),
      wt = ht(40585),
      xt = ht(37614),
      Ht = ht(2509),
      Vt = ht(43692);
    const ct = (0, Lt.memo)((function(tt) {
      let {
        wire: pt,
        endsAt: ht,
        leaderboard: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), {
        isTouchScreen: bt
      } = (0, yt.l)(["isTouchScreen"]), [Ut, Gt] = (0, Lt.useState)(null), [et, kt] = (0, Lt.useState)(null), {
        top: mt
      } = (0, xt.r)(et, Ut, bt);
      (0, Vt.d)(Ut, mt);
      const [, , Tt, Ot, , ft, Kt, it, qt, ot, It] = pt, Qt = ft > 0 ? At("cubeWarfareHud:firstTo", {
        target: ft
      }) : At("cubeWarfareHud:timeLeft");
      return (0, jt.jsxs)("div", {
        ref: Gt,
        className: "CubeWarfareScoreBarContainer",
        style: null === mt ? void 0 : {
          top: mt
        },
        children: [(0, jt.jsxs)("div", {
          ref: kt,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === ot[0] && (0, jt.jsx)(Et, {
            myTeam: Kt,
            redScore: ot[1],
            blueScore: ot[2],
            leaderboard: Rt,
            target: "diamonds" === Ot ? ft : 0,
            clock: (0, jt.jsx)(zt, {
              endsAt: ht,
              label: Qt
            })
          }), "ffa" === ot[0] && (0, jt.jsx)(St, {
            myTeam: Kt,
            myScore: qt,
            myRank: ot[1],
            playerCount: ot[2],
            leader: ot[3],
            second: ot[4],
            spectating: it,
            target: ft,
            clock: (0, jt.jsx)(zt, {
              endsAt: ht,
              label: Qt
            })
          })]
        }), null !== It && (0, jt.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, jt.jsx)("span", {
            children: At("cubeWarfareHud:gungameKills", {
              kills: It[0],
              target: ft
            })
          }), "" !== It[2] && (0, jt.jsxs)(jt.Fragment, {
            children: [(0, jt.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, jt.jsx)("span", {
              children: At("cubeWarfareHud:nextWeapon")
            }), (0, jt.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, jt.jsx)(Ht.e, {
                itemName: It[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === It && "diamonds" === Ot && (0, jt.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, jt.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, jt.jsx)(Ht.e, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, jt.jsx)("span", {
            children: At("cubeWarfareHud:collectDiamonds")
          })]
        }), null === It && "diamonds" !== Ot && "tdm" === Tt && !it && (0, jt.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, jt.jsx)("span", {
            children: At("cubeWarfareHud:yourScore")
          }), (0, jt.jsx)("b", {
            children: qt
          })]
        })]
      })
    }));

    function zt(tt) {
      let {
        endsAt: pt,
        label: ht
      } = tt;
      const Lt = (0, Ot.l)(pt);
      return (0, jt.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, jt.jsx)("div", {
          className: mt()("CubeWarfareClockTime", {
            Urgent: Lt < 60
          }),
          children: (0, Ot.e)(Lt)
        }), (0, jt.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: ht
        })]
      })
    }

    function Et(tt) {
      const {
        t: pt
      } = (0, rt.A)(), ht = pt => tt.leaderboard.filter((tt => tt[2] === pt)), Lt = {
        team: "Red",
        name: pt(Qt.Red),
        score: tt.redScore,
        members: ht("Red")
      }, Rt = {
        team: "Blue",
        name: pt(Qt.Blue),
        score: tt.blueScore,
        members: ht("Blue")
      }, [At, bt] = "Blue" === tt.myTeam ? [Rt, Lt] : [Lt, Rt], Ut = (ht, Lt) => (0, jt.jsxs)("div", {
        className: mt()("CubeWarfareSide", Lt, `Team-${ht.team}`, {
          Mine: ht.team === tt.myTeam
        }),
        style: It(ht.team, "tdm"),
        children: [ht.team === tt.myTeam && (0, jt.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: pt("shootingOverlays:you")
        }), (0, jt.jsx)("div", {
          className: "CubeWarfareHeads",
          children: ht.members.map((tt => {
            let [pt, , , , , , ht] = tt;
            return (0, jt.jsx)("span", {
              className: mt()("CubeWarfareHead", {
                Dead: !ht
              }),
              children: (0, jt.jsx)(Kt.b, {
                playerId: pt
              })
            }, pt)
          }))
        }), (0, jt.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, jt.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, jt.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: ht.name
            })
          }), (0, jt.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: ht.score
          })]
        }), (0, jt.jsx)(Jt, {
          score: ht.score,
          target: tt.target
        })]
      });
      return (0, jt.jsxs)(jt.Fragment, {
        children: [Ut(At, "Left"), tt.clock, Ut(bt, "Right")]
      })
    }

    function St(tt) {
      var pt;
      const {
        t: ht
      } = (0, rt.A)(), Lt = (0, Kt.k)(), Rt = null !== (pt = tt.second) && void 0 !== pt ? pt : tt.spectating || tt.playerCount > 1 ? tt.leader : null;
      return (0, jt.jsxs)(jt.Fragment, {
        children: [!tt.spectating && (0, jt.jsxs)("div", {
          className: mt()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, it.vb)(tt.myTeam)
          },
          children: [(0, jt.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: ht("shootingOverlays:you")
          }), (0, jt.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, jt.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, jt.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: ht("cubeWarfareHud:rank", {
                  rank: tt.myRank
                })
              })
            }), (0, jt.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: tt.myScore
            })]
          }), (0, jt.jsx)(Jt, {
            score: tt.myScore,
            target: tt.target
          })]
        }), tt.clock, null !== Rt && (0, jt.jsxs)("div", {
          className: mt()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, jt.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, jt.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, jt.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== tt.second ? ht("cubeWarfareHud:second") : ht("cubeWarfareHud:leader")
              }), (0, jt.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Lt(Rt[1])
              })]
            }), (0, jt.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Rt[2]
            })]
          }), (0, jt.jsx)(Jt, {
            score: Rt[2],
            target: tt.target
          })]
        })]
      })
    }

    function Jt(tt) {
      let {
        score: pt,
        target: ht
      } = tt;
      return (0, jt.jsx)("div", {
        className: mt()("CubeWarfareStrip", {
          Progress: ht > 0
        }),
        children: ht > 0 && (0, jt.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,pt/ht)})`
          }
        })
      })
    }
    var tp = ht(40774);
    const pp = (0, Lt.memo)((function(tt) {
      let {
        wire: pt
      } = tt;
      const {
        isTouchScreen: ht
      } = (0, yt.l)(["isTouchScreen"]);
      return ht ? (0, jt.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, jt.jsx)(hp, {
          wire: pt,
          touch: !0
        })
      }) : (0, jt.jsx)(tp.i, {
        placement: "bottomLeft",
        children: (0, jt.jsx)(hp, {
          wire: pt
        })
      })
    }));

    function hp(tt) {
      let {
        wire: pt,
        touch: ht = !1
      } = tt;
      const {
        t: Lt
      } = (0, rt.A)(), Rt = pt[11], At = pt[12], bt = At.findIndex((tt => {
        let [, pt] = tt;
        return Rt < pt
      }));
      return (0, jt.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, jt.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, jt.jsx)(Tt.e, {
            name: "crosshairs"
          }), Rt]
        }), At.map(((tt, pt) => {
          let [Ut, Gt, et, kt, Ot] = tt;
          const rt = Rt >= Gt,
            ft = 0 === pt ? 0 : At[pt - 1][1],
            Kt = rt ? 1 : pt === bt ? Math.max(0, (Rt - ft) / (Gt - ft)) : 0;
          return (0, jt.jsxs)("div", {
            className: mt()("CubeWarfarePerk", {
              Active: Ot,
              Reached: rt,
              Next: pt === bt
            }),
            children: [(0, jt.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!rt && (0, jt.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Kt})`
                }
              }), (0, jt.jsx)(Tt.e, {
                name: kt || "lock"
              })]
            }), (0, jt.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, jt.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: et || Lt("cubeWarfareHud:tier", {
                  tier: Ut
                })
              }), (0, jt.jsxs)("small", {
                children: [rt && Lt(Ot ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !rt && !ht && Lt("cubeWarfareHud:toGo", {
                  count: Gt - Rt
                }), !rt && ht && (0, jt.jsxs)(jt.Fragment, {
                  children: [(0, jt.jsx)(Tt.e, {
                    name: "crosshairs"
                  }), " ", Gt]
                })]
              })]
            })]
          }, Ut)
        }))]
      })
    }
    var Lp = ht(43698);
    const Rp = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Ap(tt) {
      let {
        store: pt
      } = tt;
      const ht = ep((0, Ct.g)(pt, "kill"), 2500),
        Lt = (0, Kt.k)();
      return ht ? (0, jt.jsx)(Up, {
        victimName: Lt(ht.wire[2]),
        headshot: ht.wire[4],
        killsThisLife: ht.wire[5],
        gold: ht.wire[6]
      }, ht.seq) : null
    }

    function bp(tt) {
      let {
        store: pt
      } = tt;
      const ht = ep((0, Ct.g)(pt, "tier"), 3500);
      return ht ? (0, jt.jsx)(Gp, {
        tier: ht.wire[1],
        perk: ht.wire[2],
        icon: ht.wire[3]
      }, ht.seq) : null
    }

    function Up(tt) {
      let {
        victimName: pt,
        headshot: ht,
        killsThisLife: Lt,
        gold: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), bt = Rp[Math.min(Lt, Rp.length - 1)];
      return (0, jt.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [bt && (0, jt.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: At(bt)
        }), (0, jt.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, jt.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: At("cubeWarfareHud:eliminated")
          }), (0, jt.jsx)("span", {
            className: "CubeWarfareKillName",
            children: pt
          })]
        }), (0, jt.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Rt > 0 && (0, jt.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Rt}`, (0, jt.jsx)(Tt.e, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), ht && (0, jt.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, jt.jsx)(Tt.e, {
              name: "crosshairs"
            }), At("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Gp(tt) {
      let {
        tier: pt,
        perk: ht,
        icon: Lt
      } = tt;
      const {
        t: Rt
      } = (0, rt.A)();
      return (0, jt.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, jt.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, jt.jsx)(Tt.e, {
            name: Lt || "crosshairs"
          })
        }), (0, jt.jsxs)("div", {
          children: [(0, jt.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Rt("cubeWarfareHud:tierReached", {
              tier: pt
            })
          }), (0, jt.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: ht ? Rt("cubeWarfareHud:perkActive", {
              perk: ht
            }) : Rt("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function ep(tt, pt) {
      return (0, Lp.c)(tt ? tt.at + pt : 0), tt && performance.now() - tt.at < pt ? tt : null
    }
    var kp = ht(3941);

    function mp() {
      var tt, pt;
      const ht = null === (tt = (0, kp.j)("currencyAmounts")) || void 0 === tt || null === (pt = tt.gold) || void 0 === pt ? void 0 : pt.amount,
        [Rt, At] = (0, Lt.useState)(0),
        bt = (0, Lt.useRef)(ht);
      return (0, Lt.useEffect)((() => {
        void 0 !== ht && void 0 !== bt.current && ht > bt.current && At((tt => tt + 1)), bt.current = ht
      }), [ht]), void 0 === ht ? null : (0, jt.jsx)(tp.i, {
        placement: "statBars",
        children: (0, jt.jsxs)("div", {
          className: mt()("CubeWarfareWallet SmallTextBold", {
            Bump: Rt > 0
          }),
          children: [(0, jt.jsx)(Tt.e, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), ht]
        }, Rt)
      })
    }

    function Tp(tt) {
      let {
        endsAt: pt
      } = tt;
      return 0 === pt ? null : (0, jt.jsx)(rp, {
        endsAt: pt
      }, pt)
    }

    function Op(tt) {
      let {
        endsAt: pt
      } = tt;
      return (0, Lp.c)(pt), pt <= performance.now() ? null : (0, jt.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function rp(tt) {
      let {
        endsAt: pt
      } = tt;
      const {
        t: ht
      } = (0, rt.A)(), [Rt] = (0, Lt.useState)((() => Math.max(0, pt - performance.now())));
      return (0, Lp.c)(pt), pt <= performance.now() ? null : (0, jt.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, jt.jsx)(Tt.e, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, jt.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [ht("cubeWarfareHud:spawnProtected"), (0, jt.jsx)("small", {
            children: ht("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, jt.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Rt}ms`
          }
        })]
      })
    }
    var fp = ht(43694),
      Kp = ht(2357);
    const ip = tt => {
      var pt;
      const ht = null === (pt = tt.attributes.customAttributes) || void 0 === pt ? void 0 : pt.shotsLeft;
      return "number" === typeof ht && tt.clipSize ? (0, jt.jsx)(qp, {
        item: tt,
        shotsLeft: ht,
        clipSize: tt.clipSize
      }) : null
    };

    function qp(tt) {
      let {
        item: pt,
        shotsLeft: ht,
        clipSize: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), bt = function(tt, pt, ht) {
        const [Rt, At] = (0, Lt.useState)(null), bt = (0, Lt.useRef)(tt), Ut = (0, Lt.useRef)(0);
        return (0, Nt.e)("middleScreenBarInitiate", (tt => {
          let {
            duration: ht
          } = tt;
          ht >= 400 && bt.current < pt && At({
            key: ++Ut.current,
            ms: ht
          })
        })), (0, Nt.e)("middleScreenBarRemove", (() => {
          At(null)
        })), (0, Lt.useEffect)((() => {
          const pt = tt > bt.current;
          bt.current = tt, pt && At(null)
        }), [tt]), (0, Lt.useEffect)((() => {
          At(null)
        }), [ht]), (0, Lt.useEffect)((() => {
          if (!Rt) return;
          const tt = window.setTimeout((() => {
            At(null)
          }), Rt.ms);
          return () => {
            window.clearTimeout(tt)
          }
        }), [Rt]), Rt
      }(ht, Rt, pt.instance), Ut = ht <= Math.ceil(.25 * Rt);
      return (0, jt.jsx)(tp.i, {
        placement: "statBars",
        children: (0, jt.jsxs)("div", {
          className: mt()("CubeWarfareAmmo", {
            Low: Ut,
            Reloading: null !== bt
          }),
          children: [null === bt && (0, jt.jsxs)(jt.Fragment, {
            children: [(0, jt.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: ht
            }), (0, jt.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Rt}`
            })]
          }), null !== bt && (0, jt.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [At("cubeWarfareHud:reloading"), (0, jt.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${bt.ms}ms`
              }
            }, bt.key)]
          }), (0, jt.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, jt.jsx)(Ht.e, {
              itemName: pt.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Ut && null === bt && (0, jt.jsx)(Kp.e, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function op(tt) {
      let {
        store: pt
      } = tt;
      const ht = (0, Ct.g)(pt, "hud"),
        Rt = (0, Ct.g)(pt, "leaderboard"),
        At = (0, Kt.g)();
      ! function(tt) {
        (0, Lt.useEffect)((() => {
          const pt = (0, wt.r)({
              headshot: (pt, ht) => {
                var Lt;
                const Rt = performance.now(),
                  At = tt.get("killfeed").findLast((tt => {
                    let {
                      at: Lt,
                      wire: At
                    } = tt;
                    return At[0] === pt && At[1] === ht && Rt - Lt < 3e3
                  }));
                return null !== (Lt = null === At || void 0 === At ? void 0 : At.wire[3]) && void 0 !== Lt && Lt
              },
              streakLabel: tt => `\xd7${tt}`
            }),
            ht = (0, wt.o)(ip);
          return () => {
            pt(), ht()
          }
        }), [tt])
      }(pt);
      const bt = ht.wire;
      if (!bt || "match" !== bt[1] || At) return null;
      const Ut = !bt[7];
      return (0, jt.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, jt.jsx)(ct, {
          wire: bt,
          endsAt: ht.endsAt,
          leaderboard: Rt
        }), Ut && (0, jt.jsxs)(jt.Fragment, {
          children: [(0, jt.jsx)(pp, {
            wire: bt
          }), (0, jt.jsx)(Ip, {
            store: pt,
            protectionEndsAt: ht.spawnProtectionEndsAt
          }), (0, jt.jsx)(mp, {}), (0, jt.jsx)(Op, {
            endsAt: ht.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function Ip(tt) {
      let {
        store: pt,
        protectionEndsAt: ht
      } = tt;
      const {
        isTouchScreen: Lt
      } = (0, yt.l)(["isTouchScreen"]), Rt = (0, Nt.i)("aimingOverlay", "none"), At = (0, jt.jsx)(Tp, {
        endsAt: ht
      }), bt = (0, jt.jsx)(bp, {
        store: pt
      }), Ut = (0, jt.jsx)(Ap, {
        store: pt
      });
      if (!Lt) return (0, jt.jsxs)(fp.b, {
        place: "OverHotbar",
        children: [At, bt, Ut]
      });
      const Gt = "sniper" === Rt;
      return (0, jt.jsxs)(jt.Fragment, {
        children: [(0, jt.jsxs)(fp.b, {
          place: "AboveCrosshair",
          hidden: Gt,
          children: [At, Ut]
        }), (0, jt.jsx)(fp.b, {
          place: "BelowCrosshair",
          hidden: Gt,
          children: bt
        })]
      })
    }
    var Qp = ht(43714),
      Yp = ht(424),
      Bp = ht(1762),
      Dp = ht(43723),
      Mp = ht(43706);

    function Cp(tt) {
      var pt;
      let {
        store: ht,
        variation: Lt,
        state: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), bt = (0, Ct.g)(ht, "death"), Ut = (0, Ct.g)(ht, "leaderboard"), Gt = (0, Kt.k)(), et = (0, Mp.g)(bt, Rt.alive), [, kt, mt, Ot, ft, it, It, Qt, Yt] = null !== et && void 0 !== et ? et : [], Bt = "player" === kt && "" !== mt, Dt = null === (pt = Ut.find((tt => tt[0] === mt))) || void 0 === pt ? void 0 : pt[2];
      return (0, jt.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": Bt && Dt ? ot(Dt, Lt) : void 0
        },
        children: [(0, jt.jsx)(Dp.d, {
          killerId: Bt && null !== mt && void 0 !== mt ? mt : null,
          eyebrow: Bt && At(`${qt}killedBy`),
          title: Bt ? Gt(null !== Ot && void 0 !== Ot ? Ot : "") : At(jp(kt)),
          detail: ft && (0, jt.jsxs)(jt.Fragment, {
            children: [(0, jt.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, jt.jsx)(Ht.e, {
                itemName: ft,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, jt.jsx)("span", {
              children: ft
            }), it && (0, jt.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, jt.jsx)(Tt.e, {
                name: "crosshairs"
              }), " ", At(`${qt}headshot`)]
            })]
          }),
          state: Rt
        }), et && (0, jt.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, jt.jsx)(Kt.d, {
            value: String(It),
            label: At(`${qt}killsThisLife`)
          }), (0, jt.jsx)(Kt.d, {
            icon: (0, jt.jsx)(Tt.e, {
              name: "crosshairs"
            }),
            value: String(Qt),
            label: At(`${qt}streakPoints`)
          }), (0, jt.jsx)(Kt.d, {
            icon: (0, jt.jsx)(Tt.e, {
              name: "coins"
            }),
            value: `+${Yt}`,
            label: At(`${qt}goldEarned`),
            gold: !0
          })]
        }), (0, jt.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, jt.jsx)(Bp.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              yt.b.set({
                openEverythingMenuName: Yp.q.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, jt.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [At(`${qt}changeLoadout`), (0, jt.jsx)(Kp.e, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, jt.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Rt.status
          })]
        })]
      })
    }

    function jp(tt) {
      switch (tt) {
        case "self":
          return `${qt}diedSelf`;
        case "void":
          return `${qt}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var lp = ht(2444);
    const Xp = [1, 0, 2],
      sp = [`${qt}place1`, `${qt}place2`, `${qt}place3`],
      dp = [`${qt}place1Short`, `${qt}place2Short`, `${qt}place3Short`],
      Wp = {
        streak: `${qt}reasonTimeUp_streak`,
        diamonds: `${qt}reasonTimeUp_diamonds`,
        kills: `${qt}reasonTimeUp_kills`
      },
      Pp = {
        streak: null,
        diamonds: `${qt}reasonTarget_diamonds`,
        kills: `${qt}reasonTarget_kills`
      };

    function gp(tt) {
      let {
        store: pt
      } = tt;
      const ht = (0, Ct.g)(pt, "roundEnd"),
        Lt = (0, Ct.g)(pt, "hud").wire,
        Rt = (0, lp.i)("localPlayerAlive"),
        At = (0, Ot.l)(ht.lobbyAt),
        bt = (0, Kt.g)();
      return "roundEnd" !== ht.wire[0] || !Lt || !Rt || At <= 0 || bt ? null : (0, jt.jsx)(Fp, {
        wire: ht.wire,
        hud: Lt,
        lobbyAt: ht.lobbyAt,
        secondsLeft: At
      }, ht.lobbyAt)
    }
    const Fp = (0, Lt.memo)((function(tt) {
      let {
        wire: pt,
        hud: ht,
        lobbyAt: Rt,
        secondsLeft: At
      } = tt;
      const {
        t: bt
      } = (0, rt.A)(), [Ut] = (0, Lt.useState)((() => Math.max(0, Rt - performance.now()))), Gt = (0, Kt.k)(), [, et, kt, Ot, , ft, it, ot, Yt, Bt, , Dt, Ct, lt, Xt, st, dt, Wt] = pt, [, , ut, Pt, , gt, Ft, nt] = ht, vt = "tdm" === ut, Zt = tt => tt === Ft ? bt(`${qt}teamYours`, {
        team: bt(Qt[tt])
      }) : bt(Qt[tt]);
      return (0, jt.jsxs)("div", {
        className: mt()("ShootingResults", "win" === et ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${Wt}ms`,
          "--lobbyElapsedMs": `${Math.max(0,Wt-Ut)}ms`
        },
        children: [(0, jt.jsx)(Kt.c, {
          children: np(bt, pt, vt, nt, Gt)
        }), (0, jt.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [vt && (0, jt.jsxs)(jt.Fragment, {
            children: [(0, jt.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Zt("Red")
            }), (0, jt.jsx)("b", {
              style: It("Red", "tdm"),
              children: ot
            }), (0, jt.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, jt.jsx)("b", {
              style: It("Blue", "tdm"),
              children: Yt
            }), (0, jt.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Zt("Blue")
            })]
          }), !vt && ("win" === et || "" !== ft) && (0, jt.jsxs)(jt.Fragment, {
            children: [(0, jt.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === et ? bt(`${qt}youWonWith`) : bt(`${qt}playerWonWith`, {
                name: Gt(ft)
              })
            }), (0, jt.jsx)("b", {
              style: It(Ot, "ffa"),
              children: Bt
            })]
          })]
        }), (0, jt.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: vp(bt, it, vt, Mt(Pt), gt)
        }), Dt.length > 0 && (0, jt.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Xp.filter((tt => tt < Dt.length)).map((tt => (0, jt.jsx)(Zp, {
            entry: Dt[tt],
            place: tt,
            mvp: Dt[tt][0] === Ct,
            tdm: vt
          }, tt)))
        }), !nt && (0, jt.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, jt.jsx)(Kt.d, {
            value: String(lt),
            label: bt(`${qt}kills`)
          }), (0, jt.jsx)(Kt.d, {
            value: String(Xt),
            label: bt(`${qt}deaths`)
          }), (0, jt.jsx)(Kt.d, {
            icon: (0, jt.jsx)(Tt.e, {
              name: "crosshairs"
            }),
            value: String(st),
            label: bt(`${qt}bestStreak`)
          }), (0, jt.jsx)(Kt.d, {
            icon: (0, jt.jsx)(Tt.e, {
              name: "coins"
            }),
            value: `+${dt}`,
            label: bt(`${qt}goldEarned`),
            gold: !0
          })]
        }), (0, jt.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, jt.jsx)("span", {
            children: bt(`${qt}backToLobby`, {
              seconds: String(At)
            })
          }), (0, jt.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, jt.jsx)("i", {})
          })]
        })]
      })
    }));

    function np(tt, pt, ht, Lt, Rt) {
      const [, At, bt, Ut, , Gt] = pt;
      return Lt && ht ? tt(`${qt}teamWins`, {
        team: Bt(Ut) ? tt(Qt[Ut]) : Ut
      }) : Lt ? "" === Gt ? tt(`${qt}matchOver`) : tt(`${qt}playerWins`, {
        name: Rt(Gt)
      }) : "win" === At ? tt(`${qt}victory`) : ht || 0 === bt ? tt(`${qt}defeat`) : bt <= sp.length ? tt(sp[bt - 1]) : tt(`${qt}placeNth`, {
        place: String(bt)
      })
    }

    function vp(tt, pt, ht, Lt, Rt) {
      switch (pt) {
        case "timeUp":
          return tt(Wp[Lt]);
        case "target": {
          const pt = Pp[Lt];
          return pt && Rt > 0 ? tt(pt, {
            target: String(Rt)
          }) : tt(`${qt}reasonTarget`)
        }
        case "lastTeam":
          return tt(ht ? `${qt}reasonLastTeam` : `${qt}reasonLastPlayer`)
      }
    }

    function Zp(tt) {
      let {
        entry: pt,
        place: ht,
        mvp: Lt,
        tdm: Rt
      } = tt;
      const {
        t: At
      } = (0, rt.A)(), bt = (0, Kt.k)(), [Ut, Gt, et, kt, Ot] = pt, ft = (0, Kt.e)();
      return (0, jt.jsxs)("div", {
        className: mt()("ShootingPodiumCard", `Place${ht+1}`, {
          Mvp: Lt,
          Mine: Ut === ft,
          Team: Rt
        }),
        style: Rt ? It(et, "tdm") : void 0,
        children: [Lt && (0, jt.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, jt.jsx)(Tt.e, {
            name: "crown"
          })
        }), (0, jt.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, jt.jsx)(Kt.b, {
            playerId: Ut
          })
        }), (0, jt.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [At(dp[ht]), Lt && ` \xb7 ${At(`${qt}mvp`)}`]
        }), (0, jt.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: bt(Gt)
        }), (0, jt.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: At(`${qt}podiumStats`, {
            kills: String(kt),
            score: String(Ot)
          })
        })]
      })
    }

    function yp(tt) {
      var pt, ht;
      let {
        store: Rt,
        variation: At
      } = tt;
      const Ut = "lobby" !== (null !== (pt = null === (ht = (0, Ct.g)(Rt, "hud").wire) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : "lobby");
      return (0, Qp.e)(Ut), (0, Lt.useEffect)((() => (0, bt.I)((tt => (0, jt.jsx)(Cp, {
        store: Rt,
        variation: At,
        state: tt
      })))), [Rt, At]), (0, jt.jsx)(gp, {
        store: Rt
      })
    }

    function Np(tt) {
      return (0, jt.jsxs)(jt.Fragment, {
        children: [(0, jt.jsx)(op, {
          ...tt
        }), (0, jt.jsx)(yp, {
          ...tt
        }), (0, jt.jsx)(vt, {
          ...tt
        })]
      })
    }
    const wp = "CubeWarfareUi",
      xp = "CubeWarfareFfa",
      Hp = function(tt, pt, ht, At) {
        let {
          localPlayerId: kt
        } = At;
        const mt = new Pt,
          Tt = "tdm" === ht ? "tdm" : "ffa";
        let Ot = null,
          rt = null,
          ft = null;
        return {
          onCreate: tt => {
            document.body.classList.add(wp), document.body.classList.toggle(xp, "ffa" === Tt), rt = new Gt.b(tt, kt), ft = (0, et.h)(tt), Ot = (0, bt.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(Ut.b, {
              controller: rt
            }), (0, Lt.createElement)(Np, {
              store: mt,
              votes: ft,
              variation: Tt
            })), {
              content: (0, Lt.createElement)(st, {
                store: mt,
                variation: Tt
              })
            })
          },
          onClose: () => {
            var tt, pt, ht;
            document.body.classList.remove(wp, xp), null === (tt = Ot) || void 0 === tt || tt(), Ot = null, null === (pt = rt) || void 0 === pt || pt.dispose(), rt = null, null === (ht = ft) || void 0 === ht || ht.dispose(), ft = null
          },
          onAfterRender: (tt, pt) => {
            var ht;
            null === (ht = rt) || void 0 === ht || ht.frame(pt.cameraHeading)
          },
          onReceivedMessageFromServer: (tt, pt) => {
            if (mt.dm(tt, pt), tt === Rt) {
              var ht;
              const tt = mt.get("lobby").wire;
              null === (ht = ft) || void 0 === ht || ht.onCards("lobby" === tt[0] ? tt[9] : [])
            }
          }
        }
      }
  },
  43694: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(40774),
      bt = ht(1504);

    function Ut(tt) {
      let {
        place: pt,
        hidden: ht = !1,
        children: Lt
      } = tt;
      return "OverHotbar" !== pt ? (0, bt.jsx)("div", {
        className: Rt()("ClientGameCentreSlot", pt, {
          Hidden: ht
        }),
        children: Lt
      }) : (0, bt.jsx)(At.i, {
        children: (0, bt.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, bt.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Lt
          })
        })
      })
    }
  },
  43914: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(64),
      Rt = ht(1504);
    const At = (0, Lt.memo)((function(tt) {
      let {
        controller: pt
      } = tt;
      return (0, Rt.jsxs)("div", {
        className: "DamageFeedback",
        ref: pt.bindElement,
        children: [(0, Rt.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Rt.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Rt.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43910: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(3953),
      Rt = ht(26);
    const At = "DamageFeedbackArcsShown",
      bt = .45,
      Ut = .2;
    class Gt {
      constructor(tt, pt) {
        let {
          arcs: ht = !0,
          edgeGlow: Lt = !0,
          lowHealthShade: At = !0,
          enabled: bt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = tt, this.localPlayerId = pt, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Ih = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = tt => {
          var pt, ht;
          this.clearHits(), this.root = tt, this.lowLayer = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== pt ? pt : null, this.arcLayer = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackArcs")) && void 0 !== ht ? ht : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: ht,
          edgeGlow: Lt,
          lowHealthShade: At
        }, this.enabled = bt, this.token = Rt.m.subscribe("damagedByOtherPlayer", (tt => {
          let {
            direction: pt,
            ih: ht
          } = tt;
          this.onHurt(pt, ht)
        })), this.syncHealth(), this.showCustomDamage()
      }
      RD(tt) {
        tt !== this.enabled && (this.enabled = tt, this.showCustomDamage(), tt || this.clearHits(), this.showRoot())
      }
      frame(tt) {
        this.syncHealth(), this.cameraHeading = tt;
        for (const pt of this.arcs) this.drawArcAngle(pt)
      }
      dispose() {
        Rt.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(At)
      }
      showCustomDamage() {
        document.body.classList.toggle(At, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var tt;
        const pt = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          ht = null !== (tt = null === pt || void 0 === pt ? void 0 : pt.watchingId) && void 0 !== tt ? tt : null;
        ht !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = ht);
        const Rt = (0, Lt.g)(pt, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          At = (0, Lt.g)(pt, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          bt = (0, Lt.g)(pt, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Rt, this.readHealth) && Object.is(At, this.readShield) && Object.is(bt, this.readMaxHealth)) return;
        if (this.readHealth = Rt, this.readShield = At, this.readMaxHealth = bt, null === Rt || void 0 === Rt || !bt) return this.lastHealthPool = null, this.maxHealth = null, this.Ih = 1, this.dead = !1, void this.drawLow();
        const Ut = Rt + (null !== At && void 0 !== At ? At : 0);
        if (null !== this.lastHealthPool && Ut < this.lastHealthPool) {
          const tt = performance.now(),
            pt = (this.lastHealthPool - Ut) / bt;
          this.lastDrop = tt - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + pt,
            at: this.lastDrop.at
          } : {
            frac: pt,
            at: tt
          }
        }
        this.dead = Rt <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ut, this.maxHealth = bt, this.Ih = Rt > 0 ? Rt / bt : 1, this.drawLow()
      }
      onHurt(tt, pt) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const ht = Math.min(1, this.takeDamageFrac(pt) / .3);
        null !== tt && this.parts.arcs && this.showArc(tt, ht), this.parts.edgeGlow && this.flashEdge(null === tt ? null : tt - this.cameraHeading, .4 + .6 * ht)
      }
      takeDamageFrac(tt) {
        if (void 0 !== tt && this.maxHealth) return tt / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: pt
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, pt
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const tt = kt((bt - this.Ih) / .25),
          pt = kt((Ut - this.Ih) / .15000000000000002),
          ht = this.Ih < bt;
        this.lowLayer.classList.toggle("Active", ht), this.lowLayer.classList.toggle("Critical", this.Ih < Ut), this.lowLayer.style.opacity = String(ht ? .55 + .3 * tt + .15 * pt : 0)
      }
      showArc(tt, pt) {
        var ht, Lt;
        if (!this.arcLayer) return;
        let Rt = this.arcs.find((pt => et(pt.direction, tt) < .6));
        if (!Rt) {
          const pt = document.createElement("div");
          pt.className = "DamageFeedbackArc", pt.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(pt), Rt = {
            element: pt,
            direction: tt,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Rt)
        }
        Rt.direction = tt, this.drawArcAngle(Rt);
        const At = Rt.fade ? Number(getComputedStyle(Rt.element).opacity) : 0;
        null === (ht = Rt.fade) || void 0 === ht || ht.cancel(), null === (Lt = Rt.pop) || void 0 === Lt || Lt.cancel(), Rt.element.style.opacity = "1";
        const bt = Rt.element.animate([{
          opacity: At
        }, {
          opacity: 1
        }], 144);
        Rt.fade = bt, Rt.pop = Rt.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * pt
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ut = Rt;
        bt.onfinish = () => {
          if (Ut.fade !== bt) return;
          const tt = Ut.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          tt.startTime = bt.startTime, Ut.fade = tt, tt.onfinish = () => {
            Ut.fade === tt && (Ut.element.remove(), mt(this.arcs, Ut))
          }
        }
      }
      drawArcAngle(tt) {
        const pt = tt.direction - this.cameraHeading;
        (null === tt.drawnAngle || Math.abs(pt - tt.drawnAngle) > .005) && (tt.drawnAngle = pt, tt.element.style.rotate = `${pt}rad`)
      }
      flashEdge(tt, pt) {
        var ht, Lt, Rt;
        if (!this.root) return;
        let At = this.flashes.find((pt => null === pt.angle || null === tt ? pt.angle === tt : et(pt.angle, tt) < .5));
        if (!At) {
          const pt = document.createElement("div");
          pt.className = "DamageFeedbackFlash";
          const ht = pt.appendChild(document.createElement("div"));
          ht.className = "DamageFeedbackFlashGlow", this.root.insertBefore(pt, this.arcLayer), At = {
            element: pt,
            glow: ht,
            angle: tt,
            level: 0,
            animation: null
          }, this.flashes.push(At)
        }
        const bt = null === (ht = At.animation) || void 0 === ht || null === (Lt = ht.effect) || void 0 === Lt ? void 0 : Lt.getComputedTiming().progress,
          Ut = null === bt || void 0 === bt ? 0 : At.level * (1 - bt);
        At.level = Math.min(1, Math.max(pt, Ut + .6 * pt)), At.angle = tt;
        const {
          x: Gt,
          y: kt,
          rx: Tt,
          ry: Ot
        } = function(tt, pt) {
          const ht = window.innerWidth,
            Lt = window.innerHeight;
          if (null === tt) return {
            x: ht / 2,
            y: Lt / 2,
            rx: 0,
            ry: 0
          };
          const Rt = Math.sin(tt),
            At = -Math.cos(tt),
            bt = ht / 2 / Math.max(1e-6, Math.abs(Rt)),
            Ut = Lt / 2 / Math.max(1e-6, Math.abs(At)),
            Gt = Math.min(bt, Ut),
            et = Math.round(ht / 2 + Rt * Gt),
            kt = Math.round(Lt / 2 + At * Gt),
            mt = Lt / 100 * (.85 + .25 * pt),
            Tt = bt <= Ut,
            Ot = Math.round((Tt ? 30 : 74) * mt),
            rt = Math.round((Tt ? 58 : 26) * mt);
          return {
            x: et,
            y: kt,
            rx: Ot,
            ry: rt
          }
        }(tt, At.level), {
          style: rt
        } = At.glow;
        At.glow.classList.toggle("Everywhere", null === tt), rt.setProperty("--glowX", `${Gt}px`), rt.setProperty("--glowY", `${kt}px`), rt.setProperty("--glowRx", `${Tt}px`), rt.setProperty("--glowRy", `${Ot}px`), At.element.style.transformOrigin = `${Gt}px ${kt}px`, null === (Rt = At.animation) || void 0 === Rt || Rt.cancel();
        const ft = At.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: At.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * At.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * At.level
        });
        At.animation = ft;
        const Kt = At;
        ft.onfinish = () => {
          Kt.animation === ft && (Kt.element.remove(), mt(this.flashes, Kt))
        }
      }
      clearHits() {
        for (const Lt of this.arcs) {
          var tt, pt;
          null === (tt = Lt.fade) || void 0 === tt || tt.cancel(), Lt.fade = null, null === (pt = Lt.pop) || void 0 === pt || pt.cancel(), Lt.element.remove()
        }
        this.arcs.length = 0;
        for (const Lt of this.flashes) {
          var ht;
          null === (ht = Lt.animation) || void 0 === ht || ht.cancel(), Lt.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function et(tt, pt) {
      return Math.abs(Math.atan2(Math.sin(tt - pt), Math.cos(tt - pt)))
    }

    function kt(tt) {
      return Math.max(0, Math.min(1, tt))
    }

    function mt(tt, pt) {
      const ht = tt.indexOf(pt); - 1 !== ht && tt.splice(ht, 1)
    }
  },
  43674: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(2444),
      Rt = ht(43656),
      At = ht(1504);

    function bt(tt) {
      let {
        status: pt,
        cards: ht
      } = tt;
      const bt = (0, Lt.i)("localPlayerAlive");
      return (0, Rt.g)() ? null : (0, At.jsxs)(At.Fragment, {
        children: [pt, bt && ht]
      })
    }
  },
  43677: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ft,
      g: () => it,
      j: () => Ot,
      m: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1679),
      Ut = ht(37614),
      Gt = ht(40803),
      et = ht(22),
      kt = ht(1418),
      mt = ht(1504);
    const Tt = 10;

    function Ot(tt) {
      let {
        waiting: pt,
        waitingFor: ht,
        startsAt: Rt,
        lead: At,
        children: bt
      } = tt;
      const [Gt, et] = (0, Lt.useState)(null), [kt, Tt] = (0, Lt.useState)(null), {
        top: Ot
      } = (0, Ut.r)(Gt, kt);
      return (0, mt.jsx)("div", {
        ref: Tt,
        className: "LobbyStatusContainer",
        style: null === Ot ? void 0 : {
          top: Ot
        },
        children: (0, mt.jsxs)("div", {
          ref: et,
          className: "LobbyStatus",
          children: [(0, mt.jsx)(rt, {
            waiting: pt,
            waitingFor: ht,
            startsAt: Rt,
            lead: At
          }), void 0 !== bt && (0, mt.jsx)("div", {
            className: "LobbyStatusRow",
            children: bt
          })]
        })
      })
    }

    function rt(tt) {
      let {
        waiting: pt,
        waitingFor: ht,
        startsAt: Lt,
        lead: Rt
      } = tt;
      const {
        t: bt
      } = (0, kt.A)(), Ut = (0, Gt.l)(pt ? 0 : Lt);
      return (0, mt.jsxs)("div", {
        className: "LobbyCountdown",
        children: [void 0 !== Rt && (0, mt.jsx)("span", {
          className: "LobbyCountdownLead",
          children: Rt
        }), pt && (0, mt.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: void 0 === ht ? bt("clientGameLobby:waiting") : bt(1 === ht ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
            count: ht
          })
        }), !pt && (0, mt.jsxs)(mt.Fragment, {
          children: [(0, mt.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: bt("clientGameLobby:startingIn")
          }), (0, mt.jsx)("span", {
            className: At()("LobbyCountdownTime", {
              Soon: Ut < Tt
            }),
            children: (0, Gt.e)(Ut)
          })]
        })]
      })
    }

    function ft(tt) {
      let {
        count: pt,
        cap: ht,
        mine: Lt,
        style: Rt,
        label: bt,
        className: Ut,
        title: Gt
      } = tt;
      const {
        t: et
      } = (0, kt.A)();
      return (0, mt.jsxs)("span", {
        className: At()("LobbyPad", Ut, {
          Mine: Lt,
          Full: pt >= ht
        }),
        style: Rt,
        title: Gt,
        children: [bt, (0, mt.jsx)("span", {
          className: "LobbyPadCount",
          children: et("clientGameLobby:teamCount", {
            count: pt,
            cap: ht
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        onPad: pt
      } = tt;
      const {
        t: ht
      } = (0, kt.A)(), {
        isTouchScreen: Lt
      } = (0, et.l)(["isTouchScreen"]);
      return (0, mt.jsx)("span", {
        className: "LobbyTeamHint",
        children: ht(Lt ? "clientGameLobby:teamHintTouch" : pt ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function it(tt) {
      let {
        count: pt,
        max: ht
      } = tt;
      const {
        t: Lt
      } = (0, kt.A)();
      return (0, mt.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, mt.jsx)(bt.e, {
          name: "user-group"
        }), Lt("clientGameLobby:players", {
          count: pt,
          max: ht
        })]
      })
    }
  },
  43637: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      h: () => Gt
    });
    var Lt = ht(43641),
      Rt = ht(42693),
      At = ht(26);
    const bt = "clientGame:mapVote";
    class Ut {
      constructor(tt, pt) {
        this.bm = tt, this.api = pt, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = tt => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: tt
          }), this.flush()
        }, this.addMap = (tt, pt) => {
          this.api.sendMessageToServer(Lt.h, {
            lobbyMapKey: tt,
            shownPrice: pt
          })
        }, this.showAddMap = tt => {
          this.api.sendMessageToServer(Lt.i, {
            shown: tt
          })
        }, this.setHidden = tt => {
          this.set({
            ...this.view,
            hidden: tt
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(tt) {
        const pt = tt.map((tt => tt[0])).join("\n");
        if (pt !== this.cardsKey) return this.cardsKey = pt, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const ht = this.view.pending;
        if (null === ht) return;
        const Lt = tt.find((tt => tt[0] === ht));
        (!Lt || Lt[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const tt = this.view.pending;
        this.unsent && null !== tt && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Lt.k, {
          lobbyMapKey: tt
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== tt || this.set({
            ...this.view,
            pending: null
          })
        }), Rt.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(tt) {
        this.view = tt, this.bm(tt)
      }
    }

    function Gt(tt) {
      return new Ut((tt => {
        At.m.bm(bt, tt, !0)
      }), tt)
    }
  },
  43686: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Op
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(43641),
      Ut = ht(40774),
      Gt = ht(1679),
      et = ht(37449),
      kt = ht(2468),
      mt = ht(2456),
      Tt = ht(7235),
      Ot = ht(3896),
      rt = ht(2357),
      ft = ht(6450),
      Kt = ht(4837),
      it = ht(1760),
      qt = ht(1516),
      ot = ht(1526),
      It = ht(22),
      Qt = ht(2444),
      Yt = ht(1418),
      Bt = ht(1790),
      Dt = ht(43637),
      Mt = ht(957),
      Ct = ht(131);
    const jt = {
      [bt.d]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Mt.r
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function lt(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jt;
      return null !== (pt = (0, Ct.b)(ht, tt)) && void 0 !== pt ? pt : null
    }
    var Xt = ht(42693),
      st = ht(2066),
      dt = ht(4344);
    var Wt = ht(3907),
      ut = ht(2391),
      Pt = ht(1565),
      gt = ht(1472),
      Ft = ht(4269),
      nt = ht(1504);
    const vt = 1e4,
      Zt = 6e4;
    let yt = null;

    function Nt() {
      var tt, pt;
      return null !== (tt = null === (pt = lt(bt.d)) || void 0 === pt ? void 0 : pt.price) && void 0 !== tt ? tt : null
    }

    function wt(tt, pt, ht, Rt) {
      const {
        t: At
      } = (0, Yt.A)(), [Ut, Gt] = (0, Lt.useState)(!1), [et, kt] = (0, Lt.useState)(!1), mt = Rt && "open" === (null === tt || void 0 === tt ? void 0 : tt[0]) ? tt[1] : null, Tt = Rt && "pending" === (null === tt || void 0 === tt ? void 0 : tt[0]);
      (0, Lt.useEffect)((() => {
        if (!Rt) return;
        pt.showAddMap(!0);
        const tt = setInterval((() => {
          pt.showAddMap(!0)
        }), vt);
        return () => {
          clearInterval(tt), pt.showAddMap(!1)
        }
      }), [Rt, pt]), (0, Lt.useEffect)((() => {
        if (!et) return;
        const tt = setTimeout((() => {
          kt(!1)
        }), Xt.b);
        return () => {
          clearTimeout(tt)
        }
      }), [et, tt]);
      const Ot = Tt || void 0 !== tt && null !== tt && "open" !== tt[0];
      (0, Lt.useEffect)((() => {
        Ot && et && kt(!1)
      }), [Ot, et]), (0, Lt.useEffect)((() => {
        null === mt && Gt(!1)
      }), [mt]);
      return {
        maps: mt,
        adding: Tt || et,
        pickerOpen: Ut && null !== mt,
        pressAdd: () => {
          (0, st.g)({
            id: "map_vote.add_map"
          }), Gt(!0)
        },
        pressBack: () => {
          (0, st.g)({
            id: "map_vote.add_map_back"
          }), Gt(!1)
        },
        buy: tt => {
          const [Lt, Rt, Ut] = tt;
          (0, st.g)({
            id: "map_vote.add_map_pick",
            value: Lt
          });
          const et = function() {
            var tt, pt;
            const ht = null !== (tt = null === (pt = Ft.premiumCurrencyWalletStore.getState().data) || void 0 === pt ? void 0 : pt.balance) && void 0 !== tt ? tt : null,
              Lt = Nt();
            if (null === ht || null === Lt) return null;
            return ht < Lt ? "short" : "decline"
          }();
          (async function(tt, pt, ht) {
            const Lt = lt(tt);
            return null === Lt ? null : await (0, dt.h)(pt, ht, Lt.price, `inGameItem:${tt}`) ? Lt.price : null
          })(bt.d, At("mapPick:confirmTitle", {
            map: Rt
          }), (0, nt.jsx)(xt, {
            name: Rt,
            src: `/textures/games/${ht}/${Ut}`
          })).then((tt => {
            (0, st.g)({
              id: "map_vote.add_map_confirm",
              value: null !== tt ? "buy" : null !== et && void 0 !== et ? et : "unknown"
            }), null !== tt && (Gt(!1), kt(!0), pt.addMap(Lt, tt))
          }))
        }
      }
    }

    function xt(tt) {
      let {
        name: pt,
        src: ht
      } = tt;
      const {
        t: Lt
      } = (0, Yt.A)();
      return (0, nt.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, nt.jsx)("img", {
          alt: "",
          src: ht
        }), (0, nt.jsx)("div", {
          className: "MapAddConfirmName",
          children: pt
        }), (0, nt.jsx)("div", {
          className: "MapAddConfirmText",
          children: Lt("mapPick:confirmText")
        })]
      })
    }

    function Ht(tt) {
      let {
        price: pt
      } = tt;
      return (0, nt.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, nt.jsx)(Wt.f, {}), pt]
      })
    }

    function Vt(tt) {
      let {
        adding: pt,
        price: ht,
        onOpen: Lt
      } = tt;
      const {
        t: Rt
      } = (0, Yt.A)();
      return (0, nt.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: pt,
        ...(0, Bt.g)(Lt, "pointerup"),
        children: [(0, nt.jsx)(Gt.e, {
          name: "plus"
        }), Rt(pt ? "mapPick:adding" : "mapPick:addMapShort"), !pt && (0, nt.jsx)(Ht, {
          price: ht
        })]
      })
    }

    function ct(tt) {
      let {
        maps: pt,
        imageDir: ht,
        onPick: Lt,
        onBack: Rt
      } = tt;
      const {
        t: At
      } = (0, Yt.A)();
      return (0, nt.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, nt.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, nt.jsx)("span", {
            className: "MapVoteTitle",
            children: At("mapPick:pickTitle")
          }), (0, nt.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, Bt.g)(Rt, "pointerup"),
            children: [(0, nt.jsx)(Gt.e, {
              name: "arrow-left"
            }), At("mapPick:back")]
          })]
        }), (0, nt.jsx)("div", {
          className: "MapAddPickerMaps",
          children: pt.map((tt => {
            const [pt, Rt, At] = tt;
            return (0, nt.jsx)(zt, {
              name: Rt,
              src: `/textures/games/${ht}/${At}`,
              onPick: () => {
                Lt(tt)
              }
            }, pt)
          }))
        })]
      })
    }

    function zt(tt) {
      let {
        name: pt,
        src: ht,
        onPick: Rt
      } = tt;
      const [At, bt] = (0, Lt.useState)(!1);
      return (0, nt.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, Bt.g)(Rt, "pointerup"),
        children: [(0, nt.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !At && (0, nt.jsx)("img", {
            alt: "",
            src: ht,
            onError: () => {
              bt(!0)
            }
          })
        }), (0, nt.jsx)("span", {
          className: "MapAddPickerMapName",
          children: pt
        })]
      })
    }

    function Et(tt) {
      var pt;
      let {
        addedBy: ht
      } = tt;
      const {
        t: Lt
      } = (0, Yt.A)(), Rt = null === (pt = (0, Qt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.name, At = Rt ? Lt("mapPick:addedBy", {
        player: (0, gt.g)(Rt, ut.gameBridge.latest("hiddenPlayerNames"))
      }) : Lt("mapPick:addedTag");
      return (0, nt.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, nt.jsx)(Gt.e, {
          name: "plus"
        }), (0, nt.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: At
        })]
      })
    }
    var St = ht(4079),
      Jt = ht(2518),
      tp = ht(5789),
      pp = ht(1339),
      hp = ht(26);
    const Lp = 4,
      Rp = 1e3,
      Ap = [".LobbyStatus"],
      bp = [...Ap, ".ChatIconWrapper", ".ChatInputWrapper"],
      Up = [...bp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Gp = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      ep = [...Gp, ".HotBarContainer.Touch .TouchInventoryKey"];
    const kp = "mapVoteStrip",
      mp = 8;

    function Tp() {
      const tt = (0, qt.s)();
      return 1 === tt.length && tt[0] === kp && ((0, qt.u)(kp), !0)
    }

    function Op(tt) {
      var pt, ht, Rt, Tt, Ot;
      let {
        maps: qt,
        myVoteWeight: Qt,
        votes: Ct,
        imageDir: jt,
        mutationLabel: lt,
        className: Xt,
        mapAdd: dt
      } = tt;
      const {
        t: Wt
      } = (0, Yt.A)(), ut = Qt > 1, gt = (0, kt.g)(), Ft = !ut && gt, [vt, xt] = (0, Lt.useState)(null), Ht = (0, it.i)(Dt.e, Ct.getView()), {
        isTouchScreen: zt,
        openInGameMenuName: Et,
        openEverythingMenuName: mp,
        loadingOverlayVisible: Op
      } = (0, It.l)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), fp = function(tt, pt) {
        const [ht, Rt] = (0, Lt.useState)(null);
        return (0, Lt.useLayoutEffect)((() => {
          if (!tt) return;
          const ht = () => {
            const ht = tt.getBoundingClientRect(),
              Lt = tt => [...document.querySelectorAll(tt.join(","))].flatMap((tt => {
                const pt = tt.getBoundingClientRect(),
                  Lt = (pt.left + pt.right) / 2,
                  Rt = (0, Jt.b)(tt) && !tt.closest(".HudPreviewStage");
                return pt.width > 0 && pt.height > 0 && Lt > ht.left && Lt < ht.right && Rt ? [pt] : []
              })),
              At = pt && matchMedia("(orientation: portrait)").matches,
              bt = pt && ((0, pp.q)(window.innerWidth, window.innerHeight) || matchMedia(pp.i).matches);
            let Ut = At ? bp : Ap;
            bt && (Ut = Up);
            let Gt = 0;
            for (const tt of Lt(Ut)) Gt = Math.max(Gt, tt.bottom);
            let et = At && !bt ? window.innerHeight / 2 : window.innerHeight;
            for (const tt of Lt(bt ? Gp : ep)) et = Math.min(et, tt.top);
            const kt = {
              top: Gt + Lp,
              bottom: Math.max(Gt + Lp, et - Lp)
            };
            Rt((tt => (null === tt || void 0 === tt ? void 0 : tt.top) === kt.top && tt.bottom === kt.bottom ? tt : kt))
          };
          let Lt = 0;
          const At = () => {
            cancelAnimationFrame(Lt), Lt = requestAnimationFrame(ht)
          };
          ht();
          const bt = setInterval(ht, Rp);
          window.addEventListener("resize", At);
          const Ut = [(0, hp.o)(St.f, At), (0, hp.o)(tp.c, At)];
          return () => {
            clearInterval(bt), cancelAnimationFrame(Lt), window.removeEventListener("resize", At);
            for (const tt of Ut) tt()
          }
        }), [tt, pt]), ht
      }(vt, zt), Kp = function() {
        const tt = !1,
          [pt, ht] = (0, Lt.useState)(!0 === yt);
        return (0, Lt.useEffect)((() => {
          let tt = !0;
          return (0, Pt.h)(Mt.r, {
            maxAgeMs: Zt
          }).catch((() => null)).then((pt => {
            yt = null !== pt && void 0 !== pt ? pt : yt, tt && ht(!0 === yt)
          })), () => {
            tt = !1
          }
        }), [tt]), pt
      }(), ip = wt(dt, Ct, jt, Kp), qp = Nt(), op = Kp && null !== qp && (null !== ip.maps || ip.adding), Ip = null !== Et || null !== mp;
      ! function(tt) {
        const pt = (0, Lt.useRef)(!1);
        (0, Lt.useEffect)((() => {
          tt && !pt.current && (pt.current = !0, (0, st.g)({
            id: "map_vote.add_map_shown"
          }))
        }), [tt])
      }(op && !ip.adding && !Ht.hidden && !Op && !Ip);
      const Qp = (0, Kt.c)(),
        Yp = !zt && !Ht.hidden && !Ip && !Qp;
      (0, ft.b)(!0, Yp, kp, !0);
      const Bp = Yp && !Op;
      (0, Lt.useEffect)((() => {
        if (!Bp) return;
        const tt = tt => {
          var pt;
          tt.isTrusted && "mouse" === tt.pointerType && tt.target === (null === (pt = (0, ot.O)().gameRender()) || void 0 === pt ? void 0 : pt.canvas) && Tp() && Ct.setHidden(!0)
        };
        return window.addEventListener("pointerdown", tt, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", tt, {
            capture: !0
          })
        }
      }), [Bp, Ct]);
      const Dp = Ft && !Op;
      (0, Lt.useEffect)((() => {
        Dp && (0, mt.f)()
      }), [Dp]);
      const Mp = null !== (pt = null !== (ht = Ht.pending) && void 0 !== ht ? ht : null === (Rt = qt.find((tt => tt[6]))) || void 0 === Rt ? void 0 : Rt[0]) && void 0 !== pt ? pt : null,
        Cp = null !== (Tt = null === (Ot = qt.find((tt => tt[0] === Mp))) || void 0 === Ot ? void 0 : Ot[1]) && void 0 !== Tt ? Tt : null;
      return Op ? null : Ht.hidden ? (0, nt.jsx)(Ut.i, {
        children: (0, nt.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, Bt.g)((() => {
            Ct.setHidden(!1)
          }), "pointerup"),
          children: [(0, nt.jsx)("span", {
            className: "MapVoteChipLabel",
            children: Wt("clientGameLobby:mapVote")
          }), (0, nt.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== Cp && void 0 !== Cp ? Cp : Wt("clientGameLobby:notVoted")
          }), !zt && (0, nt.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [Wt("clientGameLobby:voteInShop"), (0, nt.jsx)(rt.e, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, nt.jsx)(Gt.e, {
            name: "angle-up"
          })]
        })
      }) : (0, nt.jsx)("div", {
        className: At()("MapVoteOverlay", {
          Touch: zt
        }),
        style: null === fp ? void 0 : {
          top: fp.top,
          height: fp.bottom - fp.top
        },
        children: (0, nt.jsxs)("div", {
          ref: xt,
          className: At()("MapVoteStrip", Xt, {
            Touch: zt
          }),
          children: [(0, nt.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, nt.jsx)("span", {
              className: "MapVoteTitle",
              children: Wt("clientGameLobby:voteTitle")
            }), (0, nt.jsx)("span", {
              className: "MapVoteHint",
              children: Wt("clientGameLobby:voteHint")
            }), Ft && (0, nt.jsx)(et.b, {
              title: Wt("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, mt.b)()
              }
            }), op && (0, nt.jsx)(Vt, {
              adding: ip.adding,
              price: qp,
              onOpen: () => {
                ip.adding || ip.pressAdd()
              }
            }), (0, nt.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, Bt.g)((() => {
                Ct.setHidden(!0)
              }), "pointerup"),
              children: [Wt("clientGameLobby:hide"), (0, nt.jsx)(Gt.e, {
                name: "angle-down"
              })]
            })]
          }), ut && (0, nt.jsx)("div", {
            className: "MapVoteHyperLine",
            children: Wt("hyperMapVote:yourVoteCounts")
          }), ip.pickerOpen && null !== ip.maps && (0, nt.jsx)(ct, {
            maps: ip.maps,
            imageDir: jt,
            onPick: ip.buy,
            onBack: ip.pressBack
          }), (0, nt.jsx)("div", {
            className: "MapVoteCards",
            hidden: ip.pickerOpen,
            style: {
              "--map-cards": qt.length
            },
            children: qt.map(((tt, pt) => (0, nt.jsx)(rp, {
              map: tt,
              chance: (0, bt.l)(qt, pt),
              mine: Mp === tt[0],
              onVote: tt => {
                Ct.vote(tt), Tp()
              },
              showHeads: !zt,
              imageDir: jt,
              mutationLabel: lt(tt[3]),
              addShown: Kp
            }, tt[0])))
          })]
        })
      })
    }

    function rp(tt) {
      let {
        map: pt,
        chance: ht,
        mine: Rt,
        onVote: bt,
        showHeads: Ut,
        imageDir: et,
        mutationLabel: kt,
        addShown: mt
      } = tt;
      const {
        t: Ot
      } = (0, Yt.A)(), [rt, ft, Kt, , it, , , qt, ot, It] = pt, [Qt, Dt] = (0, Lt.useState)(!1);
      return (0, nt.jsxs)("button", {
        type: "button",
        className: At()("MapVoteCard", {
          Mine: Rt
        }),
        "aria-pressed": Rt,
        ...(0, Bt.g)((() => {
          Rt || bt(rt)
        }), "pointerup"),
        children: [(0, nt.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== ot && (0, nt.jsx)(Tt.b, {
            game: {
              schematicId: ot
            }
          }), null === ot && !Qt && (0, nt.jsx)("img", {
            alt: "",
            src: `/textures/games/${et}/${Kt}`,
            onError: () => {
              Dt(!0)
            }
          }), it && (0, nt.jsx)("span", {
            className: "MapVoteCardNew",
            children: Ot("clientGameLobby:new")
          }), It && mt && (0, nt.jsx)(Et, {
            addedBy: It
          }), null !== kt && (0, nt.jsx)("span", {
            className: "MapVoteCardMutation",
            children: kt
          }), !Rt && (0, nt.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Ot("clientGameLobby:vote")
          }), Rt && (0, nt.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, nt.jsx)(Gt.e, {
              name: "check"
            })
          })]
        }), (0, nt.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, nt.jsx)("span", {
            className: "MapVoteCardName",
            children: ft
          }), (0, nt.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [qt.length, (0, nt.jsx)(Gt.e, {
              name: "user"
            })]
          })]
        }), (0, nt.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, nt.jsx)("i", {
            style: {
              width: `${ht}%`
            }
          })
        }), (0, nt.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Ut && (0, nt.jsx)(fp, {
            voters: qt
          }), (0, nt.jsx)("span", {
            className: "MapVoteCardChance",
            children: Ot("clientGameLobby:chance", {
              percent: ht
            })
          })]
        })]
      })
    }

    function fp(tt) {
      let {
        voters: pt
      } = tt;
      const ht = (0, Qt.i)("players");
      return (0, nt.jsx)("span", {
        className: "MapVoteCardHeads",
        children: pt.slice(0, mp).map((tt => {
          var pt;
          const Lt = null === (pt = ht.byId[tt]) || void 0 === pt ? void 0 : pt.cosmetics;
          return Lt && (0, nt.jsx)(Ot.d, {
            cosmetics: Lt
          }, tt)
        }))
      })
    }
  },
  43650: (tt, pt, ht) => {
    ht.d(pt, {
      k: () => Tt,
      e: () => rt,
      g: () => Ot
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1762),
      Ut = ht(6434),
      Gt = ht(7243),
      et = ht(3981),
      kt = ht(43656),
      mt = ht(1504);

    function Tt(tt) {
      let {
        titleId: pt,
        title: ht,
        meta: Lt,
        leading: Gt,
        className: kt,
        children: Tt,
        footer: Ot
      } = tt;
      return (0, mt.jsx)(Ut.b, {
        close: et.j,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, mt.jsxs)("section", {
          className: Rt()("MatchBoard", kt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": pt,
          children: [(0, mt.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [Gt, (0, mt.jsxs)("h2", {
              id: pt,
              className: "SmallTextBold",
              children: [(0, mt.jsx)(At.e, {
                name: "list"
              }), ht]
            }), (0, mt.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Lt
            }), (0, mt.jsx)(bt.k, {
              className: "MatchBoardClose",
              onClick: et.j
            })]
          }), (0, mt.jsx)("div", {
            className: "MatchBoardColumns",
            children: Tt
          }), Ot && (0, mt.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Ot
          })]
        })
      })
    }

    function Ot(tt) {
      let {
        columns: pt,
        teamStyle: ht,
        rows: Lt,
        getRowKey: At,
        renderRow: bt,
        className: Ut
      } = tt;
      return (0, mt.jsx)("div", {
        className: Rt()("MatchBoardColumn", Ut),
        style: ht,
        children: (0, mt.jsx)(Gt.c, {
          className: Rt()("MatchBoardTable", {
            Team: void 0 !== ht
          }),
          columns: pt,
          rows: Lt,
          getRowKey: At,
          renderRow: bt
        })
      })
    }

    function rt(tt) {
      let {
        playerId: pt,
        name: ht,
        mine: Lt,
        dead: At,
        values: bt,
        lead: Ut,
        note: Gt,
        style: et
      } = tt;
      return (0, mt.jsxs)("tr", {
        className: Rt()({
          Mine: Lt,
          Dead: At
        }),
        style: et,
        children: [(0, mt.jsx)("td", {
          children: (0, mt.jsxs)("span", {
            className: "MatchBoardName",
            children: [Ut, (0, mt.jsx)(kt.b, {
              playerId: pt
            }), (0, mt.jsx)("span", {
              className: "MatchBoardNameText",
              children: ht
            }), Gt && (0, mt.jsx)("small", {
              className: "MatchBoardNote",
              children: Gt
            })]
          })
        }), bt.map(((tt, pt) => (0, mt.jsx)("td", {
          children: tt
        }, pt)))]
      })
    }
  },
  43727: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1504);
    const Ut = 19,
      Gt = 2 * Math.PI * Ut;

    function et(tt) {
      let {
        secondsLeft: pt,
        totalSeconds: ht,
        done: Lt,
        className: et
      } = tt;
      const kt = ht > 0 ? Math.min(1, pt / ht) : 0;
      return (0, bt.jsxs)("div", {
        className: Rt()("MatchCountdownRing", et),
        children: [(0, bt.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, bt.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Ut
          }), (0, bt.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Ut,
            strokeDasharray: Gt,
            strokeDashoffset: Gt * (1 - (Lt ? 0 : kt))
          })]
        }), (0, bt.jsxs)("b", {
          className: "FullyFancyText",
          children: [Lt && (0, bt.jsx)(At.e, {
            name: "check"
          }), !Lt && pt]
        })]
      })
    }
  },
  43723: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut
    });
    var Lt = ht(1679),
      Rt = ht(43727),
      At = ht(43656),
      bt = ht(1504);

    function Ut(tt) {
      let {
        killerId: pt,
        eyebrow: ht,
        title: Ut,
        detail: Gt,
        state: et
      } = tt;
      return (0, bt.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== pt && (0, bt.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, bt.jsx)(At.b, {
            playerId: pt
          })
        }), null === pt && (0, bt.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, bt.jsx)(Lt.e, {
            name: "skull"
          })
        }), (0, bt.jsxs)("div", {
          className: "MatchDeathWho",
          children: [ht && (0, bt.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: ht
          }), (0, bt.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Ut
          }), Gt && (0, bt.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: Gt
          })]
        }), (0, bt.jsx)(Rt.b, {
          secondsLeft: et.secondsLeft,
          totalSeconds: et.totalSeconds,
          done: et.alive || et.secondsLeft <= 0
        })]
      })
    }
  },
  43656: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => mt,
      c: () => ft,
      d: () => rt,
      e: () => Tt,
      g: () => Ot,
      k: () => kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(2444),
      Ut = ht(3896),
      Gt = ht(1472),
      et = ht(1504);

    function kt() {
      const tt = (0, bt.i)("hiddenPlayerNames");
      return (0, Lt.useCallback)((pt => "" === pt ? "" : (0, Gt.g)(pt, tt)), [tt])
    }

    function mt(tt) {
      var pt;
      let {
        playerId: ht
      } = tt;
      const Lt = null === (pt = (0, bt.i)("players").byId[ht]) || void 0 === pt ? void 0 : pt.cosmetics;
      return (0, et.jsx)(Ut.d, {
        cosmetics: null !== Lt && void 0 !== Lt ? Lt : {}
      })
    }

    function Tt() {
      return (0, bt.h)("players", (tt => tt.localId))
    }

    function Ot() {
      return (0, bt.h)("connectedGame", (tt => tt.replay))
    }

    function rt(tt) {
      let {
        icon: pt,
        value: ht,
        label: Lt,
        gold: Rt = !1
      } = tt;
      return (0, et.jsxs)("div", {
        className: "MatchStat",
        children: [(0, et.jsxs)("b", {
          className: At()("FullyFancyText", {
            Gold: Rt
          }),
          children: [pt, ht]
        }), (0, et.jsx)("span", {
          className: "SmallTextBold",
          children: Lt
        })]
      })
    }

    function ft(tt) {
      let {
        children: pt
      } = tt;
      return (0, et.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: pt
      })
    }
  },
  43714: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(64),
      Rt = ht(3981);

    function At(tt) {
      (0, Lt.useEffect)((() => {
        if (!tt) return;
        const pt = (0, Rt.D)(Rt.x);
        return () => {
          pt(), (0, Rt.i)()
        }
      }), [tt])
    }
  },
  43706: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      g: () => bt
    });
    var Lt = ht(64);
    const Rt = 3e3;

    function At(tt, pt) {
      return tt >= pt - Rt
    }

    function bt(tt, pt) {
      var ht;
      const Rt = (0, Lt.useRef)(performance.now()),
        bt = (0, Lt.useRef)(pt);
      !pt && bt.current && (Rt.current = performance.now()), bt.current = pt;
      const Ut = (0, Lt.useRef)(null);
      return tt && At(tt.at, Rt.current) && (Ut.current = {
        diedAt: Rt.current,
        wire: tt.wire
      }), (null === (ht = Ut.current) || void 0 === ht ? void 0 : ht.diedAt) === Rt.current ? Ut.current.wire : null
    }
  },
  43692: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt
    });
    var Lt = ht(64),
      Rt = ht(37614),
      At = ht(2169);
    const bt = "--clientGameKillfeedOffset",
      Ut = .3;

    function Gt(tt, pt) {
      (0, Lt.useLayoutEffect)((() => {
        if (!tt || null === pt) return;
        let ht = null;
        const Lt = tt => {
            ht = tt, null === tt ? document.body.style.removeProperty(bt) : document.body.style.setProperty(bt, `${tt}px`)
          },
          Gt = () => {
            var pt;
            const bt = document.querySelector(".InGameUi .Killfeed");
            if (!bt) return void Lt(null);
            const Gt = Ut * (0, At.getRemInPx)(),
              et = bt.getBoundingClientRect().top - (null !== (pt = ht) && void 0 !== pt ? pt : Gt);
            Lt(Math.max(Math.ceil(Gt), Math.ceil(tt.getBoundingClientRect().bottom + Rt.c - et)))
          },
          et = new ResizeObserver(Gt);
        et.observe(tt);
        const kt = document.querySelector(`.InGameUi .${Rt.i}`);
        return kt && et.observe(kt), Gt(), window.addEventListener("resize", Gt), () => {
          et.disconnect(), window.removeEventListener("resize", Gt), Lt(null)
        }
      }), [tt, pt])
    }
  },
  43698: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(64);

    function Rt(tt) {
      const [pt, ht] = (0, Lt.useReducer)((tt => tt + 1), 0);
      (0, Lt.useEffect)((() => {
        const pt = tt - performance.now();
        if (0 === tt || pt <= 0) return;
        const Lt = window.setTimeout(ht, Math.ceil(pt));
        return () => {
          window.clearTimeout(Lt)
        }
      }), [tt, pt])
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  43641: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut,
      h: () => At,
      i: () => bt,
      k: () => Lt,
      l: () => Rt
    });
    const Lt = "lobbyMapVote";

    function Rt(tt, pt) {
      const ht = tt.reduce(((tt, pt) => tt + pt[5]), 0);
      return 0 === ht ? 0 === tt.length ? 0 : Math.round(100 / tt.length) : Math.round(tt[pt][5] / ht * 100)
    }
    const At = "lobbyMapAdd",
      bt = "lobbyMapAddShown",
      Ut = "addMapToVote"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);