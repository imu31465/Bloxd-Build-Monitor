export const id = 282;
export const ids = [282];
export const modules = {
  54670: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      PostMatchPodium: () => fx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(36041),
      Jx = Ox(54674),
      tx = Ox(54679),
      Sx = Ox(2355),
      Dx = Ox(2290),
      ox = Ox(1360),
      ix = Ox(39049),
      Xx = Ox(1484);
    const Ix = [1, 0, 2],
      jx = [.26, .17, .1],
      Nx = [.78, .7, .7];

    function Ax(xx) {
      return cx.h.openMobLineup(xx)
    }
    const fx = (0, rx.memo)((function(xx) {
      let {
        view: Hx
      } = xx;
      const Ox = (0, Sx.i)("players"),
        Kx = (0, rx.useRef)(null),
        hx = Ix.filter((xx => xx < Hx.podium.length)),
        cx = (0, rx.useMemo)((() => hx.map((xx => {
          const rx = Hx.podium[xx];
          return {
            cosmetics: (0, ix.r)(rx, Ox.byId),
            size: Nx[xx],
            jF: null,
            animation: Jx.i,
            lift: jx[xx]
          }
        }))), [Hx.bo]),
        Dx = (0, rx.useMemo)((() => ({
          figures: cx,
          shown: cx.map((() => !0))
        })), [cx]);
      return (0, tx.d)(Kx, Ax, Dx), (0, Xx.jsxs)("div", {
        className: "PostMatchPodium",
        style: {
          "--columns": hx.length
        },
        children: [(0, Xx.jsx)("div", {
          className: "PostMatchPodiumFigures MobPreview",
          ref: Kx
        }), (0, Xx.jsx)("div", {
          className: "PostMatchPodiumSteps",
          children: hx.map((xx => (0, Xx.jsx)(Tx, {
            view: Hx,
            row: Hx.podium[xx],
            place: xx
          }, xx)))
        })]
      })
    }));

    function Tx(xx) {
      var Hx;
      let {
        view: Ox,
        row: rx,
        place: Kx
      } = xx;
      const {
        t: cx
      } = (0, ox.D)(), Jx = (0, ix.n)(Ox, rx);
      return (0, Xx.jsx)("div", {
        className: hx()("PostMatchPodiumStep", `Place-${Kx+1}`, {
          IsLocal: rx.isLocal
        }),
        style: {
          "--stepHeight": .151 + jx[Kx],
          "--teamColour": null !== (Hx = rx.colour) && void 0 !== Hx ? Hx : void 0
        },
        children: (0, Xx.jsxs)("div", {
          className: "PostMatchPodiumBlock",
          children: [(0, Xx.jsx)("span", {
            className: "PostMatchPodiumPlace FullyFancyText",
            children: Kx + 1
          }), (0, Xx.jsx)("span", {
            className: "PostMatchPodiumName SmallTextBold",
            children: rx.name
          }), (rx.isMvp || rx.isSvp) && (0, Xx.jsx)("span", {
            className: hx()("PostMatchTag", rx.isMvp ? "Tag-mvp" : "Tag-svp"),
            children: cx(rx.isMvp ? "postMatch:mvp" : "postMatch:svp")
          }), null !== Jx && (0, Xx.jsxs)("span", {
            className: "PostMatchPodiumStat SmallTextBold",
            children: [(0, Xx.jsx)("b", {
              children: Jx.value
            }), " ", (0, Xx.jsx)(Dx.e, {
              text: Jx.label
            })]
          })]
        })
      })
    }
  },
  54679: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(64),
      Kx = Ox(4104);

    function hx(xx, Hx, Ox) {
      const hx = (0, rx.useRef)(null),
        {
          width: cx,
          height: Jx
        } = (0, Kx.c)(xx);
      (0, rx.useEffect)((() => {
        const Ox = Hx(xx.current);
        return hx.current = Ox, () => {
          Ox.close(), hx.current = null
        }
      }), [xx, Hx]), (0, rx.useEffect)((() => {
        cx <= 0 || Jx <= 0 || hx.current.resize(cx, Jx)
      }), [cx, Jx]), (0, rx.useEffect)((() => {
        hx.current.show(Ox)
      }), [Ox])
    }
  },
  54674: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix,
      g: () => ox,
      i: () => tx
    });
    var rx = Ox(39501),
      Kx = Ox(41021);

    function hx(xx, Hx) {
      let [Ox, rx, Kx] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          Yh: "catmull-rom-spline",
          point: [Ox, rx, Kx + (.5 === xx ? Hx : 0)]
        }
      })))
    }

    function cx(xx, Hx, Ox) {
      return {
        Th: 3200,
        loop: !0,
        Ph: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                Yh: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                Yh: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: hx(xx, Ox)
          },
          ArmRightMesh: {
            timeline: hx(Hx, -Ox)
          }
        }
      }
    }
    const Jx = cx([0, 0, 0], [0, 0, 0], .07),
      tx = (0, Kx.b)((0, rx.e)(Jx), "mobIdle"),
      Sx = cx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Dx = cx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ox = (0, Kx.b)((0, rx.e)(Sx), "gunReady"),
      ix = (0, Kx.b)((0, rx.e)(Dx), "gunAimed")
  },
  41021: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx,
      c: () => hx
    });
    const rx = new WeakMap;

    function Kx(xx, Hx) {
      return rx.set(xx, Hx), xx
    }

    function hx(xx) {
      var Hx;
      return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);