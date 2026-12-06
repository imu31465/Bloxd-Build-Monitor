export const id = 301;
export const ids = [301];
export const modules = {
  56005: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      PostMatchWinners: () => fs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(36597),
      Os = ts(56007),
      zs = ts(56009),
      hs = ts(2418),
      ps = ts(39719),
      xs = ts(39725),
      Ds = ts(1516);

    function qs(ss) {
      return Ps.g.openMobLineup(ss)
    }
    const fs = (0, ks.memo)((function(ss) {
      var Cs, ts;
      let {
        view: os
      } = ss;
      const Ps = (0, hs.g)("players"),
        fs = (0, ks.useRef)(null),
        Hs = os.winners.slice(0, (0, ps.o)(os)),
        Ts = os.winners.length - Hs.length,
        Ms = (0, ks.useMemo)((() => Hs.map((ss => ({
          cosmetics: (0, ps.d)(ss, Ps.byId),
          size: 1.15,
          uF: null,
          animation: Os.j
        })))), [os.Rx]),
        ws = (0, ks.useMemo)((() => ({
          figures: Ms,
          shown: Ms.map((() => !0))
        })), [Ms]);
      return (0, zs.d)(fs, qs, ws), (0, Ds.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Hs.length,
          "--teamColour": null !== (Cs = null === (ts = Hs[0]) || void 0 === ts ? void 0 : ts.colour) && void 0 !== Cs ? Cs : void 0
        },
        children: [(0, Ds.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Ds.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: fs
          })
        }), (0, Ds.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Hs.map((ss => (0, Ds.jsxs)("div", {
            className: Es()("PostMatchWinnersName", {
              IsLocal: ss.isLocal
            }),
            children: [(0, Ds.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ss.name
            }), (0, Ds.jsx)(xs.d, {
              row: ss
            })]
          }, ss.index)))
        }), Ts > 0 && (0, Ds.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Ts]
        })]
      })
    }))
  },
  56009: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(49),
      os = ts(4499);

    function Es(ss, Cs, ts) {
      const Es = (0, ks.useRef)(null),
        {
          width: Ps,
          height: Os
        } = (0, os.e)(ss);
      (0, ks.useEffect)((() => {
        const ts = Cs(ss.current);
        return Es.current = ts, () => {
          ts.close(), Es.current = null
        }
      }), [ss, Cs]), (0, ks.useEffect)((() => {
        Ps <= 0 || Os <= 0 || Es.current.resize(Ps, Os)
      }), [Ps, Os]), (0, ks.useEffect)((() => {
        Es.current.show(ts)
      }), [ts])
    }
  },
  56007: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      g: () => xs,
      j: () => zs
    });
    var ks = ts(40230),
      os = ts(41834);

    function Es(ss, Cs) {
      let [ts, ks, os] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          qs: "catmull-rom-spline",
          point: [ts, ks, os + (.5 === ss ? Cs : 0)]
        }
      })))
    }

    function Ps(ss, Cs, ts) {
      return {
        zs: 3200,
        loop: !0,
        ps: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                qs: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                qs: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Es(ss, ts)
          },
          ArmRightMesh: {
            timeline: Es(Cs, -ts)
          }
        }
      }
    }
    const Os = Ps([0, 0, 0], [0, 0, 0], .07),
      zs = (0, os.e)((0, ks.h)(Os), "mobIdle"),
      hs = Ps([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ps = Ps([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xs = (0, os.e)((0, ks.h)(hs), "gunReady"),
      Ds = (0, os.e)((0, ks.h)(ps), "gunAimed")
  },
  41834: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss, Cs) {
      return ks.set(ss, Cs), ss
    }

    function Es(ss) {
      var Cs;
      return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);