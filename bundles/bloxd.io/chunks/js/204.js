export const id = 204;
export const ids = [204];
export const modules = {
  41491: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip,
      f: () => rp,
      h: () => jp,
      k: () => Vp,
      m: () => bp,
      n: () => dp,
      q: () => Up
    });
    var Zp = gp(38201),
      Tp = gp(4273),
      zp = gp(4281),
      Op = gp(11654),
      Dp = gp(1946),
      ap = gp(41109),
      Bp = gp(64),
      Ip = gp(79),
      lp = gp(1620);

    function bp() {
      var pp;
      return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
        children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
      })
    }

    function jp(pp) {
      var op;
      let {
        show: gp
      } = pp;
      (0, Dp.h)(Tp.c, (0, Tp.C)());
      const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
      return (0, Bp.useEffect)((() => {
        var pp;
        gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
      }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
        showing: gp,
        globallyUniqueKey: "clientGameMenu",
        children: null === ap || void 0 === ap ? void 0 : ap.content
      })
    }
    const qp = new Map;

    function Cp(pp) {
      let op = qp.get(pp);
      return op || (op = new ap.d, qp.set(pp, op)), op
    }

    function ip(pp) {
      let {
        placement: op = "bottom"
      } = pp;
      const gp = (0, Bp.useRef)(null);
      return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
        ref: gp,
        id: `clientGameHud-${op}`,
        style: {
          display: "contents"
        }
      })
    }

    function Up(pp) {
      return (0, ap.e)(Cp(pp))
    }

    function rp(pp) {
      let {
        children: op,
        placement: gp = "bottom"
      } = pp;
      const Zp = Up(gp);
      return Zp ? (0, Ip.createPortal)(op, Zp) : null
    }
    const dp = new ap.d;

    function Vp() {
      const pp = (0, ap.e)(dp);
      return (0, lp.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === pp ? void 0 : {
          "--top-hud-floor": `${pp}px`
        },
        children: (0, lp.jsx)(ip, {
          placement: "topCentre"
        })
      })
    }
  },
  38201: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(6657),
      Tp = gp(6651);

    function zp(pp) {
      let {
        children: op,
        showing: gp,
        globallyUniqueKey: zp,
        alwaysMountChildren: Op = !1,
        doGameplayStartStopOnShow: Dp = !0,
        keepsMovement: ap = !1
      } = pp;
      return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
    }
  },
  11654: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      d: () => Tp
    });
    let Zp = null;
    const Tp = function(pp) {
        const op = {
          cycle: pp,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zp = op, () => {
          Zp === op && (Zp = null)
        }
      },
      zp = () => {
        var pp;
        return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
      }
  },
  67828: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      Smp2OnboardingUi: () => ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(65495),
      Dp = gp(20),
      ap = gp(41491),
      Bp = gp(4015),
      Ip = gp(2759),
      lp = gp(1607),
      bp = gp(5196),
      jp = gp(1401),
      qp = gp(65492),
      Cp = gp(1620);

    function ip(pp) {
      let {
        store: op
      } = pp;
      const gp = function(pp) {
          const [op, gp] = (0, Zp.useState)((() => pp.get()));
          return (0, Zp.useEffect)((() => {
            const op = Dp.e.subscribe(qp.d, (pp => {
              gp(pp)
            }));
            return gp(pp.get()), () => {
              Dp.e.unsubscribe(op)
            }
          }), [pp]), op
        }(op),
        Tp = (0, bp.c)(),
        zp = (0, jp.h)().length > 0,
        Op = !Tp && !zp;
      (0, Zp.useEffect)((() => {
        op.setShowing(Op)
      }), [op, Op]);
      const ip = Boolean(gp.path);
      return (0, Zp.useEffect)((() => {
        if (ip) return (0, Bp.f)()
      }), [ip]), Op ? (0, Cp.jsxs)(Cp.Fragment, {
        children: [gp.path && (0, Cp.jsx)(ap.f, {
          placement: "topRight",
          children: (0, Cp.jsx)(Up, {
            path: gp.path
          })
        }), gp.reward && (0, Cp.jsxs)(lp.b, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${qp.g}ms`
          },
          children: [(0, Cp.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Cp.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Cp.jsx)(Ip.b, {
              itemName: gp.reward.icon,
              amount: 1
            })
          }), (0, Cp.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Cp.jsx)("strong", {
              children: gp.reward.title
            }), (0, Cp.jsx)("span", {
              children: gp.reward.text
            })]
          })]
        }, gp.reward.id)]
      }) : null
    }

    function Up(pp) {
      let {
        path: op
      } = pp;
      const gp = op.steps[op.step],
        Zp = (0, Op.m)(gp);
      return (0, Cp.jsxs)(lp.b, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Cp.jsx)("span", {
          className: "Smp2PathTitle",
          children: op.title
        }), (0, Cp.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: op.steps.map(((pp, gp) => (0, Cp.jsx)("span", {
            className: zp()("Smp2PathSegment", {
              Filled: gp < op.step,
              Current: gp === op.step
            })
          }, pp.key)))
        }), (0, Cp.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Cp.jsx)(lp.b, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Cp.jsx)(Ip.b, {
              itemName: gp.icon,
              amount: 1
            })
          }), (0, Cp.jsx)("span", {
            className: "Smp2PathStepText",
            children: gp.text
          }), Zp > 1 && (0, Cp.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [op.progress, "/", Zp]
          })]
        }, `${op.step}`)]
      })
    }
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);