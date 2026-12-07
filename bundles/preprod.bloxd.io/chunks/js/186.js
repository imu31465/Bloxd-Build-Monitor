export const id = 186;
export const ids = [186];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  57377: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Smp2OnboardingUi: () => Tb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(43082),
      rb = Qb(30),
      fb = Qb(40172),
      mb = Qb(3588),
      Ab = Qb(2556),
      Fb = Qb(4639),
      wb = Qb(23),
      Xb = Qb(43073),
      Gb = Qb(1569);

    function Tb(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = function(bb) {
          const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
          return (0, Yb.useEffect)((() => {
            const Lb = rb.i.subscribe(Xb.c, (bb => {
              Qb(bb)
            }));
            return Qb(bb.get()), () => {
              rb.i.unsubscribe(Lb)
            }
          }), [bb]), Lb
        }(Lb),
        Vb = (0, Fb.e)(),
        {
          openInGameMenuName: Hb,
          openEverythingMenuName: Sb
        } = (0, wb.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Tb = !Vb && null === Hb && null === Sb;
      (0, Yb.useEffect)((() => {
        Lb.setShowing(Tb)
      }), [Lb, Tb]);
      const ib = Boolean(Qb.path);
      return (0, Yb.useEffect)((() => {
        if (ib) return (0, mb.g)()
      }), [ib]), Tb ? (0, Gb.jsxs)(Gb.Fragment, {
        children: [Qb.path && (0, Gb.jsx)(fb.e, {
          placement: "topRight",
          children: (0, Gb.jsx)(kb, {
            path: Qb.path
          })
        }), Qb.reward && (0, Gb.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Xb.f}ms`
          },
          children: [(0, Gb.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Gb.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Gb.jsx)(Ab.c, {
              itemName: Qb.reward.icon,
              amount: 1
            })
          }), (0, Gb.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Gb.jsx)("strong", {
              children: Qb.reward.title
            }), (0, Gb.jsx)("span", {
              children: Qb.reward.text
            })]
          })]
        }, Qb.reward.id)]
      }) : null
    }

    function kb(bb) {
      let {
        path: Lb
      } = bb;
      const Qb = Lb.steps[Lb.step],
        Yb = (0, Sb.g)(Qb);
      return (0, Gb.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Gb.jsx)("span", {
          className: "Smp2PathTitle",
          children: Lb.title
        }), (0, Gb.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Lb.steps.map(((bb, Qb) => (0, Gb.jsx)("span", {
            className: Hb()("Smp2PathSegment", {
              Filled: Qb < Lb.step,
              Current: Qb === Lb.step
            })
          }, bb.key)))
        }), (0, Gb.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Gb.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Gb.jsx)(Ab.c, {
              itemName: Qb.icon,
              amount: 1
            })
          }), (0, Gb.jsx)("span", {
            className: "Smp2PathStepText",
            children: Qb.text
          }), Yb > 1 && (0, Gb.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Lb.progress, "/", Yb]
          })]
        }, `${Lb.step}`)]
      })
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);