export const id = 291;
export const ids = [291];
export const modules = {
  57018: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      PostMatchWinners: () => xs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(37396),
      Ks = Gs(40304),
      bs = Gs(40334),
      os = Gs(2365),
      Zs = Gs(40642),
      Us = Gs(40647),
      Ps = Gs(1481);
    const xs = (0, us.memo)((function(ss) {
      var ws, Gs;
      let {
        view: ns
      } = ss;
      const xs = (0, os.f)("players"),
        qs = (0, us.useRef)(null),
        ks = ns.winners.slice(0, (0, Zs.s)(ns)),
        Qs = ns.winners.length - ks.length,
        Ms = (0, us.useMemo)((() => ks.map((ss => ({
          cosmetics: (0, Zs.d)(ss, xs.byId),
          size: 1.15,
          Sy: null,
          animation: Ks.i
        })))), [ns.Qo]),
        ls = (0, us.useMemo)((() => ({
          figures: Ms,
          shown: Ms.map((() => !0))
        })), [Ms]);
      return (0, bs.d)(qs, Es.f, ls), (0, Ps.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": ks.length,
          "--teamColour": null !== (ws = null === (Gs = ks[0]) || void 0 === Gs ? void 0 : Gs.colour) && void 0 !== ws ? ws : void 0
        },
        children: [(0, Ps.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Ps.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: qs
          })
        }), (0, Ps.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: ks.map((ss => (0, Ps.jsxs)("div", {
            className: cs()("PostMatchWinnersName", {
              IsLocal: ss.isLocal
            }),
            children: [(0, Ps.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ss.name
            }), (0, Ps.jsx)(Us.b, {
              row: ss
            })]
          }, ss.index)))
        }), Qs > 0 && (0, Ps.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Qs]
        })]
      })
    }))
  },
  40334: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(67),
      ns = Gs(5103);

    function cs(ss, ws, Gs) {
      const cs = (0, us.useRef)(null),
        {
          width: Es,
          height: Ks
        } = (0, ns.e)(ss);
      (0, us.useEffect)((() => {
        const Gs = ws(ss.current);
        return cs.current = Gs, () => {
          Gs.close(), cs.current = null
        }
      }), [ss, ws]), (0, us.useEffect)((() => {
        Es <= 0 || Ks <= 0 || cs.current.resize(Es, Ks)
      }), [Es, Ks]), (0, us.useEffect)((() => {
        cs.current.show(Gs)
      }), [Gs])
    }
  },
  40304: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      e: () => Us,
      i: () => bs
    });
    var us = Gs(40317),
      ns = Gs(40311);

    function cs(ss, ws) {
      let [Gs, us, ns] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          nu: "catmull-rom-spline",
          point: [Gs, us, ns + (.5 === ss ? ws : 0)]
        }
      })))
    }

    function Es(ss, ws, Gs) {
      return {
        iG: 3200,
        loop: !0,
        wu: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                nu: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                nu: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: cs(ss, Gs)
          },
          ArmRightMesh: {
            timeline: cs(ws, -Gs)
          }
        }
      }
    }
    const Ks = Es([0, 0, 0], [0, 0, 0], .07),
      bs = (0, ns.e)((0, us.g)(Ks), "mobIdle"),
      os = Es([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Zs = Es([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Us = (0, ns.e)((0, us.g)(os), "gunReady"),
      Ps = (0, ns.e)((0, us.g)(Zs), "gunAimed")
  },
  40311: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => cs
    });
    const us = new WeakMap;

    function ns(ss, ws) {
      return us.set(ss, ws), ss
    }

    function cs(ss) {
      var ws;
      return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);