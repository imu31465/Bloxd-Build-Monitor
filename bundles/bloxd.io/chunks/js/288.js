export const id = 288;
export const ids = [288];
export const modules = {
  54947: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      PostMatchWinners: () => me
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(36198),
      Qe = Pe(54953),
      Fe = Pe(54957),
      ge = Pe(2306),
      Ue = Pe(1355),
      Ke = Pe(39151),
      ke = Pe(39160),
      ie = Pe(1456);

    function de(ee) {
      return Ne.i.openMobLineup(ee)
    }
    const me = (0, Be.memo)((function(ee) {
      var Me, Pe;
      let {
        view: fe
      } = ee;
      const {
        t: Ne
      } = (0, Ue.A)(), me = (0, ge.h)("players"), Oe = (0, Be.useRef)(null), Re = fe.winners.slice(0, (0, Ke.m)(fe)), ue = fe.winners.length - Re.length, Ze = (0, Be.useMemo)((() => Re.map((ee => ({
        cosmetics: (0, Ke.c)(ee, me.byId),
        size: .8,
        eJ: null,
        animation: Qe.l
      })))), [fe.BK]), Se = (0, Be.useMemo)((() => ({
        figures: Ze,
        shown: Ze.map((() => !0))
      })), [Ze]);
      return (0, Fe.d)(Oe, de, Se), (0, ie.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Re.length,
          "--teamColour": null !== (Me = null === (Pe = Re[0]) || void 0 === Pe ? void 0 : Pe.colour) && void 0 !== Me ? Me : void 0
        },
        children: [(0, ie.jsx)("div", {
          className: "PostMatchWinnersTitle SmallTextBold",
          children: void 0 !== fe.winningGroup && "coop" !== fe.BK.outcome ? (0, ie.jsx)(ke.j, {
            BK: fe.BK,
            group: fe.winningGroup
          }) : Ne(1 === fe.winners.length ? "postMatch:winner" : "postMatch:winners")
        }), (0, ie.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, ie.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Oe
          })
        }), (0, ie.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Re.map((ee => (0, ie.jsxs)("div", {
            className: Ee()("PostMatchWinnersName", {
              IsLocal: ee.isLocal
            }),
            children: [(0, ie.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: ee.name
            }), (0, ie.jsx)(ke.e, {
              row: ee
            })]
          }, ee.index)))
        }), ue > 0 && (0, ie.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", ue]
        })]
      })
    }))
  },
  54957: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(4009);

    function Ee(ee, Me, Pe) {
      const Ee = (0, Be.useRef)(null),
        {
          width: Ne,
          height: Qe
        } = (0, fe.b)(ee);
      (0, Be.useEffect)((() => {
        const Pe = Me(ee.current);
        return Ee.current = Pe, () => {
          Pe.close(), Ee.current = null
        }
      }), [ee, Me]), (0, Be.useEffect)((() => {
        Ne <= 0 || Qe <= 0 || Ee.current.resize(Ne, Qe)
      }), [Ne, Qe]), (0, Be.useEffect)((() => {
        Ee.current.show(Pe)
      }), [Pe])
    }
  },
  54953: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ke,
      h: () => Ke,
      l: () => Fe
    });
    var Be = Pe(39621),
      fe = Pe(41247);

    function Ee(ee, Me) {
      let [Pe, Be, fe] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          eN: "catmull-rom-spline",
          point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
        }
      })))
    }

    function Ne(ee, Me, Pe) {
      return {
        cE: 3200,
        loop: !0,
        sE: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                eN: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                eN: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ee(ee, Pe)
          },
          ArmRightMesh: {
            timeline: Ee(Me, -Pe)
          }
        }
      }
    }
    const Qe = Ne([0, 0, 0], [0, 0, 0], .07),
      Fe = (0, fe.c)((0, Be.h)(Qe), "mobIdle"),
      ge = Ne([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Ue = Ne([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ke = (0, fe.c)((0, Be.h)(ge), "gunReady"),
      ke = (0, fe.c)((0, Be.h)(Ue), "gunAimed")
  },
  41247: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee, Me) {
      return Be.set(ee, Me), ee
    }

    function Ee(ee) {
      var Me;
      return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);