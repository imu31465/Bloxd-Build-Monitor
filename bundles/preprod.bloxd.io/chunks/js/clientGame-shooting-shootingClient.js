export const id = 31;
export const ids = [31];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  6921: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1821),
      rb = Qb(4551),
      fb = Qb(810),
      mb = Qb(4515),
      Ab = Qb(5607),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        game: Lb
      } = bb;
      const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Yb = (0, mb.g)(Lb, Qb),
        wb = (0, rb.c)(Yb),
        Xb = void 0 !== wb.blurhash;
      return (0, Fb.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
          loaderType: "Secondary"
        }), !wb.failed && (null !== wb.src || Xb) && (0, Fb.jsx)("div", {
          className: Vb()("SchematicImage", Ab.e, {
            SchematicImageFadeIn: wb.fadeIn && !Xb
          }),
          style: (0, Ab.d)(wb),
          children: (0, Fb.jsx)(Ab.b, {
            image: wb
          })
        }), wb.failed && (0, Fb.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Fb.jsx)(Hb.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36823: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1852),
      Sb = Qb(1845),
      rb = Qb(2572),
      fb = Qb(2367),
      mb = Qb(1569);

    function Ab(bb) {
      return Array.isArray(bb) ? bb.map((bb => "object" === typeof bb && "style" in bb && bb.style ? {
        ...bb,
        style: {
          ...bb.style,
          colour: void 0,
          color: void 0
        }
      } : bb)) : bb
    }

    function Fb(bb) {
      var Lb, Qb;
      let {
        title: Yb,
        buttonText: Fb,
        onClick: wb,
        analyticsClick: Xb,
        touchPressOn: Gb,
        compact: Tb = !1
      } = bb;
      return (0, mb.jsxs)("div", {
        className: Vb()("ShopHyperOffer", {
          Compact: Tb
        }),
        "data-pad-focusable": !0,
        ...(0, Hb.getAnalyticsClickAttributes)(Xb),
        ...Gb ? (0, Sb.f)(wb, Gb) : {
          onClick: wb
        },
        children: [(0, mb.jsx)(rb.c, {
          className: "ShopHyperOfferLogo"
        }), (0, mb.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, mb.jsx)(fb.d, {
            text: null !== (Lb = Ab(Yb)) && void 0 !== Lb ? Lb : ""
          })
        }), !Tb && void 0 !== Fb && (0, mb.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, mb.jsx)(fb.d, {
            text: null !== (Qb = Ab(Fb)) && void 0 !== Qb ? Qb : ""
          })
        })]
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  6928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        columns: Lb,
        rows: Qb,
        getRowKey: Vb,
        renderRow: rb,
        className: fb
      } = bb;
      return (0, Sb.jsxs)("table", {
        className: Hb()("Table", fb),
        children: [(0, Sb.jsx)("thead", {
          children: (0, Sb.jsx)("tr", {
            children: Lb.map((bb => (0, Sb.jsx)("th", {
              children: bb.header
            }, bb.key)))
          })
        }), (0, Sb.jsx)("tbody", {
          children: Qb.map(((bb, Lb) => (0, Sb.jsx)(Yb.Fragment, {
            children: rb(bb, Lb)
          }, Vb(bb))))
        })]
      })
    }
  },
  37009: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb,
      i: () => Ab,
      k: () => Fb,
      l: () => wb,
      m: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(4409),
      Hb = Qb(3961),
      Sb = Qb(30),
      rb = Qb(5724);
    const fb = 8,
      mb = "InGameHeaderContainer",
      Ab = "TopRightElements",
      Fb = "TopRightAlerts";

    function wb(bb) {
      const [Lb] = (0, Vb.e)(), [Qb, Hb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = document.querySelector(`.${mb}`),
          Qb = document.querySelector(`.${Ab}`),
          Yb = () => {
            const Yb = bb.getBoundingClientRect(),
              Vb = Lb ? Lb.getBoundingClientRect().right : 0,
              Sb = Qb ? Qb.getBoundingClientRect().left : window.innerWidth,
              rb = Yb.left < Vb + fb,
              mb = Yb.right > Sb - fb;
            Hb(rb || mb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        return Vb.observe(bb), Lb && Vb.observe(Lb), Qb && Vb.observe(Qb), () => {
          Vb.disconnect()
        }
      }), [bb, Lb]), Qb
    }
    const Xb = `.InGameUi .${mb}`,
      Gb = [Xb, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Tb = `.InGameUi .${Ab}`,
      kb = `${Tb} .${rb.e}`,
      ib = 1e3,
      ab = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [rb, mb] = (0, Yb.useState)(ab), Ab = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Yb = new ResizeObserver((() => {
          Nb()
        }));
        Yb.observe(bb), Lb && Lb !== bb && Yb.observe(Lb);
        let rb = [],
          wb = null;

        function ab(bb, Lb, Qb) {
          mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
            top: bb,
            bottom: Lb,
            belowToasts: Qb
          }))
        }

        function lb(bb) {
          var Qb, Yb;
          const Vb = null !== (Qb = null === Lb || void 0 === Lb || null === (Yb = Lb.offsetParent) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : 0;
          return Math.ceil(bb + fb / 2) - Math.round(Vb)
        }

        function Nb() {
          var Lb;
          const Hb = bb.getBoundingClientRect(),
            Sb = Math.ceil(Hb.bottom),
            mb = function() {
              var bb, Lb;
              const Qb = Gb.map((bb => document.querySelector(bb))).filter((bb => null !== bb));
              wb = Vb ? document.querySelector(kb) : null;
              const Hb = null === (bb = wb) || void 0 === bb ? void 0 : bb.closest(Tb),
                Sb = null === (Lb = wb) || void 0 === Lb ? void 0 : Lb.closest(`.${Fb}`),
                fb = wb && Hb && Sb ? [...Qb, wb, Hb, Sb] : Qb;
              for (const Vb of fb) rb.includes(Vb) || Yb.observe(Vb);
              for (const Vb of rb) fb.includes(Vb) || Yb.unobserve(Vb);
              return rb = fb, Qb
            }(),
            Ab = function(bb) {
              if (!wb) return null;
              const Lb = wb.getBoundingClientRect();
              return Lb.height <= 0 ? null : Array.from(wb.querySelectorAll(".NotificationToast")).some((Lb => {
                const Qb = Lb.getBoundingClientRect();
                return Qb.width > 0 && bb.left < Qb.right + fb && bb.right > Qb.left - fb
              })) ? lb(Lb.bottom) : null
            }(Hb),
            ib = mb.filter((bb => {
              const Lb = bb.getBoundingClientRect();
              return Lb.width > 0 && Lb.height > 0 && Hb.left < Lb.right + fb && Hb.right > Lb.left - fb
            }));
          if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
          const Nb = mb.find((bb => bb.matches(Xb)));
          ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
        }
        Ab.current = Nb;
        const sb = setInterval(Nb, ib);
        Nb(), window.addEventListener("resize", Nb);
        const xb = (0, Sb.j)(Hb.f, Nb);
        return () => {
          Ab.current = null, Yb.disconnect(), clearInterval(sb), window.removeEventListener("resize", Nb), xb()
        }
      }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
        var bb;
        null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
      }), [rb.top, rb.belowToasts]), rb
    }
  },
  40198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      return rb(bb, fb)
    }

    function Hb(bb) {
      return rb(bb, mb)
    }

    function Sb(bb) {
      return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
    }

    function rb(bb, Lb) {
      const [, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (0 === bb) return;
        const Yb = window.setInterval((() => {
          const Yb = Lb(bb);
          Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
            endsAt: bb,
            value: Yb
          }))
        }), 250);
        return () => {
          window.clearInterval(Yb)
        }
      }), [bb, Lb]), Lb(bb)
    }

    function fb(bb) {
      return (bb - performance.now()) / 1e3
    }

    function mb(bb) {
      return Math.max(0, Math.ceil(fb(bb)))
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  42986: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    const Yb = 1e3;

    function Vb(bb, Lb) {
      const Qb = performance.now() + bb;
      return 0 !== Lb && Math.abs(Qb - Lb) < Yb ? Lb : Qb
    }
  },
  39984: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => Hb,
      h: () => wb,
      i: () => rb,
      k: () => fb,
      o: () => Xb,
      p: () => mb
    });
    var Yb = Qb(30),
      Vb = Qb(1676);
    const Hb = "clientGameKillfeedChanged";
    let Sb = null;

    function rb() {
      return (0, Vb.f)() ? null : Sb
    }

    function fb() {
      Yb.i.YF(Hb)
    }

    function mb(bb) {
      return Sb = bb, fb(), () => {
        Sb === bb && (Sb = null, fb())
      }
    }
    const Ab = "clientGameHeldItemLabelChanged";
    let Fb = null;

    function wb() {
      return (0, Vb.f)() ? null : Fb
    }

    function Xb(bb) {
      return Fb = bb, Yb.i.YF(Ab), () => {
        Fb === bb && (Fb = null, Yb.i.YF(Ab))
      }
    }
  },
  42980: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      h: () => Sb
    });
    var Yb = Qb(30),
      Vb = Qb(1750);
    class Hb {
      constructor(bb, Lb) {
        this.sliceEvent = bb, this.slices = Lb, this.seq = 0
      }
      get(bb) {
        return this.slices[bb]
      }
      set(bb, Lb) {
        this.slices[bb] = Lb, Yb.i.YF(this.sliceEvent(bb), Lb, !0)
      }
      entry(bb) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: bb
        }
      }
    }

    function Sb(bb, Lb) {
      return (0, Vb.c)(bb.sliceEvent(Lb), (() => bb.get(Lb)))
    }
  },
  43428: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => cL
    });
    var Yb = Qb(73);
    const Vb = "shootingLobby",
      Hb = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var Sb = Qb(3852),
      rb = Qb(43247),
      fb = Qb(43241),
      mb = Qb(42953),
      Ab = Qb(1385),
      Fb = Qb.n(Ab),
      wb = Qb(1729),
      Xb = Qb(40198),
      Gb = Qb(1477),
      Tb = Qb(42968),
      kb = Qb(42974),
      ib = Qb(445);
    const ab = "shootingOverlays:";

    function lb(bb, Lb) {
      var Qb;
      return "tdm" === Lb && zb(bb) ? Hb[bb] : null !== (Qb = (0, ib.vb)(bb)) && void 0 !== Qb ? Qb : "#ffffff"
    }

    function Nb(bb, Lb) {
      return {
        "--team": lb(bb, Lb)
      }
    }
    const sb = {
        Red: `${ab}teamRed`,
        Blue: `${ab}teamBlue`
      },
      xb = {
        diamonds: `${ab}mutation_diamonds`,
        explosives: `${ab}mutation_explosives`,
        gungame: `${ab}mutation_gungame`
      };

    function zb(bb) {
      return Object.hasOwn(Hb, bb)
    }
    const Pb = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function gb(bb) {
      return Pb[bb]
    }
    var Jb = Qb(42980),
      eb = Qb(1569);
    const Kb = ["Red", "Blue"],
      pb = {
        streak: `${ab}scoreIs_streak`,
        diamonds: `${ab}scoreIs_diamonds`,
        kills: `${ab}scoreIs_kills`
      };

    function Mb(bb) {
      var Lb;
      let {
        store: Qb,
        variation: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Gb.F)(), Hb = (0, Jb.h)(Qb, "leaderboard"), Sb = (0, Jb.h)(Qb, "hud"), [, rb = "lobby", , fb = "normal", , , mb = "", , , Ab = null] = null !== (Lb = Sb.wire) && void 0 !== Lb ? Lb : [], ib = (0, Xb.h)("match" === rb ? Sb.endsAt : 0), lb = (0, kb.l)(), Nb = "tdm" === Yb, zb = "normal" === fb ? null : xb[fb], Pb = "Blue" === mb ? [...Kb].reverse() : Kb, Mb = bb => "tdm" !== (null === Ab || void 0 === Ab ? void 0 : Ab[0]) ? 0 : "Red" === bb ? Ab[1] : Ab[2];
      return (0, eb.jsxs)(Tb.f, {
        titleId: "shootingBoardTitle",
        title: Vb(Nb ? `${ab}teamDeathmatch` : `${ab}freeForAll`),
        className: Fb()({
          ShootingBoardFfa: !Nb
        }),
        meta: (0, eb.jsxs)(eb.Fragment, {
          children: [zb && (0, eb.jsx)("span", {
            children: Vb(zb)
          }), "match" === rb && (0, eb.jsxs)("span", {
            children: [(0, eb.jsx)(wb.b, {
              name: "stopwatch"
            }), " ", (0, Xb.c)(ib)]
          })]
        }),
        footer: (0, eb.jsxs)(eb.Fragment, {
          children: [(0, eb.jsx)("span", {
            children: Vb(pb[gb(fb)])
          }), (0, eb.jsx)("span", {
            children: Vb(`${ab}kdLegend`)
          })]
        }),
        children: [Nb && Pb.map((bb => (0, eb.jsx)(ob, {
          title: Vb(sb[bb]),
          team: {
            id: bb,
            score: Mb(bb),
            mine: bb === mb
          },
          rows: Hb.filter((Lb => Lb[2] === bb)),
          localId: lb
        }, bb))), !Nb && (0, eb.jsx)(ob, {
          title: Vb(`${ab}players`),
          team: null,
          rows: Hb,
          localId: lb
        })]
      })
    }

    function ob(bb) {
      let {
        title: Lb,
        team: Qb,
        rows: Yb,
        localId: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = (0, kb.q)(), rb = [{
        key: "name",
        header: (0, eb.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, eb.jsxs)("span", {
            children: [Lb, (null === Qb || void 0 === Qb ? void 0 : Qb.mine) && (0, eb.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Hb(`${ab}you`)]
            })]
          }), Qb && (0, eb.jsx)("b", {
            children: Qb.score
          })]
        })
      }, {
        key: "kills",
        header: (0, eb.jsx)("abbr", {
          title: Hb(`${ab}kills`),
          children: Hb(`${ab}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, eb.jsx)("abbr", {
          title: Hb(`${ab}deaths`),
          children: Hb(`${ab}deathsShort`)
        })
      }, {
        key: "score",
        header: Hb(`${ab}score`)
      }];
      return (0, eb.jsx)(Tb.c, {
        columns: rb,
        teamStyle: Qb ? Nb(Qb.id, "tdm") : void 0,
        rows: Yb,
        getRowKey: bb => bb[0],
        renderRow: (bb, Lb) => {
          const [Yb, Hb, rb, fb, mb, Ab, wb] = bb, Xb = Lb + 1;
          return (0, eb.jsx)(Tb.b, {
            playerId: Yb,
            name: Sb(Hb),
            mine: Yb === Vb,
            dead: !wb,
            style: Qb ? void 0 : Nb(rb, "ffa"),
            lead: !Qb && (0, eb.jsx)("span", {
              className: Fb()("ShootingBoardPlace", `Place${Xb}`),
              children: Xb
            }),
            values: [fb, mb, Ab]
          })
        }
      })
    }
    var jb = Qb(42986);

    function Ib(bb) {
      return `shooting:${bb}`
    }
    class Eb extends Jb.e {
      constructor() {
        super(Ib, {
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
      JF(bb, Lb) {
        switch (bb) {
          case "shootingHud":
            return this.receiveHud(Lb), !0;
          case Vb: {
            const bb = Lb;
            return this.set("lobby", {
              wire: bb,
              startsAt: "lobby" === bb[0] ? (0, jb.c)(bb[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const bb = Lb;
            return this.set("roundEnd", {
              wire: bb,
              lobbyAt: "roundEnd" === bb[0] ? performance.now() + bb[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", Lb), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(Lb)]), !0;
          case "shootingEvent":
            return this.receiveEvent(Lb), !0;
          default:
            return !1
        }
      }
      receiveHud(bb) {
        var Lb;
        const Qb = this.get("hud"),
          Yb = (null === (Lb = Qb.wire) || void 0 === Lb ? void 0 : Lb[1]) === bb[1];
        Qb.wire && !Yb && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: bb,
          endsAt: (0, jb.c)(bb[4], Yb ? Qb.endsAt : 0),
          spawnProtectionEndsAt: 0 === bb[13] ? 0 : (0, jb.c)(bb[13], Qb.spawnProtectionEndsAt)
        })
      }
      receiveEvent(bb) {
        switch (bb[0]) {
          case "kill":
            this.set("kill", this.entry(bb));
            break;
          case "tier":
            this.set("tier", this.entry(bb));
            break;
          case "death":
            this.set("death", this.entry(bb))
        }
      }
    }
    var Ob = Qb(42993),
      Bb = Qb(42997),
      hb = Qb(43002);

    function tb(bb) {
      var Lb;
      let {
        store: Qb,
        votes: Yb,
        variation: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = (0, Jb.h)(Qb, "lobby");
      if ("lobby" !== Sb.wire[0]) return null;
      const rb = Sb.wire;
      return (0, eb.jsx)(Ob.e, {
        status: (0, eb.jsx)(Cb, {
          wire: rb,
          startsAt: Sb.startsAt,
          variation: Vb
        }),
        cards: rb[9].length > 0 && (0, eb.jsx)(hb.d, {
          maps: rb[9],
          myVoteWeight: null !== (Lb = rb[10]) && void 0 !== Lb ? Lb : 1,
          mapAdd: rb[11],
          votes: Yb,
          imageDir: "shooting",
          mutationLabel: bb => "normal" === bb ? null : Hb(xb[bb])
        })
      })
    }
    const Cb = (0, Yb.memo)((function(bb) {
      let {
        wire: Lb,
        startsAt: Qb,
        variation: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Gb.F)(), [, Hb, , Sb, rb, fb, mb, Ab, Fb] = Lb;
      return (0, eb.jsxs)(Bb.i, {
        waiting: "waiting" === Hb,
        startsAt: Qb,
        children: ["tdm" === Yb && (0, eb.jsxs)(eb.Fragment, {
          children: [(0, eb.jsx)(Bb.b, {
            label: Vb(sb.Blue),
            count: mb,
            cap: Ab,
            mine: "Blue" === Fb,
            style: Nb("Blue", "tdm")
          }), (0, eb.jsx)(Bb.l, {
            onPad: "" !== Fb
          }), (0, eb.jsx)(Bb.b, {
            label: Vb(sb.Red),
            count: fb,
            cap: Ab,
            mine: "Red" === Fb,
            style: Nb("Red", "tdm")
          })]
        }), "ffa" === Yb && (0, eb.jsx)(Bb.f, {
          count: Sb,
          max: rb
        })]
      })
    }));
    var qb = Qb(23),
      ub = Qb(1804),
      cb = Qb(39984),
      yb = Qb(37009),
      Wb = Qb(2556),
      Db = Qb(43010);
    const Ub = (0, Yb.memo)((function(bb) {
      let {
        wire: Lb,
        endsAt: Qb,
        leaderboard: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), {
        isTouchScreen: Sb
      } = (0, qb.m)(["isTouchScreen"]), [rb, fb] = (0, Yb.useState)(null), [mb, Ab] = (0, Yb.useState)(null), {
        top: Fb
      } = (0, yb.m)(mb, rb, Sb);
      (0, Db.b)(rb, Fb);
      const [, , wb, Xb, , Tb, kb, ib, ab, lb, Nb] = Lb, sb = Tb > 0 ? Hb("cubeWarfareHud:firstTo", {
        target: Tb
      }) : Hb("cubeWarfareHud:timeLeft");
      return (0, eb.jsxs)("div", {
        ref: fb,
        className: "CubeWarfareScoreBarContainer",
        style: null === Fb ? void 0 : {
          top: Fb
        },
        children: [(0, eb.jsxs)("div", {
          ref: Ab,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === lb[0] && (0, eb.jsx)(nb, {
            myTeam: kb,
            redScore: lb[1],
            blueScore: lb[2],
            leaderboard: Vb,
            target: "diamonds" === Xb ? Tb : 0,
            clock: (0, eb.jsx)(Zb, {
              endsAt: Qb,
              label: sb
            })
          }), "ffa" === lb[0] && (0, eb.jsx)(vb, {
            myTeam: kb,
            myScore: ab,
            myRank: lb[1],
            playerCount: lb[2],
            leader: lb[3],
            second: lb[4],
            spectating: ib,
            target: Tb,
            clock: (0, eb.jsx)(Zb, {
              endsAt: Qb,
              label: sb
            })
          })]
        }), null !== Nb && (0, eb.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, eb.jsx)("span", {
            children: Hb("cubeWarfareHud:gungameKills", {
              kills: Nb[0],
              target: Tb
            })
          }), "" !== Nb[2] && (0, eb.jsxs)(eb.Fragment, {
            children: [(0, eb.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, eb.jsx)("span", {
              children: Hb("cubeWarfareHud:nextWeapon")
            }), (0, eb.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, eb.jsx)(Wb.c, {
                itemName: Nb[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Nb && "diamonds" === Xb && (0, eb.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, eb.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, eb.jsx)(Wb.c, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, eb.jsx)("span", {
            children: Hb("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Nb && "diamonds" !== Xb && "tdm" === wb && !ib && (0, eb.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, eb.jsx)("span", {
            children: Hb("cubeWarfareHud:yourScore")
          }), (0, eb.jsx)("b", {
            children: ab
          })]
        })]
      })
    }));

    function Zb(bb) {
      let {
        endsAt: Lb,
        label: Qb
      } = bb;
      const Yb = (0, Xb.h)(Lb);
      return (0, eb.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, eb.jsx)("div", {
          className: Fb()("CubeWarfareClockTime", {
            Urgent: Yb < 60
          }),
          children: (0, Xb.c)(Yb)
        }), (0, eb.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: Qb
        })]
      })
    }

    function nb(bb) {
      const {
        t: Lb
      } = (0, Gb.F)(), Qb = Lb => bb.leaderboard.filter((bb => bb[2] === Lb)), Yb = {
        team: "Red",
        name: Lb(sb.Red),
        score: bb.redScore,
        members: Qb("Red")
      }, Vb = {
        team: "Blue",
        name: Lb(sb.Blue),
        score: bb.blueScore,
        members: Qb("Blue")
      }, [Hb, Sb] = "Blue" === bb.myTeam ? [Vb, Yb] : [Yb, Vb], rb = (Qb, Yb) => (0, eb.jsxs)("div", {
        className: Fb()("CubeWarfareSide", Yb, `Team-${Qb.team}`, {
          Mine: Qb.team === bb.myTeam
        }),
        style: Nb(Qb.team, "tdm"),
        children: [Qb.team === bb.myTeam && (0, eb.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: Lb("shootingOverlays:you")
        }), (0, eb.jsx)("div", {
          className: "CubeWarfareHeads",
          children: Qb.members.map((bb => {
            let [Lb, , , , , , Qb] = bb;
            return (0, eb.jsx)("span", {
              className: Fb()("CubeWarfareHead", {
                Dead: !Qb
              }),
              children: (0, eb.jsx)(kb.e, {
                playerId: Lb
              })
            }, Lb)
          }))
        }), (0, eb.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, eb.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, eb.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: Qb.name
            })
          }), (0, eb.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: Qb.score
          })]
        }), (0, eb.jsx)(Rb, {
          score: Qb.score,
          target: bb.target
        })]
      });
      return (0, eb.jsxs)(eb.Fragment, {
        children: [rb(Hb, "Left"), bb.clock, rb(Sb, "Right")]
      })
    }

    function vb(bb) {
      var Lb;
      const {
        t: Qb
      } = (0, Gb.F)(), Yb = (0, kb.q)(), Vb = null !== (Lb = bb.second) && void 0 !== Lb ? Lb : bb.spectating || bb.playerCount > 1 ? bb.leader : null;
      return (0, eb.jsxs)(eb.Fragment, {
        children: [!bb.spectating && (0, eb.jsxs)("div", {
          className: Fb()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, ib.vb)(bb.myTeam)
          },
          children: [(0, eb.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: Qb("shootingOverlays:you")
          }), (0, eb.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, eb.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, eb.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: Qb("cubeWarfareHud:rank", {
                  rank: bb.myRank
                })
              })
            }), (0, eb.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: bb.myScore
            })]
          }), (0, eb.jsx)(Rb, {
            score: bb.myScore,
            target: bb.target
          })]
        }), bb.clock, null !== Vb && (0, eb.jsxs)("div", {
          className: Fb()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, eb.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, eb.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, eb.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== bb.second ? Qb("cubeWarfareHud:second") : Qb("cubeWarfareHud:leader")
              }), (0, eb.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Yb(Vb[1])
              })]
            }), (0, eb.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Vb[2]
            })]
          }), (0, eb.jsx)(Rb, {
            score: Vb[2],
            target: bb.target
          })]
        })]
      })
    }

    function Rb(bb) {
      let {
        score: Lb,
        target: Qb
      } = bb;
      return (0, eb.jsx)("div", {
        className: Fb()("CubeWarfareStrip", {
          Progress: Qb > 0
        }),
        children: Qb > 0 && (0, eb.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,Lb/Qb)})`
          }
        })
      })
    }
    var db = Qb(40172);
    const bL = (0, Yb.memo)((function(bb) {
      let {
        wire: Lb
      } = bb;
      const {
        isTouchScreen: Qb
      } = (0, qb.m)(["isTouchScreen"]);
      return Qb ? (0, eb.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, eb.jsx)(LL, {
          wire: Lb,
          touch: !0
        })
      }) : (0, eb.jsx)(db.e, {
        placement: "bottomLeft",
        children: (0, eb.jsx)(LL, {
          wire: Lb
        })
      })
    }));

    function LL(bb) {
      let {
        wire: Lb,
        touch: Qb = !1
      } = bb;
      const {
        t: Yb
      } = (0, Gb.F)(), Vb = Lb[11], Hb = Lb[12], Sb = Hb.findIndex((bb => {
        let [, Lb] = bb;
        return Vb < Lb
      }));
      return (0, eb.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, eb.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, eb.jsx)(wb.b, {
            name: "crosshairs"
          }), Vb]
        }), Hb.map(((bb, Lb) => {
          let [rb, fb, mb, Ab, Xb] = bb;
          const Gb = Vb >= fb,
            Tb = 0 === Lb ? 0 : Hb[Lb - 1][1],
            kb = Gb ? 1 : Lb === Sb ? Math.max(0, (Vb - Tb) / (fb - Tb)) : 0;
          return (0, eb.jsxs)("div", {
            className: Fb()("CubeWarfarePerk", {
              Active: Xb,
              Reached: Gb,
              Next: Lb === Sb
            }),
            children: [(0, eb.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Gb && (0, eb.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${kb})`
                }
              }), (0, eb.jsx)(wb.b, {
                name: Ab || "lock"
              })]
            }), (0, eb.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, eb.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: mb || Yb("cubeWarfareHud:tier", {
                  tier: rb
                })
              }), (0, eb.jsxs)("small", {
                children: [Gb && Yb(Xb ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Gb && !Qb && Yb("cubeWarfareHud:toGo", {
                  count: fb - Vb
                }), !Gb && Qb && (0, eb.jsxs)(eb.Fragment, {
                  children: [(0, eb.jsx)(wb.b, {
                    name: "crosshairs"
                  }), " ", fb]
                })]
              })]
            })]
          }, rb)
        }))]
      })
    }
    var QL = Qb(43028);
    const YL = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function VL(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = fL((0, Jb.h)(Lb, "kill"), 2500),
        Yb = (0, kb.q)();
      return Qb ? (0, eb.jsx)(SL, {
        victimName: Yb(Qb.wire[2]),
        headshot: Qb.wire[4],
        killsThisLife: Qb.wire[5],
        gold: Qb.wire[6]
      }, Qb.seq) : null
    }

    function HL(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = fL((0, Jb.h)(Lb, "tier"), 3500);
      return Qb ? (0, eb.jsx)(rL, {
        tier: Qb.wire[1],
        perk: Qb.wire[2],
        icon: Qb.wire[3]
      }, Qb.seq) : null
    }

    function SL(bb) {
      let {
        victimName: Lb,
        headshot: Qb,
        killsThisLife: Yb,
        gold: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = YL[Math.min(Yb, YL.length - 1)];
      return (0, eb.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [Sb && (0, eb.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Hb(Sb)
        }), (0, eb.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, eb.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Hb("cubeWarfareHud:eliminated")
          }), (0, eb.jsx)("span", {
            className: "CubeWarfareKillName",
            children: Lb
          })]
        }), (0, eb.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Vb > 0 && (0, eb.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Vb}`, (0, eb.jsx)(wb.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), Qb && (0, eb.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, eb.jsx)(wb.b, {
              name: "crosshairs"
            }), Hb("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function rL(bb) {
      let {
        tier: Lb,
        perk: Qb,
        icon: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Gb.F)();
      return (0, eb.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, eb.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, eb.jsx)(wb.b, {
            name: Yb || "crosshairs"
          })
        }), (0, eb.jsxs)("div", {
          children: [(0, eb.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Vb("cubeWarfareHud:tierReached", {
              tier: Lb
            })
          }), (0, eb.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: Qb ? Vb("cubeWarfareHud:perkActive", {
              perk: Qb
            }) : Vb("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function fL(bb, Lb) {
      return (0, QL.b)(bb ? bb.at + Lb : 0), bb && performance.now() - bb.at < Lb ? bb : null
    }
    var mL = Qb(3813);

    function AL() {
      var bb, Lb;
      const Qb = null === (bb = (0, mL.j)("currencyAmounts")) || void 0 === bb || null === (Lb = bb.gold) || void 0 === Lb ? void 0 : Lb.amount,
        [Vb, Hb] = (0, Yb.useState)(0),
        Sb = (0, Yb.useRef)(Qb);
      return (0, Yb.useEffect)((() => {
        void 0 !== Qb && void 0 !== Sb.current && Qb > Sb.current && Hb((bb => bb + 1)), Sb.current = Qb
      }), [Qb]), void 0 === Qb ? null : (0, eb.jsx)(db.e, {
        placement: "statBars",
        children: (0, eb.jsxs)("div", {
          className: Fb()("CubeWarfareWallet SmallTextBold", {
            Bump: Vb > 0
          }),
          children: [(0, eb.jsx)(wb.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), Qb]
        }, Vb)
      })
    }

    function FL(bb) {
      let {
        endsAt: Lb
      } = bb;
      return 0 === Lb ? null : (0, eb.jsx)(XL, {
        endsAt: Lb
      }, Lb)
    }

    function wL(bb) {
      let {
        endsAt: Lb
      } = bb;
      return (0, QL.b)(Lb), Lb <= performance.now() ? null : (0, eb.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function XL(bb) {
      let {
        endsAt: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Gb.F)(), [Vb] = (0, Yb.useState)((() => Math.max(0, Lb - performance.now())));
      return (0, QL.b)(Lb), Lb <= performance.now() ? null : (0, eb.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, eb.jsx)(wb.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, eb.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [Qb("cubeWarfareHud:spawnProtected"), (0, eb.jsx)("small", {
            children: Qb("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, eb.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Vb}ms`
          }
        })]
      })
    }
    var GL = Qb(43019),
      TL = Qb(2370);
    const kL = bb => {
      var Lb;
      const Qb = null === (Lb = bb.attributes.customAttributes) || void 0 === Lb ? void 0 : Lb.shotsLeft;
      return "number" === typeof Qb && bb.clipSize ? (0, eb.jsx)(iL, {
        item: bb,
        shotsLeft: Qb,
        clipSize: bb.clipSize
      }) : null
    };

    function iL(bb) {
      let {
        item: Lb,
        shotsLeft: Qb,
        clipSize: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = function(bb, Lb, Qb) {
        const [Vb, Hb] = (0, Yb.useState)(null), Sb = (0, Yb.useRef)(bb), rb = (0, Yb.useRef)(0);
        return (0, ub.d)("middleScreenBarInitiate", (bb => {
          let {
            duration: Qb
          } = bb;
          Qb >= 400 && Sb.current < Lb && Hb({
            key: ++rb.current,
            ms: Qb
          })
        })), (0, ub.d)("middleScreenBarRemove", (() => {
          Hb(null)
        })), (0, Yb.useEffect)((() => {
          const Lb = bb > Sb.current;
          Sb.current = bb, Lb && Hb(null)
        }), [bb]), (0, Yb.useEffect)((() => {
          Hb(null)
        }), [Qb]), (0, Yb.useEffect)((() => {
          if (!Vb) return;
          const bb = window.setTimeout((() => {
            Hb(null)
          }), Vb.ms);
          return () => {
            window.clearTimeout(bb)
          }
        }), [Vb]), Vb
      }(Qb, Vb, Lb.instance), rb = Qb <= Math.ceil(.25 * Vb);
      return (0, eb.jsx)(db.e, {
        placement: "statBars",
        children: (0, eb.jsxs)("div", {
          className: Fb()("CubeWarfareAmmo", {
            Low: rb,
            Reloading: null !== Sb
          }),
          children: [null === Sb && (0, eb.jsxs)(eb.Fragment, {
            children: [(0, eb.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: Qb
            }), (0, eb.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Vb}`
            })]
          }), null !== Sb && (0, eb.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Hb("cubeWarfareHud:reloading"), (0, eb.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${Sb.ms}ms`
              }
            }, Sb.key)]
          }), (0, eb.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, eb.jsx)(Wb.c, {
              itemName: Lb.name,
              amount: 0,
              gunTransform: "none"
            })
          }), rb && null === Sb && (0, eb.jsx)(TL.b, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function aL(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = (0, Jb.h)(Lb, "hud"),
        Vb = (0, Jb.h)(Lb, "leaderboard"),
        Hb = (0, kb.p)();
      ! function(bb) {
        (0, Yb.useEffect)((() => {
          const Lb = (0, cb.p)({
              headshot: (Lb, Qb) => {
                var Yb;
                const Vb = performance.now(),
                  Hb = bb.get("killfeed").findLast((bb => {
                    let {
                      at: Yb,
                      wire: Hb
                    } = bb;
                    return Hb[0] === Lb && Hb[1] === Qb && Vb - Yb < 3e3
                  }));
                return null !== (Yb = null === Hb || void 0 === Hb ? void 0 : Hb.wire[3]) && void 0 !== Yb && Yb
              },
              streakLabel: bb => `\xd7${bb}`
            }),
            Qb = (0, cb.o)(kL);
          return () => {
            Lb(), Qb()
          }
        }), [bb])
      }(Lb);
      const Sb = Qb.wire;
      if (!Sb || "match" !== Sb[1] || Hb) return null;
      const rb = !Sb[7];
      return (0, eb.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, eb.jsx)(Ub, {
          wire: Sb,
          endsAt: Qb.endsAt,
          leaderboard: Vb
        }), rb && (0, eb.jsxs)(eb.Fragment, {
          children: [(0, eb.jsx)(bL, {
            wire: Sb
          }), (0, eb.jsx)(lL, {
            store: Lb,
            protectionEndsAt: Qb.spawnProtectionEndsAt
          }), (0, eb.jsx)(AL, {}), (0, eb.jsx)(wL, {
            endsAt: Qb.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function lL(bb) {
      let {
        store: Lb,
        protectionEndsAt: Qb
      } = bb;
      const {
        isTouchScreen: Yb
      } = (0, qb.m)(["isTouchScreen"]), Vb = (0, ub.h)("aimingOverlay", "none"), Hb = (0, eb.jsx)(FL, {
        endsAt: Qb
      }), Sb = (0, eb.jsx)(HL, {
        store: Lb
      }), rb = (0, eb.jsx)(VL, {
        store: Lb
      });
      if (!Yb) return (0, eb.jsxs)(GL.c, {
        place: "OverHotbar",
        children: [Hb, Sb, rb]
      });
      const fb = "sniper" === Vb;
      return (0, eb.jsxs)(eb.Fragment, {
        children: [(0, eb.jsxs)(GL.c, {
          place: "AboveCrosshair",
          hidden: fb,
          children: [Hb, rb]
        }), (0, eb.jsx)(GL.c, {
          place: "BelowCrosshair",
          hidden: fb,
          children: Sb
        })]
      })
    }
    var NL = Qb(43038),
      sL = Qb(430),
      xL = Qb(1811),
      zL = Qb(43045),
      PL = Qb(43034);

    function gL(bb) {
      var Lb;
      let {
        store: Qb,
        variation: Yb,
        state: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = (0, Jb.h)(Qb, "death"), rb = (0, Jb.h)(Qb, "leaderboard"), fb = (0, kb.q)(), mb = (0, PL.e)(Sb, Vb.alive), [, Ab, Fb, Xb, Tb, ib, Nb, sb, xb] = null !== mb && void 0 !== mb ? mb : [], zb = "player" === Ab && "" !== Fb, Pb = null === (Lb = rb.find((bb => bb[0] === Fb))) || void 0 === Lb ? void 0 : Lb[2];
      return (0, eb.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": zb && Pb ? lb(Pb, Yb) : void 0
        },
        children: [(0, eb.jsx)(zL.b, {
          killerId: zb && null !== Fb && void 0 !== Fb ? Fb : null,
          eyebrow: zb && Hb(`${ab}killedBy`),
          title: zb ? fb(null !== Xb && void 0 !== Xb ? Xb : "") : Hb(JL(Ab)),
          detail: Tb && (0, eb.jsxs)(eb.Fragment, {
            children: [(0, eb.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, eb.jsx)(Wb.c, {
                itemName: Tb,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, eb.jsx)("span", {
              children: Tb
            }), ib && (0, eb.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, eb.jsx)(wb.b, {
                name: "crosshairs"
              }), " ", Hb(`${ab}headshot`)]
            })]
          }),
          state: Vb
        }), mb && (0, eb.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, eb.jsx)(kb.i, {
            value: String(Nb),
            label: Hb(`${ab}killsThisLife`)
          }), (0, eb.jsx)(kb.i, {
            icon: (0, eb.jsx)(wb.b, {
              name: "crosshairs"
            }),
            value: String(sb),
            label: Hb(`${ab}streakPoints`)
          }), (0, eb.jsx)(kb.i, {
            icon: (0, eb.jsx)(wb.b, {
              name: "coins"
            }),
            value: `+${xb}`,
            label: Hb(`${ab}goldEarned`),
            gold: !0
          })]
        }), (0, eb.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, eb.jsx)(xL.e, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              qb.c.set({
                openEverythingMenuName: sL.p.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, eb.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Hb(`${ab}changeLoadout`), (0, eb.jsx)(TL.b, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, eb.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Vb.status
          })]
        })]
      })
    }

    function JL(bb) {
      switch (bb) {
        case "self":
          return `${ab}diedSelf`;
        case "void":
          return `${ab}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var eL = Qb(2476);
    const KL = [1, 0, 2],
      pL = [`${ab}place1`, `${ab}place2`, `${ab}place3`],
      ML = [`${ab}place1Short`, `${ab}place2Short`, `${ab}place3Short`],
      oL = {
        streak: `${ab}reasonTimeUp_streak`,
        diamonds: `${ab}reasonTimeUp_diamonds`,
        kills: `${ab}reasonTimeUp_kills`
      },
      jL = {
        streak: null,
        diamonds: `${ab}reasonTarget_diamonds`,
        kills: `${ab}reasonTarget_kills`
      };

    function IL(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = (0, Jb.h)(Lb, "roundEnd"),
        Yb = (0, Jb.h)(Lb, "hud").wire,
        Vb = (0, eL.g)("localPlayerAlive"),
        Hb = (0, Xb.h)(Qb.lobbyAt),
        Sb = (0, kb.p)();
      return "roundEnd" !== Qb.wire[0] || !Yb || !Vb || Hb <= 0 || Sb ? null : (0, eb.jsx)(EL, {
        wire: Qb.wire,
        hud: Yb,
        lobbyAt: Qb.lobbyAt,
        secondsLeft: Hb
      }, Qb.lobbyAt)
    }
    const EL = (0, Yb.memo)((function(bb) {
      let {
        wire: Lb,
        hud: Qb,
        lobbyAt: Vb,
        secondsLeft: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Gb.F)(), [rb] = (0, Yb.useState)((() => Math.max(0, Vb - performance.now()))), fb = (0, kb.q)(), [, mb, Ab, Xb, , Tb, ib, lb, xb, zb, , Pb, Jb, Kb, pb, Mb, ob, jb] = Lb, [, , Ib, Eb, , Ob, Bb, hb] = Qb, tb = "tdm" === Ib, Cb = bb => bb === Bb ? Sb(`${ab}teamYours`, {
        team: Sb(sb[bb])
      }) : Sb(sb[bb]);
      return (0, eb.jsxs)("div", {
        className: Fb()("ShootingResults", "win" === mb ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${jb}ms`,
          "--lobbyElapsedMs": `${Math.max(0,jb-rb)}ms`
        },
        children: [(0, eb.jsx)(kb.f, {
          children: OL(Sb, Lb, tb, hb, fb)
        }), (0, eb.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [tb && (0, eb.jsxs)(eb.Fragment, {
            children: [(0, eb.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Cb("Red")
            }), (0, eb.jsx)("b", {
              style: Nb("Red", "tdm"),
              children: lb
            }), (0, eb.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, eb.jsx)("b", {
              style: Nb("Blue", "tdm"),
              children: xb
            }), (0, eb.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Cb("Blue")
            })]
          }), !tb && ("win" === mb || "" !== Tb) && (0, eb.jsxs)(eb.Fragment, {
            children: [(0, eb.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === mb ? Sb(`${ab}youWonWith`) : Sb(`${ab}playerWonWith`, {
                name: fb(Tb)
              })
            }), (0, eb.jsx)("b", {
              style: Nb(Xb, "ffa"),
              children: zb
            })]
          })]
        }), (0, eb.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: BL(Sb, ib, tb, gb(Eb), Ob)
        }), Pb.length > 0 && (0, eb.jsx)("div", {
          className: "ShootingResultsPodium",
          children: KL.filter((bb => bb < Pb.length)).map((bb => (0, eb.jsx)(hL, {
            entry: Pb[bb],
            place: bb,
            mvp: Pb[bb][0] === Jb,
            tdm: tb
          }, bb)))
        }), !hb && (0, eb.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, eb.jsx)(kb.i, {
            value: String(Kb),
            label: Sb(`${ab}kills`)
          }), (0, eb.jsx)(kb.i, {
            value: String(pb),
            label: Sb(`${ab}deaths`)
          }), (0, eb.jsx)(kb.i, {
            icon: (0, eb.jsx)(wb.b, {
              name: "crosshairs"
            }),
            value: String(Mb),
            label: Sb(`${ab}bestStreak`)
          }), (0, eb.jsx)(kb.i, {
            icon: (0, eb.jsx)(wb.b, {
              name: "coins"
            }),
            value: `+${ob}`,
            label: Sb(`${ab}goldEarned`),
            gold: !0
          })]
        }), (0, eb.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, eb.jsx)("span", {
            children: Sb(`${ab}backToLobby`, {
              seconds: String(Hb)
            })
          }), (0, eb.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, eb.jsx)("i", {})
          })]
        })]
      })
    }));

    function OL(bb, Lb, Qb, Yb, Vb) {
      const [, Hb, Sb, rb, , fb] = Lb;
      return Yb && Qb ? bb(`${ab}teamWins`, {
        team: zb(rb) ? bb(sb[rb]) : rb
      }) : Yb ? "" === fb ? bb(`${ab}matchOver`) : bb(`${ab}playerWins`, {
        name: Vb(fb)
      }) : "win" === Hb ? bb(`${ab}victory`) : Qb || 0 === Sb ? bb(`${ab}defeat`) : Sb <= pL.length ? bb(pL[Sb - 1]) : bb(`${ab}placeNth`, {
        place: String(Sb)
      })
    }

    function BL(bb, Lb, Qb, Yb, Vb) {
      switch (Lb) {
        case "timeUp":
          return bb(oL[Yb]);
        case "target": {
          const Lb = jL[Yb];
          return Lb && Vb > 0 ? bb(Lb, {
            target: String(Vb)
          }) : bb(`${ab}reasonTarget`)
        }
        case "lastTeam":
          return bb(Qb ? `${ab}reasonLastTeam` : `${ab}reasonLastPlayer`)
      }
    }

    function hL(bb) {
      let {
        entry: Lb,
        place: Qb,
        mvp: Yb,
        tdm: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Gb.F)(), Sb = (0, kb.q)(), [rb, fb, mb, Ab, Xb] = Lb, Tb = (0, kb.l)();
      return (0, eb.jsxs)("div", {
        className: Fb()("ShootingPodiumCard", `Place${Qb+1}`, {
          Mvp: Yb,
          Mine: rb === Tb,
          Team: Vb
        }),
        style: Vb ? Nb(mb, "tdm") : void 0,
        children: [Yb && (0, eb.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, eb.jsx)(wb.b, {
            name: "crown"
          })
        }), (0, eb.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, eb.jsx)(kb.e, {
            playerId: rb
          })
        }), (0, eb.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Hb(ML[Qb]), Yb && ` \xb7 ${Hb(`${ab}mvp`)}`]
        }), (0, eb.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: Sb(fb)
        }), (0, eb.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Hb(`${ab}podiumStats`, {
            kills: String(Ab),
            score: String(Xb)
          })
        })]
      })
    }

    function tL(bb) {
      var Lb, Qb;
      let {
        store: Vb,
        variation: Hb
      } = bb;
      const rb = "lobby" !== (null !== (Lb = null === (Qb = (0, Jb.h)(Vb, "hud").wire) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : "lobby");
      return (0, NL.c)(rb), (0, Yb.useEffect)((() => (0, Sb.I)((bb => (0, eb.jsx)(gL, {
        store: Vb,
        variation: Hb,
        state: bb
      })))), [Vb, Hb]), (0, eb.jsx)(IL, {
        store: Vb
      })
    }

    function CL(bb) {
      return (0, eb.jsxs)(eb.Fragment, {
        children: [(0, eb.jsx)(aL, {
          ...bb
        }), (0, eb.jsx)(tL, {
          ...bb
        }), (0, eb.jsx)(tb, {
          ...bb
        })]
      })
    }
    const qL = "CubeWarfareUi",
      uL = "CubeWarfareFfa",
      cL = function(bb, Lb, Qb, Hb) {
        let {
          localPlayerId: Ab
        } = Hb;
        const Fb = new Eb,
          wb = "tdm" === Qb ? "tdm" : "ffa";
        let Xb = null,
          Gb = null,
          Tb = null;
        return {
          onCreate: bb => {
            document.body.classList.add(qL), document.body.classList.toggle(uL, "ffa" === wb), Gb = new fb.e(bb, Ab), Tb = (0, mb.f)(bb), Xb = (0, Sb.J)((0, Yb.createElement)(Yb.Fragment, null, (0, Yb.createElement)(rb.d, {
              controller: Gb
            }), (0, Yb.createElement)(CL, {
              store: Fb,
              votes: Tb,
              variation: wb
            })), {
              content: (0, Yb.createElement)(Mb, {
                store: Fb,
                variation: wb
              })
            })
          },
          onClose: () => {
            var bb, Lb, Qb;
            document.body.classList.remove(qL, uL), null === (bb = Xb) || void 0 === bb || bb(), Xb = null, null === (Lb = Gb) || void 0 === Lb || Lb.dispose(), Gb = null, null === (Qb = Tb) || void 0 === Qb || Qb.dispose(), Tb = null
          },
          onAfterRender: (bb, Lb) => {
            var Qb;
            null === (Qb = Gb) || void 0 === Qb || Qb.frame(Lb.cameraHeading)
          },
          onReceivedMessageFromServer: (bb, Lb) => {
            if (Fb.JF(bb, Lb), bb === Vb) {
              var Qb;
              const bb = Fb.get("lobby").wire;
              null === (Qb = Tb) || void 0 === Qb || Qb.onCards("lobby" === bb[0] ? bb[9] : [])
            }
          }
        }
      }
  },
  43019: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(40172),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        place: Lb,
        hidden: Qb = !1,
        children: Yb
      } = bb;
      return "OverHotbar" !== Lb ? (0, Sb.jsx)("div", {
        className: Vb()("ClientGameCentreSlot", Lb, {
          Hidden: Qb
        }),
        children: Yb
      }) : (0, Sb.jsx)(Hb.e, {
        children: (0, Sb.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, Sb.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Yb
          })
        })
      })
    }
  },
  43247: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(1569);
    const Hb = (0, Yb.memo)((function(bb) {
      let {
        controller: Lb
      } = bb;
      return (0, Vb.jsxs)("div", {
        className: "DamageFeedback",
        ref: Lb.bindElement,
        children: [(0, Vb.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Vb.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Vb.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43241: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb
    });
    var Yb = Qb(3830),
      Vb = Qb(30);
    const Hb = "DamageFeedbackArcsShown",
      Sb = .45,
      rb = .2;
    class fb {
      constructor(bb, Lb) {
        let {
          arcs: Qb = !0,
          edgeGlow: Yb = !0,
          lowHealthShade: Hb = !0,
          enabled: Sb = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = bb, this.localPlayerId = Lb, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.hb = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = bb => {
          var Lb, Qb;
          this.clearHits(), this.root = bb, this.lowLayer = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".DamageFeedbackLow")) && void 0 !== Lb ? Lb : null, this.arcLayer = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".DamageFeedbackArcs")) && void 0 !== Qb ? Qb : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Qb,
          edgeGlow: Yb,
          lowHealthShade: Hb
        }, this.enabled = Sb, this.token = Vb.i.subscribe("damagedByOtherPlayer", (bb => {
          let {
            direction: Lb,
            Ob: Qb
          } = bb;
          this.onHurt(Lb, Qb)
        })), this.syncHealth(), this.showCustomDamage()
      }
      NK(bb) {
        bb !== this.enabled && (this.enabled = bb, this.showCustomDamage(), bb || this.clearHits(), this.showRoot())
      }
      frame(bb) {
        this.syncHealth(), this.cameraHeading = bb;
        for (const Lb of this.arcs) this.drawArcAngle(Lb)
      }
      dispose() {
        Vb.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Hb)
      }
      showCustomDamage() {
        document.body.classList.toggle(Hb, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var bb;
        const Lb = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Qb = null !== (bb = null === Lb || void 0 === Lb ? void 0 : Lb.watchingId) && void 0 !== bb ? bb : null;
        Qb !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Qb);
        const Vb = (0, Yb.f)(Lb, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Hb = (0, Yb.f)(Lb, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Sb = (0, Yb.f)(Lb, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Vb, this.readHealth) && Object.is(Hb, this.readShield) && Object.is(Sb, this.readMaxHealth)) return;
        if (this.readHealth = Vb, this.readShield = Hb, this.readMaxHealth = Sb, null === Vb || void 0 === Vb || !Sb) return this.lastHealthPool = null, this.maxHealth = null, this.hb = 1, this.dead = !1, void this.drawLow();
        const rb = Vb + (null !== Hb && void 0 !== Hb ? Hb : 0);
        if (null !== this.lastHealthPool && rb < this.lastHealthPool) {
          const bb = performance.now(),
            Lb = (this.lastHealthPool - rb) / Sb;
          this.lastDrop = bb - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Lb,
            at: this.lastDrop.at
          } : {
            frac: Lb,
            at: bb
          }
        }
        this.dead = Vb <= 0, this.dead && this.clearHits(), this.lastHealthPool = rb, this.maxHealth = Sb, this.hb = Vb > 0 ? Vb / Sb : 1, this.drawLow()
      }
      onHurt(bb, Lb) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Qb = Math.min(1, this.takeDamageFrac(Lb) / .3);
        null !== bb && this.parts.arcs && this.showArc(bb, Qb), this.parts.edgeGlow && this.flashEdge(null === bb ? null : bb - this.cameraHeading, .4 + .6 * Qb)
      }
      takeDamageFrac(bb) {
        if (void 0 !== bb && this.maxHealth) return bb / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Lb
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Lb
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const bb = Ab((Sb - this.hb) / .25),
          Lb = Ab((rb - this.hb) / .15000000000000002),
          Qb = this.hb < Sb;
        this.lowLayer.classList.toggle("Active", Qb), this.lowLayer.classList.toggle("Critical", this.hb < rb), this.lowLayer.style.opacity = String(Qb ? .55 + .3 * bb + .15 * Lb : 0)
      }
      showArc(bb, Lb) {
        var Qb, Yb;
        if (!this.arcLayer) return;
        let Vb = this.arcs.find((Lb => mb(Lb.direction, bb) < .6));
        if (!Vb) {
          const Lb = document.createElement("div");
          Lb.className = "DamageFeedbackArc", Lb.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Lb), Vb = {
            element: Lb,
            direction: bb,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Vb)
        }
        Vb.direction = bb, this.drawArcAngle(Vb);
        const Hb = Vb.fade ? Number(getComputedStyle(Vb.element).opacity) : 0;
        null === (Qb = Vb.fade) || void 0 === Qb || Qb.cancel(), null === (Yb = Vb.pop) || void 0 === Yb || Yb.cancel(), Vb.element.style.opacity = "1";
        const Sb = Vb.element.animate([{
          opacity: Hb
        }, {
          opacity: 1
        }], 144);
        Vb.fade = Sb, Vb.pop = Vb.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Lb
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const rb = Vb;
        Sb.onfinish = () => {
          if (rb.fade !== Sb) return;
          const bb = rb.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          bb.startTime = Sb.startTime, rb.fade = bb, bb.onfinish = () => {
            rb.fade === bb && (rb.element.remove(), Fb(this.arcs, rb))
          }
        }
      }
      drawArcAngle(bb) {
        const Lb = bb.direction - this.cameraHeading;
        (null === bb.drawnAngle || Math.abs(Lb - bb.drawnAngle) > .005) && (bb.drawnAngle = Lb, bb.element.style.rotate = `${Lb}rad`)
      }
      flashEdge(bb, Lb) {
        var Qb, Yb, Vb;
        if (!this.root) return;
        let Hb = this.flashes.find((Lb => null === Lb.angle || null === bb ? Lb.angle === bb : mb(Lb.angle, bb) < .5));
        if (!Hb) {
          const Lb = document.createElement("div");
          Lb.className = "DamageFeedbackFlash";
          const Qb = Lb.appendChild(document.createElement("div"));
          Qb.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Lb, this.arcLayer), Hb = {
            element: Lb,
            glow: Qb,
            angle: bb,
            level: 0,
            animation: null
          }, this.flashes.push(Hb)
        }
        const Sb = null === (Qb = Hb.animation) || void 0 === Qb || null === (Yb = Qb.effect) || void 0 === Yb ? void 0 : Yb.getComputedTiming().progress,
          rb = null === Sb || void 0 === Sb ? 0 : Hb.level * (1 - Sb);
        Hb.level = Math.min(1, Math.max(Lb, rb + .6 * Lb)), Hb.angle = bb;
        const {
          x: fb,
          y: Ab,
          rx: wb,
          ry: Xb
        } = function(bb, Lb) {
          const Qb = window.innerWidth,
            Yb = window.innerHeight;
          if (null === bb) return {
            x: Qb / 2,
            y: Yb / 2,
            rx: 0,
            ry: 0
          };
          const Vb = Math.sin(bb),
            Hb = -Math.cos(bb),
            Sb = Qb / 2 / Math.max(1e-6, Math.abs(Vb)),
            rb = Yb / 2 / Math.max(1e-6, Math.abs(Hb)),
            fb = Math.min(Sb, rb),
            mb = Math.round(Qb / 2 + Vb * fb),
            Ab = Math.round(Yb / 2 + Hb * fb),
            Fb = Yb / 100 * (.85 + .25 * Lb),
            wb = Sb <= rb,
            Xb = Math.round((wb ? 30 : 74) * Fb),
            Gb = Math.round((wb ? 58 : 26) * Fb);
          return {
            x: mb,
            y: Ab,
            rx: Xb,
            ry: Gb
          }
        }(bb, Hb.level), {
          style: Gb
        } = Hb.glow;
        Hb.glow.classList.toggle("Everywhere", null === bb), Gb.setProperty("--glowX", `${fb}px`), Gb.setProperty("--glowY", `${Ab}px`), Gb.setProperty("--glowRx", `${wb}px`), Gb.setProperty("--glowRy", `${Xb}px`), Hb.element.style.transformOrigin = `${fb}px ${Ab}px`, null === (Vb = Hb.animation) || void 0 === Vb || Vb.cancel();
        const Tb = Hb.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Hb.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Hb.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Hb.level
        });
        Hb.animation = Tb;
        const kb = Hb;
        Tb.onfinish = () => {
          kb.animation === Tb && (kb.element.remove(), Fb(this.flashes, kb))
        }
      }
      clearHits() {
        for (const Yb of this.arcs) {
          var bb, Lb;
          null === (bb = Yb.fade) || void 0 === bb || bb.cancel(), Yb.fade = null, null === (Lb = Yb.pop) || void 0 === Lb || Lb.cancel(), Yb.element.remove()
        }
        this.arcs.length = 0;
        for (const Yb of this.flashes) {
          var Qb;
          null === (Qb = Yb.animation) || void 0 === Qb || Qb.cancel(), Yb.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function mb(bb, Lb) {
      return Math.abs(Math.atan2(Math.sin(bb - Lb), Math.cos(bb - Lb)))
    }

    function Ab(bb) {
      return Math.max(0, Math.min(1, bb))
    }

    function Fb(bb, Lb) {
      const Qb = bb.indexOf(Lb); - 1 !== Qb && bb.splice(Qb, 1)
    }
  },
  42993: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb
    });
    var Yb = Qb(2476),
      Vb = Qb(42974),
      Hb = Qb(1569);

    function Sb(bb) {
      let {
        status: Lb,
        cards: Qb
      } = bb;
      const Sb = (0, Yb.g)("localPlayerAlive");
      return (0, Vb.p)() ? null : (0, Hb.jsxs)(Hb.Fragment, {
        children: [Lb, Sb && Qb]
      })
    }
  },
  42997: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      f: () => ib,
      i: () => Xb,
      l: () => kb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1729),
      rb = Qb(37009),
      fb = Qb(40198),
      mb = Qb(23),
      Ab = Qb(1477),
      Fb = Qb(1569);
    const wb = 10;

    function Xb(bb) {
      let {
        waiting: Lb,
        startsAt: Qb,
        children: Vb
      } = bb;
      const [Hb, Sb] = (0, Yb.useState)(null), [fb, mb] = (0, Yb.useState)(null), {
        top: Ab
      } = (0, rb.m)(Hb, fb);
      return (0, Fb.jsx)("div", {
        ref: mb,
        className: "LobbyStatusContainer",
        style: null === Ab ? void 0 : {
          top: Ab
        },
        children: (0, Fb.jsxs)("div", {
          ref: Sb,
          className: "LobbyStatus",
          children: [(0, Fb.jsx)(Gb, {
            waiting: Lb,
            startsAt: Qb
          }), void 0 !== Vb && (0, Fb.jsx)("div", {
            className: "LobbyStatusRow",
            children: Vb
          })]
        })
      })
    }

    function Gb(bb) {
      let {
        waiting: Lb,
        startsAt: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Ab.F)(), Vb = (0, fb.h)(Lb ? 0 : Qb);
      return (0, Fb.jsxs)("div", {
        className: "LobbyCountdown",
        children: [Lb && (0, Fb.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Yb("clientGameLobby:waiting")
        }), !Lb && (0, Fb.jsxs)(Fb.Fragment, {
          children: [(0, Fb.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Yb("clientGameLobby:startingIn")
          }), (0, Fb.jsx)("span", {
            className: Hb()("LobbyCountdownTime", {
              Soon: Vb < wb
            }),
            children: (0, fb.c)(Vb)
          })]
        })]
      })
    }

    function Tb(bb) {
      let {
        count: Lb,
        cap: Qb,
        mine: Yb,
        style: Vb,
        label: Sb,
        className: rb,
        title: fb
      } = bb;
      const {
        t: mb
      } = (0, Ab.F)();
      return (0, Fb.jsxs)("span", {
        className: Hb()("LobbyPad", rb, {
          Mine: Yb,
          Full: Lb >= Qb
        }),
        style: Vb,
        title: fb,
        children: [Sb, (0, Fb.jsx)("span", {
          className: "LobbyPadCount",
          children: mb("clientGameLobby:teamCount", {
            count: Lb,
            cap: Qb
          })
        })]
      })
    }

    function kb(bb) {
      let {
        onPad: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Ab.F)(), {
        isTouchScreen: Yb
      } = (0, mb.m)(["isTouchScreen"]);
      return (0, Fb.jsx)("span", {
        className: "LobbyTeamHint",
        children: Qb(Yb ? "clientGameLobby:teamHintTouch" : Lb ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function ib(bb) {
      let {
        count: Lb,
        max: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Ab.F)();
      return (0, Fb.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, Fb.jsx)(Sb.b, {
          name: "user-group"
        }), Yb("clientGameLobby:players", {
          count: Lb,
          max: Qb
        })]
      })
    }
  },
  42953: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      f: () => fb
    });
    var Yb = Qb(42960),
      Vb = Qb(42085),
      Hb = Qb(30);
    const Sb = "clientGame:mapVote";
    class rb {
      constructor(bb, Lb) {
        this.YF = bb, this.api = Lb, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = bb => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: bb
          }), this.flush()
        }, this.addMap = (bb, Lb) => {
          this.api.sendMessageToServer(Yb.c, {
            lobbyMapKey: bb,
            shownPrice: Lb
          })
        }, this.showAddMap = bb => {
          this.api.sendMessageToServer(Yb.g, {
            shown: bb
          })
        }, this.setHidden = bb => {
          this.set({
            ...this.view,
            hidden: bb
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(bb) {
        const Lb = bb.map((bb => bb[0])).join("\n");
        if (Lb !== this.cardsKey) return this.cardsKey = Lb, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const Qb = this.view.pending;
        if (null === Qb) return;
        const Yb = bb.find((bb => bb[0] === Qb));
        (!Yb || Yb[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const bb = this.view.pending;
        this.unsent && null !== bb && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Yb.k, {
          lobbyMapKey: bb
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== bb || this.set({
            ...this.view,
            pending: null
          })
        }), Vb.d))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(bb) {
        this.view = bb, this.YF(bb)
      }
    }

    function fb(bb) {
      return new rb((bb => {
        Hb.i.YF(Sb, bb, !0)
      }), bb)
    }
  },
  43002: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mL
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(42960),
      rb = Qb(40172),
      fb = Qb(1729),
      mb = Qb(36823),
      Ab = Qb(2506),
      Fb = Qb(2493),
      wb = Qb(6921),
      Xb = Qb(3772),
      Gb = Qb(2370),
      Tb = Qb(6116),
      kb = Qb(4639),
      ib = Qb(1804),
      ab = Qb(1577),
      lb = Qb(1589),
      Nb = Qb(23),
      sb = Qb(2476),
      xb = Qb(1477),
      zb = Qb(1845),
      Pb = Qb(42953),
      gb = Qb(999),
      Jb = Qb(134);
    const eb = {
      [Sb.b]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: gb.u
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Kb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eb;
      return null !== (Lb = (0, Jb.b)(Qb, bb)) && void 0 !== Lb ? Lb : null
    }
    var pb = Qb(42085),
      Mb = Qb(4221);
    var ob = Qb(3785),
      jb = Qb(2415),
      Ib = Qb(1642),
      Eb = Qb(1529),
      Ob = Qb(1569);
    const Bb = 1e4,
      hb = 6e4;
    let tb = null;

    function Cb(bb, Lb, Qb, Vb) {
      const {
        t: Hb
      } = (0, xb.F)(), [rb, fb] = (0, Yb.useState)(!1), [mb, Ab] = (0, Yb.useState)(!1), Fb = Vb && "open" === (null === bb || void 0 === bb ? void 0 : bb[0]) ? bb[1] : null, wb = Vb && "pending" === (null === bb || void 0 === bb ? void 0 : bb[0]);
      (0, Yb.useEffect)((() => {
        if (!Vb) return;
        Lb.showAddMap(!0);
        const bb = setInterval((() => {
          Lb.showAddMap(!0)
        }), Bb);
        return () => {
          clearInterval(bb), Lb.showAddMap(!1)
        }
      }), [Vb, Lb]), (0, Yb.useEffect)((() => {
        if (!mb) return;
        const bb = setTimeout((() => {
          Ab(!1)
        }), pb.d);
        return () => {
          clearTimeout(bb)
        }
      }), [mb, bb]);
      const Xb = wb || void 0 !== bb && null !== bb && "open" !== bb[0];
      (0, Yb.useEffect)((() => {
        Xb && mb && Ab(!1)
      }), [Xb, mb]), (0, Yb.useEffect)((() => {
        null === Fb && fb(!1)
      }), [Fb]);
      return {
        maps: Fb,
        adding: wb || mb,
        pickerOpen: rb && null !== Fb,
        setPickerOpen: fb,
        buy: bb => {
          const [Yb, Vb, rb] = bb;
          (async function(bb, Lb, Qb) {
            const Yb = Kb(bb);
            return null === Yb ? null : await (0, Mb.k)(Lb, Qb, Yb.price, `inGameItem:${bb}`) ? Yb.price : null
          })(Sb.b, Hb("mapPick:confirmTitle", {
            map: Vb
          }), (0, Ob.jsx)(qb, {
            name: Vb,
            src: `/textures/games/${Qb}/${rb}`
          })).then((bb => {
            null !== bb && (fb(!1), Ab(!0), Lb.addMap(Yb, bb))
          }))
        }
      }
    }

    function qb(bb) {
      let {
        name: Lb,
        src: Qb
      } = bb;
      const {
        t: Yb
      } = (0, xb.F)();
      return (0, Ob.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Ob.jsx)("img", {
          alt: "",
          src: Qb
        }), (0, Ob.jsx)("div", {
          className: "MapAddConfirmName",
          children: Lb
        }), (0, Ob.jsx)("div", {
          className: "MapAddConfirmText",
          children: Yb("mapPick:confirmText")
        })]
      })
    }

    function ub(bb) {
      let {
        price: Lb
      } = bb;
      return (0, Ob.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Ob.jsx)(ob.h, {}), Lb]
      })
    }

    function cb(bb) {
      let {
        adding: Lb,
        price: Qb,
        onOpen: Yb
      } = bb;
      const {
        t: Vb
      } = (0, xb.F)();
      return (0, Ob.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: Lb,
        ...(0, zb.f)(Yb, "pointerup"),
        children: [(0, Ob.jsx)(fb.b, {
          name: "plus"
        }), Vb(Lb ? "mapPick:adding" : "mapPick:addMapShort"), !Lb && (0, Ob.jsx)(ub, {
          price: Qb
        })]
      })
    }

    function yb(bb) {
      let {
        maps: Lb,
        imageDir: Qb,
        onPick: Yb,
        onBack: Vb
      } = bb;
      const {
        t: Hb
      } = (0, xb.F)();
      return (0, Ob.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Ob.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Ob.jsx)("span", {
            className: "MapVoteTitle",
            children: Hb("mapPick:pickTitle")
          }), (0, Ob.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, zb.f)(Vb, "pointerup"),
            children: [(0, Ob.jsx)(fb.b, {
              name: "arrow-left"
            }), Hb("mapPick:back")]
          })]
        }), (0, Ob.jsx)("div", {
          className: "MapAddPickerMaps",
          children: Lb.map((bb => {
            const [Lb, Vb, Hb] = bb;
            return (0, Ob.jsx)(Wb, {
              name: Vb,
              src: `/textures/games/${Qb}/${Hb}`,
              onPick: () => {
                Yb(bb)
              }
            }, Lb)
          }))
        })]
      })
    }

    function Wb(bb) {
      let {
        name: Lb,
        src: Qb,
        onPick: Vb
      } = bb;
      const [Hb, Sb] = (0, Yb.useState)(!1);
      return (0, Ob.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, zb.f)(Vb, "pointerup"),
        children: [(0, Ob.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Hb && (0, Ob.jsx)("img", {
            alt: "",
            src: Qb,
            onError: () => {
              Sb(!0)
            }
          })
        }), (0, Ob.jsx)("span", {
          className: "MapAddPickerMapName",
          children: Lb
        })]
      })
    }

    function Db(bb) {
      var Lb;
      let {
        addedBy: Qb
      } = bb;
      const {
        t: Yb
      } = (0, xb.F)(), Vb = null === (Lb = (0, sb.g)("players").byId[Qb]) || void 0 === Lb ? void 0 : Lb.name, Hb = Vb ? Yb("mapPick:addedBy", {
        player: (0, Eb.g)(Vb, jb.gameBridge.latest("hiddenPlayerNames"))
      }) : Yb("mapPick:addedTag");
      return (0, Ob.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Ob.jsx)(fb.b, {
          name: "plus"
        }), (0, Ob.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Hb
        })]
      })
    }
    var Ub = Qb(3961),
      Zb = Qb(2570),
      nb = Qb(5472),
      vb = Qb(1395),
      Rb = Qb(30);
    const db = 4,
      bL = 1e3,
      LL = [".LobbyStatus"],
      QL = [...LL, ".ChatIconWrapper", ".ChatInputWrapper"],
      YL = [...QL, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      VL = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      HL = [...VL, ".HotBarContainer.Touch .TouchInventoryKey"];
    const SL = "mapVoteStrip",
      rL = 8;

    function fL() {
      const bb = (0, ab.v)();
      return 1 === bb.length && bb[0] === SL && ((0, ab.y)(SL), !0)
    }

    function mL(bb) {
      var Lb, Qb, Vb, wb, Xb;
      let {
        maps: ab,
        myVoteWeight: sb,
        votes: Jb,
        imageDir: eb,
        mutationLabel: pb,
        className: Mb,
        mapAdd: ob
      } = bb;
      const {
        t: jb
      } = (0, xb.F)(), Eb = sb > 1, Bb = (0, Ab.i)(), qb = !Eb && Bb, [ub, Wb] = (0, Yb.useState)(null), Db = (0, ib.h)(Pb.c, Jb.getView()), {
        isTouchScreen: rL,
        openInGameMenuName: mL,
        openEverythingMenuName: FL,
        loadingOverlayVisible: wL
      } = (0, Nb.m)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), XL = function(bb, Lb) {
        const [Qb, Vb] = (0, Yb.useState)(null);
        return (0, Yb.useLayoutEffect)((() => {
          if (!bb) return;
          const Qb = () => {
            const Qb = bb.getBoundingClientRect(),
              Yb = bb => [...document.querySelectorAll(bb.join(","))].flatMap((bb => {
                const Lb = bb.getBoundingClientRect(),
                  Yb = (Lb.left + Lb.right) / 2,
                  Vb = (0, Zb.e)(bb) && !bb.closest(".HudPreviewStage");
                return Lb.width > 0 && Lb.height > 0 && Yb > Qb.left && Yb < Qb.right && Vb ? [Lb] : []
              })),
              Hb = Lb && matchMedia("(orientation: portrait)").matches,
              Sb = Lb && ((0, vb.h)(window.innerWidth, window.innerHeight) || matchMedia(vb.d).matches);
            let rb = Hb ? QL : LL;
            Sb && (rb = YL);
            let fb = 0;
            for (const bb of Yb(rb)) fb = Math.max(fb, bb.bottom);
            let mb = Hb && !Sb ? window.innerHeight / 2 : window.innerHeight;
            for (const bb of Yb(Sb ? VL : HL)) mb = Math.min(mb, bb.top);
            const Ab = {
              top: fb + db,
              bottom: Math.max(fb + db, mb - db)
            };
            Vb((bb => (null === bb || void 0 === bb ? void 0 : bb.top) === Ab.top && bb.bottom === Ab.bottom ? bb : Ab))
          };
          let Yb = 0;
          const Hb = () => {
            cancelAnimationFrame(Yb), Yb = requestAnimationFrame(Qb)
          };
          Qb();
          const Sb = setInterval(Qb, bL);
          window.addEventListener("resize", Hb);
          const rb = [(0, Rb.j)(Ub.f, Hb), (0, Rb.j)(nb.e, Hb)];
          return () => {
            clearInterval(Sb), cancelAnimationFrame(Yb), window.removeEventListener("resize", Hb);
            for (const bb of rb) bb()
          }
        }), [bb, Lb]), Qb
      }(ub, rL), GL = function() {
        const bb = !1,
          [Lb, Qb] = (0, Yb.useState)(!0 === tb);
        return (0, Yb.useEffect)((() => {
          let bb = !0;
          return (0, Ib.g)(gb.u, {
            maxAgeMs: hb
          }).catch((() => null)).then((Lb => {
            tb = null !== Lb && void 0 !== Lb ? Lb : tb, bb && Qb(!0 === tb)
          })), () => {
            bb = !1
          }
        }), [bb]), Lb
      }(), TL = Cb(ob, Jb, eb, GL), kL = function() {
        var bb, Lb;
        return null !== (bb = null === (Lb = Kb(Sb.b)) || void 0 === Lb ? void 0 : Lb.price) && void 0 !== bb ? bb : null
      }(), iL = GL && null !== kL && (null !== TL.maps || TL.adding), aL = null !== mL || null !== FL, lL = (0, kb.e)(), NL = !rL && !Db.hidden && !aL && !lL;
      (0, Tb.c)(!0, NL, SL, !0);
      const sL = NL && !wL;
      (0, Yb.useEffect)((() => {
        if (!sL) return;
        const bb = bb => {
          var Lb;
          bb.isTrusted && "mouse" === bb.pointerType && bb.target === (null === (Lb = (0, lb.ib)().gameRender()) || void 0 === Lb ? void 0 : Lb.canvas) && fL() && Jb.setHidden(!0)
        };
        return window.addEventListener("pointerdown", bb, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", bb, {
            capture: !0
          })
        }
      }), [sL, Jb]);
      const xL = qb && !wL;
      (0, Yb.useEffect)((() => {
        xL && (0, Fb.f)()
      }), [xL]);
      const zL = null !== (Lb = null !== (Qb = Db.pending) && void 0 !== Qb ? Qb : null === (Vb = ab.find((bb => bb[6]))) || void 0 === Vb ? void 0 : Vb[0]) && void 0 !== Lb ? Lb : null,
        PL = null !== (wb = null === (Xb = ab.find((bb => bb[0] === zL))) || void 0 === Xb ? void 0 : Xb[1]) && void 0 !== wb ? wb : null;
      return wL ? null : Db.hidden ? (0, Ob.jsx)(rb.e, {
        children: (0, Ob.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, zb.f)((() => {
            Jb.setHidden(!1)
          }), "pointerup"),
          children: [(0, Ob.jsx)("span", {
            className: "MapVoteChipLabel",
            children: jb("clientGameLobby:mapVote")
          }), (0, Ob.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== PL && void 0 !== PL ? PL : jb("clientGameLobby:notVoted")
          }), !rL && (0, Ob.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [jb("clientGameLobby:voteInShop"), (0, Ob.jsx)(Gb.b, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Ob.jsx)(fb.b, {
            name: "angle-up"
          })]
        })
      }) : (0, Ob.jsx)("div", {
        className: Hb()("MapVoteOverlay", {
          Touch: rL
        }),
        style: null === XL ? void 0 : {
          top: XL.top,
          height: XL.bottom - XL.top
        },
        children: (0, Ob.jsxs)("div", {
          ref: Wb,
          className: Hb()("MapVoteStrip", Mb, {
            Touch: rL
          }),
          children: [(0, Ob.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Ob.jsx)("span", {
              className: "MapVoteTitle",
              children: jb("clientGameLobby:voteTitle")
            }), (0, Ob.jsx)("span", {
              className: "MapVoteHint",
              children: jb("clientGameLobby:voteHint")
            }), qb && (0, Ob.jsx)(mb.e, {
              title: jb("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, Fb.b)()
              }
            }), iL && (0, Ob.jsx)(cb, {
              adding: TL.adding,
              price: kL,
              onOpen: () => {
                TL.adding || TL.setPickerOpen(!0)
              }
            }), (0, Ob.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, zb.f)((() => {
                Jb.setHidden(!0)
              }), "pointerup"),
              children: [jb("clientGameLobby:hide"), (0, Ob.jsx)(fb.b, {
                name: "angle-down"
              })]
            })]
          }), Eb && (0, Ob.jsx)("div", {
            className: "MapVoteHyperLine",
            children: jb("hyperMapVote:yourVoteCounts")
          }), TL.pickerOpen && null !== TL.maps && (0, Ob.jsx)(yb, {
            maps: TL.maps,
            imageDir: eb,
            onPick: TL.buy,
            onBack: () => {
              TL.setPickerOpen(!1)
            }
          }), (0, Ob.jsx)("div", {
            className: "MapVoteCards",
            hidden: TL.pickerOpen,
            style: {
              "--map-cards": ab.length
            },
            children: ab.map(((bb, Lb) => (0, Ob.jsx)(AL, {
              map: bb,
              chance: (0, Sb.n)(ab, Lb),
              mine: zL === bb[0],
              onVote: bb => {
                Jb.vote(bb), fL()
              },
              showHeads: !rL,
              imageDir: eb,
              mutationLabel: pb(bb[3]),
              addShown: GL
            }, bb[0])))
          })]
        })
      })
    }

    function AL(bb) {
      let {
        map: Lb,
        chance: Qb,
        mine: Vb,
        onVote: Sb,
        showHeads: rb,
        imageDir: mb,
        mutationLabel: Ab,
        addShown: Fb
      } = bb;
      const {
        t: Xb
      } = (0, xb.F)(), [Gb, Tb, kb, , ib, , , ab, lb, Nb] = Lb, [sb, Pb] = (0, Yb.useState)(!1);
      return (0, Ob.jsxs)("button", {
        type: "button",
        className: Hb()("MapVoteCard", {
          Mine: Vb
        }),
        "aria-pressed": Vb,
        ...(0, zb.f)((() => {
          Vb || Sb(Gb)
        }), "pointerup"),
        children: [(0, Ob.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== lb && (0, Ob.jsx)(wb.d, {
            game: {
              schematicId: lb
            }
          }), null === lb && !sb && (0, Ob.jsx)("img", {
            alt: "",
            src: `/textures/games/${mb}/${kb}`,
            onError: () => {
              Pb(!0)
            }
          }), ib && (0, Ob.jsx)("span", {
            className: "MapVoteCardNew",
            children: Xb("clientGameLobby:new")
          }), Nb && Fb && (0, Ob.jsx)(Db, {
            addedBy: Nb
          }), null !== Ab && (0, Ob.jsx)("span", {
            className: "MapVoteCardMutation",
            children: Ab
          }), !Vb && (0, Ob.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: Xb("clientGameLobby:vote")
          }), Vb && (0, Ob.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Ob.jsx)(fb.b, {
              name: "check"
            })
          })]
        }), (0, Ob.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Ob.jsx)("span", {
            className: "MapVoteCardName",
            children: Tb
          }), (0, Ob.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [ab.length, (0, Ob.jsx)(fb.b, {
              name: "user"
            })]
          })]
        }), (0, Ob.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Ob.jsx)("i", {
            style: {
              width: `${Qb}%`
            }
          })
        }), (0, Ob.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [rb && (0, Ob.jsx)(FL, {
            voters: ab
          }), (0, Ob.jsx)("span", {
            className: "MapVoteCardChance",
            children: Xb("clientGameLobby:chance", {
              percent: Qb
            })
          })]
        })]
      })
    }

    function FL(bb) {
      let {
        voters: Lb
      } = bb;
      const Qb = (0, sb.g)("players");
      return (0, Ob.jsx)("span", {
        className: "MapVoteCardHeads",
        children: Lb.slice(0, rL).map((bb => {
          var Lb;
          const Yb = null === (Lb = Qb.byId[bb]) || void 0 === Lb ? void 0 : Lb.cosmetics;
          return Yb && (0, Ob.jsx)(Xb.c, {
            cosmetics: Yb
          }, bb)
        }))
      })
    }
  },
  42968: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      f: () => wb,
      b: () => Gb,
      c: () => Xb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1811),
      rb = Qb(6106),
      fb = Qb(6928),
      mb = Qb(3852),
      Ab = Qb(42974),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        titleId: Lb,
        title: Qb,
        meta: Yb,
        leading: fb,
        className: Ab,
        children: wb,
        footer: Xb
      } = bb;
      return (0, Fb.jsx)(rb.d, {
        close: mb.o,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, Fb.jsxs)("section", {
          className: Vb()("MatchBoard", Ab),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Lb,
          children: [(0, Fb.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [fb, (0, Fb.jsxs)("h2", {
              id: Lb,
              className: "SmallTextBold",
              children: [(0, Fb.jsx)(Hb.b, {
                name: "list"
              }), Qb]
            }), (0, Fb.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Yb
            }), (0, Fb.jsx)(Sb.j, {
              className: "MatchBoardClose",
              onClick: mb.o
            })]
          }), (0, Fb.jsx)("div", {
            className: "MatchBoardColumns",
            children: wb
          }), Xb && (0, Fb.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: Xb
          })]
        })
      })
    }

    function Xb(bb) {
      let {
        columns: Lb,
        teamStyle: Qb,
        rows: Yb,
        getRowKey: Hb,
        renderRow: Sb,
        className: rb
      } = bb;
      return (0, Fb.jsx)("div", {
        className: Vb()("MatchBoardColumn", rb),
        style: Qb,
        children: (0, Fb.jsx)(fb.e, {
          className: Vb()("MatchBoardTable", {
            Team: void 0 !== Qb
          }),
          columns: Lb,
          rows: Yb,
          getRowKey: Hb,
          renderRow: Sb
        })
      })
    }

    function Gb(bb) {
      let {
        playerId: Lb,
        name: Qb,
        mine: Yb,
        dead: Hb,
        values: Sb,
        lead: rb,
        note: fb,
        style: mb
      } = bb;
      return (0, Fb.jsxs)("tr", {
        className: Vb()({
          Mine: Yb,
          Dead: Hb
        }),
        style: mb,
        children: [(0, Fb.jsx)("td", {
          children: (0, Fb.jsxs)("span", {
            className: "MatchBoardName",
            children: [rb, (0, Fb.jsx)(Ab.e, {
              playerId: Lb
            }), (0, Fb.jsx)("span", {
              className: "MatchBoardNameText",
              children: Qb
            }), fb && (0, Fb.jsx)("small", {
              className: "MatchBoardNote",
              children: fb
            })]
          })
        }), Sb.map(((bb, Lb) => (0, Fb.jsx)("td", {
          children: bb
        }, Lb)))]
      })
    }
  },
  43053: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1569);
    const rb = 19,
      fb = 2 * Math.PI * rb;

    function mb(bb) {
      let {
        secondsLeft: Lb,
        totalSeconds: Qb,
        done: Yb,
        className: mb
      } = bb;
      const Ab = Qb > 0 ? Math.min(1, Lb / Qb) : 0;
      return (0, Sb.jsxs)("div", {
        className: Vb()("MatchCountdownRing", mb),
        children: [(0, Sb.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, Sb.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: rb
          }), (0, Sb.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: rb,
            strokeDasharray: fb,
            strokeDashoffset: fb * (1 - (Yb ? 0 : Ab))
          })]
        }), (0, Sb.jsxs)("b", {
          className: "FullyFancyText",
          children: [Yb && (0, Sb.jsx)(Hb.b, {
            name: "check"
          }), !Yb && Lb]
        })]
      })
    }
  },
  43045: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = Qb(1729),
      Vb = Qb(43053),
      Hb = Qb(42974),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        killerId: Lb,
        eyebrow: Qb,
        title: rb,
        detail: fb,
        state: mb
      } = bb;
      return (0, Sb.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== Lb && (0, Sb.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, Sb.jsx)(Hb.e, {
            playerId: Lb
          })
        }), null === Lb && (0, Sb.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, Sb.jsx)(Yb.b, {
            name: "skull"
          })
        }), (0, Sb.jsxs)("div", {
          className: "MatchDeathWho",
          children: [Qb && (0, Sb.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: Qb
          }), (0, Sb.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: rb
          }), fb && (0, Sb.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: fb
          })]
        }), (0, Sb.jsx)(Vb.e, {
          secondsLeft: mb.secondsLeft,
          totalSeconds: mb.totalSeconds,
          done: mb.alive || mb.secondsLeft <= 0
        })]
      })
    }
  },
  42974: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Fb,
      f: () => Tb,
      i: () => Gb,
      l: () => wb,
      p: () => Xb,
      q: () => Ab
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(2476),
      rb = Qb(3772),
      fb = Qb(1529),
      mb = Qb(1569);

    function Ab() {
      const bb = (0, Sb.g)("hiddenPlayerNames");
      return (0, Yb.useCallback)((Lb => "" === Lb ? "" : (0, fb.g)(Lb, bb)), [bb])
    }

    function Fb(bb) {
      var Lb;
      let {
        playerId: Qb
      } = bb;
      const Yb = null === (Lb = (0, Sb.g)("players").byId[Qb]) || void 0 === Lb ? void 0 : Lb.cosmetics;
      return (0, mb.jsx)(rb.c, {
        cosmetics: null !== Yb && void 0 !== Yb ? Yb : {}
      })
    }

    function wb() {
      return (0, Sb.f)("players", (bb => bb.localId))
    }

    function Xb() {
      return (0, Sb.f)("connectedGame", (bb => bb.replay))
    }

    function Gb(bb) {
      let {
        icon: Lb,
        value: Qb,
        label: Yb,
        gold: Vb = !1
      } = bb;
      return (0, mb.jsxs)("div", {
        className: "MatchStat",
        children: [(0, mb.jsxs)("b", {
          className: Hb()("FullyFancyText", {
            Gold: Vb
          }),
          children: [Lb, Qb]
        }), (0, mb.jsx)("span", {
          className: "SmallTextBold",
          children: Yb
        })]
      })
    }

    function Tb(bb) {
      let {
        children: Lb
      } = bb;
      return (0, mb.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: Lb
      })
    }
  },
  43038: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(3852);

    function Hb(bb) {
      (0, Yb.useEffect)((() => {
        if (!bb) return;
        const Lb = (0, Vb.G)(Vb.B);
        return () => {
          Lb(), (0, Vb.m)()
        }
      }), [bb])
    }
  },
  43034: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => Sb
    });
    var Yb = Qb(73);
    const Vb = 3e3;

    function Hb(bb, Lb) {
      return bb >= Lb - Vb
    }

    function Sb(bb, Lb) {
      var Qb;
      const Vb = (0, Yb.useRef)(performance.now()),
        Sb = (0, Yb.useRef)(Lb);
      !Lb && Sb.current && (Vb.current = performance.now()), Sb.current = Lb;
      const rb = (0, Yb.useRef)(null);
      return bb && Hb(bb.at, Vb.current) && (rb.current = {
        diedAt: Vb.current,
        wire: bb.wire
      }), (null === (Qb = rb.current) || void 0 === Qb ? void 0 : Qb.diedAt) === Vb.current ? rb.current.wire : null
    }
  },
  43010: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb
    });
    var Yb = Qb(73),
      Vb = Qb(37009),
      Hb = Qb(2169);
    const Sb = "--clientGameKillfeedOffset",
      rb = .3;

    function fb(bb, Lb) {
      (0, Yb.useLayoutEffect)((() => {
        if (!bb || null === Lb) return;
        let Qb = null;
        const Yb = bb => {
            Qb = bb, null === bb ? document.body.style.removeProperty(Sb) : document.body.style.setProperty(Sb, `${bb}px`)
          },
          fb = () => {
            var Lb;
            const Sb = document.querySelector(".InGameUi .Killfeed");
            if (!Sb) return void Yb(null);
            const fb = rb * (0, Hb.getRemInPx)(),
              mb = Sb.getBoundingClientRect().top - (null !== (Lb = Qb) && void 0 !== Lb ? Lb : fb);
            Yb(Math.max(Math.ceil(fb), Math.ceil(bb.getBoundingClientRect().bottom + Vb.d - mb)))
          },
          mb = new ResizeObserver(fb);
        mb.observe(bb);
        const Ab = document.querySelector(`.InGameUi .${Vb.i}`);
        return Ab && mb.observe(Ab), fb(), window.addEventListener("resize", fb), () => {
          mb.disconnect(), window.removeEventListener("resize", fb), Yb(null)
        }
      }), [bb, Lb])
    }
  },
  43028: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      const [Lb, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0);
      (0, Yb.useEffect)((() => {
        const Lb = bb - performance.now();
        if (0 === bb || Lb <= 0) return;
        const Yb = window.setTimeout(Qb, Math.ceil(Lb));
        return () => {
          window.clearTimeout(Yb)
        }
      }), [bb, Lb])
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  42960: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      c: () => Hb,
      g: () => Sb,
      k: () => Yb,
      n: () => Vb
    });
    const Yb = "lobbyMapVote";

    function Vb(bb, Lb) {
      const Qb = bb.reduce(((bb, Lb) => bb + Lb[5]), 0);
      return 0 === Qb ? 0 === bb.length ? 0 : Math.round(100 / bb.length) : Math.round(bb[Lb][5] / Qb * 100)
    }
    const Hb = "lobbyMapAdd",
      Sb = "lobbyMapAddShown",
      rb = "addMapToVote"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);