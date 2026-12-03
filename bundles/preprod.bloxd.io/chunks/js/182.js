export const id = 182;
export const ids = [182];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  56641: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Smp2OnboardingUi: () => qI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(42603),
      gI = sI(35),
      MI = sI(39761),
      OI = sI(3572),
      lI = sI(2579),
      AI = sI(4157),
      cI = sI(30),
      zI = sI(42595),
      JI = sI(1575);

    function qI(II) {
      let {
        store: RI
      } = II;
      const sI = function(II) {
          const [RI, sI] = (0, WI.useState)((() => II.get()));
          return (0, WI.useEffect)((() => {
            const RI = gI.m.subscribe(zI.b, (II => {
              sI(II)
            }));
            return sI(II.get()), () => {
              gI.m.unsubscribe(RI)
            }
          }), [II]), RI
        }(RI),
        QI = (0, AI.e)(),
        {
          openInGameMenuName: TI,
          openEverythingMenuName: eI
        } = (0, cI.n)(["openInGameMenuName", "openEverythingMenuName"]),
        qI = !QI && null === TI && null === eI;
      (0, WI.useEffect)((() => {
        RI.setShowing(qI)
      }), [RI, qI]);
      const wI = Boolean(sI.path);
      return (0, WI.useEffect)((() => {
        if (wI) return (0, OI.e)()
      }), [wI]), qI ? (0, JI.jsxs)(JI.Fragment, {
        children: [sI.path && (0, JI.jsx)(MI.d, {
          placement: "topRight",
          children: (0, JI.jsx)(XI, {
            path: sI.path
          })
        }), sI.reward && (0, JI.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${zI.d}ms`
          },
          children: [(0, JI.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, JI.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, JI.jsx)(lI.d, {
              itemName: sI.reward.icon,
              amount: 1
            })
          }), (0, JI.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, JI.jsx)("strong", {
              children: sI.reward.title
            }), (0, JI.jsx)("span", {
              children: sI.reward.text
            })]
          })]
        }, sI.reward.id)]
      }) : null
    }

    function XI(II) {
      let {
        path: RI
      } = II;
      const sI = RI.steps[RI.step],
        WI = (0, eI.i)(sI);
      return (0, JI.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, JI.jsx)("span", {
          className: "Smp2PathTitle",
          children: RI.title
        }), (0, JI.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: RI.steps.map(((II, sI) => (0, JI.jsx)("span", {
            className: TI()("Smp2PathSegment", {
              Filled: sI < RI.step,
              Current: sI === RI.step
            })
          }, II.key)))
        }), (0, JI.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, JI.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, JI.jsx)(lI.d, {
              itemName: sI.icon,
              amount: 1
            })
          }), (0, JI.jsx)("span", {
            className: "Smp2PathStepText",
            children: sI.text
          }), WI > 1 && (0, JI.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [RI.progress, "/", WI]
          })]
        }, `${RI.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);