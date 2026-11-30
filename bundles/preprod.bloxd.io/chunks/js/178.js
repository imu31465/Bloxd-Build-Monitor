export const id = 178;
export const ids = [178];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  54628: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Smp2OnboardingUi: () => rC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(41432),
      KC = lC(29),
      LC = lC(38756),
      vC = lC(3353),
      bC = lC(2203),
      cC = lC(3875),
      hC = lC(22),
      kC = lC(41423),
      QC = lC(1431);

    function rC(CC) {
      let {
        store: DC
      } = CC;
      const lC = function(CC) {
          const [DC, lC] = (0, oC.useState)((() => CC.get()));
          return (0, oC.useEffect)((() => {
            const DC = KC.h.subscribe(kC.d, (CC => {
              lC(CC)
            }));
            return lC(CC.get()), () => {
              KC.h.unsubscribe(DC)
            }
          }), [CC]), DC
        }(DC),
        aC = (0, cC.c)(),
        {
          openInGameMenuName: PC,
          openEverythingMenuName: AC
        } = (0, hC.n)(["openInGameMenuName", "openEverythingMenuName"]),
        rC = !aC && null === PC && null === AC;
      (0, oC.useEffect)((() => {
        DC.setShowing(rC)
      }), [DC, rC]);
      const iC = Boolean(lC.path);
      return (0, oC.useEffect)((() => {
        if (iC) return (0, vC.g)()
      }), [iC]), rC ? (0, QC.jsxs)(QC.Fragment, {
        children: [lC.path && (0, QC.jsx)(LC.f, {
          placement: "topRight",
          children: (0, QC.jsx)(yC, {
            path: lC.path
          })
        }), lC.reward && (0, QC.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${kC.e}ms`
          },
          children: [(0, QC.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, QC.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, QC.jsx)(bC.c, {
              itemName: lC.reward.icon,
              amount: 1
            })
          }), (0, QC.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, QC.jsx)("strong", {
              children: lC.reward.title
            }), (0, QC.jsx)("span", {
              children: lC.reward.text
            })]
          })]
        }, lC.reward.id)]
      }) : null
    }

    function yC(CC) {
      let {
        path: DC
      } = CC;
      const lC = DC.steps[DC.step],
        oC = (0, AC.p)(lC);
      return (0, QC.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, QC.jsx)("span", {
          className: "Smp2PathTitle",
          children: DC.title
        }), (0, QC.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: DC.steps.map(((CC, lC) => (0, QC.jsx)("span", {
            className: PC()("Smp2PathSegment", {
              Filled: lC < DC.step,
              Current: lC === DC.step
            })
          }, CC.key)))
        }), (0, QC.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, QC.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, QC.jsx)(bC.c, {
              itemName: lC.icon,
              amount: 1
            })
          }), (0, QC.jsx)("span", {
            className: "Smp2PathStepText",
            children: lC.text
          }), oC > 1 && (0, QC.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [DC.progress, "/", oC]
          })]
        }, `${DC.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);