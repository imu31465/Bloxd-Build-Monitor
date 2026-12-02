export const id = 182;
export const ids = [182];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  56197: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      Smp2OnboardingUi: () => mU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(42370),
      kU = yU(28),
      MU = yU(39550),
      ZU = yU(3513),
      nU = yU(2325),
      TU = yU(4084),
      hU = yU(21),
      PU = yU(42364),
      pU = yU(1548);

    function mU(UU) {
      let {
        store: oU
      } = UU;
      const yU = function(UU) {
          const [oU, yU] = (0, qU.useState)((() => UU.get()));
          return (0, qU.useEffect)((() => {
            const oU = kU.m.subscribe(PU.b, (UU => {
              yU(UU)
            }));
            return yU(UU.get()), () => {
              kU.m.unsubscribe(oU)
            }
          }), [UU]), oU
        }(oU),
        RU = (0, TU.b)(),
        {
          openInGameMenuName: DU,
          openEverythingMenuName: VU
        } = (0, hU.q)(["openInGameMenuName", "openEverythingMenuName"]),
        mU = !RU && null === DU && null === VU;
      (0, qU.useEffect)((() => {
        oU.setShowing(mU)
      }), [oU, mU]);
      const wU = Boolean(yU.path);
      return (0, qU.useEffect)((() => {
        if (wU) return (0, ZU.e)()
      }), [wU]), mU ? (0, pU.jsxs)(pU.Fragment, {
        children: [yU.path && (0, pU.jsx)(MU.d, {
          placement: "topRight",
          children: (0, pU.jsx)(CU, {
            path: yU.path
          })
        }), yU.reward && (0, pU.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${PU.e}ms`
          },
          children: [(0, pU.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, pU.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, pU.jsx)(nU.d, {
              itemName: yU.reward.icon,
              amount: 1
            })
          }), (0, pU.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, pU.jsx)("strong", {
              children: yU.reward.title
            }), (0, pU.jsx)("span", {
              children: yU.reward.text
            })]
          })]
        }, yU.reward.id)]
      }) : null
    }

    function CU(UU) {
      let {
        path: oU
      } = UU;
      const yU = oU.steps[oU.step],
        qU = (0, VU.p)(yU);
      return (0, pU.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, pU.jsx)("span", {
          className: "Smp2PathTitle",
          children: oU.title
        }), (0, pU.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: oU.steps.map(((UU, yU) => (0, pU.jsx)("span", {
            className: DU()("Smp2PathSegment", {
              Filled: yU < oU.step,
              Current: yU === oU.step
            })
          }, UU.key)))
        }), (0, pU.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, pU.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, pU.jsx)(nU.d, {
              itemName: yU.icon,
              amount: 1
            })
          }), (0, pU.jsx)("span", {
            className: "Smp2PathStepText",
            children: yU.text
          }), qU > 1 && (0, pU.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [oU.progress, "/", qU]
          })]
        }, `${oU.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);