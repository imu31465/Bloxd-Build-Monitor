export const id = 282;
export const ids = [282];
export const modules = {
  54124: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      PostMatchPodium: () => es
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(35793),
      ls = fs(54128),
      Fs = fs(54135),
      vs = fs(2192),
      Us = fs(2118),
      Hs = fs(1260),
      as = fs(38682),
      Bs = fs(1357);
    const Os = [1, 0, 2],
      As = [.26, .17, .1],
      Ms = [.78, .7, .7];

    function ys(ss) {
      return Ks.f.openMobLineup(ss)
    }
    const es = (0, Ts.memo)((function(ss) {
      let {
        view: Qs
      } = ss;
      const fs = (0, vs.f)("players"),
        ws = (0, Ts.useRef)(null),
        Ds = Os.filter((ss => ss < Qs.podium.length)),
        Ks = (0, Ts.useMemo)((() => Ds.map((ss => {
          const Ts = Qs.podium[ss];
          return {
            cosmetics: (0, as.r)(Ts, fs.byId),
            size: Ms[ss],
            uC: null,
            animation: ls.h,
            lift: As[ss]
          }
        }))), [Qs.KH]),
        Us = (0, Ts.useMemo)((() => ({
          figures: Ks,
          shown: Ks.map((() => !0))
        })), [Ks]);
      return (0, Fs.b)(ws, ys, Us), (0, Bs.jsxs)("div", {
        className: "PostMatchPodium",
        style: {
          "--columns": Ds.length
        },
        children: [(0, Bs.jsx)("div", {
          className: "PostMatchPodiumFigures MobPreview",
          ref: ws
        }), (0, Bs.jsx)("div", {
          className: "PostMatchPodiumSteps",
          children: Ds.map((ss => (0, Bs.jsx)(ns, {
            view: Qs,
            row: Qs.podium[ss],
            place: ss
          }, ss)))
        })]
      })
    }));

    function ns(ss) {
      var Qs;
      let {
        view: fs,
        row: Ts,
        place: ws
      } = ss;
      const {
        t: Ks
      } = (0, Hs.D)(), ls = (0, as.o)(fs, Ts);
      return (0, Bs.jsx)("div", {
        className: Ds()("PostMatchPodiumStep", `Place-${ws+1}`, {
          IsLocal: Ts.isLocal
        }),
        style: {
          "--stepHeight": .151 + As[ws],
          "--teamColour": null !== (Qs = Ts.colour) && void 0 !== Qs ? Qs : void 0
        },
        children: (0, Bs.jsxs)("div", {
          className: "PostMatchPodiumBlock",
          children: [(0, Bs.jsx)("span", {
            className: "PostMatchPodiumPlace FullyFancyText",
            children: ws + 1
          }), (0, Bs.jsx)("span", {
            className: "PostMatchPodiumName SmallTextBold",
            children: Ts.name
          }), (Ts.isMvp || Ts.isSvp) && (0, Bs.jsx)("span", {
            className: Ds()("PostMatchTag", Ts.isMvp ? "Tag-mvp" : "Tag-svp"),
            children: Ks(Ts.isMvp ? "postMatch:mvp" : "postMatch:svp")
          }), null !== ls && (0, Bs.jsxs)("span", {
            className: "PostMatchPodiumStat SmallTextBold",
            children: [(0, Bs.jsx)("b", {
              children: ls.value
            }), " ", (0, Bs.jsx)(Us.e, {
              text: ls.label
            })]
          })]
        })
      })
    }
  },
  54135: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(53),
      ws = fs(4012);

    function Ds(ss, Qs, fs) {
      const Ds = (0, Ts.useRef)(null),
        {
          width: Ks,
          height: ls
        } = (0, ws.d)(ss);
      (0, Ts.useEffect)((() => {
        const fs = Qs(ss.current);
        return Ds.current = fs, () => {
          fs.close(), Ds.current = null
        }
      }), [ss, Qs]), (0, Ts.useEffect)((() => {
        Ks <= 0 || ls <= 0 || Ds.current.resize(Ks, ls)
      }), [Ks, ls]), (0, Ts.useEffect)((() => {
        Ds.current.show(fs)
      }), [fs])
    }
  },
  54128: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      e: () => Hs,
      h: () => Fs
    });
    var Ts = fs(39115),
      ws = fs(40713);

    function Ds(ss, Qs) {
      let [fs, Ts, ws] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          LD: "catmull-rom-spline",
          point: [fs, Ts, ws + (.5 === ss ? Qs : 0)]
        }
      })))
    }

    function Ks(ss, Qs, fs) {
      return {
        jD: 3200,
        loop: !0,
        kD: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                LD: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                LD: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ds(ss, fs)
          },
          ArmRightMesh: {
            timeline: Ds(Qs, -fs)
          }
        }
      }
    }
    const ls = Ks([0, 0, 0], [0, 0, 0], .07),
      Fs = (0, ws.d)((0, Ts.f)(ls), "mobIdle"),
      vs = Ks([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Us = Ks([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Hs = (0, ws.d)((0, Ts.f)(vs), "gunReady"),
      as = (0, ws.d)((0, Ts.f)(Us), "gunAimed")
  },
  40713: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss, Qs) {
      return Ts.set(ss, Qs), ss
    }

    function Ds(ss) {
      var Qs;
      return null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : null
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);