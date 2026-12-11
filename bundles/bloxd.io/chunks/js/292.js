export const id = 292;
export const ids = [292];
export const modules = {
  53407: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      PostMatchWinners: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(37555),
      ox = Hx(40395),
      fx = Hx(40418),
      cx = Hx(2487),
      Tx = Hx(40704),
      px = Hx(40707),
      hx = Hx(1482);
    const Px = (0, Kx.memo)((function(xx) {
      var Ex, Hx;
      let {
        view: rx
      } = xx;
      const Px = (0, cx.m)("players"),
        Zx = (0, Kx.useRef)(null),
        jx = rx.winners.slice(0, (0, Tx.o)(rx)),
        Yx = rx.winners.length - jx.length,
        Sx = (0, Kx.useMemo)((() => jx.map((xx => ({
          cosmetics: (0, Tx.c)(xx, Px.byId),
          size: 1.15,
          dD: null,
          animation: ox.g
        })))), [rx.Dp]),
        dx = (0, Kx.useMemo)((() => ({
          figures: Sx,
          shown: Sx.map((() => !0))
        })), [Sx]);
      return (0, fx.c)(Zx, Bx.g, dx), (0, hx.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": jx.length,
          "--teamColour": null !== (Ex = null === (Hx = jx[0]) || void 0 === Hx ? void 0 : Hx.colour) && void 0 !== Ex ? Ex : void 0
        },
        children: [(0, hx.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, hx.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Zx
          })
        }), (0, hx.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: jx.map((xx => (0, hx.jsxs)("div", {
            className: vx()("PostMatchWinnersName", {
              IsLocal: xx.isLocal
            }),
            children: [(0, hx.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: xx.name
            }), (0, hx.jsx)(px.b, {
              row: xx
            })]
          }, xx.index)))
        }), Yx > 0 && (0, hx.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Yx]
        })]
      })
    }))
  },
  40418: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(5231);

    function vx(xx, Ex, Hx) {
      const vx = (0, Kx.useRef)(null),
        {
          width: Bx,
          height: ox
        } = (0, rx.d)(xx);
      (0, Kx.useEffect)((() => {
        const Hx = Ex(xx.current);
        return vx.current = Hx, () => {
          Hx.close(), vx.current = null
        }
      }), [xx, Ex]), (0, Kx.useEffect)((() => {
        Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
      }), [Bx, ox]), (0, Kx.useEffect)((() => {
        vx.current.show(Hx)
      }), [Hx])
    }
  },
  40395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      c: () => px,
      g: () => fx
    });
    var Kx = Hx(40402),
      rx = Hx(40397);

    function vx(xx, Ex) {
      let [Hx, Kx, rx] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          kr: "catmull-rom-spline",
          point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
        }
      })))
    }

    function Bx(xx, Ex, Hx) {
      return {
        Vr: 3200,
        loop: !0,
        lr: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                kr: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                kr: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vx(xx, Hx)
          },
          ArmRightMesh: {
            timeline: vx(Ex, -Hx)
          }
        }
      }
    }
    const ox = Bx([0, 0, 0], [0, 0, 0], .07),
      fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
      cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
      hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
  },
  40397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      f: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx, Ex) {
      return Kx.set(xx, Ex), xx
    }

    function vx(xx) {
      var Ex;
      return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);