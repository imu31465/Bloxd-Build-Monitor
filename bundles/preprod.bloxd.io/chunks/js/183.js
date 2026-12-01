export const id = 183;
export const ids = [183];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  55153: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Smp2OnboardingUi: () => sF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(41778),
      tF = pF(23),
      KF = pF(38984),
      zF = pF(3290),
      CF = pF(2211),
      qF = pF(3848),
      gF = pF(20),
      iF = pF(41773),
      lF = pF(1429);

    function sF(FF) {
      let {
        store: jF
      } = FF;
      const pF = function(FF) {
          const [jF, pF] = (0, HF.useState)((() => FF.get()));
          return (0, HF.useEffect)((() => {
            const jF = tF.l.subscribe(iF.e, (FF => {
              pF(FF)
            }));
            return pF(FF.get()), () => {
              tF.l.unsubscribe(jF)
            }
          }), [FF]), jF
        }(jF),
        oF = (0, qF.e)(),
        {
          openInGameMenuName: vF,
          openEverythingMenuName: WF
        } = (0, gF.p)(["openInGameMenuName", "openEverythingMenuName"]),
        sF = !oF && null === vF && null === WF;
      (0, HF.useEffect)((() => {
        jF.setShowing(sF)
      }), [jF, sF]);
      const yF = Boolean(pF.path);
      return (0, HF.useEffect)((() => {
        if (yF) return (0, zF.f)()
      }), [yF]), sF ? (0, lF.jsxs)(lF.Fragment, {
        children: [pF.path && (0, lF.jsx)(KF.h, {
          placement: "topRight",
          children: (0, lF.jsx)(ZF, {
            path: pF.path
          })
        }), pF.reward && (0, lF.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${iF.i}ms`
          },
          children: [(0, lF.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, lF.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, lF.jsx)(CF.c, {
              itemName: pF.reward.icon,
              amount: 1
            })
          }), (0, lF.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, lF.jsx)("strong", {
              children: pF.reward.title
            }), (0, lF.jsx)("span", {
              children: pF.reward.text
            })]
          })]
        }, pF.reward.id)]
      }) : null
    }

    function ZF(FF) {
      let {
        path: jF
      } = FF;
      const pF = jF.steps[jF.step],
        HF = (0, WF.n)(pF);
      return (0, lF.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, lF.jsx)("span", {
          className: "Smp2PathTitle",
          children: jF.title
        }), (0, lF.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: jF.steps.map(((FF, pF) => (0, lF.jsx)("span", {
            className: vF()("Smp2PathSegment", {
              Filled: pF < jF.step,
              Current: pF === jF.step
            })
          }, FF.key)))
        }), (0, lF.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, lF.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, lF.jsx)(CF.c, {
              itemName: pF.icon,
              amount: 1
            })
          }), (0, lF.jsx)("span", {
            className: "Smp2PathStepText",
            children: pF.text
          }), HF > 1 && (0, lF.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [jF.progress, "/", HF]
          })]
        }, `${jF.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);