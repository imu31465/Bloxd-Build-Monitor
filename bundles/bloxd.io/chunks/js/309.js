export const id = 309;
export const ids = [309];
export const modules = {
  56566: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      PostMatchWinners: () => Nx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(37004),
      Fx = gx(56575),
      fx = gx(56578),
      zx = gx(2473),
      kx = gx(40204),
      sx = gx(40206),
      ax = gx(1526);

    function wx(xx) {
      return bx.g.openMobLineup(xx)
    }
    const Nx = (0, Zx.memo)((function(xx) {
      var px, gx;
      let {
        view: Px
      } = xx;
      const bx = (0, zx.g)("players"),
        Nx = (0, Zx.useRef)(null),
        lx = Px.winners.slice(0, (0, kx.p)(Px)),
        Ix = Px.winners.length - lx.length,
        cx = (0, Zx.useMemo)((() => lx.map((xx => ({
          cosmetics: (0, kx.d)(xx, bx.byId),
          size: 1.15,
          WC: null,
          animation: Fx.h
        })))), [Px.Fs]),
        vx = (0, Zx.useMemo)((() => ({
          figures: cx,
          shown: cx.map((() => !0))
        })), [cx]);
      return (0, fx.e)(Nx, wx, vx), (0, ax.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": lx.length,
          "--teamColour": null !== (px = null === (gx = lx[0]) || void 0 === gx ? void 0 : gx.colour) && void 0 !== px ? px : void 0
        },
        children: [(0, ax.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, ax.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Nx
          })
        }), (0, ax.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: lx.map((xx => (0, ax.jsxs)("div", {
            className: Ux()("PostMatchWinnersName", {
              IsLocal: xx.isLocal
            }),
            children: [(0, ax.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: xx.name
            }), (0, ax.jsx)(sx.d, {
              row: xx
            })]
          }, xx.index)))
        }), Ix > 0 && (0, ax.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Ix]
        })]
      })
    }))
  },
  56578: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux
    });
    var Zx = gx(74),
      Px = gx(4833);

    function Ux(xx, px, gx) {
      const Ux = (0, Zx.useRef)(null),
        {
          width: bx,
          height: Fx
        } = (0, Px.c)(xx);
      (0, Zx.useEffect)((() => {
        const gx = px(xx.current);
        return Ux.current = gx, () => {
          gx.close(), Ux.current = null
        }
      }), [xx, px]), (0, Zx.useEffect)((() => {
        bx <= 0 || Fx <= 0 || Ux.current.resize(bx, Fx)
      }), [bx, Fx]), (0, Zx.useEffect)((() => {
        Ux.current.show(gx)
      }), [gx])
    }
  },
  56575: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      g: () => sx,
      h: () => fx
    });
    var Zx = gx(40735),
      Px = gx(42354);

    function Ux(xx, px) {
      let [gx, Zx, Px] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          dP: "catmull-rom-spline",
          point: [gx, Zx, Px + (.5 === xx ? px : 0)]
        }
      })))
    }

    function bx(xx, px, gx) {
      return {
        NP: 3200,
        loop: !0,
        IP: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                dP: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                dP: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ux(xx, gx)
          },
          ArmRightMesh: {
            timeline: Ux(px, -gx)
          }
        }
      }
    }
    const Fx = bx([0, 0, 0], [0, 0, 0], .07),
      fx = (0, Px.d)((0, Zx.g)(Fx), "mobIdle"),
      zx = bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      kx = bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      sx = (0, Px.d)((0, Zx.g)(zx), "gunReady"),
      ax = (0, Px.d)((0, Zx.g)(kx), "gunAimed")
  },
  42354: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx, px) {
      return Zx.set(xx, px), xx
    }

    function Ux(xx) {
      var px;
      return null !== (px = Zx.get(xx)) && void 0 !== px ? px : null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);