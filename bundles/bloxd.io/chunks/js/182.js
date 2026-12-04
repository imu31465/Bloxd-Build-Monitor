export const id = 182;
export const ids = [182];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  56665: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Smp2OnboardingUi: () => Os
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(42492),
      gs = qs(28),
      vs = qs(39585),
      Fs = qs(3541),
      zs = qs(2500),
      Xs = qs(4107),
      ds = qs(25),
      os = qs(42488),
      Bs = qs(1552);

    function Os(ss) {
      let {
        store: Ms
      } = ss;
      const qs = function(ss) {
          const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
          return (0, Ps.useEffect)((() => {
            const Ms = gs.l.subscribe(os.d, (ss => {
              qs(ss)
            }));
            return qs(ss.get()), () => {
              gs.l.unsubscribe(Ms)
            }
          }), [ss]), Ms
        }(Ms),
        as = (0, Xs.c)(),
        {
          openInGameMenuName: Ys,
          openEverythingMenuName: bs
        } = (0, ds.p)(["openInGameMenuName", "openEverythingMenuName"]),
        Os = !as && null === Ys && null === bs;
      (0, Ps.useEffect)((() => {
        Ms.setShowing(Os)
      }), [Ms, Os]);
      const Ds = Boolean(qs.path);
      return (0, Ps.useEffect)((() => {
        if (Ds) return (0, Fs.c)()
      }), [Ds]), Os ? (0, Bs.jsxs)(Bs.Fragment, {
        children: [qs.path && (0, Bs.jsx)(vs.g, {
          placement: "topRight",
          children: (0, Bs.jsx)(is, {
            path: qs.path
          })
        }), qs.reward && (0, Bs.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${os.f}ms`
          },
          children: [(0, Bs.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Bs.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Bs.jsx)(zs.b, {
              itemName: qs.reward.icon,
              amount: 1
            })
          }), (0, Bs.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Bs.jsx)("strong", {
              children: qs.reward.title
            }), (0, Bs.jsx)("span", {
              children: qs.reward.text
            })]
          })]
        }, qs.reward.id)]
      }) : null
    }

    function is(ss) {
      let {
        path: Ms
      } = ss;
      const qs = Ms.steps[Ms.step],
        Ps = (0, bs.i)(qs);
      return (0, Bs.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Bs.jsx)("span", {
          className: "Smp2PathTitle",
          children: Ms.title
        }), (0, Bs.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Ms.steps.map(((ss, qs) => (0, Bs.jsx)("span", {
            className: Ys()("Smp2PathSegment", {
              Filled: qs < Ms.step,
              Current: qs === Ms.step
            })
          }, ss.key)))
        }), (0, Bs.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Bs.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Bs.jsx)(zs.b, {
              itemName: qs.icon,
              amount: 1
            })
          }), (0, Bs.jsx)("span", {
            className: "Smp2PathStepText",
            children: qs.text
          }), Ps > 1 && (0, Bs.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Ms.progress, "/", Ps]
          })]
        }, `${Ms.step}`)]
      })
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);