export const id = 187;
export const ids = [187];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  57558: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      Smp2OnboardingUi: () => fe
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(43410),
      ne = je(28),
      Ye = je(40440),
      re = je(3665),
      oe = je(2516),
      Ke = je(4743),
      ie = je(20),
      Ae = je(43402),
      we = je(1515);

    function fe(ee) {
      let {
        store: Qe
      } = ee;
      const je = function(ee) {
          const [Qe, je] = (0, le.useState)((() => ee.get()));
          return (0, le.useEffect)((() => {
            const Qe = ne.i.subscribe(Ae.d, (ee => {
              je(ee)
            }));
            return je(ee.get()), () => {
              ne.i.unsubscribe(Qe)
            }
          }), [ee]), Qe
        }(Qe),
        Me = (0, Ke.b)(),
        {
          openInGameMenuName: ae,
          openEverythingMenuName: Re
        } = (0, ie.n)(["openInGameMenuName", "openEverythingMenuName"]),
        fe = !Me && null === ae && null === Re;
      (0, le.useEffect)((() => {
        Qe.setShowing(fe)
      }), [Qe, fe]);
      const Pe = Boolean(je.path);
      return (0, le.useEffect)((() => {
        if (Pe) return (0, re.g)()
      }), [Pe]), fe ? (0, we.jsxs)(we.Fragment, {
        children: [je.path && (0, we.jsx)(Ye.e, {
          placement: "topRight",
          children: (0, we.jsx)(Ne, {
            path: je.path
          })
        }), je.reward && (0, we.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Ae.f}ms`
          },
          children: [(0, we.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, we.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, we.jsx)(oe.c, {
              itemName: je.reward.icon,
              amount: 1
            })
          }), (0, we.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, we.jsx)("strong", {
              children: je.reward.title
            }), (0, we.jsx)("span", {
              children: je.reward.text
            })]
          })]
        }, je.reward.id)]
      }) : null
    }

    function Ne(ee) {
      let {
        path: Qe
      } = ee;
      const je = Qe.steps[Qe.step],
        le = (0, Re.j)(je);
      return (0, we.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, we.jsx)("span", {
          className: "Smp2PathTitle",
          children: Qe.title
        }), (0, we.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Qe.steps.map(((ee, je) => (0, we.jsx)("span", {
            className: ae()("Smp2PathSegment", {
              Filled: je < Qe.step,
              Current: je === Qe.step
            })
          }, ee.key)))
        }), (0, we.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, we.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, we.jsx)(oe.c, {
              itemName: je.icon,
              amount: 1
            })
          }), (0, we.jsx)("span", {
            className: "Smp2PathStepText",
            children: je.text
          }), le > 1 && (0, we.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Qe.progress, "/", le]
          })]
        }, `${Qe.step}`)]
      })
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);