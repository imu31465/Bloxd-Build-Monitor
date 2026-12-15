export const id = 211;
export const ids = [211];
export const modules = {
  42121: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      c: () => BD,
      g: () => eD,
      k: () => SD,
      o: () => tD,
      r: () => LD,
      s: () => GD
    });
    var kD = FD(38704),
      sD = FD(4181),
      UD = FD(4184),
      xD = FD(11924),
      dD = FD(1855),
      uD = FD(41707),
      pD = FD(66),
      zD = FD(84),
      jD = FD(1349);

    function tD() {
      var DD;
      return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
        children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function eD(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      (0, dD.i)(sD.e, (0, sD.y)());
      const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
      return (0, pD.useEffect)((() => {
        var DD;
        FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
      }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
        showing: FD,
        globallyUniqueKey: "clientGameMenu",
        children: null === uD || void 0 === uD ? void 0 : uD.content
      })
    }
    const yD = new Map;

    function hD(DD) {
      let JD = yD.get(DD);
      return JD || (JD = new uD.c, yD.set(DD, JD)), JD
    }

    function rD(DD) {
      let {
        placement: JD = "bottom"
      } = DD;
      const FD = (0, pD.useRef)(null);
      return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
        ref: FD,
        id: `clientGameHud-${JD}`,
        style: {
          display: "contents"
        }
      })
    }

    function GD(DD) {
      return (0, uD.e)(hD(DD))
    }

    function BD(DD) {
      let {
        children: JD,
        placement: FD = "bottom"
      } = DD;
      const kD = GD(FD);
      return kD ? (0, zD.createPortal)(JD, kD) : null
    }
    const LD = new uD.c;

    function SD() {
      const DD = (0, uD.e)(LD);
      return (0, jD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, jD.jsx)(rD, {
          placement: "topCentre"
        })
      })
    }
  },
  38704: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(6745),
      sD = FD(6733);

    function UD(DD) {
      let {
        children: JD,
        showing: FD,
        globallyUniqueKey: UD,
        alwaysMountChildren: xD = !1,
        doGameplayStartStopOnShow: dD = !0,
        keepsMovement: uD = !1
      } = DD;
      return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
    }
  },
  11924: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = null;
    const sD = function(DD) {
        const JD = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kD = JD, () => {
          kD === JD && (kD = null)
        }
      },
      UD = () => {
        var DD;
        return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
      }
  },
  68860: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      Smp2OnboardingUi: () => rD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(66481),
      dD = FD(22),
      uD = FD(42121),
      pD = FD(3917),
      zD = FD(2822),
      jD = FD(1530),
      tD = FD(5163),
      eD = FD(1324),
      yD = FD(66478),
      hD = FD(1349);

    function rD(DD) {
      let {
        store: JD
      } = DD;
      const FD = function(DD) {
          const [JD, FD] = (0, kD.useState)((() => DD.get()));
          return (0, kD.useEffect)((() => {
            const JD = dD.h.subscribe(yD.b, (DD => {
              FD(DD)
            }));
            return FD(DD.get()), () => {
              dD.h.unsubscribe(JD)
            }
          }), [DD]), JD
        }(JD),
        sD = (0, tD.b)(),
        UD = (0, eD.h)().length > 0,
        xD = !sD && !UD;
      (0, kD.useEffect)((() => {
        JD.setShowing(xD)
      }), [JD, xD]);
      const rD = Boolean(FD.path);
      return (0, kD.useEffect)((() => {
        if (rD) return (0, pD.e)()
      }), [rD]), xD ? (0, hD.jsxs)(hD.Fragment, {
        children: [FD.path && (0, hD.jsx)(uD.c, {
          placement: "topRight",
          children: (0, hD.jsx)(GD, {
            path: FD.path
          })
        }), FD.reward && (0, hD.jsxs)(jD.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${yD.f}ms`
          },
          children: [(0, hD.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, hD.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, hD.jsx)(zD.c, {
              itemName: FD.reward.icon,
              amount: 1
            })
          }), (0, hD.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, hD.jsx)("strong", {
              children: FD.reward.title
            }), (0, hD.jsx)("span", {
              children: FD.reward.text
            })]
          })]
        }, FD.reward.id)]
      }) : null
    }

    function GD(DD) {
      let {
        path: JD
      } = DD;
      const FD = JD.steps[JD.step],
        kD = (0, xD.h)(FD);
      return (0, hD.jsxs)(jD.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, hD.jsx)("span", {
          className: "Smp2PathTitle",
          children: JD.title
        }), (0, hD.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: JD.steps.map(((DD, FD) => (0, hD.jsx)("span", {
            className: UD()("Smp2PathSegment", {
              Filled: FD < JD.step,
              Current: FD === JD.step
            })
          }, DD.key)))
        }), (0, hD.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, hD.jsx)(jD.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, hD.jsx)(zD.c, {
              itemName: FD.icon,
              amount: 1
            })
          }), (0, hD.jsx)("span", {
            className: "Smp2PathStepText",
            children: FD.text
          }), kD > 1 && (0, hD.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [JD.progress, "/", kD]
          })]
        }, `${JD.step}`)]
      })
    }
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);