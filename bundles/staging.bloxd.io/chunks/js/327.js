export const id = 327;
export const ids = [327];
export const modules = {
  55044: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      PostMatchWinners: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(38992),
      te = Ne(41703),
      le = Ne(41735),
      se = Ne(2705),
      Qe = Ne(41997),
      xe = Ne(42006),
      Re = Ne(1411);
    const Le = (0, Me.memo)((function(ee) {
      var Pe, Ne;
      let {
        view: qe
      } = ee;
      const Le = (0, se.m)("players"),
        me = (0, Me.useRef)(null),
        he = qe.winners.slice(0, (0, Qe.n)(qe)),
        ue = qe.winners.length - he.length,
        He = (0, Me.useMemo)((() => he.map((ee => ({
          cosmetics: (0, Qe.d)(ee, Le.byId),
          size: 1.15,
          aK: null,
          animation: te.i
        })))), [qe.Tx]),
        Xe = (0, Me.useMemo)((() => ({
          figures: He,
          shown: He.map((() => !0))
        })), [He]);
      return (0, le.d)(me, Ye.e, Xe), (0, Re.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": he.length,
          "--teamColour": null !== (Pe = null === (Ne = he[0]) || void 0 === Ne ? void 0 : Ne.colour) && void 0 !== Pe ? Pe : void 0
        },
        children: [(0, Re.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, Re.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: me
          })
        }), (0, Re.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: he.map((ee => (0, Re.jsxs)("div", {
            className: ye()("PostMatchWinnersName", {
              IsLocal: ee.isLocal
            }),
            children: [(0, Re.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ee.name
            }), (0, Re.jsx)(xe.c, {
              row: ee
            })]
          }, ee.index)))
        }), ue > 0 && (0, Re.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", ue]
        })]
      })
    }))
  },
  41735: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(64),
      qe = Ne(5714);

    function ye(ee, Pe, Ne) {
      const ye = (0, Me.useRef)(null),
        {
          width: Ye,
          height: te
        } = (0, qe.b)(ee);
      (0, Me.useEffect)((() => {
        const Ne = Pe(ee.current);
        return ye.current = Ne, () => {
          Ne.close(), ye.current = null
        }
      }), [ee, Pe]), (0, Me.useEffect)((() => {
        Ye <= 0 || te <= 0 || ye.current.resize(Ye, te)
      }), [Ye, te]), (0, Me.useEffect)((() => {
        ye.current.show(Ne)
      }), [Ne])
    }
  },
  41703: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      f: () => xe,
      i: () => le
    });
    var Me = Ne(41715),
      qe = Ne(41709);

    function ye(ee, Pe) {
      let [Ne, Me, qe] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          iy: "catmull-rom-spline",
          point: [Ne, Me, qe + (.5 === ee ? Pe : 0)]
        }
      })))
    }

    function Ye(ee, Pe, Ne) {
      return {
        gy: 3200,
        loop: !0,
        By: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                iy: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                iy: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ye(ee, Ne)
          },
          ArmRightMesh: {
            timeline: ye(Pe, -Ne)
          }
        }
      }
    }
    const te = Ye([0, 0, 0], [0, 0, 0], .07),
      le = (0, qe.e)((0, Me.d)(te), "mobIdle"),
      se = Ye([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Qe = Ye([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xe = (0, qe.e)((0, Me.d)(se), "gunReady"),
      Re = (0, qe.e)((0, Me.d)(Qe), "gunAimed")
  },
  41709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      i: () => ye
    });
    const Me = new WeakMap;

    function qe(ee, Pe) {
      return Me.set(ee, Pe), ee
    }

    function ye(ee) {
      var Pe;
      return null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);