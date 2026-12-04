export const id = 302;
export const ids = [302];
export const modules = {
  56037: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      PostMatchWinners: () => Ls
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(36740),
      Xs = xs(56046),
      rs = xs(56053),
      Es = xs(2421),
      qs = xs(39826),
      Ns = xs(39832),
      Ks = xs(1518);

    function ws(ss) {
      return Ys.j.openMobLineup(ss)
    }
    const Ls = (0, fs.memo)((function(ss) {
      var ds, xs;
      let {
        view: Bs
      } = ss;
      const Ys = (0, Es.j)("players"),
        Ls = (0, fs.useRef)(null),
        Vs = Bs.winners.slice(0, (0, qs.o)(Bs)),
        Fs = Bs.winners.length - Vs.length,
        is = (0, fs.useMemo)((() => Vs.map((ss => ({
          cosmetics: (0, qs.d)(ss, Ys.byId),
          size: 1.15,
          YH: null,
          animation: Xs.i
        })))), [Bs.iE]),
        Os = (0, fs.useMemo)((() => ({
          figures: is,
          shown: is.map((() => !0))
        })), [is]);
      return (0, rs.e)(Ls, ws, Os), (0, Ks.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Vs.length,
          "--teamColour": null !== (ds = null === (xs = Vs[0]) || void 0 === xs ? void 0 : xs.colour) && void 0 !== ds ? ds : void 0
        },
        children: [(0, Ks.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Ks.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Ls
          })
        }), (0, Ks.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Vs.map((ss => (0, Ks.jsxs)("div", {
            className: Gs()("PostMatchWinnersName", {
              IsLocal: ss.isLocal
            }),
            children: [(0, Ks.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ss.name
            }), (0, Ks.jsx)(Ns.e, {
              row: ss
            })]
          }, ss.index)))
        }), Fs > 0 && (0, Ks.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Fs]
        })]
      })
    }))
  },
  56053: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(66),
      Bs = xs(4454);

    function Gs(ss, ds, xs) {
      const Gs = (0, fs.useRef)(null),
        {
          width: Ys,
          height: Xs
        } = (0, Bs.b)(ss);
      (0, fs.useEffect)((() => {
        const xs = ds(ss.current);
        return Gs.current = xs, () => {
          xs.close(), Gs.current = null
        }
      }), [ss, ds]), (0, fs.useEffect)((() => {
        Ys <= 0 || Xs <= 0 || Gs.current.resize(Ys, Xs)
      }), [Ys, Xs]), (0, fs.useEffect)((() => {
        Gs.current.show(xs)
      }), [xs])
    }
  },
  56046: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      g: () => Ns,
      i: () => rs
    });
    var fs = xs(40337),
      Bs = xs(41966);

    function Gs(ss, ds) {
      let [xs, fs, Bs] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          bJ: "catmull-rom-spline",
          point: [xs, fs, Bs + (.5 === ss ? ds : 0)]
        }
      })))
    }

    function Ys(ss, ds, xs) {
      return {
        uJ: 3200,
        loop: !0,
        eJ: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                bJ: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                bJ: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Gs(ss, xs)
          },
          ArmRightMesh: {
            timeline: Gs(ds, -xs)
          }
        }
      }
    }
    const Xs = Ys([0, 0, 0], [0, 0, 0], .07),
      rs = (0, Bs.c)((0, fs.e)(Xs), "mobIdle"),
      Es = Ys([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      qs = Ys([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ns = (0, Bs.c)((0, fs.e)(Es), "gunReady"),
      Ks = (0, Bs.c)((0, fs.e)(qs), "gunAimed")
  },
  41966: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss, ds) {
      return fs.set(ss, ds), ss
    }

    function Gs(ss) {
      var ds;
      return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);