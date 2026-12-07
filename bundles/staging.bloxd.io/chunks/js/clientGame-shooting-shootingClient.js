export const id = 31;
export const ids = [31];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  6936: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1780),
      Fx = gx(4595),
      fx = gx(825),
      zx = gx(4559),
      kx = gx(5610),
      sx = gx(1526);

    function ax(xx) {
      let {
        game: px
      } = xx;
      const gx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zx = (0, zx.e)(px, gx),
        ax = (0, Fx.g)(Zx),
        wx = void 0 !== ax.blurhash;
      return (0, sx.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ax.isLoading && !wx && (0, sx.jsx)(bx.e, {
          loaderType: "Secondary"
        }), !ax.failed && (null !== ax.src || wx) && (0, sx.jsx)("div", {
          className: Px()("SchematicImage", kx.j, {
            SchematicImageFadeIn: ax.fadeIn && !wx
          }),
          style: (0, kx.f)(ax),
          children: (0, sx.jsx)(kx.e, {
            image: ax
          })
        }), ax.failed && (0, sx.jsx)("div", {
          className: "SchematicImageError",
          children: (0, sx.jsx)(Ux.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36943: (xx, px, gx) => {
    gx.d(px, {
      e: () => sx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1812),
      bx = gx(1809),
      Fx = gx(2570),
      fx = gx(2357),
      zx = gx(1526);

    function kx(xx) {
      return Array.isArray(xx) ? xx.map((xx => "object" === typeof xx && "style" in xx && xx.style ? {
        ...xx,
        style: {
          ...xx.style,
          colour: void 0,
          color: void 0
        }
      } : xx)) : xx
    }

    function sx(xx) {
      var px, gx;
      let {
        title: Zx,
        buttonText: sx,
        onClick: ax,
        analyticsClick: wx,
        touchPressOn: Nx,
        compact: lx = !1
      } = xx;
      return (0, zx.jsxs)("div", {
        className: Px()("ShopHyperOffer", {
          Compact: lx
        }),
        "data-pad-focusable": !0,
        ...(0, Ux.getAnalyticsClickAttributes)(wx),
        ...Nx ? (0, bx.g)(ax, Nx) : {
          onClick: ax
        },
        children: [(0, zx.jsx)(Fx.c, {
          className: "ShopHyperOfferLogo"
        }), (0, zx.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, zx.jsx)(fx.e, {
            text: null !== (px = kx(Zx)) && void 0 !== px ? px : ""
          })
        }), !lx && void 0 !== sx && (0, zx.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, zx.jsx)(fx.e, {
            text: null !== (gx = kx(sx)) && void 0 !== gx ? gx : ""
          })
        })]
      })
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  6938: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1526);

    function Fx(xx) {
      let {
        columns: px,
        rows: gx,
        getRowKey: Px,
        renderRow: Fx,
        className: fx
      } = xx;
      return (0, bx.jsxs)("table", {
        className: Ux()("Table", fx),
        children: [(0, bx.jsx)("thead", {
          children: (0, bx.jsx)("tr", {
            children: px.map((xx => (0, bx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, bx.jsx)("tbody", {
          children: gx.map(((xx, px) => (0, bx.jsx)(Zx.Fragment, {
            children: Fx(xx, px)
          }, Px(xx))))
        })]
      })
    }
  },
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  40219: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      d: () => Px,
      e: () => Ux
    });
    var Zx = gx(74);

    function Px(xx) {
      return Fx(xx, fx)
    }

    function Ux(xx) {
      return Fx(xx, zx)
    }

    function bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Fx(xx, px) {
      const [, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (0 === xx) return;
        const Zx = window.setInterval((() => {
          const Zx = px(xx);
          gx((px => (null === px || void 0 === px ? void 0 : px.endsAt) === xx && px.value === Zx ? px : {
            endsAt: xx,
            value: Zx
          }))
        }), 250);
        return () => {
          window.clearInterval(Zx)
        }
      }), [xx, px]), px(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function zx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  43037: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    const Zx = 1e3;

    function Px(xx, px) {
      const gx = performance.now() + xx;
      return 0 !== px && Math.abs(gx - px) < Zx ? px : gx
    }
  },
  4e4: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      h: () => Ux,
      j: () => ax,
      k: () => Fx,
      m: () => fx,
      n: () => wx,
      o: () => zx
    });
    var Zx = gx(32),
      Px = gx(1626);
    const Ux = "clientGameKillfeedChanged";
    let bx = null;

    function Fx() {
      return (0, Px.d)() ? null : bx
    }

    function fx() {
      Zx.m.Ak(Ux)
    }

    function zx(xx) {
      return bx = xx, fx(), () => {
        bx === xx && (bx = null, fx())
      }
    }
    const kx = "clientGameHeldItemLabelChanged";
    let sx = null;

    function ax() {
      return (0, Px.d)() ? null : sx
    }

    function wx(xx) {
      return sx = xx, Zx.m.Ak(kx), () => {
        sx === xx && (sx = null, Zx.m.Ak(kx))
      }
    }
  },
  43028: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => bx
    });
    var Zx = gx(32),
      Px = gx(1720);
    class Ux {
      constructor(xx, px) {
        this.sliceEvent = xx, this.slices = px, this.seq = 0
      }
      get(xx) {
        return this.slices[xx]
      }
      set(xx, px) {
        this.slices[xx] = px, Zx.m.Ak(this.sliceEvent(xx), px, !0)
      }
      entry(xx) {
        return {
          seq: ++this.seq,
          at: performance.now(),
          wire: xx
        }
      }
    }

    function bx(xx, px) {
      return (0, Px.d)(xx.sliceEvent(px), (() => xx.get(px)))
    }
  },
  43480: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Gp
    });
    var Zx = gx(74);
    const Px = "shootingLobby",
      Ux = {
        Red: "#fc6464",
        Blue: "#4f94f1"
      };
    var bx = gx(3903),
      Fx = gx(43285),
      fx = gx(43283),
      zx = gx(43002),
      kx = gx(1352),
      sx = gx.n(kx),
      ax = gx(1693),
      wx = gx(40219),
      Nx = gx(1429),
      lx = gx(43014),
      Ix = gx(43023),
      cx = gx(488);
    const vx = "shootingOverlays:";

    function dx(xx, px) {
      var gx;
      return "tdm" === px && nx(xx) ? Ux[xx] : null !== (gx = (0, cx.ub)(xx)) && void 0 !== gx ? gx : "#ffffff"
    }

    function Yx(xx, px) {
      return {
        "--team": dx(xx, px)
      }
    }
    const qx = {
        Red: `${vx}teamRed`,
        Blue: `${vx}teamBlue`
      },
      hx = {
        diamonds: `${vx}mutation_diamonds`,
        explosives: `${vx}mutation_explosives`,
        gungame: `${vx}mutation_gungame`
      };

    function nx(xx) {
      return Object.hasOwn(Ux, xx)
    }
    const ox = {
      normal: "streak",
      explosives: "streak",
      diamonds: "diamonds",
      gungame: "kills"
    };

    function Lx(xx) {
      return ox[xx]
    }
    var Tx = gx(43028),
      Cx = gx(1526);
    const Hx = ["Red", "Blue"],
      Bx = {
        streak: `${vx}scoreIs_streak`,
        diamonds: `${vx}scoreIs_diamonds`,
        kills: `${vx}scoreIs_kills`
      };

    function ex(xx) {
      var px;
      let {
        store: gx,
        variation: Zx
      } = xx;
      const {
        t: Px
      } = (0, Nx.D)(), Ux = (0, Tx.f)(gx, "leaderboard"), bx = (0, Tx.f)(gx, "hud"), [, Fx = "lobby", , fx = "normal", , , zx = "", , , kx = null] = null !== (px = bx.wire) && void 0 !== px ? px : [], cx = (0, wx.e)("match" === Fx ? bx.endsAt : 0), dx = (0, Ix.n)(), Yx = "tdm" === Zx, nx = "normal" === fx ? null : hx[fx], ox = "Blue" === zx ? [...Hx].reverse() : Hx, ex = xx => "tdm" !== (null === kx || void 0 === kx ? void 0 : kx[0]) ? 0 : "Red" === xx ? kx[1] : kx[2];
      return (0, Cx.jsxs)(lx.g, {
        titleId: "shootingBoardTitle",
        title: Px(Yx ? `${vx}teamDeathmatch` : `${vx}freeForAll`),
        className: sx()({
          ShootingBoardFfa: !Yx
        }),
        meta: (0, Cx.jsxs)(Cx.Fragment, {
          children: [nx && (0, Cx.jsx)("span", {
            children: Px(nx)
          }), "match" === Fx && (0, Cx.jsxs)("span", {
            children: [(0, Cx.jsx)(ax.b, {
              name: "stopwatch"
            }), " ", (0, wx.c)(cx)]
          })]
        }),
        footer: (0, Cx.jsxs)(Cx.Fragment, {
          children: [(0, Cx.jsx)("span", {
            children: Px(Bx[Lx(fx)])
          }), (0, Cx.jsx)("span", {
            children: Px(`${vx}kdLegend`)
          })]
        }),
        children: [Yx && ox.map((xx => (0, Cx.jsx)(Xx, {
          title: Px(qx[xx]),
          team: {
            id: xx,
            score: ex(xx),
            mine: xx === zx
          },
          rows: Ux.filter((px => px[2] === xx)),
          localId: dx
        }, xx))), !Yx && (0, Cx.jsx)(Xx, {
          title: Px(`${vx}players`),
          team: null,
          rows: Ux,
          localId: dx
        })]
      })
    }

    function Xx(xx) {
      let {
        title: px,
        team: gx,
        rows: Zx,
        localId: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = (0, Ix.s)(), Fx = [{
        key: "name",
        header: (0, Cx.jsxs)("span", {
          className: "MatchBoardTeam",
          children: [(0, Cx.jsxs)("span", {
            children: [px, (null === gx || void 0 === gx ? void 0 : gx.mine) && (0, Cx.jsxs)("span", {
              className: "MatchBoardYou",
              children: [" \xb7 ", Ux(`${vx}you`)]
            })]
          }), gx && (0, Cx.jsx)("b", {
            children: gx.score
          })]
        })
      }, {
        key: "kills",
        header: (0, Cx.jsx)("abbr", {
          title: Ux(`${vx}kills`),
          children: Ux(`${vx}killsShort`)
        })
      }, {
        key: "deaths",
        header: (0, Cx.jsx)("abbr", {
          title: Ux(`${vx}deaths`),
          children: Ux(`${vx}deathsShort`)
        })
      }, {
        key: "score",
        header: Ux(`${vx}score`)
      }];
      return (0, Cx.jsx)(lx.f, {
        columns: Fx,
        teamStyle: gx ? Yx(gx.id, "tdm") : void 0,
        rows: Zx,
        getRowKey: xx => xx[0],
        renderRow: (xx, px) => {
          const [Zx, Ux, Fx, fx, zx, kx, ax] = xx, wx = px + 1;
          return (0, Cx.jsx)(lx.b, {
            playerId: Zx,
            name: bx(Ux),
            mine: Zx === Px,
            dead: !ax,
            style: gx ? void 0 : Yx(Fx, "ffa"),
            lead: !gx && (0, Cx.jsx)("span", {
              className: sx()("ShootingBoardPlace", `Place${wx}`),
              children: wx
            }),
            values: [fx, zx, kx]
          })
        }
      })
    }
    var yx = gx(43037);

    function Dx(xx) {
      return `shooting:${xx}`
    }
    class Jx extends Tx.b {
      constructor() {
        super(Dx, {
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
      Ls(xx, px) {
        switch (xx) {
          case "shootingHud":
            return this.receiveHud(px), !0;
          case Px: {
            const xx = px;
            return this.set("lobby", {
              wire: xx,
              startsAt: "lobby" === xx[0] ? (0, yx.b)(xx[2], this.get("lobby").startsAt) : 0
            }), !0
          }
          case "shootingRoundEnd": {
            const xx = px;
            return this.set("roundEnd", {
              wire: xx,
              lobbyAt: "roundEnd" === xx[0] ? performance.now() + xx[17] : 0
            }), !0
          }
          case "shootingLeaderboard":
            return this.set("leaderboard", px), !0;
          case "shootingKillfeed":
            return this.set("killfeed", [...this.get("killfeed").slice(-11), this.entry(px)]), !0;
          case "shootingEvent":
            return this.receiveEvent(px), !0;
          default:
            return !1
        }
      }
      receiveHud(xx) {
        var px;
        const gx = this.get("hud"),
          Zx = (null === (px = gx.wire) || void 0 === px ? void 0 : px[1]) === xx[1];
        gx.wire && !Zx && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
          wire: xx,
          endsAt: (0, yx.b)(xx[4], Zx ? gx.endsAt : 0),
          spawnProtectionEndsAt: 0 === xx[13] ? 0 : (0, yx.b)(xx[13], gx.spawnProtectionEndsAt)
        })
      }
      receiveEvent(xx) {
        switch (xx[0]) {
          case "kill":
            this.set("kill", this.entry(xx));
            break;
          case "tier":
            this.set("tier", this.entry(xx));
            break;
          case "death":
            this.set("death", this.entry(xx))
        }
      }
    }
    var Qx = gx(43042),
      Kx = gx(43048),
      Wx = gx(43052);

    function tx(xx) {
      var px;
      let {
        store: gx,
        votes: Zx,
        variation: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = (0, Tx.f)(gx, "lobby");
      if ("lobby" !== bx.wire[0]) return null;
      const Fx = bx.wire;
      return (0, Cx.jsx)(Qx.c, {
        status: (0, Cx.jsx)(Ox, {
          wire: Fx,
          startsAt: bx.startsAt,
          variation: Px
        }),
        cards: Fx[9].length > 0 && (0, Cx.jsx)(Wx.e, {
          maps: Fx[9],
          myVoteWeight: null !== (px = Fx[10]) && void 0 !== px ? px : 1,
          mapAdd: Fx[11],
          votes: Zx,
          imageDir: "shooting",
          mutationLabel: xx => "normal" === xx ? null : Ux(hx[xx])
        })
      })
    }
    const Ox = (0, Zx.memo)((function(xx) {
      let {
        wire: px,
        startsAt: gx,
        variation: Zx
      } = xx;
      const {
        t: Px
      } = (0, Nx.D)(), [, Ux, , bx, Fx, fx, zx, kx, sx] = px;
      return (0, Cx.jsxs)(Kx.j, {
        waiting: "waiting" === Ux,
        startsAt: gx,
        children: ["tdm" === Zx && (0, Cx.jsxs)(Cx.Fragment, {
          children: [(0, Cx.jsx)(Kx.b, {
            label: Px(qx.Blue),
            count: zx,
            cap: kx,
            mine: "Blue" === sx,
            style: Yx("Blue", "tdm")
          }), (0, Cx.jsx)(Kx.k, {
            onPad: "" !== sx
          }), (0, Cx.jsx)(Kx.b, {
            label: Px(qx.Red),
            count: fx,
            cap: kx,
            mine: "Red" === sx,
            style: Yx("Red", "tdm")
          })]
        }), "ffa" === Zx && (0, Cx.jsx)(Kx.f, {
          count: bx,
          max: Fx
        })]
      })
    }));
    var Vx = gx(24),
      Mx = gx(1764),
      Gx = gx(4e4),
      Sx = gx(37116),
      ux = gx(2556),
      ix = gx(43056);
    const rx = (0, Zx.memo)((function(xx) {
      let {
        wire: px,
        endsAt: gx,
        leaderboard: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), {
        isTouchScreen: bx
      } = (0, Vx.p)(["isTouchScreen"]), [Fx, fx] = (0, Zx.useState)(null), [zx, kx] = (0, Zx.useState)(null), {
        top: sx
      } = (0, Sx.q)(zx, Fx, bx);
      (0, ix.b)(Fx, sx);
      const [, , ax, wx, , lx, Ix, cx, vx, dx, Yx] = px, qx = lx > 0 ? Ux("cubeWarfareHud:firstTo", {
        target: lx
      }) : Ux("cubeWarfareHud:timeLeft");
      return (0, Cx.jsxs)("div", {
        ref: fx,
        className: "CubeWarfareScoreBarContainer",
        style: null === sx ? void 0 : {
          top: sx
        },
        children: [(0, Cx.jsxs)("div", {
          ref: kx,
          className: "CubeWarfareScoreBar",
          children: ["tdm" === dx[0] && (0, Cx.jsx)(Ex, {
            myTeam: Ix,
            redScore: dx[1],
            blueScore: dx[2],
            leaderboard: Px,
            target: "diamonds" === wx ? lx : 0,
            clock: (0, Cx.jsx)(mx, {
              endsAt: gx,
              label: qx
            })
          }), "ffa" === dx[0] && (0, Cx.jsx)(jx, {
            myTeam: Ix,
            myScore: vx,
            myRank: dx[1],
            playerCount: dx[2],
            leader: dx[3],
            second: dx[4],
            spectating: cx,
            target: lx,
            clock: (0, Cx.jsx)(mx, {
              endsAt: gx,
              label: qx
            })
          })]
        }), null !== Yx && (0, Cx.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Cx.jsx)("span", {
            children: Ux("cubeWarfareHud:gungameKills", {
              kills: Yx[0],
              target: lx
            })
          }), "" !== Yx[2] && (0, Cx.jsxs)(Cx.Fragment, {
            children: [(0, Cx.jsx)("span", {
              "aria-hidden": !0,
              children: "\xb7"
            }), (0, Cx.jsx)("span", {
              children: Ux("cubeWarfareHud:nextWeapon")
            }), (0, Cx.jsx)("span", {
              className: "CubeWarfareScoreLineItem",
              children: (0, Cx.jsx)(ux.d, {
                itemName: Yx[2],
                amount: 0,
                gunTransform: "none"
              })
            })]
          })]
        }), null === Yx && "diamonds" === wx && (0, Cx.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Cx.jsx)("span", {
            className: "CubeWarfareScoreLineItem",
            children: (0, Cx.jsx)(ux.d, {
              itemName: "Diamond",
              amount: 0
            })
          }), (0, Cx.jsx)("span", {
            children: Ux("cubeWarfareHud:collectDiamonds")
          })]
        }), null === Yx && "diamonds" !== wx && "tdm" === ax && !cx && (0, Cx.jsxs)("div", {
          className: "CubeWarfareScoreLine SmallTextBold",
          children: [(0, Cx.jsx)("span", {
            children: Ux("cubeWarfareHud:yourScore")
          }), (0, Cx.jsx)("b", {
            children: vx
          })]
        })]
      })
    }));

    function mx(xx) {
      let {
        endsAt: px,
        label: gx
      } = xx;
      const Zx = (0, wx.e)(px);
      return (0, Cx.jsxs)("div", {
        className: "CubeWarfareClock",
        children: [(0, Cx.jsx)("div", {
          className: sx()("CubeWarfareClockTime", {
            Urgent: Zx < 60
          }),
          children: (0, wx.c)(Zx)
        }), (0, Cx.jsx)("div", {
          className: "CubeWarfareClockLabel",
          children: gx
        })]
      })
    }

    function Ex(xx) {
      const {
        t: px
      } = (0, Nx.D)(), gx = px => xx.leaderboard.filter((xx => xx[2] === px)), Zx = {
        team: "Red",
        name: px(qx.Red),
        score: xx.redScore,
        members: gx("Red")
      }, Px = {
        team: "Blue",
        name: px(qx.Blue),
        score: xx.blueScore,
        members: gx("Blue")
      }, [Ux, bx] = "Blue" === xx.myTeam ? [Px, Zx] : [Zx, Px], Fx = (gx, Zx) => (0, Cx.jsxs)("div", {
        className: sx()("CubeWarfareSide", Zx, `Team-${gx.team}`, {
          Mine: gx.team === xx.myTeam
        }),
        style: Yx(gx.team, "tdm"),
        children: [gx.team === xx.myTeam && (0, Cx.jsx)("span", {
          className: "CubeWarfareYouTag",
          children: px("shootingOverlays:you")
        }), (0, Cx.jsx)("div", {
          className: "CubeWarfareHeads",
          children: gx.members.map((xx => {
            let [px, , , , , , gx] = xx;
            return (0, Cx.jsx)("span", {
              className: sx()("CubeWarfareHead", {
                Dead: !gx
              }),
              children: (0, Cx.jsx)(Ix.c, {
                playerId: px
              })
            }, px)
          }))
        }), (0, Cx.jsxs)("div", {
          className: "CubeWarfareSideText",
          children: [(0, Cx.jsx)("div", {
            className: "CubeWarfareSideName",
            children: (0, Cx.jsx)("span", {
              className: "CubeWarfareSideLabel",
              children: gx.name
            })
          }), (0, Cx.jsx)("div", {
            className: "CubeWarfareSideScore SmallTextBold",
            children: gx.score
          })]
        }), (0, Cx.jsx)(Rx, {
          score: gx.score,
          target: xx.target
        })]
      });
      return (0, Cx.jsxs)(Cx.Fragment, {
        children: [Fx(Ux, "Left"), xx.clock, Fx(bx, "Right")]
      })
    }

    function jx(xx) {
      var px;
      const {
        t: gx
      } = (0, Nx.D)(), Zx = (0, Ix.s)(), Px = null !== (px = xx.second) && void 0 !== px ? px : xx.spectating || xx.playerCount > 1 ? xx.leader : null;
      return (0, Cx.jsxs)(Cx.Fragment, {
        children: [!xx.spectating && (0, Cx.jsxs)("div", {
          className: sx()("CubeWarfareSide", "Left", "Mine", "Ffa"),
          style: {
            "--team": (0, cx.ub)(xx.myTeam)
          },
          children: [(0, Cx.jsx)("span", {
            className: "CubeWarfareYouTag",
            children: gx("shootingOverlays:you")
          }), (0, Cx.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Cx.jsx)("div", {
              className: "CubeWarfareSideName",
              children: (0, Cx.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: gx("cubeWarfareHud:rank", {
                  rank: xx.myRank
                })
              })
            }), (0, Cx.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: xx.myScore
            })]
          }), (0, Cx.jsx)(Rx, {
            score: xx.myScore,
            target: xx.target
          })]
        }), xx.clock, null !== Px && (0, Cx.jsxs)("div", {
          className: sx()("CubeWarfareSide", "Right", "Ffa"),
          children: [(0, Cx.jsxs)("div", {
            className: "CubeWarfareSideText",
            children: [(0, Cx.jsxs)("div", {
              className: "CubeWarfareSideName",
              children: [(0, Cx.jsx)("span", {
                className: "CubeWarfareSideLabel",
                children: null !== xx.second ? gx("cubeWarfareHud:second") : gx("cubeWarfareHud:leader")
              }), (0, Cx.jsx)("span", {
                className: "CubeWarfareSideWho",
                children: Zx(Px[1])
              })]
            }), (0, Cx.jsx)("div", {
              className: "CubeWarfareSideScore SmallTextBold",
              children: Px[2]
            })]
          }), (0, Cx.jsx)(Rx, {
            score: Px[2],
            target: xx.target
          })]
        })]
      })
    }

    function Rx(xx) {
      let {
        score: px,
        target: gx
      } = xx;
      return (0, Cx.jsx)("div", {
        className: sx()("CubeWarfareStrip", {
          Progress: gx > 0
        }),
        children: gx > 0 && (0, Cx.jsx)("i", {
          style: {
            transform: `scaleX(${Math.min(1,px/gx)})`
          }
        })
      })
    }
    var Ax = gx(40193);
    const xp = (0, Zx.memo)((function(xx) {
      let {
        wire: px
      } = xx;
      const {
        isTouchScreen: gx
      } = (0, Vx.p)(["isTouchScreen"]);
      return gx ? (0, Cx.jsx)("div", {
        className: "CubeWarfarePerkColumnTouch",
        children: (0, Cx.jsx)(pp, {
          wire: px,
          touch: !0
        })
      }) : (0, Cx.jsx)(Ax.g, {
        placement: "bottomLeft",
        children: (0, Cx.jsx)(pp, {
          wire: px
        })
      })
    }));

    function pp(xx) {
      let {
        wire: px,
        touch: gx = !1
      } = xx;
      const {
        t: Zx
      } = (0, Nx.D)(), Px = px[11], Ux = px[12], bx = Ux.findIndex((xx => {
        let [, px] = xx;
        return Px < px
      }));
      return (0, Cx.jsxs)("div", {
        className: "CubeWarfarePerkColumn",
        children: [(0, Cx.jsxs)("div", {
          className: "CubeWarfarePerkPoints SmallTextBold",
          children: [(0, Cx.jsx)(ax.b, {
            name: "crosshairs"
          }), Px]
        }), Ux.map(((xx, px) => {
          let [Fx, fx, zx, kx, wx] = xx;
          const Nx = Px >= fx,
            lx = 0 === px ? 0 : Ux[px - 1][1],
            Ix = Nx ? 1 : px === bx ? Math.max(0, (Px - lx) / (fx - lx)) : 0;
          return (0, Cx.jsxs)("div", {
            className: sx()("CubeWarfarePerk", {
              Active: wx,
              Reached: Nx,
              Next: px === bx
            }),
            children: [(0, Cx.jsxs)("div", {
              className: "CubeWarfarePerkTile",
              children: [!Nx && (0, Cx.jsx)("div", {
                className: "CubeWarfarePerkFill",
                style: {
                  transform: `scaleY(${Ix})`
                }
              }), (0, Cx.jsx)(ax.b, {
                name: kx || "lock"
              })]
            }), (0, Cx.jsxs)("div", {
              className: "CubeWarfarePerkText SmallTextBold",
              children: [(0, Cx.jsx)("span", {
                className: "CubeWarfarePerkName",
                children: zx || Zx("cubeWarfareHud:tier", {
                  tier: Fx
                })
              }), (0, Cx.jsxs)("small", {
                children: [Nx && Zx(wx ? "cubeWarfareHud:active" : "cubeWarfareHud:noPerk"), !Nx && !gx && Zx("cubeWarfareHud:toGo", {
                  count: fx - Px
                }), !Nx && gx && (0, Cx.jsxs)(Cx.Fragment, {
                  children: [(0, Cx.jsx)(ax.b, {
                    name: "crosshairs"
                  }), " ", fx]
                })]
              })]
            })]
          }, Fx)
        }))]
      })
    }
    var gp = gx(43070);
    const Zp = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];

    function Pp(xx) {
      let {
        store: px
      } = xx;
      const gx = fp((0, Tx.f)(px, "kill"), 2500),
        Zx = (0, Ix.s)();
      return gx ? (0, Cx.jsx)(bp, {
        victimName: Zx(gx.wire[2]),
        headshot: gx.wire[4],
        killsThisLife: gx.wire[5],
        gold: gx.wire[6]
      }, gx.seq) : null
    }

    function Up(xx) {
      let {
        store: px
      } = xx;
      const gx = fp((0, Tx.f)(px, "tier"), 3500);
      return gx ? (0, Cx.jsx)(Fp, {
        tier: gx.wire[1],
        perk: gx.wire[2],
        icon: gx.wire[3]
      }, gx.seq) : null
    }

    function bp(xx) {
      let {
        victimName: px,
        headshot: gx,
        killsThisLife: Zx,
        gold: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = Zp[Math.min(Zx, Zp.length - 1)];
      return (0, Cx.jsxs)("div", {
        className: "CubeWarfareKillPop",
        children: [bx && (0, Cx.jsx)("div", {
          className: "CubeWarfareMultiKill SmallTextBold",
          children: Ux(bx)
        }), (0, Cx.jsxs)("div", {
          className: "CubeWarfareKillLine SmallTextBold",
          children: [(0, Cx.jsx)("span", {
            className: "CubeWarfareKillTag",
            children: Ux("cubeWarfareHud:eliminated")
          }), (0, Cx.jsx)("span", {
            className: "CubeWarfareKillName",
            children: px
          })]
        }), (0, Cx.jsxs)("div", {
          className: "CubeWarfareKillRewards",
          children: [Px > 0 && (0, Cx.jsxs)("span", {
            className: "CubeWarfareReward Gold SmallTextBold",
            children: [`+${Px}`, (0, Cx.jsx)(ax.b, {
              name: "coins",
              className: "CubeWarfareCoin"
            })]
          }), gx && (0, Cx.jsxs)("span", {
            className: "CubeWarfareReward Headshot SmallTextBold",
            children: [(0, Cx.jsx)(ax.b, {
              name: "crosshairs"
            }), Ux("shootingOverlays:headshot")]
          })]
        })]
      })
    }

    function Fp(xx) {
      let {
        tier: px,
        perk: gx,
        icon: Zx
      } = xx;
      const {
        t: Px
      } = (0, Nx.D)();
      return (0, Cx.jsxs)("div", {
        className: "CubeWarfareTierBanner",
        children: [(0, Cx.jsx)("div", {
          className: "CubeWarfareTierIcon",
          children: (0, Cx.jsx)(ax.b, {
            name: Zx || "crosshairs"
          })
        }), (0, Cx.jsxs)("div", {
          children: [(0, Cx.jsx)("div", {
            className: "CubeWarfareTierTitle",
            children: Px("cubeWarfareHud:tierReached", {
              tier: px
            })
          }), (0, Cx.jsx)("div", {
            className: "CubeWarfareTierPerk SmallTextBold",
            children: gx ? Px("cubeWarfareHud:perkActive", {
              perk: gx
            }) : Px("cubeWarfareHud:noPerk")
          })]
        })]
      })
    }

    function fp(xx, px) {
      return (0, gp.b)(xx ? xx.at + px : 0), xx && performance.now() - xx.at < px ? xx : null
    }
    var zp = gx(3876);

    function kp() {
      var xx, px;
      const gx = null === (xx = (0, zp.p)("currencyAmounts")) || void 0 === xx || null === (px = xx.gold) || void 0 === px ? void 0 : px.amount,
        [Px, Ux] = (0, Zx.useState)(0),
        bx = (0, Zx.useRef)(gx);
      return (0, Zx.useEffect)((() => {
        void 0 !== gx && void 0 !== bx.current && gx > bx.current && Ux((xx => xx + 1)), bx.current = gx
      }), [gx]), void 0 === gx ? null : (0, Cx.jsx)(Ax.g, {
        placement: "statBars",
        children: (0, Cx.jsxs)("div", {
          className: sx()("CubeWarfareWallet SmallTextBold", {
            Bump: Px > 0
          }),
          children: [(0, Cx.jsx)(ax.b, {
            name: "coins",
            className: "CubeWarfareCoin"
          }), gx]
        }, Px)
      })
    }

    function sp(xx) {
      let {
        endsAt: px
      } = xx;
      return 0 === px ? null : (0, Cx.jsx)(wp, {
        endsAt: px
      }, px)
    }

    function ap(xx) {
      let {
        endsAt: px
      } = xx;
      return (0, gp.b)(px), px <= performance.now() ? null : (0, Cx.jsx)("div", {
        className: "CubeWarfareProtectionEdge"
      })
    }

    function wp(xx) {
      let {
        endsAt: px
      } = xx;
      const {
        t: gx
      } = (0, Nx.D)(), [Px] = (0, Zx.useState)((() => Math.max(0, px - performance.now())));
      return (0, gp.b)(px), px <= performance.now() ? null : (0, Cx.jsxs)("div", {
        className: "CubeWarfareProtection",
        children: [(0, Cx.jsx)(ax.b, {
          name: "shield-halved",
          className: "CubeWarfareProtectionIcon"
        }), (0, Cx.jsxs)("div", {
          className: "CubeWarfareProtectionText SmallTextBold",
          children: [gx("cubeWarfareHud:spawnProtected"), (0, Cx.jsx)("small", {
            children: gx("cubeWarfareHud:spawnProtectedHint")
          })]
        }), (0, Cx.jsx)("div", {
          className: "CubeWarfareProtectionDrain",
          style: {
            "--cubeWarfareDrainMs": `${Px}ms`
          }
        })]
      })
    }
    var Np = gx(43065),
      lp = gx(2363);
    const Ip = xx => {
      var px;
      const gx = null === (px = xx.attributes.customAttributes) || void 0 === px ? void 0 : px.shotsLeft;
      return "number" === typeof gx && xx.clipSize ? (0, Cx.jsx)(cp, {
        item: xx,
        shotsLeft: gx,
        clipSize: xx.clipSize
      }) : null
    };

    function cp(xx) {
      let {
        item: px,
        shotsLeft: gx,
        clipSize: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = function(xx, px, gx) {
        const [Px, Ux] = (0, Zx.useState)(null), bx = (0, Zx.useRef)(xx), Fx = (0, Zx.useRef)(0);
        return (0, Mx.g)("middleScreenBarInitiate", (xx => {
          let {
            duration: gx
          } = xx;
          gx >= 400 && bx.current < px && Ux({
            key: ++Fx.current,
            ms: gx
          })
        })), (0, Mx.g)("middleScreenBarRemove", (() => {
          Ux(null)
        })), (0, Zx.useEffect)((() => {
          const px = xx > bx.current;
          bx.current = xx, px && Ux(null)
        }), [xx]), (0, Zx.useEffect)((() => {
          Ux(null)
        }), [gx]), (0, Zx.useEffect)((() => {
          if (!Px) return;
          const xx = window.setTimeout((() => {
            Ux(null)
          }), Px.ms);
          return () => {
            window.clearTimeout(xx)
          }
        }), [Px]), Px
      }(gx, Px, px.instance), Fx = gx <= Math.ceil(.25 * Px);
      return (0, Cx.jsx)(Ax.g, {
        placement: "statBars",
        children: (0, Cx.jsxs)("div", {
          className: sx()("CubeWarfareAmmo", {
            Low: Fx,
            Reloading: null !== bx
          }),
          children: [null === bx && (0, Cx.jsxs)(Cx.Fragment, {
            children: [(0, Cx.jsx)("span", {
              className: "CubeWarfareAmmoMag SmallTextBold",
              children: gx
            }), (0, Cx.jsx)("span", {
              className: "CubeWarfareAmmoClip SmallTextBold",
              children: `/ ${Px}`
            })]
          }), null !== bx && (0, Cx.jsxs)("span", {
            className: "CubeWarfareAmmoReloading SmallTextBold",
            children: [Ux("cubeWarfareHud:reloading"), (0, Cx.jsx)("i", {
              className: "CubeWarfareAmmoReloadBar",
              style: {
                "--cubeWarfareReloadMs": `${bx.ms}ms`
              }
            }, bx.key)]
          }), (0, Cx.jsx)("span", {
            className: "CubeWarfareAmmoGun",
            children: (0, Cx.jsx)(ux.d, {
              itemName: px.name,
              amount: 0,
              gunTransform: "none"
            })
          }), Fx && null === bx && (0, Cx.jsx)(lp.c, {
            noaAction: "ReloadGun",
            className: "CubeWarfareAmmoKey",
            padHidesKey: !0
          })]
        })
      })
    }

    function vp(xx) {
      let {
        store: px
      } = xx;
      const gx = (0, Tx.f)(px, "hud"),
        Px = (0, Tx.f)(px, "leaderboard"),
        Ux = (0, Ix.r)();
      ! function(xx) {
        (0, Zx.useEffect)((() => {
          const px = (0, Gx.o)({
              headshot: (px, gx) => {
                var Zx;
                const Px = performance.now(),
                  Ux = xx.get("killfeed").findLast((xx => {
                    let {
                      at: Zx,
                      wire: Ux
                    } = xx;
                    return Ux[0] === px && Ux[1] === gx && Px - Zx < 3e3
                  }));
                return null !== (Zx = null === Ux || void 0 === Ux ? void 0 : Ux.wire[3]) && void 0 !== Zx && Zx
              },
              streakLabel: xx => `\xd7${xx}`
            }),
            gx = (0, Gx.n)(Ip);
          return () => {
            px(), gx()
          }
        }), [xx])
      }(px);
      const bx = gx.wire;
      if (!bx || "match" !== bx[1] || Ux) return null;
      const Fx = !bx[7];
      return (0, Cx.jsxs)("div", {
        className: "CubeWarfareHud",
        children: [(0, Cx.jsx)(rx, {
          wire: bx,
          endsAt: gx.endsAt,
          leaderboard: Px
        }), Fx && (0, Cx.jsxs)(Cx.Fragment, {
          children: [(0, Cx.jsx)(xp, {
            wire: bx
          }), (0, Cx.jsx)(dp, {
            store: px,
            protectionEndsAt: gx.spawnProtectionEndsAt
          }), (0, Cx.jsx)(kp, {}), (0, Cx.jsx)(ap, {
            endsAt: gx.spawnProtectionEndsAt
          })]
        })]
      })
    }

    function dp(xx) {
      let {
        store: px,
        protectionEndsAt: gx
      } = xx;
      const {
        isTouchScreen: Zx
      } = (0, Vx.p)(["isTouchScreen"]), Px = (0, Mx.h)("aimingOverlay", "none"), Ux = (0, Cx.jsx)(sp, {
        endsAt: gx
      }), bx = (0, Cx.jsx)(Up, {
        store: px
      }), Fx = (0, Cx.jsx)(Pp, {
        store: px
      });
      if (!Zx) return (0, Cx.jsxs)(Np.c, {
        place: "OverHotbar",
        children: [Ux, bx, Fx]
      });
      const fx = "sniper" === Px;
      return (0, Cx.jsxs)(Cx.Fragment, {
        children: [(0, Cx.jsxs)(Np.c, {
          place: "AboveCrosshair",
          hidden: fx,
          children: [Ux, Fx]
        }), (0, Cx.jsx)(Np.c, {
          place: "BelowCrosshair",
          hidden: fx,
          children: bx
        })]
      })
    }
    var Yp = gx(43084),
      qp = gx(475),
      hp = gx(1770),
      np = gx(43088),
      op = gx(43079);

    function Lp(xx) {
      var px;
      let {
        store: gx,
        variation: Zx,
        state: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = (0, Tx.f)(gx, "death"), Fx = (0, Tx.f)(gx, "leaderboard"), fx = (0, Ix.s)(), zx = (0, op.g)(bx, Px.alive), [, kx, sx, wx, lx, cx, Yx, qx, hx] = null !== zx && void 0 !== zx ? zx : [], nx = "player" === kx && "" !== sx, ox = null === (px = Fx.find((xx => xx[0] === sx))) || void 0 === px ? void 0 : px[2];
      return (0, Cx.jsxs)("div", {
        className: "ShootingDeathCard MatchDeathCard",
        style: {
          "--team": nx && ox ? dx(ox, Zx) : void 0
        },
        children: [(0, Cx.jsx)(np.c, {
          killerId: nx && null !== sx && void 0 !== sx ? sx : null,
          eyebrow: nx && Ux(`${vx}killedBy`),
          title: nx ? fx(null !== wx && void 0 !== wx ? wx : "") : Ux(Tp(kx)),
          detail: lx && (0, Cx.jsxs)(Cx.Fragment, {
            children: [(0, Cx.jsx)("span", {
              className: "ShootingDeathGun",
              children: (0, Cx.jsx)(ux.d, {
                itemName: lx,
                amount: 0,
                gunTransform: "none"
              })
            }), (0, Cx.jsx)("span", {
              children: lx
            }), cx && (0, Cx.jsxs)("span", {
              className: "ShootingDeathHeadshot",
              children: [(0, Cx.jsx)(ax.b, {
                name: "crosshairs"
              }), " ", Ux(`${vx}headshot`)]
            })]
          }),
          state: Px
        }), zx && (0, Cx.jsxs)("div", {
          className: "ShootingDeathLife",
          children: [(0, Cx.jsx)(Ix.j, {
            value: String(Yx),
            label: Ux(`${vx}killsThisLife`)
          }), (0, Cx.jsx)(Ix.j, {
            icon: (0, Cx.jsx)(ax.b, {
              name: "crosshairs"
            }),
            value: String(qx),
            label: Ux(`${vx}streakPoints`)
          }), (0, Cx.jsx)(Ix.j, {
            icon: (0, Cx.jsx)(ax.b, {
              name: "coins"
            }),
            value: `+${hx}`,
            label: Ux(`${vx}goldEarned`),
            gold: !0
          })]
        }), (0, Cx.jsxs)("div", {
          className: "ShootingDeathActions",
          children: [(0, Cx.jsx)(hp.g, {
            className: "ShootingDeathLoadout",
            onClick: () => {
              Vx.e.set({
                openEverythingMenuName: qp.k.SHOP
              })
            },
            touchPressOn: "pointerup",
            children: (0, Cx.jsxs)("span", {
              className: "ShootingDeathLoadoutText",
              children: [Ux(`${vx}changeLoadout`), (0, Cx.jsx)(lp.c, {
                noaAction: "OpenShop",
                padHidesKey: !0
              })]
            })
          }), (0, Cx.jsx)("div", {
            className: "ShootingDeathStatus FullyFancyText",
            children: Px.status
          })]
        })]
      })
    }

    function Tp(xx) {
      switch (xx) {
        case "self":
          return `${vx}diedSelf`;
        case "void":
          return `${vx}diedVoid`;
        default:
          return "respawnPage:youDied"
      }
    }
    var Cp = gx(2473);
    const Hp = [1, 0, 2],
      Bp = [`${vx}place1`, `${vx}place2`, `${vx}place3`],
      ep = [`${vx}place1Short`, `${vx}place2Short`, `${vx}place3Short`],
      Xp = {
        streak: `${vx}reasonTimeUp_streak`,
        diamonds: `${vx}reasonTimeUp_diamonds`,
        kills: `${vx}reasonTimeUp_kills`
      },
      yp = {
        streak: null,
        diamonds: `${vx}reasonTarget_diamonds`,
        kills: `${vx}reasonTarget_kills`
      };

    function Dp(xx) {
      let {
        store: px
      } = xx;
      const gx = (0, Tx.f)(px, "roundEnd"),
        Zx = (0, Tx.f)(px, "hud").wire,
        Px = (0, Cp.g)("localPlayerAlive"),
        Ux = (0, wx.e)(gx.lobbyAt),
        bx = (0, Ix.r)();
      return "roundEnd" !== gx.wire[0] || !Zx || !Px || Ux <= 0 || bx ? null : (0, Cx.jsx)(Jp, {
        wire: gx.wire,
        hud: Zx,
        lobbyAt: gx.lobbyAt,
        secondsLeft: Ux
      }, gx.lobbyAt)
    }
    const Jp = (0, Zx.memo)((function(xx) {
      let {
        wire: px,
        hud: gx,
        lobbyAt: Px,
        secondsLeft: Ux
      } = xx;
      const {
        t: bx
      } = (0, Nx.D)(), [Fx] = (0, Zx.useState)((() => Math.max(0, Px - performance.now()))), fx = (0, Ix.s)(), [, zx, kx, wx, , lx, cx, dx, hx, nx, , ox, Tx, Hx, Bx, ex, Xx, yx] = px, [, , Dx, Jx, , Qx, Kx, Wx] = gx, tx = "tdm" === Dx, Ox = xx => xx === Kx ? bx(`${vx}teamYours`, {
        team: bx(qx[xx])
      }) : bx(qx[xx]);
      return (0, Cx.jsxs)("div", {
        className: sx()("ShootingResults", "win" === zx ? "Won" : "Lost"),
        style: {
          "--lobbyMs": `${yx}ms`,
          "--lobbyElapsedMs": `${Math.max(0,yx-Fx)}ms`
        },
        children: [(0, Cx.jsx)(Ix.f, {
          children: Qp(bx, px, tx, Wx, fx)
        }), (0, Cx.jsxs)("div", {
          className: "ShootingResultsScore FullyFancyText",
          children: [tx && (0, Cx.jsxs)(Cx.Fragment, {
            children: [(0, Cx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Ox("Red")
            }), (0, Cx.jsx)("b", {
              style: Yx("Red", "tdm"),
              children: dx
            }), (0, Cx.jsx)("span", {
              className: "ShootingResultsDash",
              children: "\u2013"
            }), (0, Cx.jsx)("b", {
              style: Yx("Blue", "tdm"),
              children: hx
            }), (0, Cx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: Ox("Blue")
            })]
          }), !tx && ("win" === zx || "" !== lx) && (0, Cx.jsxs)(Cx.Fragment, {
            children: [(0, Cx.jsx)("span", {
              className: "ShootingResultsTeam",
              children: "win" === zx ? bx(`${vx}youWonWith`) : bx(`${vx}playerWonWith`, {
                name: fx(lx)
              })
            }), (0, Cx.jsx)("b", {
              style: Yx(wx, "ffa"),
              children: nx
            })]
          })]
        }), (0, Cx.jsx)("div", {
          className: "ShootingResultsWhy SmallTextBold",
          children: Kp(bx, cx, tx, Lx(Jx), Qx)
        }), ox.length > 0 && (0, Cx.jsx)("div", {
          className: "ShootingResultsPodium",
          children: Hp.filter((xx => xx < ox.length)).map((xx => (0, Cx.jsx)(Wp, {
            entry: ox[xx],
            place: xx,
            mvp: ox[xx][0] === Tx,
            tdm: tx
          }, xx)))
        }), !Wx && (0, Cx.jsxs)("div", {
          className: "ShootingResultsYou",
          children: [(0, Cx.jsx)(Ix.j, {
            value: String(Hx),
            label: bx(`${vx}kills`)
          }), (0, Cx.jsx)(Ix.j, {
            value: String(Bx),
            label: bx(`${vx}deaths`)
          }), (0, Cx.jsx)(Ix.j, {
            icon: (0, Cx.jsx)(ax.b, {
              name: "crosshairs"
            }),
            value: String(ex),
            label: bx(`${vx}bestStreak`)
          }), (0, Cx.jsx)(Ix.j, {
            icon: (0, Cx.jsx)(ax.b, {
              name: "coins"
            }),
            value: `+${Xx}`,
            label: bx(`${vx}goldEarned`),
            gold: !0
          })]
        }), (0, Cx.jsxs)("div", {
          className: "ShootingResultsNext SmallTextBold",
          children: [(0, Cx.jsx)("span", {
            children: bx(`${vx}backToLobby`, {
              seconds: String(Ux)
            })
          }), (0, Cx.jsx)("span", {
            className: "ShootingResultsBar",
            children: (0, Cx.jsx)("i", {})
          })]
        })]
      })
    }));

    function Qp(xx, px, gx, Zx, Px) {
      const [, Ux, bx, Fx, , fx] = px;
      return Zx && gx ? xx(`${vx}teamWins`, {
        team: nx(Fx) ? xx(qx[Fx]) : Fx
      }) : Zx ? "" === fx ? xx(`${vx}matchOver`) : xx(`${vx}playerWins`, {
        name: Px(fx)
      }) : "win" === Ux ? xx(`${vx}victory`) : gx || 0 === bx ? xx(`${vx}defeat`) : bx <= Bp.length ? xx(Bp[bx - 1]) : xx(`${vx}placeNth`, {
        place: String(bx)
      })
    }

    function Kp(xx, px, gx, Zx, Px) {
      switch (px) {
        case "timeUp":
          return xx(Xp[Zx]);
        case "target": {
          const px = yp[Zx];
          return px && Px > 0 ? xx(px, {
            target: String(Px)
          }) : xx(`${vx}reasonTarget`)
        }
        case "lastTeam":
          return xx(gx ? `${vx}reasonLastTeam` : `${vx}reasonLastPlayer`)
      }
    }

    function Wp(xx) {
      let {
        entry: px,
        place: gx,
        mvp: Zx,
        tdm: Px
      } = xx;
      const {
        t: Ux
      } = (0, Nx.D)(), bx = (0, Ix.s)(), [Fx, fx, zx, kx, wx] = px, lx = (0, Ix.n)();
      return (0, Cx.jsxs)("div", {
        className: sx()("ShootingPodiumCard", `Place${gx+1}`, {
          Mvp: Zx,
          Mine: Fx === lx,
          Team: Px
        }),
        style: Px ? Yx(zx, "tdm") : void 0,
        children: [Zx && (0, Cx.jsx)("span", {
          className: "ShootingPodiumCrown",
          children: (0, Cx.jsx)(ax.b, {
            name: "crown"
          })
        }), (0, Cx.jsx)("div", {
          className: "ShootingPodiumHead",
          children: (0, Cx.jsx)(Ix.c, {
            playerId: Fx
          })
        }), (0, Cx.jsxs)("div", {
          className: "ShootingPodiumPlace SmallTextBold",
          children: [Ux(ep[gx]), Zx && ` \xb7 ${Ux(`${vx}mvp`)}`]
        }), (0, Cx.jsx)("div", {
          className: "ShootingPodiumName SmallTextBold",
          children: bx(fx)
        }), (0, Cx.jsx)("div", {
          className: "ShootingPodiumStats SmallTextBold",
          children: Ux(`${vx}podiumStats`, {
            kills: String(kx),
            score: String(wx)
          })
        })]
      })
    }

    function tp(xx) {
      var px, gx;
      let {
        store: Px,
        variation: Ux
      } = xx;
      const Fx = "lobby" !== (null !== (px = null === (gx = (0, Tx.f)(Px, "hud").wire) || void 0 === gx ? void 0 : gx[1]) && void 0 !== px ? px : "lobby");
      return (0, Yp.b)(Fx), (0, Zx.useEffect)((() => (0, bx.T)((xx => (0, Cx.jsx)(Lp, {
        store: Px,
        variation: Ux,
        state: xx
      })))), [Px, Ux]), (0, Cx.jsx)(Dp, {
        store: Px
      })
    }

    function Op(xx) {
      return (0, Cx.jsxs)(Cx.Fragment, {
        children: [(0, Cx.jsx)(vp, {
          ...xx
        }), (0, Cx.jsx)(tp, {
          ...xx
        }), (0, Cx.jsx)(tx, {
          ...xx
        })]
      })
    }
    const Vp = "CubeWarfareUi",
      Mp = "CubeWarfareFfa",
      Gp = function(xx, px, gx, Ux) {
        let {
          localPlayerId: kx
        } = Ux;
        const sx = new Jx,
          ax = "tdm" === gx ? "tdm" : "ffa";
        let wx = null,
          Nx = null,
          lx = null;
        return {
          onCreate: xx => {
            document.body.classList.add(Vp), document.body.classList.toggle(Mp, "ffa" === ax), Nx = new fx.c(xx, kx), lx = (0, zx.e)(xx), wx = (0, bx.W)((0, Zx.createElement)(Zx.Fragment, null, (0, Zx.createElement)(Fx.d, {
              controller: Nx
            }), (0, Zx.createElement)(Op, {
              store: sx,
              votes: lx,
              variation: ax
            })), {
              content: (0, Zx.createElement)(ex, {
                store: sx,
                variation: ax
              })
            })
          },
          onClose: () => {
            var xx, px, gx;
            document.body.classList.remove(Vp, Mp), null === (xx = wx) || void 0 === xx || xx(), wx = null, null === (px = Nx) || void 0 === px || px.dispose(), Nx = null, null === (gx = lx) || void 0 === gx || gx.dispose(), lx = null
          },
          onAfterRender: (xx, px) => {
            var gx;
            null === (gx = Nx) || void 0 === gx || gx.frame(px.cameraHeading)
          },
          onReceivedMessageFromServer: (xx, px) => {
            if (sx.Ls(xx, px), xx === Px) {
              var gx;
              const xx = sx.get("lobby").wire;
              null === (gx = lx) || void 0 === gx || gx.onCards("lobby" === xx[0] ? xx[9] : [])
            }
          }
        }
      }
  },
  43065: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(40193),
      bx = gx(1526);

    function Fx(xx) {
      let {
        place: px,
        hidden: gx = !1,
        children: Zx
      } = xx;
      return "OverHotbar" !== px ? (0, bx.jsx)("div", {
        className: Px()("ClientGameCentreSlot", px, {
          Hidden: gx
        }),
        children: Zx
      }) : (0, bx.jsx)(Ux.g, {
        children: (0, bx.jsx)("div", {
          className: "ClientGameOverHotbar",
          children: (0, bx.jsx)("div", {
            className: "ClientGameCentreSlot OverHotbar",
            children: Zx
          })
        })
      })
    }
  },
  43285: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(74),
      Px = gx(1526);
    const Ux = (0, Zx.memo)((function(xx) {
      let {
        controller: px
      } = xx;
      return (0, Px.jsxs)("div", {
        className: "DamageFeedback",
        ref: px.bindElement,
        children: [(0, Px.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Px.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Px.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43283: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx
    });
    var Zx = gx(3886),
      Px = gx(32);
    const Ux = "DamageFeedbackArcsShown",
      bx = .45,
      Fx = .2;
    class fx {
      constructor(xx, px) {
        let {
          arcs: gx = !0,
          edgeGlow: Zx = !0,
          lowHealthShade: Ux = !0,
          enabled: bx = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = xx, this.localPlayerId = px, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.mx = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = xx => {
          var px, gx;
          this.clearHits(), this.root = xx, this.lowLayer = null !== (px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackLow")) && void 0 !== px ? px : null, this.arcLayer = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackArcs")) && void 0 !== gx ? gx : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: gx,
          edgeGlow: Zx,
          lowHealthShade: Ux
        }, this.enabled = bx, this.token = Px.m.subscribe("damagedByOtherPlayer", (xx => {
          let {
            direction: px,
            ux: gx
          } = xx;
          this.onHurt(px, gx)
        })), this.syncHealth(), this.showCustomDamage()
      }
      pT(xx) {
        xx !== this.enabled && (this.enabled = xx, this.showCustomDamage(), xx || this.clearHits(), this.showRoot())
      }
      frame(xx) {
        this.syncHealth(), this.cameraHeading = xx;
        for (const px of this.arcs) this.drawArcAngle(px)
      }
      dispose() {
        Px.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Ux)
      }
      showCustomDamage() {
        document.body.classList.toggle(Ux, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var xx;
        const px = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          gx = null !== (xx = null === px || void 0 === px ? void 0 : px.watchingId) && void 0 !== xx ? xx : null;
        gx !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = gx);
        const Px = (0, Zx.h)(px, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Ux = (0, Zx.h)(px, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          bx = (0, Zx.h)(px, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Px, this.readHealth) && Object.is(Ux, this.readShield) && Object.is(bx, this.readMaxHealth)) return;
        if (this.readHealth = Px, this.readShield = Ux, this.readMaxHealth = bx, null === Px || void 0 === Px || !bx) return this.lastHealthPool = null, this.maxHealth = null, this.mx = 1, this.dead = !1, void this.drawLow();
        const Fx = Px + (null !== Ux && void 0 !== Ux ? Ux : 0);
        if (null !== this.lastHealthPool && Fx < this.lastHealthPool) {
          const xx = performance.now(),
            px = (this.lastHealthPool - Fx) / bx;
          this.lastDrop = xx - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + px,
            at: this.lastDrop.at
          } : {
            frac: px,
            at: xx
          }
        }
        this.dead = Px <= 0, this.dead && this.clearHits(), this.lastHealthPool = Fx, this.maxHealth = bx, this.mx = Px > 0 ? Px / bx : 1, this.drawLow()
      }
      onHurt(xx, px) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const gx = Math.min(1, this.takeDamageFrac(px) / .3);
        null !== xx && this.parts.arcs && this.showArc(xx, gx), this.parts.edgeGlow && this.flashEdge(null === xx ? null : xx - this.cameraHeading, .4 + .6 * gx)
      }
      takeDamageFrac(xx) {
        if (void 0 !== xx && this.maxHealth) return xx / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: px
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, px
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const xx = kx((bx - this.mx) / .25),
          px = kx((Fx - this.mx) / .15000000000000002),
          gx = this.mx < bx;
        this.lowLayer.classList.toggle("Active", gx), this.lowLayer.classList.toggle("Critical", this.mx < Fx), this.lowLayer.style.opacity = String(gx ? .55 + .3 * xx + .15 * px : 0)
      }
      showArc(xx, px) {
        var gx, Zx;
        if (!this.arcLayer) return;
        let Px = this.arcs.find((px => zx(px.direction, xx) < .6));
        if (!Px) {
          const px = document.createElement("div");
          px.className = "DamageFeedbackArc", px.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(px), Px = {
            element: px,
            direction: xx,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Px)
        }
        Px.direction = xx, this.drawArcAngle(Px);
        const Ux = Px.fade ? Number(getComputedStyle(Px.element).opacity) : 0;
        null === (gx = Px.fade) || void 0 === gx || gx.cancel(), null === (Zx = Px.pop) || void 0 === Zx || Zx.cancel(), Px.element.style.opacity = "1";
        const bx = Px.element.animate([{
          opacity: Ux
        }, {
          opacity: 1
        }], 144);
        Px.fade = bx, Px.pop = Px.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * px
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Fx = Px;
        bx.onfinish = () => {
          if (Fx.fade !== bx) return;
          const xx = Fx.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          xx.startTime = bx.startTime, Fx.fade = xx, xx.onfinish = () => {
            Fx.fade === xx && (Fx.element.remove(), sx(this.arcs, Fx))
          }
        }
      }
      drawArcAngle(xx) {
        const px = xx.direction - this.cameraHeading;
        (null === xx.drawnAngle || Math.abs(px - xx.drawnAngle) > .005) && (xx.drawnAngle = px, xx.element.style.rotate = `${px}rad`)
      }
      flashEdge(xx, px) {
        var gx, Zx, Px;
        if (!this.root) return;
        let Ux = this.flashes.find((px => null === px.angle || null === xx ? px.angle === xx : zx(px.angle, xx) < .5));
        if (!Ux) {
          const px = document.createElement("div");
          px.className = "DamageFeedbackFlash";
          const gx = px.appendChild(document.createElement("div"));
          gx.className = "DamageFeedbackFlashGlow", this.root.insertBefore(px, this.arcLayer), Ux = {
            element: px,
            glow: gx,
            angle: xx,
            level: 0,
            animation: null
          }, this.flashes.push(Ux)
        }
        const bx = null === (gx = Ux.animation) || void 0 === gx || null === (Zx = gx.effect) || void 0 === Zx ? void 0 : Zx.getComputedTiming().progress,
          Fx = null === bx || void 0 === bx ? 0 : Ux.level * (1 - bx);
        Ux.level = Math.min(1, Math.max(px, Fx + .6 * px)), Ux.angle = xx;
        const {
          x: fx,
          y: kx,
          rx: ax,
          ry: wx
        } = function(xx, px) {
          const gx = window.innerWidth,
            Zx = window.innerHeight;
          if (null === xx) return {
            x: gx / 2,
            y: Zx / 2,
            rx: 0,
            ry: 0
          };
          const Px = Math.sin(xx),
            Ux = -Math.cos(xx),
            bx = gx / 2 / Math.max(1e-6, Math.abs(Px)),
            Fx = Zx / 2 / Math.max(1e-6, Math.abs(Ux)),
            fx = Math.min(bx, Fx),
            zx = Math.round(gx / 2 + Px * fx),
            kx = Math.round(Zx / 2 + Ux * fx),
            sx = Zx / 100 * (.85 + .25 * px),
            ax = bx <= Fx,
            wx = Math.round((ax ? 30 : 74) * sx),
            Nx = Math.round((ax ? 58 : 26) * sx);
          return {
            x: zx,
            y: kx,
            rx: wx,
            ry: Nx
          }
        }(xx, Ux.level), {
          style: Nx
        } = Ux.glow;
        Ux.glow.classList.toggle("Everywhere", null === xx), Nx.setProperty("--glowX", `${fx}px`), Nx.setProperty("--glowY", `${kx}px`), Nx.setProperty("--glowRx", `${ax}px`), Nx.setProperty("--glowRy", `${wx}px`), Ux.element.style.transformOrigin = `${fx}px ${kx}px`, null === (Px = Ux.animation) || void 0 === Px || Px.cancel();
        const lx = Ux.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ux.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ux.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ux.level
        });
        Ux.animation = lx;
        const Ix = Ux;
        lx.onfinish = () => {
          Ix.animation === lx && (Ix.element.remove(), sx(this.flashes, Ix))
        }
      }
      clearHits() {
        for (const Zx of this.arcs) {
          var xx, px;
          null === (xx = Zx.fade) || void 0 === xx || xx.cancel(), Zx.fade = null, null === (px = Zx.pop) || void 0 === px || px.cancel(), Zx.element.remove()
        }
        this.arcs.length = 0;
        for (const Zx of this.flashes) {
          var gx;
          null === (gx = Zx.animation) || void 0 === gx || gx.cancel(), Zx.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function zx(xx, px) {
      return Math.abs(Math.atan2(Math.sin(xx - px), Math.cos(xx - px)))
    }

    function kx(xx) {
      return Math.max(0, Math.min(1, xx))
    }

    function sx(xx, px) {
      const gx = xx.indexOf(px); - 1 !== gx && xx.splice(gx, 1)
    }
  },
  43042: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx
    });
    var Zx = gx(2473),
      Px = gx(43023),
      Ux = gx(1526);

    function bx(xx) {
      let {
        status: px,
        cards: gx
      } = xx;
      const bx = (0, Zx.g)("localPlayerAlive");
      return (0, Px.r)() ? null : (0, Ux.jsxs)(Ux.Fragment, {
        children: [px, bx && gx]
      })
    }
  },
  43048: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      f: () => cx,
      j: () => wx,
      k: () => Ix
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1693),
      Fx = gx(37116),
      fx = gx(40219),
      zx = gx(24),
      kx = gx(1429),
      sx = gx(1526);
    const ax = 10;

    function wx(xx) {
      let {
        waiting: px,
        startsAt: gx,
        children: Px
      } = xx;
      const [Ux, bx] = (0, Zx.useState)(null), [fx, zx] = (0, Zx.useState)(null), {
        top: kx
      } = (0, Fx.q)(Ux, fx);
      return (0, sx.jsx)("div", {
        ref: zx,
        className: "LobbyStatusContainer",
        style: null === kx ? void 0 : {
          top: kx
        },
        children: (0, sx.jsxs)("div", {
          ref: bx,
          className: "LobbyStatus",
          children: [(0, sx.jsx)(Nx, {
            waiting: px,
            startsAt: gx
          }), void 0 !== Px && (0, sx.jsx)("div", {
            className: "LobbyStatusRow",
            children: Px
          })]
        })
      })
    }

    function Nx(xx) {
      let {
        waiting: px,
        startsAt: gx
      } = xx;
      const {
        t: Zx
      } = (0, kx.D)(), Px = (0, fx.e)(px ? 0 : gx);
      return (0, sx.jsxs)("div", {
        className: "LobbyCountdown",
        children: [px && (0, sx.jsx)("span", {
          className: "LobbyCountdownLabel",
          children: Zx("clientGameLobby:waiting")
        }), !px && (0, sx.jsxs)(sx.Fragment, {
          children: [(0, sx.jsx)("span", {
            className: "LobbyCountdownLabel",
            children: Zx("clientGameLobby:startingIn")
          }), (0, sx.jsx)("span", {
            className: Ux()("LobbyCountdownTime", {
              Soon: Px < ax
            }),
            children: (0, fx.c)(Px)
          })]
        })]
      })
    }

    function lx(xx) {
      let {
        count: px,
        cap: gx,
        mine: Zx,
        style: Px,
        label: bx,
        className: Fx,
        title: fx
      } = xx;
      const {
        t: zx
      } = (0, kx.D)();
      return (0, sx.jsxs)("span", {
        className: Ux()("LobbyPad", Fx, {
          Mine: Zx,
          Full: px >= gx
        }),
        style: Px,
        title: fx,
        children: [bx, (0, sx.jsx)("span", {
          className: "LobbyPadCount",
          children: zx("clientGameLobby:teamCount", {
            count: px,
            cap: gx
          })
        })]
      })
    }

    function Ix(xx) {
      let {
        onPad: px
      } = xx;
      const {
        t: gx
      } = (0, kx.D)(), {
        isTouchScreen: Zx
      } = (0, zx.p)(["isTouchScreen"]);
      return (0, sx.jsx)("span", {
        className: "LobbyTeamHint",
        children: gx(Zx ? "clientGameLobby:teamHintTouch" : px ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
      })
    }

    function cx(xx) {
      let {
        count: px,
        max: gx
      } = xx;
      const {
        t: Zx
      } = (0, kx.D)();
      return (0, sx.jsxs)("span", {
        className: "LobbyPlayers",
        children: [(0, sx.jsx)(bx.b, {
          name: "user-group"
        }), Zx("clientGameLobby:players", {
          count: px,
          max: gx
        })]
      })
    }
  },
  43002: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      e: () => fx
    });
    var Zx = gx(43010),
      Px = gx(42135),
      Ux = gx(32);
    const bx = "clientGame:mapVote";
    class Fx {
      constructor(xx, px) {
        this.Ak = xx, this.api = px, this.view = {
          hidden: !1,
          pending: null
        }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = xx => {
          this.unsent = !0, this.set({
            hidden: !0,
            pending: xx
          }), this.flush()
        }, this.addMap = (xx, px) => {
          this.api.sendMessageToServer(Zx.d, {
            lobbyMapKey: xx,
            shownPrice: px
          })
        }, this.showAddMap = xx => {
          this.api.sendMessageToServer(Zx.h, {
            shown: xx
          })
        }, this.setHidden = xx => {
          this.set({
            ...this.view,
            hidden: xx
          })
        }
      }
      getView() {
        return this.view
      }
      onCards(xx) {
        const px = xx.map((xx => xx[0])).join("\n");
        if (px !== this.cardsKey) return this.cardsKey = px, this.unsent = !1, void this.set({
          hidden: !1,
          pending: null
        });
        const gx = this.view.pending;
        if (null === gx) return;
        const Zx = xx.find((xx => xx[0] === gx));
        (!Zx || Zx[6] && !this.unsent) && (this.unsent = !1, this.set({
          ...this.view,
          pending: null
        }))
      }
      dispose() {
        this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
      }
      flush() {
        const xx = this.view.pending;
        this.unsent && null !== xx && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(Zx.i, {
          lobbyMapKey: xx
        }), this.spacingTimer = setTimeout((() => {
          this.spacingTimer = null, this.flush()
        }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
          this.pendingTimer = null, this.unsent || this.view.pending !== xx || this.set({
            ...this.view,
            pending: null
          })
        }), Px.b))
      }
      clearPendingTimer() {
        null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      set(xx) {
        this.view = xx, this.Ak(xx)
      }
    }

    function fx(xx) {
      return new Fx((xx => {
        Ux.m.Ak(bx, xx, !0)
      }), xx)
    }
  },
  43052: (xx, px, gx) => {
    gx.d(px, {
      e: () => zp
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(43010),
      Fx = gx(40193),
      fx = gx(1693),
      zx = gx(36943),
      kx = gx(2500),
      sx = gx(2489),
      ax = gx(6936),
      wx = gx(3831),
      Nx = gx(2363),
      lx = gx(6105),
      Ix = gx(4667),
      cx = gx(1764),
      vx = gx(1540),
      dx = gx(1547),
      Yx = gx(24),
      qx = gx(2473),
      hx = gx(1429),
      nx = gx(1809),
      ox = gx(43002),
      Lx = gx(1005),
      Tx = gx(142);
    const Cx = {
      [bx.c]: {
        price: 150,
        games: ["bedwars", "shooting"],
        liveFlag: Lx.s
      }
    };
    new RegExp("^[A-Za-z0-9_-]{1,64}$");

    function Hx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cx;
      return null !== (px = (0, Tx.d)(gx, xx)) && void 0 !== px ? px : null
    }
    var Bx = gx(42135),
      ex = gx(4251);
    var Xx = gx(3840),
      yx = gx(2406),
      Dx = gx(1596),
      Jx = gx(1495),
      Qx = gx(1526);
    const Kx = 1e4,
      Wx = 6e4;
    let tx = null;

    function Ox(xx, px, gx, Px) {
      const {
        t: Ux
      } = (0, hx.D)(), [Fx, fx] = (0, Zx.useState)(!1), [zx, kx] = (0, Zx.useState)(!1), sx = Px && "open" === (null === xx || void 0 === xx ? void 0 : xx[0]) ? xx[1] : null, ax = Px && "pending" === (null === xx || void 0 === xx ? void 0 : xx[0]);
      (0, Zx.useEffect)((() => {
        if (!Px) return;
        px.showAddMap(!0);
        const xx = setInterval((() => {
          px.showAddMap(!0)
        }), Kx);
        return () => {
          clearInterval(xx), px.showAddMap(!1)
        }
      }), [Px, px]), (0, Zx.useEffect)((() => {
        if (!zx) return;
        const xx = setTimeout((() => {
          kx(!1)
        }), Bx.b);
        return () => {
          clearTimeout(xx)
        }
      }), [zx, xx]);
      const wx = ax || void 0 !== xx && null !== xx && "open" !== xx[0];
      (0, Zx.useEffect)((() => {
        wx && zx && kx(!1)
      }), [wx, zx]), (0, Zx.useEffect)((() => {
        null === sx && fx(!1)
      }), [sx]);
      return {
        maps: sx,
        adding: ax || zx,
        pickerOpen: Fx && null !== sx,
        setPickerOpen: fx,
        buy: xx => {
          const [Zx, Px, Fx] = xx;
          (async function(xx, px, gx) {
            const Zx = Hx(xx);
            return null === Zx ? null : await (0, ex.k)(px, gx, Zx.price, `inGameItem:${xx}`) ? Zx.price : null
          })(bx.c, Ux("mapPick:confirmTitle", {
            map: Px
          }), (0, Qx.jsx)(Vx, {
            name: Px,
            src: `/textures/games/${gx}/${Fx}`
          })).then((xx => {
            null !== xx && (fx(!1), kx(!0), px.addMap(Zx, xx))
          }))
        }
      }
    }

    function Vx(xx) {
      let {
        name: px,
        src: gx
      } = xx;
      const {
        t: Zx
      } = (0, hx.D)();
      return (0, Qx.jsxs)("div", {
        className: "MapAddConfirmCard",
        children: [(0, Qx.jsx)("img", {
          alt: "",
          src: gx
        }), (0, Qx.jsx)("div", {
          className: "MapAddConfirmName",
          children: px
        }), (0, Qx.jsx)("div", {
          className: "MapAddConfirmText",
          children: Zx("mapPick:confirmText")
        })]
      })
    }

    function Mx(xx) {
      let {
        price: px
      } = xx;
      return (0, Qx.jsxs)("span", {
        className: "MapAddPrice",
        children: [(0, Qx.jsx)(Xx.g, {}), px]
      })
    }

    function Gx(xx) {
      let {
        adding: px,
        price: gx,
        onOpen: Zx
      } = xx;
      const {
        t: Px
      } = (0, hx.D)();
      return (0, Qx.jsxs)("button", {
        type: "button",
        className: "MapAddHeaderButton",
        disabled: px,
        ...(0, nx.g)(Zx, "pointerup"),
        children: [(0, Qx.jsx)(fx.b, {
          name: "plus"
        }), Px(px ? "mapPick:adding" : "mapPick:addMapShort"), !px && (0, Qx.jsx)(Mx, {
          price: gx
        })]
      })
    }

    function Sx(xx) {
      let {
        maps: px,
        imageDir: gx,
        onPick: Zx,
        onBack: Px
      } = xx;
      const {
        t: Ux
      } = (0, hx.D)();
      return (0, Qx.jsxs)("div", {
        className: "MapAddPicker",
        children: [(0, Qx.jsxs)("div", {
          className: "MapVoteHeader MapAddPickerHeader",
          children: [(0, Qx.jsx)("span", {
            className: "MapVoteTitle",
            children: Ux("mapPick:pickTitle")
          }), (0, Qx.jsxs)("button", {
            type: "button",
            className: "MapVoteHide",
            ...(0, nx.g)(Px, "pointerup"),
            children: [(0, Qx.jsx)(fx.b, {
              name: "arrow-left"
            }), Ux("mapPick:back")]
          })]
        }), (0, Qx.jsx)("div", {
          className: "MapAddPickerMaps",
          children: px.map((xx => {
            const [px, Px, Ux] = xx;
            return (0, Qx.jsx)(ux, {
              name: Px,
              src: `/textures/games/${gx}/${Ux}`,
              onPick: () => {
                Zx(xx)
              }
            }, px)
          }))
        })]
      })
    }

    function ux(xx) {
      let {
        name: px,
        src: gx,
        onPick: Px
      } = xx;
      const [Ux, bx] = (0, Zx.useState)(!1);
      return (0, Qx.jsxs)("button", {
        type: "button",
        className: "MapAddPickerMap",
        ...(0, nx.g)(Px, "pointerup"),
        children: [(0, Qx.jsx)("span", {
          className: "MapAddPickerMapImage",
          children: !Ux && (0, Qx.jsx)("img", {
            alt: "",
            src: gx,
            onError: () => {
              bx(!0)
            }
          })
        }), (0, Qx.jsx)("span", {
          className: "MapAddPickerMapName",
          children: px
        })]
      })
    }

    function ix(xx) {
      var px;
      let {
        addedBy: gx
      } = xx;
      const {
        t: Zx
      } = (0, hx.D)(), Px = null === (px = (0, qx.g)("players").byId[gx]) || void 0 === px ? void 0 : px.name, Ux = Px ? Zx("mapPick:addedBy", {
        player: (0, Jx.e)(Px, yx.gameBridge.latest("hiddenPlayerNames"))
      }) : Zx("mapPick:addedTag");
      return (0, Qx.jsxs)("span", {
        className: "MapVoteCardAdded",
        children: [(0, Qx.jsx)(fx.b, {
          name: "plus"
        }), (0, Qx.jsx)("span", {
          className: "MapVoteCardAddedText",
          children: Ux
        })]
      })
    }
    var rx = gx(3995),
      mx = gx(2563),
      Ex = gx(5451),
      jx = gx(1363),
      Rx = gx(32);
    const Ax = 4,
      xp = 1e3,
      pp = [".LobbyStatus"],
      gp = [...pp, ".ChatIconWrapper", ".ChatInputWrapper"],
      Zp = [...gp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Pp = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
      Up = [...Pp, ".HotBarContainer.Touch .TouchInventoryKey"];
    const bp = "mapVoteStrip",
      Fp = 8;

    function fp() {
      const xx = (0, vx.n)();
      return 1 === xx.length && xx[0] === bp && ((0, vx.q)(bp), !0)
    }

    function zp(xx) {
      var px, gx, Px, ax, wx;
      let {
        maps: vx,
        myVoteWeight: qx,
        votes: Tx,
        imageDir: Cx,
        mutationLabel: Bx,
        className: ex,
        mapAdd: Xx
      } = xx;
      const {
        t: yx
      } = (0, hx.D)(), Jx = qx > 1, Kx = (0, kx.g)(), Vx = !Jx && Kx, [Mx, ux] = (0, Zx.useState)(null), ix = (0, cx.h)(ox.d, Tx.getView()), {
        isTouchScreen: Fp,
        openInGameMenuName: zp,
        openEverythingMenuName: sp,
        loadingOverlayVisible: ap
      } = (0, Yx.p)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), wp = function(xx, px) {
        const [gx, Px] = (0, Zx.useState)(null);
        return (0, Zx.useLayoutEffect)((() => {
          if (!xx) return;
          const gx = () => {
            const gx = xx.getBoundingClientRect(),
              Zx = xx => [...document.querySelectorAll(xx.join(","))].flatMap((xx => {
                const px = xx.getBoundingClientRect(),
                  Zx = (px.left + px.right) / 2,
                  Px = (0, mx.b)(xx) && !xx.closest(".HudPreviewStage");
                return px.width > 0 && px.height > 0 && Zx > gx.left && Zx < gx.right && Px ? [px] : []
              })),
              Ux = px && matchMedia("(orientation: portrait)").matches,
              bx = px && ((0, jx.l)(window.innerWidth, window.innerHeight) || matchMedia(jx.e).matches);
            let Fx = Ux ? gp : pp;
            bx && (Fx = Zp);
            let fx = 0;
            for (const xx of Zx(Fx)) fx = Math.max(fx, xx.bottom);
            let zx = Ux && !bx ? window.innerHeight / 2 : window.innerHeight;
            for (const xx of Zx(bx ? Pp : Up)) zx = Math.min(zx, xx.top);
            const kx = {
              top: fx + Ax,
              bottom: Math.max(fx + Ax, zx - Ax)
            };
            Px((xx => (null === xx || void 0 === xx ? void 0 : xx.top) === kx.top && xx.bottom === kx.bottom ? xx : kx))
          };
          let Zx = 0;
          const Ux = () => {
            cancelAnimationFrame(Zx), Zx = requestAnimationFrame(gx)
          };
          gx();
          const bx = setInterval(gx, xp);
          window.addEventListener("resize", Ux);
          const Fx = [(0, Rx.n)(rx.h, Ux), (0, Rx.n)(Ex.e, Ux)];
          return () => {
            clearInterval(bx), cancelAnimationFrame(Zx), window.removeEventListener("resize", Ux);
            for (const xx of Fx) xx()
          }
        }), [xx, px]), gx
      }(Mx, Fp), Np = function() {
        const xx = !1,
          [px, gx] = (0, Zx.useState)(!0 === tx);
        return (0, Zx.useEffect)((() => {
          let xx = !0;
          return (0, Dx.j)(Lx.s, {
            maxAgeMs: Wx
          }).catch((() => null)).then((px => {
            tx = null !== px && void 0 !== px ? px : tx, xx && gx(!0 === tx)
          })), () => {
            xx = !1
          }
        }), [xx]), px
      }(), lp = Ox(Xx, Tx, Cx, Np), Ip = function() {
        var xx, px;
        return null !== (xx = null === (px = Hx(bx.c)) || void 0 === px ? void 0 : px.price) && void 0 !== xx ? xx : null
      }(), cp = Np && null !== Ip && (null !== lp.maps || lp.adding), vp = null !== zp || null !== sp, dp = (0, Ix.c)(), Yp = !Fp && !ix.hidden && !vp && !dp;
      (0, lx.b)(!0, Yp, bp, !0);
      const qp = Yp && !ap;
      (0, Zx.useEffect)((() => {
        if (!qp) return;
        const xx = xx => {
          var px;
          xx.isTrusted && "mouse" === xx.pointerType && xx.target === (null === (px = (0, dx.Q)().gameRender()) || void 0 === px ? void 0 : px.canvas) && fp() && Tx.setHidden(!0)
        };
        return window.addEventListener("pointerdown", xx, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", xx, {
            capture: !0
          })
        }
      }), [qp, Tx]);
      const hp = Vx && !ap;
      (0, Zx.useEffect)((() => {
        hp && (0, sx.e)()
      }), [hp]);
      const np = null !== (px = null !== (gx = ix.pending) && void 0 !== gx ? gx : null === (Px = vx.find((xx => xx[6]))) || void 0 === Px ? void 0 : Px[0]) && void 0 !== px ? px : null,
        op = null !== (ax = null === (wx = vx.find((xx => xx[0] === np))) || void 0 === wx ? void 0 : wx[1]) && void 0 !== ax ? ax : null;
      return ap ? null : ix.hidden ? (0, Qx.jsx)(Fx.g, {
        children: (0, Qx.jsxs)("button", {
          type: "button",
          className: "MapVoteChip",
          "data-over-keys": "",
          ...(0, nx.g)((() => {
            Tx.setHidden(!1)
          }), "pointerup"),
          children: [(0, Qx.jsx)("span", {
            className: "MapVoteChipLabel",
            children: yx("clientGameLobby:mapVote")
          }), (0, Qx.jsx)("span", {
            className: "MapVoteChipVote",
            children: null !== op && void 0 !== op ? op : yx("clientGameLobby:notVoted")
          }), !Fp && (0, Qx.jsxs)("span", {
            className: "MapVoteChipShop",
            children: [yx("clientGameLobby:voteInShop"), (0, Qx.jsx)(Nx.c, {
              noaAction: "OpenShop",
              padHidesKey: !0
            })]
          }), (0, Qx.jsx)(fx.b, {
            name: "angle-up"
          })]
        })
      }) : (0, Qx.jsx)("div", {
        className: Ux()("MapVoteOverlay", {
          Touch: Fp
        }),
        style: null === wp ? void 0 : {
          top: wp.top,
          height: wp.bottom - wp.top
        },
        children: (0, Qx.jsxs)("div", {
          ref: ux,
          className: Ux()("MapVoteStrip", ex, {
            Touch: Fp
          }),
          children: [(0, Qx.jsxs)("div", {
            className: "MapVoteHeader",
            children: [(0, Qx.jsx)("span", {
              className: "MapVoteTitle",
              children: yx("clientGameLobby:voteTitle")
            }), (0, Qx.jsx)("span", {
              className: "MapVoteHint",
              children: yx("clientGameLobby:voteHint")
            }), Vx && (0, Qx.jsx)(zx.e, {
              title: yx("hyperMapVote:popupTitle"),
              compact: !0,
              analyticsClick: {
                id: "map_vote.get_hyper",
                value: "strip"
              },
              touchPressOn: "pointerup",
              onClick: () => {
                (0, sx.c)()
              }
            }), cp && (0, Qx.jsx)(Gx, {
              adding: lp.adding,
              price: Ip,
              onOpen: () => {
                lp.adding || lp.setPickerOpen(!0)
              }
            }), (0, Qx.jsxs)("button", {
              type: "button",
              className: "MapVoteHide",
              ...(0, nx.g)((() => {
                Tx.setHidden(!0)
              }), "pointerup"),
              children: [yx("clientGameLobby:hide"), (0, Qx.jsx)(fx.b, {
                name: "angle-down"
              })]
            })]
          }), Jx && (0, Qx.jsx)("div", {
            className: "MapVoteHyperLine",
            children: yx("hyperMapVote:yourVoteCounts")
          }), lp.pickerOpen && null !== lp.maps && (0, Qx.jsx)(Sx, {
            maps: lp.maps,
            imageDir: Cx,
            onPick: lp.buy,
            onBack: () => {
              lp.setPickerOpen(!1)
            }
          }), (0, Qx.jsx)("div", {
            className: "MapVoteCards",
            hidden: lp.pickerOpen,
            style: {
              "--map-cards": vx.length
            },
            children: vx.map(((xx, px) => (0, Qx.jsx)(kp, {
              map: xx,
              chance: (0, bx.k)(vx, px),
              mine: np === xx[0],
              onVote: xx => {
                Tx.vote(xx), fp()
              },
              showHeads: !Fp,
              imageDir: Cx,
              mutationLabel: Bx(xx[3]),
              addShown: Np
            }, xx[0])))
          })]
        })
      })
    }

    function kp(xx) {
      let {
        map: px,
        chance: gx,
        mine: Px,
        onVote: bx,
        showHeads: Fx,
        imageDir: zx,
        mutationLabel: kx,
        addShown: sx
      } = xx;
      const {
        t: wx
      } = (0, hx.D)(), [Nx, lx, Ix, , cx, , , vx, dx, Yx] = px, [qx, ox] = (0, Zx.useState)(!1);
      return (0, Qx.jsxs)("button", {
        type: "button",
        className: Ux()("MapVoteCard", {
          Mine: Px
        }),
        "aria-pressed": Px,
        ...(0, nx.g)((() => {
          Px || bx(Nx)
        }), "pointerup"),
        children: [(0, Qx.jsxs)("div", {
          className: "MapVoteCardImage",
          children: [null !== dx && (0, Qx.jsx)(ax.e, {
            game: {
              schematicId: dx
            }
          }), null === dx && !qx && (0, Qx.jsx)("img", {
            alt: "",
            src: `/textures/games/${zx}/${Ix}`,
            onError: () => {
              ox(!0)
            }
          }), cx && (0, Qx.jsx)("span", {
            className: "MapVoteCardNew",
            children: wx("clientGameLobby:new")
          }), Yx && sx && (0, Qx.jsx)(ix, {
            addedBy: Yx
          }), null !== kx && (0, Qx.jsx)("span", {
            className: "MapVoteCardMutation",
            children: kx
          }), !Px && (0, Qx.jsx)("span", {
            className: "MapVoteCardVoteLabel",
            children: wx("clientGameLobby:vote")
          }), Px && (0, Qx.jsx)("span", {
            className: "MapVoteCardCheck",
            children: (0, Qx.jsx)(fx.b, {
              name: "check"
            })
          })]
        }), (0, Qx.jsxs)("div", {
          className: "MapVoteCardInfo",
          children: [(0, Qx.jsx)("span", {
            className: "MapVoteCardName",
            children: lx
          }), (0, Qx.jsxs)("span", {
            className: "MapVoteCardVotes",
            children: [vx.length, (0, Qx.jsx)(fx.b, {
              name: "user"
            })]
          })]
        }), (0, Qx.jsx)("div", {
          className: "MapVoteCardBar",
          children: (0, Qx.jsx)("i", {
            style: {
              width: `${gx}%`
            }
          })
        }), (0, Qx.jsxs)("div", {
          className: "MapVoteCardFooter",
          children: [Fx && (0, Qx.jsx)(sp, {
            voters: vx
          }), (0, Qx.jsx)("span", {
            className: "MapVoteCardChance",
            children: wx("clientGameLobby:chance", {
              percent: gx
            })
          })]
        })]
      })
    }

    function sp(xx) {
      let {
        voters: px
      } = xx;
      const gx = (0, qx.g)("players");
      return (0, Qx.jsx)("span", {
        className: "MapVoteCardHeads",
        children: px.slice(0, Fp).map((xx => {
          var px;
          const Zx = null === (px = gx.byId[xx]) || void 0 === px ? void 0 : px.cosmetics;
          return Zx && (0, Qx.jsx)(wx.c, {
            cosmetics: Zx
          }, xx)
        }))
      })
    }
  },
  43014: (xx, px, gx) => {
    gx.d(px, {
      g: () => ax,
      b: () => Nx,
      f: () => wx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1770),
      Fx = gx(6090),
      fx = gx(6938),
      zx = gx(3903),
      kx = gx(43023),
      sx = gx(1526);

    function ax(xx) {
      let {
        titleId: px,
        title: gx,
        meta: Zx,
        leading: fx,
        className: kx,
        children: ax,
        footer: wx
      } = xx;
      return (0, sx.jsx)(Fx.b, {
        close: zx.t,
        togglePointerLock: !1,
        className: "MatchBoardOverlay",
        children: (0, sx.jsxs)("section", {
          className: Px()("MatchBoard", kx),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": px,
          children: [(0, sx.jsxs)("header", {
            className: "MatchBoardHeader",
            children: [fx, (0, sx.jsxs)("h2", {
              id: px,
              className: "SmallTextBold",
              children: [(0, sx.jsx)(Ux.b, {
                name: "list"
              }), gx]
            }), (0, sx.jsx)("div", {
              className: "MatchBoardMeta SmallTextBold",
              children: Zx
            }), (0, sx.jsx)(bx.m, {
              className: "MatchBoardClose",
              onClick: zx.t
            })]
          }), (0, sx.jsx)("div", {
            className: "MatchBoardColumns",
            children: ax
          }), wx && (0, sx.jsx)("footer", {
            className: "MatchBoardFooter SmallTextBold",
            children: wx
          })]
        })
      })
    }

    function wx(xx) {
      let {
        columns: px,
        teamStyle: gx,
        rows: Zx,
        getRowKey: Ux,
        renderRow: bx,
        className: Fx
      } = xx;
      return (0, sx.jsx)("div", {
        className: Px()("MatchBoardColumn", Fx),
        style: gx,
        children: (0, sx.jsx)(fx.c, {
          className: Px()("MatchBoardTable", {
            Team: void 0 !== gx
          }),
          columns: px,
          rows: Zx,
          getRowKey: Ux,
          renderRow: bx
        })
      })
    }

    function Nx(xx) {
      let {
        playerId: px,
        name: gx,
        mine: Zx,
        dead: Ux,
        values: bx,
        lead: Fx,
        note: fx,
        style: zx
      } = xx;
      return (0, sx.jsxs)("tr", {
        className: Px()({
          Mine: Zx,
          Dead: Ux
        }),
        style: zx,
        children: [(0, sx.jsx)("td", {
          children: (0, sx.jsxs)("span", {
            className: "MatchBoardName",
            children: [Fx, (0, sx.jsx)(kx.c, {
              playerId: px
            }), (0, sx.jsx)("span", {
              className: "MatchBoardNameText",
              children: gx
            }), fx && (0, sx.jsx)("small", {
              className: "MatchBoardNote",
              children: fx
            })]
          })
        }), bx.map(((xx, px) => (0, sx.jsx)("td", {
          children: xx
        }, px)))]
      })
    }
  },
  43094: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1526);
    const Fx = 19,
      fx = 2 * Math.PI * Fx;

    function zx(xx) {
      let {
        secondsLeft: px,
        totalSeconds: gx,
        done: Zx,
        className: zx
      } = xx;
      const kx = gx > 0 ? Math.min(1, px / gx) : 0;
      return (0, bx.jsxs)("div", {
        className: Px()("MatchCountdownRing", zx),
        children: [(0, bx.jsxs)("svg", {
          viewBox: "0 0 44 44",
          children: [(0, bx.jsx)("circle", {
            className: "MatchCountdownRingTrack",
            cx: "22",
            cy: "22",
            r: Fx
          }), (0, bx.jsx)("circle", {
            className: "MatchCountdownRingFill",
            cx: "22",
            cy: "22",
            r: Fx,
            strokeDasharray: fx,
            strokeDashoffset: fx * (1 - (Zx ? 0 : kx))
          })]
        }), (0, bx.jsxs)("b", {
          className: "FullyFancyText",
          children: [Zx && (0, bx.jsx)(Ux.b, {
            name: "check"
          }), !Zx && px]
        })]
      })
    }
  },
  43088: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(1693),
      Px = gx(43094),
      Ux = gx(43023),
      bx = gx(1526);

    function Fx(xx) {
      let {
        killerId: px,
        eyebrow: gx,
        title: Fx,
        detail: fx,
        state: zx
      } = xx;
      return (0, bx.jsxs)("div", {
        className: "MatchDeathKiller",
        children: [null !== px && (0, bx.jsx)("div", {
          className: "MatchDeathHead",
          children: (0, bx.jsx)(Ux.c, {
            playerId: px
          })
        }), null === px && (0, bx.jsx)("div", {
          className: "MatchDeathHead MatchDeathSkull",
          children: (0, bx.jsx)(Zx.b, {
            name: "skull"
          })
        }), (0, bx.jsxs)("div", {
          className: "MatchDeathWho",
          children: [gx && (0, bx.jsx)("div", {
            className: "MatchDeathEyebrow SmallTextBold",
            children: gx
          }), (0, bx.jsx)("div", {
            className: "MatchDeathName FullyFancyText",
            children: Fx
          }), fx && (0, bx.jsx)("div", {
            className: "MatchDeathDetail SmallTextBold",
            children: fx
          })]
        }), (0, bx.jsx)(Px.e, {
          secondsLeft: zx.secondsLeft,
          totalSeconds: zx.totalSeconds,
          done: zx.alive || zx.secondsLeft <= 0
        })]
      })
    }
  },
  43023: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      f: () => lx,
      j: () => Nx,
      n: () => ax,
      r: () => wx,
      s: () => kx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(2473),
      Fx = gx(3831),
      fx = gx(1495),
      zx = gx(1526);

    function kx() {
      const xx = (0, bx.g)("hiddenPlayerNames");
      return (0, Zx.useCallback)((px => "" === px ? "" : (0, fx.e)(px, xx)), [xx])
    }

    function sx(xx) {
      var px;
      let {
        playerId: gx
      } = xx;
      const Zx = null === (px = (0, bx.g)("players").byId[gx]) || void 0 === px ? void 0 : px.cosmetics;
      return (0, zx.jsx)(Fx.c, {
        cosmetics: null !== Zx && void 0 !== Zx ? Zx : {}
      })
    }

    function ax() {
      return (0, bx.f)("players", (xx => xx.localId))
    }

    function wx() {
      return (0, bx.f)("connectedGame", (xx => xx.replay))
    }

    function Nx(xx) {
      let {
        icon: px,
        value: gx,
        label: Zx,
        gold: Px = !1
      } = xx;
      return (0, zx.jsxs)("div", {
        className: "MatchStat",
        children: [(0, zx.jsxs)("b", {
          className: Ux()("FullyFancyText", {
            Gold: Px
          }),
          children: [px, gx]
        }), (0, zx.jsx)("span", {
          className: "SmallTextBold",
          children: Zx
        })]
      })
    }

    function lx(xx) {
      let {
        children: px
      } = xx;
      return (0, zx.jsx)("div", {
        className: "MatchResultsTitle FullyFancyText",
        children: px
      })
    }
  },
  43084: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(74),
      Px = gx(3903);

    function Ux(xx) {
      (0, Zx.useEffect)((() => {
        if (!xx) return;
        const px = (0, Px.L)(Px.G);
        return () => {
          px(), (0, Px.p)()
        }
      }), [xx])
    }
  },
  43079: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      g: () => bx
    });
    var Zx = gx(74);
    const Px = 3e3;

    function Ux(xx, px) {
      return xx >= px - Px
    }

    function bx(xx, px) {
      var gx;
      const Px = (0, Zx.useRef)(performance.now()),
        bx = (0, Zx.useRef)(px);
      !px && bx.current && (Px.current = performance.now()), bx.current = px;
      const Fx = (0, Zx.useRef)(null);
      return xx && Ux(xx.at, Px.current) && (Fx.current = {
        diedAt: Px.current,
        wire: xx.wire
      }), (null === (gx = Fx.current) || void 0 === gx ? void 0 : gx.diedAt) === Px.current ? Fx.current.wire : null
    }
  },
  43056: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx
    });
    var Zx = gx(74),
      Px = gx(37116),
      Ux = gx(2157);
    const bx = "--clientGameKillfeedOffset",
      Fx = .3;

    function fx(xx, px) {
      (0, Zx.useLayoutEffect)((() => {
        if (!xx || null === px) return;
        let gx = null;
        const Zx = xx => {
            gx = xx, null === xx ? document.body.style.removeProperty(bx) : document.body.style.setProperty(bx, `${xx}px`)
          },
          fx = () => {
            var px;
            const bx = document.querySelector(".InGameUi .Killfeed");
            if (!bx) return void Zx(null);
            const fx = Fx * (0, Ux.getRemInPx)(),
              zx = bx.getBoundingClientRect().top - (null !== (px = gx) && void 0 !== px ? px : fx);
            Zx(Math.max(Math.ceil(fx), Math.ceil(xx.getBoundingClientRect().bottom + Px.c - zx)))
          },
          zx = new ResizeObserver(fx);
        zx.observe(xx);
        const kx = document.querySelector(`.InGameUi .${Px.i}`);
        return kx && zx.observe(kx), fx(), window.addEventListener("resize", fx), () => {
          zx.disconnect(), window.removeEventListener("resize", fx), Zx(null)
        }
      }), [xx, px])
    }
  },
  43070: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(74);

    function Px(xx) {
      const [px, gx] = (0, Zx.useReducer)((xx => xx + 1), 0);
      (0, Zx.useEffect)((() => {
        const px = xx - performance.now();
        if (0 === xx || px <= 0) return;
        const Zx = window.setTimeout(gx, Math.ceil(px));
        return () => {
          window.clearTimeout(Zx)
        }
      }), [xx, px])
    }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  43010: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      d: () => Ux,
      h: () => bx,
      i: () => Zx,
      k: () => Px
    });
    const Zx = "lobbyMapVote";

    function Px(xx, px) {
      const gx = xx.reduce(((xx, px) => xx + px[5]), 0);
      return 0 === gx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[px][5] / gx * 100)
    }
    const Ux = "lobbyMapAdd",
      bx = "lobbyMapAddShown",
      Fx = "addMapToVote"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);