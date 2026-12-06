export const id = 182;
export const ids = [182];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  56640: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Smp2OnboardingUi: () => Hs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(42565),
      Os = ts(14),
      zs = ts(39694),
      hs = ts(3563),
      ps = ts(2477),
      xs = ts(4159),
      Ds = ts(12),
      qs = ts(42556),
      fs = ts(1516);

    function Hs(ss) {
      let {
        store: Cs
      } = ss;
      const ts = function(ss) {
          const [Cs, ts] = (0, ks.useState)((() => ss.get()));
          return (0, ks.useEffect)((() => {
            const Cs = Os.j.subscribe(qs.c, (ss => {
              ts(ss)
            }));
            return ts(ss.get()), () => {
              Os.j.unsubscribe(Cs)
            }
          }), [ss]), Cs
        }(Cs),
        os = (0, xs.b)(),
        {
          openInGameMenuName: Es,
          openEverythingMenuName: Ps
        } = (0, Ds.j)(["openInGameMenuName", "openEverythingMenuName"]),
        Hs = !os && null === Es && null === Ps;
      (0, ks.useEffect)((() => {
        Cs.setShowing(Hs)
      }), [Cs, Hs]);
      const Ms = Boolean(ts.path);
      return (0, ks.useEffect)((() => {
        if (Ms) return (0, hs.g)()
      }), [Ms]), Hs ? (0, fs.jsxs)(fs.Fragment, {
        children: [ts.path && (0, fs.jsx)(zs.d, {
          placement: "topRight",
          children: (0, fs.jsx)(Ts, {
            path: ts.path
          })
        }), ts.reward && (0, fs.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${qs.d}ms`
          },
          children: [(0, fs.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, fs.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, fs.jsx)(ps.c, {
              itemName: ts.reward.icon,
              amount: 1
            })
          }), (0, fs.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, fs.jsx)("strong", {
              children: ts.reward.title
            }), (0, fs.jsx)("span", {
              children: ts.reward.text
            })]
          })]
        }, ts.reward.id)]
      }) : null
    }

    function Ts(ss) {
      let {
        path: Cs
      } = ss;
      const ts = Cs.steps[Cs.step],
        ks = (0, Ps.h)(ts);
      return (0, fs.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, fs.jsx)("span", {
          className: "Smp2PathTitle",
          children: Cs.title
        }), (0, fs.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Cs.steps.map(((ss, ts) => (0, fs.jsx)("span", {
            className: Es()("Smp2PathSegment", {
              Filled: ts < Cs.step,
              Current: ts === Cs.step
            })
          }, ss.key)))
        }), (0, fs.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, fs.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, fs.jsx)(ps.c, {
              itemName: ts.icon,
              amount: 1
            })
          }), (0, fs.jsx)("span", {
            className: "Smp2PathStepText",
            children: ts.text
          }), ks > 1 && (0, fs.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Cs.progress, "/", ks]
          })]
        }, `${Cs.step}`)]
      })
    }
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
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

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);