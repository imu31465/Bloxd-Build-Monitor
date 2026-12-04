export const id = 182;
export const ids = [182];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  56573: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Smp2OnboardingUi: () => zF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(42405),
      iF = IF(34),
      bF = IF(39651),
      oF = IF(3499),
      rF = IF(2441),
      GF = IF(4061),
      kF = IF(26),
      QF = IF(42397),
      YF = IF(1490);

    function zF(FF) {
      let {
        store: cF
      } = FF;
      const IF = function(FF) {
          const [cF, IF] = (0, KF.useState)((() => FF.get()));
          return (0, KF.useEffect)((() => {
            const cF = iF.k.subscribe(QF.c, (FF => {
              IF(FF)
            }));
            return IF(FF.get()), () => {
              iF.k.unsubscribe(cF)
            }
          }), [FF]), cF
        }(cF),
        sF = (0, GF.d)(),
        {
          openInGameMenuName: AF,
          openEverythingMenuName: uF
        } = (0, kF.n)(["openInGameMenuName", "openEverythingMenuName"]),
        zF = !sF && null === AF && null === uF;
      (0, KF.useEffect)((() => {
        cF.setShowing(zF)
      }), [cF, zF]);
      const JF = Boolean(IF.path);
      return (0, KF.useEffect)((() => {
        if (JF) return (0, oF.d)()
      }), [JF]), zF ? (0, YF.jsxs)(YF.Fragment, {
        children: [IF.path && (0, YF.jsx)(bF.i, {
          placement: "topRight",
          children: (0, YF.jsx)(BF, {
            path: IF.path
          })
        }), IF.reward && (0, YF.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${QF.d}ms`
          },
          children: [(0, YF.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, YF.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, YF.jsx)(rF.c, {
              itemName: IF.reward.icon,
              amount: 1
            })
          }), (0, YF.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, YF.jsx)("strong", {
              children: IF.reward.title
            }), (0, YF.jsx)("span", {
              children: IF.reward.text
            })]
          })]
        }, IF.reward.id)]
      }) : null
    }

    function BF(FF) {
      let {
        path: cF
      } = FF;
      const IF = cF.steps[cF.step],
        KF = (0, uF.h)(IF);
      return (0, YF.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, YF.jsx)("span", {
          className: "Smp2PathTitle",
          children: cF.title
        }), (0, YF.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: cF.steps.map(((FF, IF) => (0, YF.jsx)("span", {
            className: AF()("Smp2PathSegment", {
              Filled: IF < cF.step,
              Current: IF === cF.step
            })
          }, FF.key)))
        }), (0, YF.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, YF.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, YF.jsx)(rF.c, {
              itemName: IF.icon,
              amount: 1
            })
          }), (0, YF.jsx)("span", {
            className: "Smp2PathStepText",
            children: IF.text
          }), KF > 1 && (0, YF.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [cF.progress, "/", KF]
          })]
        }, `${cF.step}`)]
      })
    }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);