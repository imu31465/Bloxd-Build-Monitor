export const id = 187;
export const ids = [187];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  57923: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Smp2OnboardingUi: () => ft
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(43762),
      Ut = ht(26),
      Gt = ht(40774),
      et = ht(3726),
      kt = ht(2509),
      mt = ht(4837),
      Tt = ht(22),
      Ot = ht(43755),
      rt = ht(1504);

    function ft(tt) {
      let {
        store: pt
      } = tt;
      const ht = function(tt) {
          const [pt, ht] = (0, Lt.useState)((() => tt.get()));
          return (0, Lt.useEffect)((() => {
            const pt = Ut.m.subscribe(Ot.c, (tt => {
              ht(tt)
            }));
            return ht(tt.get()), () => {
              Ut.m.unsubscribe(pt)
            }
          }), [tt]), pt
        }(pt),
        Rt = (0, mt.c)(),
        {
          openInGameMenuName: At,
          openEverythingMenuName: bt
        } = (0, Tt.l)(["openInGameMenuName", "openEverythingMenuName"]),
        ft = !Rt && null === At && null === bt;
      (0, Lt.useEffect)((() => {
        pt.setShowing(ft)
      }), [pt, ft]);
      const it = Boolean(ht.path);
      return (0, Lt.useEffect)((() => {
        if (it) return (0, et.g)()
      }), [it]), ft ? (0, rt.jsxs)(rt.Fragment, {
        children: [ht.path && (0, rt.jsx)(Gt.i, {
          placement: "topRight",
          children: (0, rt.jsx)(Kt, {
            path: ht.path
          })
        }), ht.reward && (0, rt.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Ot.f}ms`
          },
          children: [(0, rt.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, rt.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, rt.jsx)(kt.e, {
              itemName: ht.reward.icon,
              amount: 1
            })
          }), (0, rt.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, rt.jsx)("strong", {
              children: ht.reward.title
            }), (0, rt.jsx)("span", {
              children: ht.reward.text
            })]
          })]
        }, ht.reward.id)]
      }) : null
    }

    function Kt(tt) {
      let {
        path: pt
      } = tt;
      const ht = pt.steps[pt.step],
        Lt = (0, bt.j)(ht);
      return (0, rt.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, rt.jsx)("span", {
          className: "Smp2PathTitle",
          children: pt.title
        }), (0, rt.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: pt.steps.map(((tt, ht) => (0, rt.jsx)("span", {
            className: At()("Smp2PathSegment", {
              Filled: ht < pt.step,
              Current: ht === pt.step
            })
          }, tt.key)))
        }), (0, rt.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, rt.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, rt.jsx)(kt.e, {
              itemName: ht.icon,
              amount: 1
            })
          }), (0, rt.jsx)("span", {
            className: "Smp2PathStepText",
            children: ht.text
          }), Lt > 1 && (0, rt.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [pt.progress, "/", Lt]
          })]
        }, `${pt.step}`)]
      })
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);