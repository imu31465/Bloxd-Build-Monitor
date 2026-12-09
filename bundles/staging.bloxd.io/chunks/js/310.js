export const id = 310;
export const ids = [310];
export const modules = {
  56926: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      PostMatchWinners: () => we
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(37179),
      ne = je(56928),
      Ye = je(56931),
      re = je(2434),
      oe = je(40447),
      Ke = je(40463),
      ie = je(1515);

    function Ae(ee) {
      return Re.f.openMobLineup(ee)
    }
    const we = (0, le.memo)((function(ee) {
      var Qe, je;
      let {
        view: Me
      } = ee;
      const Re = (0, re.m)("players"),
        we = (0, le.useRef)(null),
        fe = Me.winners.slice(0, (0, oe.l)(Me)),
        Ne = Me.winners.length - fe.length,
        Pe = (0, le.useMemo)((() => fe.map((ee => ({
          cosmetics: (0, oe.c)(ee, Re.byId),
          size: 1.15,
          YL: null,
          animation: ne.h
        })))), [Me.cK]),
        me = (0, le.useMemo)((() => ({
          figures: Pe,
          shown: Pe.map((() => !0))
        })), [Pe]);
      return (0, Ye.b)(we, Ae, me), (0, ie.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": fe.length,
          "--teamColour": null !== (Qe = null === (je = fe[0]) || void 0 === je ? void 0 : je.colour) && void 0 !== Qe ? Qe : void 0
        },
        children: [(0, ie.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, ie.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: we
          })
        }), (0, ie.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: fe.map((ee => (0, ie.jsxs)("div", {
            className: ae()("PostMatchWinnersName", {
              IsLocal: ee.isLocal
            }),
            children: [(0, ie.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ee.name
            }), (0, ie.jsx)(Ke.b, {
              row: ee
            })]
          }, ee.index)))
        }), Ne > 0 && (0, ie.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", Ne]
        })]
      })
    }))
  },
  56931: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(69),
      Me = je(4941);

    function ae(ee, Qe, je) {
      const ae = (0, le.useRef)(null),
        {
          width: Re,
          height: ne
        } = (0, Me.e)(ee);
      (0, le.useEffect)((() => {
        const je = Qe(ee.current);
        return ae.current = je, () => {
          je.close(), ae.current = null
        }
      }), [ee, Qe]), (0, le.useEffect)((() => {
        Re <= 0 || ne <= 0 || ae.current.resize(Re, ne)
      }), [Re, ne]), (0, le.useEffect)((() => {
        ae.current.show(je)
      }), [je])
    }
  },
  56928: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      f: () => Ke,
      h: () => Ye
    });
    var le = je(40982),
      Me = je(42615);

    function ae(ee, Qe) {
      let [je, le, Me] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          Le: "catmull-rom-spline",
          point: [je, le, Me + (.5 === ee ? Qe : 0)]
        }
      })))
    }

    function Re(ee, Qe, je) {
      return {
        Fe: 3200,
        loop: !0,
        te: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                Le: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                Le: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ae(ee, je)
          },
          ArmRightMesh: {
            timeline: ae(Qe, -je)
          }
        }
      }
    }
    const ne = Re([0, 0, 0], [0, 0, 0], .07),
      Ye = (0, Me.c)((0, le.d)(ne), "mobIdle"),
      re = Re([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      oe = Re([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ke = (0, Me.c)((0, le.d)(re), "gunReady"),
      ie = (0, Me.c)((0, le.d)(oe), "gunAimed")
  },
  42615: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae
    });
    const le = new WeakMap;

    function Me(ee, Qe) {
      return le.set(ee, Qe), ee
    }

    function ae(ee) {
      var Qe;
      return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);