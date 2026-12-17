export const id = 223;
export const ids = [223];
export const modules = {
  42433: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      g: () => fU,
      i: () => lU,
      l: () => HU,
      p: () => AU,
      r: () => tU,
      s: () => zU
    });
    var nU = eU(39368),
      FU = eU(4375),
      OU = eU(4383),
      pU = eU(12883),
      KU = eU(1970),
      TU = eU(6818),
      wU = eU(70),
      qU = eU(91),
      uU = eU(1435);

    function AU() {
      var UU;
      return (0, KU.i)(FU.f, (0, FU.z)()), (0, uU.jsx)(uU.Fragment, {
        children: null === (UU = (0, FU.z)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function lU(UU) {
      var jU;
      let {
        show: eU
      } = UU;
      (0, KU.i)(FU.f, (0, FU.z)());
      const TU = null === (jU = (0, FU.z)()) || void 0 === jU ? void 0 : jU.menu;
      return (0, wU.useEffect)((() => {
        var UU;
        eU || (null === TU || void 0 === TU || null === (UU = TU.onClose) || void 0 === UU || UU.call(TU), (0, OU.l)())
      }), [eU, TU]), (0, wU.useEffect)((() => eU ? (0, pU.f)(OU.t, OU.e) : void 0), [eU]), (0, uU.jsx)(nU.c, {
        showing: eU,
        globallyUniqueKey: "clientGameMenu",
        children: null === TU || void 0 === TU ? void 0 : TU.content
      })
    }
    const JU = new Map;

    function WU(UU) {
      let jU = JU.get(UU);
      return jU || (jU = new TU.d, JU.set(UU, jU)), jU
    }

    function aU(UU) {
      let {
        placement: jU = "bottom"
      } = UU;
      const eU = (0, wU.useRef)(null);
      return (0, wU.useLayoutEffect)((() => WU(jU).claim(eU.current)), [jU]), (0, uU.jsx)("div", {
        ref: eU,
        id: `clientGameHud-${jU}`,
        style: {
          display: "contents"
        }
      })
    }

    function zU(UU) {
      return (0, TU.f)(WU(UU))
    }

    function fU(UU) {
      let {
        children: jU,
        placement: eU = "bottom"
      } = UU;
      const nU = zU(eU);
      return nU ? (0, qU.createPortal)(jU, nU) : null
    }
    const tU = new TU.d;

    function HU() {
      const UU = (0, TU.f)(tU);
      return (0, uU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, uU.jsx)(aU, {
          placement: "topCentre"
        })
      })
    }
  },
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  12883: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => FU
    });
    let nU = null;
    const FU = function(UU) {
        const jU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return nU = jU, () => {
          nU === jU && (nU = null)
        }
      },
      OU = () => {
        var UU;
        return null !== (UU = nU) && void 0 !== UU && UU.canCycle() ? nU.cycle : null
      }
  },
  69085: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      Smp2OnboardingUi: () => aU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(66630),
      KU = eU(22),
      TU = eU(42433),
      wU = eU(4070),
      qU = eU(2841),
      uU = eU(1621),
      AU = eU(5438),
      lU = eU(1414),
      JU = eU(66627),
      WU = eU(1435);

    function aU(UU) {
      let {
        store: jU
      } = UU;
      const eU = function(UU) {
          const [jU, eU] = (0, nU.useState)((() => UU.get()));
          return (0, nU.useEffect)((() => {
            const jU = KU.m.subscribe(JU.b, (UU => {
              eU(UU)
            }));
            return eU(UU.get()), () => {
              KU.m.unsubscribe(jU)
            }
          }), [UU]), jU
        }(jU),
        FU = (0, AU.e)(),
        OU = (0, lU.i)().length > 0,
        pU = !FU && !OU;
      (0, nU.useEffect)((() => {
        jU.setShowing(pU)
      }), [jU, pU]);
      const aU = Boolean(eU.path);
      return (0, nU.useEffect)((() => {
        if (aU) return (0, wU.g)()
      }), [aU]), pU ? (0, WU.jsxs)(WU.Fragment, {
        children: [eU.path && (0, WU.jsx)(TU.g, {
          placement: "topRight",
          children: (0, WU.jsx)(zU, {
            path: eU.path
          })
        }), eU.reward && (0, WU.jsxs)(uU.c, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${JU.e}ms`
          },
          children: [(0, WU.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, WU.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, WU.jsx)(qU.c, {
              itemName: eU.reward.icon,
              amount: 1
            })
          }), (0, WU.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, WU.jsx)("strong", {
              children: eU.reward.title
            }), (0, WU.jsx)("span", {
              children: eU.reward.text
            })]
          })]
        }, eU.reward.id)]
      }) : null
    }

    function zU(UU) {
      let {
        path: jU
      } = UU;
      const eU = jU.steps[jU.step],
        nU = (0, pU.m)(eU);
      return (0, WU.jsxs)(uU.c, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, WU.jsx)("span", {
          className: "Smp2PathTitle",
          children: jU.title
        }), (0, WU.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: jU.steps.map(((UU, eU) => (0, WU.jsx)("span", {
            className: OU()("Smp2PathSegment", {
              Filled: eU < jU.step,
              Current: eU === jU.step
            })
          }, UU.key)))
        }), (0, WU.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, WU.jsx)(uU.c, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, WU.jsx)(qU.c, {
              itemName: eU.icon,
              amount: 1
            })
          }), (0, WU.jsx)("span", {
            className: "Smp2PathStepText",
            children: eU.text
          }), nU > 1 && (0, WU.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [jU.progress, "/", nU]
          })]
        }, `${jU.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);