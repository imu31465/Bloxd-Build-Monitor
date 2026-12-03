export const id = 182;
export const ids = [182];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  56819: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Smp2OnboardingUi: () => LU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(42766),
      nU = FU(25),
      NU = FU(39947),
      dU = FU(3589),
      AU = FU(2539),
      oU = FU(4199),
      WU = FU(22),
      KU = FU(42762),
      xU = FU(1548);

    function LU(UU) {
      let {
        store: uU
      } = UU;
      const FU = function(UU) {
          const [uU, FU] = (0, tU.useState)((() => UU.get()));
          return (0, tU.useEffect)((() => {
            const uU = nU.h.subscribe(KU.d, (UU => {
              FU(UU)
            }));
            return FU(UU.get()), () => {
              nU.h.unsubscribe(uU)
            }
          }), [UU]), uU
        }(uU),
        aU = (0, oU.b)(),
        {
          openInGameMenuName: gU,
          openEverythingMenuName: pU
        } = (0, WU.m)(["openInGameMenuName", "openEverythingMenuName"]),
        LU = !aU && null === gU && null === pU;
      (0, tU.useEffect)((() => {
        uU.setShowing(LU)
      }), [uU, LU]);
      const bU = Boolean(FU.path);
      return (0, tU.useEffect)((() => {
        if (bU) return (0, dU.g)()
      }), [bU]), LU ? (0, xU.jsxs)(xU.Fragment, {
        children: [FU.path && (0, xU.jsx)(NU.g, {
          placement: "topRight",
          children: (0, xU.jsx)(eU, {
            path: FU.path
          })
        }), FU.reward && (0, xU.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${KU.f}ms`
          },
          children: [(0, xU.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, xU.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, xU.jsx)(AU.e, {
              itemName: FU.reward.icon,
              amount: 1
            })
          }), (0, xU.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, xU.jsx)("strong", {
              children: FU.reward.title
            }), (0, xU.jsx)("span", {
              children: FU.reward.text
            })]
          })]
        }, FU.reward.id)]
      }) : null
    }

    function eU(UU) {
      let {
        path: uU
      } = UU;
      const FU = uU.steps[uU.step],
        tU = (0, pU.n)(FU);
      return (0, xU.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, xU.jsx)("span", {
          className: "Smp2PathTitle",
          children: uU.title
        }), (0, xU.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: uU.steps.map(((UU, FU) => (0, xU.jsx)("span", {
            className: gU()("Smp2PathSegment", {
              Filled: FU < uU.step,
              Current: FU === uU.step
            })
          }, UU.key)))
        }), (0, xU.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, xU.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, xU.jsx)(AU.e, {
              itemName: FU.icon,
              amount: 1
            })
          }), (0, xU.jsx)("span", {
            className: "Smp2PathStepText",
            children: FU.text
          }), tU > 1 && (0, xU.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [uU.progress, "/", tU]
          })]
        }, `${uU.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);