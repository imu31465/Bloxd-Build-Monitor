export const id = 204;
export const ids = [204];
export const modules = {
  41363: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      d: () => UO,
      g: () => tO,
      j: () => KO,
      n: () => VO,
      o: () => RO,
      r: () => DO
    });
    var kO = EO(38069),
      LO = EO(4114),
      zO = EO(4119),
      nO = EO(11585),
      dO = EO(1759),
      BO = EO(40989),
      HO = EO(58),
      QO = EO(74),
      hO = EO(1265);

    function VO() {
      var OO;
      return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
        children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function tO(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      (0, dO.k)(LO.f, (0, LO.z)());
      const BO = null === (yO = (0, LO.z)()) || void 0 === yO ? void 0 : yO.menu;
      return (0, HO.useEffect)((() => {
        var OO;
        EO || (null === BO || void 0 === BO || null === (OO = BO.onClose) || void 0 === OO || OO.call(BO), (0, zO.m)())
      }), [EO, BO]), (0, HO.useEffect)((() => EO ? (0, nO.f)(zO.s, zO.c) : void 0), [EO]), (0, hO.jsx)(kO.c, {
        showing: EO,
        globallyUniqueKey: "clientGameMenu",
        children: null === BO || void 0 === BO ? void 0 : BO.content
      })
    }
    const gO = new Map;

    function wO(OO) {
      let yO = gO.get(OO);
      return yO || (yO = new BO.c, gO.set(OO, yO)), yO
    }

    function bO(OO) {
      let {
        placement: yO = "bottom"
      } = OO;
      const EO = (0, HO.useRef)(null);
      return (0, HO.useLayoutEffect)((() => wO(yO).claim(EO.current)), [yO]), (0, hO.jsx)("div", {
        ref: EO,
        id: `clientGameHud-${yO}`,
        style: {
          display: "contents"
        }
      })
    }

    function DO(OO) {
      return (0, BO.f)(wO(OO))
    }

    function UO(OO) {
      let {
        children: yO,
        placement: EO = "bottom"
      } = OO;
      const kO = DO(EO);
      return kO ? (0, QO.createPortal)(yO, kO) : null
    }
    const RO = new BO.c;

    function KO() {
      const OO = (0, BO.f)(RO);
      return (0, hO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, hO.jsx)(bO, {
          placement: "topCentre"
        })
      })
    }
  },
  38069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(6510),
      LO = EO(6496);

    function zO(OO) {
      let {
        children: yO,
        showing: EO,
        globallyUniqueKey: zO,
        alwaysMountChildren: nO = !1,
        doGameplayStartStopOnShow: dO = !0,
        keepsMovement: BO = !1
      } = OO;
      return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
    }
  },
  11585: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    let kO = null;
    const LO = function(OO) {
        const yO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kO = yO, () => {
          kO === yO && (kO = null)
        }
      },
      zO = () => {
        var OO;
        return null !== (OO = kO) && void 0 !== OO && OO.canCycle() ? kO.cycle : null
      }
  },
  67689: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      Smp2OnboardingUi: () => bO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(65358),
      dO = EO(24),
      BO = EO(41363),
      HO = EO(3852),
      QO = EO(2574),
      hO = EO(1431),
      VO = EO(4988),
      tO = EO(1235),
      gO = EO(65355),
      wO = EO(1265);

    function bO(OO) {
      let {
        store: yO
      } = OO;
      const EO = function(OO) {
          const [yO, EO] = (0, kO.useState)((() => OO.get()));
          return (0, kO.useEffect)((() => {
            const yO = dO.l.subscribe(gO.b, (OO => {
              EO(OO)
            }));
            return EO(OO.get()), () => {
              dO.l.unsubscribe(yO)
            }
          }), [OO]), yO
        }(yO),
        LO = (0, VO.e)(),
        zO = (0, tO.h)().length > 0,
        nO = !LO && !zO;
      (0, kO.useEffect)((() => {
        yO.setShowing(nO)
      }), [yO, nO]);
      const bO = Boolean(EO.path);
      return (0, kO.useEffect)((() => {
        if (bO) return (0, HO.f)()
      }), [bO]), nO ? (0, wO.jsxs)(wO.Fragment, {
        children: [EO.path && (0, wO.jsx)(BO.d, {
          placement: "topRight",
          children: (0, wO.jsx)(DO, {
            path: EO.path
          })
        }), EO.reward && (0, wO.jsxs)(hO.b, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${gO.c}ms`
          },
          children: [(0, wO.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, wO.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, wO.jsx)(QO.c, {
              itemName: EO.reward.icon,
              amount: 1
            })
          }), (0, wO.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, wO.jsx)("strong", {
              children: EO.reward.title
            }), (0, wO.jsx)("span", {
              children: EO.reward.text
            })]
          })]
        }, EO.reward.id)]
      }) : null
    }

    function DO(OO) {
      let {
        path: yO
      } = OO;
      const EO = yO.steps[yO.step],
        kO = (0, nO.k)(EO);
      return (0, wO.jsxs)(hO.b, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, wO.jsx)("span", {
          className: "Smp2PathTitle",
          children: yO.title
        }), (0, wO.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: yO.steps.map(((OO, EO) => (0, wO.jsx)("span", {
            className: zO()("Smp2PathSegment", {
              Filled: EO < yO.step,
              Current: EO === yO.step
            })
          }, OO.key)))
        }), (0, wO.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, wO.jsx)(hO.b, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, wO.jsx)(QO.c, {
              itemName: EO.icon,
              amount: 1
            })
          }), (0, wO.jsx)("span", {
            className: "Smp2PathStepText",
            children: EO.text
          }), kO > 1 && (0, wO.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [yO.progress, "/", kO]
          })]
        }, `${yO.step}`)]
      })
    }
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);