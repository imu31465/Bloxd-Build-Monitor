export const id = 216;
export const ids = [216];
export const modules = {
  42458: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      f: () => HI,
      i: () => eI,
      l: () => hI,
      p: () => kI,
      s: () => qI,
      v: () => XI
    });
    var pI = iI(39038),
      rI = iI(4411),
      mI = iI(4420),
      EI = iI(12267),
      gI = iI(2002),
      wI = iI(6727),
      MI = iI(66),
      uI = iI(88),
      xI = iI(1453);

    function kI() {
      var II;
      return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
        children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
      })
    }

    function eI(II) {
      var JI;
      let {
        show: iI
      } = II;
      (0, gI.h)(rI.d, (0, rI.C)());
      const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
      }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
        showing: iI,
        globallyUniqueKey: "clientGameMenu",
        children: null === wI || void 0 === wI ? void 0 : wI.content
      })
    }
    const PI = new Map;

    function DI(II) {
      let JI = PI.get(II);
      return JI || (JI = new wI.d, PI.set(II, JI)), JI
    }

    function LI(II) {
      let {
        placement: JI = "bottom"
      } = II;
      const iI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => DI(JI).claim(iI.current)), [JI]), (0, xI.jsx)("div", {
        ref: iI,
        id: `clientGameHud-${JI}`,
        style: {
          display: "contents"
        }
      })
    }

    function XI(II) {
      return (0, wI.g)(DI(II))
    }

    function HI(II) {
      let {
        children: JI,
        placement: iI = "bottom"
      } = II;
      const pI = XI(iI);
      return pI ? (0, uI.createPortal)(JI, pI) : null
    }
    const qI = new wI.d;

    function hI() {
      const II = (0, wI.g)(qI);
      return (0, xI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, xI.jsx)(LI, {
          placement: "topCentre"
        })
      })
    }
  },
  39038: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(7082),
      rI = iI(7064);

    function mI(II) {
      let {
        children: JI,
        showing: iI,
        globallyUniqueKey: mI,
        alwaysMountChildren: EI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: wI = !1
      } = II;
      return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
    }
  },
  12267: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      g: () => rI
    });
    let pI = null;
    const rI = function(II) {
        const JI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pI = JI, () => {
          pI === JI && (pI = null)
        }
      },
      mI = () => {
        var II;
        return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
      }
  },
  69275: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      Smp2OnboardingUi: () => LI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(66950),
      gI = iI(19),
      wI = iI(42458),
      MI = iI(4096),
      uI = iI(2821),
      xI = iI(1639),
      kI = iI(5438),
      eI = iI(1429),
      PI = iI(66948),
      DI = iI(1453);

    function LI(II) {
      let {
        store: JI
      } = II;
      const iI = function(II) {
          const [JI, iI] = (0, pI.useState)((() => II.get()));
          return (0, pI.useEffect)((() => {
            const JI = gI.p.subscribe(PI.b, (II => {
              iI(II)
            }));
            return iI(II.get()), () => {
              gI.p.unsubscribe(JI)
            }
          }), [II]), JI
        }(JI),
        rI = (0, kI.c)(),
        mI = (0, eI.f)().length > 0,
        EI = !rI && !mI;
      (0, pI.useEffect)((() => {
        JI.setShowing(EI)
      }), [JI, EI]);
      const LI = Boolean(iI.path);
      return (0, pI.useEffect)((() => {
        if (LI) return (0, MI.d)()
      }), [LI]), EI ? (0, DI.jsxs)(DI.Fragment, {
        children: [iI.path && (0, DI.jsx)(wI.f, {
          placement: "topRight",
          children: (0, DI.jsx)(XI, {
            path: iI.path
          })
        }), iI.reward && (0, DI.jsxs)(xI.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${PI.c}ms`
          },
          children: [(0, DI.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, DI.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, DI.jsx)(uI.e, {
              itemName: iI.reward.icon,
              amount: 1
            })
          }), (0, DI.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, DI.jsx)("strong", {
              children: iI.reward.title
            }), (0, DI.jsx)("span", {
              children: iI.reward.text
            })]
          })]
        }, iI.reward.id)]
      }) : null
    }

    function XI(II) {
      let {
        path: JI
      } = II;
      const iI = JI.steps[JI.step],
        pI = (0, EI.l)(iI);
      return (0, DI.jsxs)(xI.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, DI.jsx)("span", {
          className: "Smp2PathTitle",
          children: JI.title
        }), (0, DI.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: JI.steps.map(((II, iI) => (0, DI.jsx)("span", {
            className: mI()("Smp2PathSegment", {
              Filled: iI < JI.step,
              Current: iI === JI.step
            })
          }, II.key)))
        }), (0, DI.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, DI.jsx)(xI.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, DI.jsx)(uI.e, {
              itemName: iI.icon,
              amount: 1
            })
          }), (0, DI.jsx)("span", {
            className: "Smp2PathStepText",
            children: iI.text
          }), pI > 1 && (0, DI.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [JI.progress, "/", pI]
          })]
        }, `${JI.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);