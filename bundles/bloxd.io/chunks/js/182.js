export const id = 182;
export const ids = [182];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  54349: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Smp2OnboardingUi: () => tJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(40930),
      PJ = cJ(18),
      xJ = cJ(38177),
      FJ = cJ(3091),
      iJ = cJ(2072),
      hJ = cJ(3742),
      SJ = cJ(16),
      RJ = cJ(40924),
      CJ = cJ(1317);

    function tJ(JJ) {
      let {
        store: ZJ
      } = JJ;
      const cJ = function(JJ) {
          const [ZJ, cJ] = (0, eJ.useState)((() => JJ.get()));
          return (0, eJ.useEffect)((() => {
            const ZJ = PJ.j.subscribe(RJ.b, (JJ => {
              cJ(JJ)
            }));
            return cJ(JJ.get()), () => {
              PJ.j.unsubscribe(ZJ)
            }
          }), [JJ]), ZJ
        }(ZJ),
        sJ = (0, hJ.e)(),
        {
          openInGameMenuName: nJ,
          openEverythingMenuName: WJ
        } = (0, SJ.n)(["openInGameMenuName", "openEverythingMenuName"]),
        tJ = !sJ && null === nJ && null === WJ;
      (0, eJ.useEffect)((() => {
        ZJ.setShowing(tJ)
      }), [ZJ, tJ]);
      const pJ = Boolean(cJ.path);
      return (0, eJ.useEffect)((() => {
        if (pJ) return (0, FJ.f)()
      }), [pJ]), tJ ? (0, CJ.jsxs)(CJ.Fragment, {
        children: [cJ.path && (0, CJ.jsx)(xJ.g, {
          placement: "topRight",
          children: (0, CJ.jsx)(gJ, {
            path: cJ.path
          })
        }), cJ.reward && (0, CJ.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${RJ.c}ms`
          },
          children: [(0, CJ.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, CJ.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, CJ.jsx)(iJ.b, {
              itemName: cJ.reward.icon,
              amount: 1
            })
          }), (0, CJ.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, CJ.jsx)("strong", {
              children: cJ.reward.title
            }), (0, CJ.jsx)("span", {
              children: cJ.reward.text
            })]
          })]
        }, cJ.reward.id)]
      }) : null
    }

    function gJ(JJ) {
      let {
        path: ZJ
      } = JJ;
      const cJ = ZJ.steps[ZJ.step],
        eJ = (0, WJ.k)(cJ);
      return (0, CJ.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, CJ.jsx)("span", {
          className: "Smp2PathTitle",
          children: ZJ.title
        }), (0, CJ.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: ZJ.steps.map(((JJ, cJ) => (0, CJ.jsx)("span", {
            className: nJ()("Smp2PathSegment", {
              Filled: cJ < ZJ.step,
              Current: cJ === ZJ.step
            })
          }, JJ.key)))
        }), (0, CJ.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, CJ.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, CJ.jsx)(iJ.b, {
              itemName: cJ.icon,
              amount: 1
            })
          }), (0, CJ.jsx)("span", {
            className: "Smp2PathStepText",
            children: cJ.text
          }), eJ > 1 && (0, CJ.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [ZJ.progress, "/", eJ]
          })]
        }, `${ZJ.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);