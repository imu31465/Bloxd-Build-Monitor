export const id = 301;
export const ids = [301];
export const modules = {
  56054: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      PostMatchWinners: () => Bs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(36498),
      gs = qs(56063),
      vs = qs(56071),
      Fs = qs(2431),
      zs = qs(39602),
      Xs = qs(39609),
      ds = qs(1552);

    function os(ss) {
      return bs.h.openMobLineup(ss)
    }
    const Bs = (0, Ps.memo)((function(ss) {
      var Ms, qs;
      let {
        view: as
      } = ss;
      const bs = (0, Fs.h)("players"),
        Bs = (0, Ps.useRef)(null),
        Os = as.winners.slice(0, (0, zs.n)(as)),
        is = as.winners.length - Os.length,
        Ds = (0, Ps.useMemo)((() => Os.map((ss => ({
          cosmetics: (0, zs.d)(ss, bs.byId),
          size: 1.15,
          XE: null,
          animation: gs.h
        })))), [as.mz]),
        ts = (0, Ps.useMemo)((() => ({
          figures: Ds,
          shown: Ds.map((() => !0))
        })), [Ds]);
      return (0, vs.e)(Bs, os, ts), (0, ds.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Os.length,
          "--teamColour": null !== (Ms = null === (qs = Os[0]) || void 0 === qs ? void 0 : qs.colour) && void 0 !== Ms ? Ms : void 0
        },
        children: [(0, ds.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, ds.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Bs
          })
        }), (0, ds.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Os.map((ss => (0, ds.jsxs)("div", {
            className: Ys()("PostMatchWinnersName", {
              IsLocal: ss.isLocal
            }),
            children: [(0, ds.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ss.name
            }), (0, ds.jsx)(Xs.b, {
              row: ss
            })]
          }, ss.index)))
        }), is > 0 && (0, ds.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", is]
        })]
      })
    }))
  },
  56071: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(60),
      as = qs(4409);

    function Ys(ss, Ms, qs) {
      const Ys = (0, Ps.useRef)(null),
        {
          width: bs,
          height: gs
        } = (0, as.d)(ss);
      (0, Ps.useEffect)((() => {
        const qs = Ms(ss.current);
        return Ys.current = qs, () => {
          qs.close(), Ys.current = null
        }
      }), [ss, Ms]), (0, Ps.useEffect)((() => {
        bs <= 0 || gs <= 0 || Ys.current.resize(bs, gs)
      }), [bs, gs]), (0, Ps.useEffect)((() => {
        Ys.current.show(qs)
      }), [qs])
    }
  },
  56063: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      e: () => Xs,
      h: () => vs
    });
    var Ps = qs(40142),
      as = qs(41740);

    function Ys(ss, Ms) {
      let [qs, Ps, as] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          os: "catmull-rom-spline",
          point: [qs, Ps, as + (.5 === ss ? Ms : 0)]
        }
      })))
    }

    function bs(ss, Ms, qs) {
      return {
        vs: 3200,
        loop: !0,
        zs: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                os: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                os: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ys(ss, qs)
          },
          ArmRightMesh: {
            timeline: Ys(Ms, -qs)
          }
        }
      }
    }
    const gs = bs([0, 0, 0], [0, 0, 0], .07),
      vs = (0, as.d)((0, Ps.c)(gs), "mobIdle"),
      Fs = bs([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      zs = bs([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Xs = (0, as.d)((0, Ps.c)(Fs), "gunReady"),
      ds = (0, as.d)((0, Ps.c)(zs), "gunAimed")
  },
  41740: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      e: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss, Ms) {
      return Ps.set(ss, Ms), ss
    }

    function Ys(ss) {
      var Ms;
      return null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);