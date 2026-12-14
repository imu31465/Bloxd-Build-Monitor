export const id = 300;
export const ids = [300];
export const modules = {
  53349: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      PostMatchWinners: () => WT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(37413),
      YT = NT(40153),
      GT = NT(40182),
      oT = NT(2541),
      VT = NT(40486),
      hT = NT(40489),
      mT = NT(1513);
    const WT = (0, dT.memo)((function(TT) {
      var wT, NT;
      let {
        view: yT
      } = TT;
      const WT = (0, oT.m)("players"),
        BT = (0, dT.useRef)(null),
        FT = yT.winners.slice(0, (0, VT.l)(yT)),
        RT = yT.winners.length - FT.length,
        ST = (0, dT.useMemo)((() => FT.map((TT => ({
          cosmetics: (0, VT.b)(TT, WT.byId),
          size: 1.15,
          uE: null,
          animation: YT.h
        })))), [yT.Kh]),
        AT = (0, dT.useMemo)((() => ({
          figures: ST,
          shown: ST.map((() => !0))
        })), [ST]);
      return (0, GT.b)(BT, xT.f, AT), (0, mT.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": FT.length,
          "--teamColour": null !== (wT = null === (NT = FT[0]) || void 0 === NT ? void 0 : NT.colour) && void 0 !== wT ? wT : void 0
        },
        children: [(0, mT.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, mT.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: BT
          })
        }), (0, mT.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: FT.map((TT => (0, mT.jsxs)("div", {
            className: rT()("PostMatchWinnersName", {
              IsLocal: TT.isLocal
            }),
            children: [(0, mT.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: TT.name
            }), (0, mT.jsx)(hT.b, {
              row: TT
            })]
          }, TT.index)))
        }), RT > 0 && (0, mT.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", RT]
        })]
      })
    }))
  },
  40182: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT
    });
    var dT = NT(78),
      yT = NT(5331);

    function rT(TT, wT, NT) {
      const rT = (0, dT.useRef)(null),
        {
          width: xT,
          height: YT
        } = (0, yT.d)(TT);
      (0, dT.useEffect)((() => {
        const NT = wT(TT.current);
        return rT.current = NT, () => {
          NT.close(), rT.current = null
        }
      }), [TT, wT]), (0, dT.useEffect)((() => {
        xT <= 0 || YT <= 0 || rT.current.resize(xT, YT)
      }), [xT, YT]), (0, dT.useEffect)((() => {
        rT.current.show(NT)
      }), [NT])
    }
  },
  40153: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => mT,
      e: () => hT,
      h: () => GT
    });
    var dT = NT(40161),
      yT = NT(40156);

    function rT(TT, wT) {
      let [NT, dT, yT] = TT;
      return [0, .5, 1].map((TT => ({
        timeFraction: TT,
        rotation: {
          zy: "catmull-rom-spline",
          point: [NT, dT, yT + (.5 === TT ? wT : 0)]
        }
      })))
    }

    function xT(TT, wT, NT) {
      return {
        iy: 3200,
        loop: !0,
        jy: {
          Root: {
            timeline: [0, .5, 1].map((TT => ({
              timeFraction: TT,
              position: {
                zy: "catmull-rom-spline",
                point: [0, .5 === TT ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((TT => ({
              timeFraction: TT,
              rotation: {
                zy: "catmull-rom-spline",
                point: [0, .25 === TT ? .12 : .75 === TT ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: rT(TT, NT)
          },
          ArmRightMesh: {
            timeline: rT(wT, -NT)
          }
        }
      }
    }
    const YT = xT([0, 0, 0], [0, 0, 0], .07),
      GT = (0, yT.d)((0, dT.e)(YT), "mobIdle"),
      oT = xT([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      VT = xT([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hT = (0, yT.d)((0, dT.e)(oT), "gunReady"),
      mT = (0, yT.d)((0, dT.e)(VT), "gunAimed")
  },
  40156: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT, wT) {
      return dT.set(TT, wT), TT
    }

    function rT(TT) {
      var wT;
      return null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);