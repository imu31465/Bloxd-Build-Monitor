export const id = 187;
export const ids = [187];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  57798: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Smp2OnboardingUi: () => zP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(43450),
      GP = RP(23),
      lP = RP(40473),
      wP = RP(3646),
      IP = RP(2537),
      gP = RP(4739),
      jP = RP(16),
      vP = RP(43442),
      yP = RP(1536);

    function zP(PP) {
      let {
        store: JP
      } = PP;
      const RP = function(PP) {
          const [JP, RP] = (0, AP.useState)((() => PP.get()));
          return (0, AP.useEffect)((() => {
            const JP = GP.m.subscribe(vP.c, (PP => {
              RP(PP)
            }));
            return RP(PP.get()), () => {
              GP.m.unsubscribe(JP)
            }
          }), [PP]), JP
        }(JP),
        fP = (0, gP.d)(),
        {
          openInGameMenuName: sP,
          openEverythingMenuName: SP
        } = (0, jP.q)(["openInGameMenuName", "openEverythingMenuName"]),
        zP = !fP && null === sP && null === SP;
      (0, AP.useEffect)((() => {
        JP.setShowing(zP)
      }), [JP, zP]);
      const xP = Boolean(RP.path);
      return (0, AP.useEffect)((() => {
        if (xP) return (0, wP.e)()
      }), [xP]), zP ? (0, yP.jsxs)(yP.Fragment, {
        children: [RP.path && (0, yP.jsx)(lP.f, {
          placement: "topRight",
          children: (0, yP.jsx)(pP, {
            path: RP.path
          })
        }), RP.reward && (0, yP.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${vP.d}ms`
          },
          children: [(0, yP.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, yP.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, yP.jsx)(IP.d, {
              itemName: RP.reward.icon,
              amount: 1
            })
          }), (0, yP.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, yP.jsx)("strong", {
              children: RP.reward.title
            }), (0, yP.jsx)("span", {
              children: RP.reward.text
            })]
          })]
        }, RP.reward.id)]
      }) : null
    }

    function pP(PP) {
      let {
        path: JP
      } = PP;
      const RP = JP.steps[JP.step],
        AP = (0, SP.h)(RP);
      return (0, yP.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, yP.jsx)("span", {
          className: "Smp2PathTitle",
          children: JP.title
        }), (0, yP.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: JP.steps.map(((PP, RP) => (0, yP.jsx)("span", {
            className: sP()("Smp2PathSegment", {
              Filled: RP < JP.step,
              Current: RP === JP.step
            })
          }, PP.key)))
        }), (0, yP.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, yP.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, yP.jsx)(IP.d, {
              itemName: RP.icon,
              amount: 1
            })
          }), (0, yP.jsx)("span", {
            className: "Smp2PathStepText",
            children: RP.text
          }), AP > 1 && (0, yP.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [JP.progress, "/", AP]
          })]
        }, `${JP.step}`)]
      })
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);