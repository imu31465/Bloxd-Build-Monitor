export const id = 223;
export const ids = [223];
export const modules = {
  41984: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => Xe,
      h: () => Le,
      l: () => Ve,
      p: () => Re,
      q: () => de,
      r: () => He
    });
    var Me = Ne(38885),
      qe = Ne(4286),
      ye = Ne(4295),
      Ye = Ne(12690),
      te = Ne(1966),
      le = Ne(6700),
      se = Ne(64),
      Qe = Ne(80),
      xe = Ne(1411);

    function Re() {
      var ee;
      return (0, te.k)(qe.d, (0, qe.A)()), (0, xe.jsx)(xe.Fragment, {
        children: null === (ee = (0, qe.A)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Le(ee) {
      var Pe;
      let {
        show: Ne
      } = ee;
      (0, te.k)(qe.d, (0, qe.A)());
      const le = null === (Pe = (0, qe.A)()) || void 0 === Pe ? void 0 : Pe.menu;
      return (0, se.useEffect)((() => {
        var ee;
        Ne || (null === le || void 0 === le || null === (ee = le.onClose) || void 0 === ee || ee.call(le), (0, ye.n)())
      }), [Ne, le]), (0, se.useEffect)((() => Ne ? (0, Ye.f)(ye.v, ye.e) : void 0), [Ne]), (0, xe.jsx)(Me.d, {
        showing: Ne,
        globallyUniqueKey: "clientGameMenu",
        children: null === le || void 0 === le ? void 0 : le.content
      })
    }
    const me = new Map;

    function he(ee) {
      let Pe = me.get(ee);
      return Pe || (Pe = new le.e, me.set(ee, Pe)), Pe
    }

    function ue(ee) {
      let {
        placement: Pe = "bottom"
      } = ee;
      const Ne = (0, se.useRef)(null);
      return (0, se.useLayoutEffect)((() => he(Pe).claim(Ne.current)), [Pe]), (0, xe.jsx)("div", {
        ref: Ne,
        id: `clientGameHud-${Pe}`,
        style: {
          display: "contents"
        }
      })
    }

    function He(ee) {
      return (0, le.h)(he(ee))
    }

    function Xe(ee) {
      let {
        children: Pe,
        placement: Ne = "bottom"
      } = ee;
      const Me = He(Ne);
      return Me ? (0, Qe.createPortal)(Pe, Me) : null
    }
    const de = new le.e;

    function Ve() {
      const ee = (0, le.h)(de);
      return (0, xe.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, xe.jsx)(ue, {
          placement: "topCentre"
        })
      })
    }
  },
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  12690: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => qe
    });
    let Me = null;
    const qe = function(ee) {
        const Pe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Me = Pe, () => {
          Me === Pe && (Me = null)
        }
      },
      ye = () => {
        var ee;
        return null !== (ee = Me) && void 0 !== ee && ee.canCycle() ? Me.cycle : null
      }
  },
  68512: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      Smp2OnboardingUi: () => ue
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(66079),
      te = Ne(29),
      le = Ne(41984),
      se = Ne(4017),
      Qe = Ne(2814),
      xe = Ne(1623),
      Re = Ne(5353),
      Le = Ne(1381),
      me = Ne(66071),
      he = Ne(1411);

    function ue(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = function(ee) {
          const [Pe, Ne] = (0, Me.useState)((() => ee.get()));
          return (0, Me.useEffect)((() => {
            const Pe = te.l.subscribe(me.c, (ee => {
              Ne(ee)
            }));
            return Ne(ee.get()), () => {
              te.l.unsubscribe(Pe)
            }
          }), [ee]), Pe
        }(Pe),
        qe = (0, Re.b)(),
        ye = (0, Le.n)().length > 0,
        Ye = !qe && !ye;
      (0, Me.useEffect)((() => {
        Pe.setShowing(Ye)
      }), [Pe, Ye]);
      const ue = Boolean(Ne.path);
      return (0, Me.useEffect)((() => {
        if (ue) return (0, se.f)()
      }), [ue]), Ye ? (0, he.jsxs)(he.Fragment, {
        children: [Ne.path && (0, he.jsx)(le.f, {
          placement: "topRight",
          children: (0, he.jsx)(He, {
            path: Ne.path
          })
        }), Ne.reward && (0, he.jsxs)(xe.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${me.d}ms`
          },
          children: [(0, he.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, he.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, he.jsx)(Qe.c, {
              itemName: Ne.reward.icon,
              amount: 1
            })
          }), (0, he.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, he.jsx)("strong", {
              children: Ne.reward.title
            }), (0, he.jsx)("span", {
              children: Ne.reward.text
            })]
          })]
        }, Ne.reward.id)]
      }) : null
    }

    function He(ee) {
      let {
        path: Pe
      } = ee;
      const Ne = Pe.steps[Pe.step],
        Me = (0, Ye.p)(Ne);
      return (0, he.jsxs)(xe.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, he.jsx)("span", {
          className: "Smp2PathTitle",
          children: Pe.title
        }), (0, he.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Pe.steps.map(((ee, Ne) => (0, he.jsx)("span", {
            className: ye()("Smp2PathSegment", {
              Filled: Ne < Pe.step,
              Current: Ne === Pe.step
            })
          }, ee.key)))
        }), (0, he.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, he.jsx)(xe.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, he.jsx)(Qe.c, {
              itemName: Ne.icon,
              amount: 1
            })
          }), (0, he.jsx)("span", {
            className: "Smp2PathStepText",
            children: Ne.text
          }), Me > 1 && (0, he.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Pe.progress, "/", Me]
          })]
        }, `${Pe.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);