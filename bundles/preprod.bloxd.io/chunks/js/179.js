export const id = 179;
export const ids = [179];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  55507: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Smp2OnboardingUi: () => TV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(42334),
      SV = PV(32),
      gV = PV(39510),
      jV = PV(3468),
      ZV = PV(2288),
      cV = PV(4036),
      bV = PV(24),
      kV = PV(42327),
      LV = PV(1452);

    function TV(VV) {
      let {
        store: XV
      } = VV;
      const PV = function(VV) {
          const [XV, PV] = (0, tV.useState)((() => VV.get()));
          return (0, tV.useEffect)((() => {
            const XV = SV.j.subscribe(kV.d, (VV => {
              PV(VV)
            }));
            return PV(VV.get()), () => {
              SV.j.unsubscribe(XV)
            }
          }), [VV]), XV
        }(XV),
        pV = (0, cV.c)(),
        {
          openInGameMenuName: fV,
          openEverythingMenuName: IV
        } = (0, bV.k)(["openInGameMenuName", "openEverythingMenuName"]),
        TV = !pV && null === fV && null === IV;
      (0, tV.useEffect)((() => {
        XV.setShowing(TV)
      }), [XV, TV]);
      const nV = Boolean(PV.path);
      return (0, tV.useEffect)((() => {
        if (nV) return (0, jV.h)()
      }), [nV]), TV ? (0, LV.jsxs)(LV.Fragment, {
        children: [PV.path && (0, LV.jsx)(gV.g, {
          placement: "topRight",
          children: (0, LV.jsx)(wV, {
            path: PV.path
          })
        }), PV.reward && (0, LV.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${kV.g}ms`
          },
          children: [(0, LV.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, LV.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, LV.jsx)(ZV.e, {
              itemName: PV.reward.icon,
              amount: 1
            })
          }), (0, LV.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, LV.jsx)("strong", {
              children: PV.reward.title
            }), (0, LV.jsx)("span", {
              children: PV.reward.text
            })]
          })]
        }, PV.reward.id)]
      }) : null
    }

    function wV(VV) {
      let {
        path: XV
      } = VV;
      const PV = XV.steps[XV.step],
        tV = (0, IV.m)(PV);
      return (0, LV.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, LV.jsx)("span", {
          className: "Smp2PathTitle",
          children: XV.title
        }), (0, LV.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: XV.steps.map(((VV, PV) => (0, LV.jsx)("span", {
            className: fV()("Smp2PathSegment", {
              Filled: PV < XV.step,
              Current: PV === XV.step
            })
          }, VV.key)))
        }), (0, LV.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, LV.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, LV.jsx)(ZV.e, {
              itemName: PV.icon,
              amount: 1
            })
          }), (0, LV.jsx)("span", {
            className: "Smp2PathStepText",
            children: PV.text
          }), tV > 1 && (0, LV.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [XV.progress, "/", tV]
          })]
        }, `${XV.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);