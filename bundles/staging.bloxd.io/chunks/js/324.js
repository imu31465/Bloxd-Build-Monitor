export const id = 324;
export const ids = [324];
export const modules = {
  55372: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      PostMatchWinners: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(38831),
      pw = Uw(41692),
      ow = Uw(41712),
      Lw = Uw(2683),
      Kw = Uw(41999),
      tw = Uw(42006),
      ew = Uw(1428);
    const Qw = (0, Fw.memo)((function(ww) {
      var Pw, Uw;
      let {
        view: Dw
      } = ww;
      const Qw = (0, Lw.i)("players"),
        hw = (0, Fw.useRef)(null),
        Ew = Dw.winners.slice(0, (0, Kw.u)(Dw)),
        Zw = Dw.winners.length - Ew.length,
        gw = (0, Fw.useMemo)((() => Ew.map((ww => ({
          cosmetics: (0, Kw.e)(ww, Qw.byId),
          size: 1.15,
          YB: null,
          animation: pw.j
        })))), [Dw.Wt]),
        Ww = (0, Fw.useMemo)((() => ({
          figures: gw,
          shown: gw.map((() => !0))
        })), [gw]);
      return (0, ow.c)(hw, jw.d, Ww), (0, ew.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Ew.length,
          "--teamColour": null !== (Pw = null === (Uw = Ew[0]) || void 0 === Uw ? void 0 : Uw.colour) && void 0 !== Pw ? Pw : void 0
        },
        children: [(0, ew.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, ew.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: hw
          })
        }), (0, ew.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Ew.map((ww => (0, ew.jsxs)("div", {
            className: uw()("PostMatchWinnersName", {
              IsLocal: ww.isLocal
            }),
            children: [(0, ew.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ww.name
            }), (0, ew.jsx)(tw.b, {
              row: ww
            })]
          }, ww.index)))
        }), Zw > 0 && (0, ew.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Zw]
        })]
      })
    }))
  },
  41712: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(5645);

    function uw(ww, Pw, Uw) {
      const uw = (0, Fw.useRef)(null),
        {
          width: jw,
          height: pw
        } = (0, Dw.b)(ww);
      (0, Fw.useEffect)((() => {
        const Uw = Pw(ww.current);
        return uw.current = Uw, () => {
          Uw.close(), uw.current = null
        }
      }), [ww, Pw]), (0, Fw.useEffect)((() => {
        jw <= 0 || pw <= 0 || uw.current.resize(jw, pw)
      }), [jw, pw]), (0, Fw.useEffect)((() => {
        uw.current.show(Uw)
      }), [Uw])
    }
  },
  41692: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => tw,
      j: () => ow
    });
    var Fw = Uw(41699),
      Dw = Uw(41695);

    function uw(ww, Pw) {
      let [Uw, Fw, Dw] = ww;
      return [0, .5, 1].map((ww => ({
        timeFraction: ww,
        rotation: {
          HU: "catmull-rom-spline",
          point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
        }
      })))
    }

    function jw(ww, Pw, Uw) {
      return {
        sU: 3200,
        loop: !0,
        AU: {
          Root: {
            timeline: [0, .5, 1].map((ww => ({
              timeFraction: ww,
              position: {
                HU: "catmull-rom-spline",
                point: [0, .5 === ww ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ww => ({
              timeFraction: ww,
              rotation: {
                HU: "catmull-rom-spline",
                point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: uw(ww, Uw)
          },
          ArmRightMesh: {
            timeline: uw(Pw, -Uw)
          }
        }
      }
    }
    const pw = jw([0, 0, 0], [0, 0, 0], .07),
      ow = (0, Dw.b)((0, Fw.g)(pw), "mobIdle"),
      Lw = jw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Kw = jw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      tw = (0, Dw.b)((0, Fw.g)(Lw), "gunReady"),
      ew = (0, Dw.b)((0, Fw.g)(Kw), "gunAimed")
  },
  41695: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww, Pw) {
      return Fw.set(ww, Pw), ww
    }

    function uw(ww) {
      var Pw;
      return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);