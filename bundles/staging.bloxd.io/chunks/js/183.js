export const id = 183;
export const ids = [183];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  55414: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Smp2OnboardingUi: () => me
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(41953),
      Qe = Pe(26),
      Fe = Pe(39134),
      ge = Pe(3303),
      Ue = Pe(2261),
      Ke = Pe(3817),
      ke = Pe(24),
      ie = Pe(41951),
      de = Pe(1456);

    function me(ee) {
      let {
        store: Me
      } = ee;
      const Pe = function(ee) {
          const [Me, Pe] = (0, Be.useState)((() => ee.get()));
          return (0, Be.useEffect)((() => {
            const Me = Qe.i.subscribe(ie.c, (ee => {
              Pe(ee)
            }));
            return Pe(ee.get()), () => {
              Qe.i.unsubscribe(Me)
            }
          }), [ee]), Me
        }(Me),
        fe = (0, Ke.e)(),
        {
          openInGameMenuName: Ee,
          openEverythingMenuName: Ne
        } = (0, ke.o)(["openInGameMenuName", "openEverythingMenuName"]),
        me = !fe && null === Ee && null === Ne;
      (0, Be.useEffect)((() => {
        Me.setShowing(me)
      }), [Me, me]);
      const Re = Boolean(Pe.path);
      return (0, Be.useEffect)((() => {
        if (Re) return (0, ge.f)()
      }), [Re]), me ? (0, de.jsxs)(de.Fragment, {
        children: [Pe.path && (0, de.jsx)(Fe.i, {
          placement: "topRight",
          children: (0, de.jsx)(Oe, {
            path: Pe.path
          })
        }), Pe.reward && (0, de.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${ie.g}ms`
          },
          children: [(0, de.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, de.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, de.jsx)(Ue.d, {
              itemName: Pe.reward.icon,
              amount: 1
            })
          }), (0, de.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, de.jsx)("strong", {
              children: Pe.reward.title
            }), (0, de.jsx)("span", {
              children: Pe.reward.text
            })]
          })]
        }, Pe.reward.id)]
      }) : null
    }

    function Oe(ee) {
      let {
        path: Me
      } = ee;
      const Pe = Me.steps[Me.step],
        Be = (0, Ne.n)(Pe);
      return (0, de.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, de.jsx)("span", {
          className: "Smp2PathTitle",
          children: Me.title
        }), (0, de.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Me.steps.map(((ee, Pe) => (0, de.jsx)("span", {
            className: Ee()("Smp2PathSegment", {
              Filled: Pe < Me.step,
              Current: Pe === Me.step
            })
          }, ee.key)))
        }), (0, de.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, de.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, de.jsx)(Ue.d, {
              itemName: Pe.icon,
              amount: 1
            })
          }), (0, de.jsx)("span", {
            className: "Smp2PathStepText",
            children: Pe.text
          }), Be > 1 && (0, de.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Me.progress, "/", Be]
          })]
        }, `${Me.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);