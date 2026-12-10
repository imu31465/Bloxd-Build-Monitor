export const id = 187;
export const ids = [187];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  57635: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      Smp2OnboardingUi: () => ks
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(43434),
      Ks = Gs(25),
      bs = Gs(40631),
      os = Gs(3667),
      Zs = Gs(2437),
      Us = Gs(4772),
      Ps = Gs(22),
      xs = Gs(43432),
      qs = Gs(1481);

    function ks(ss) {
      let {
        store: ws
      } = ss;
      const Gs = function(ss) {
          const [ws, Gs] = (0, us.useState)((() => ss.get()));
          return (0, us.useEffect)((() => {
            const ws = Ks.j.subscribe(xs.c, (ss => {
              Gs(ss)
            }));
            return Gs(ss.get()), () => {
              Ks.j.unsubscribe(ws)
            }
          }), [ss]), ws
        }(ws),
        ns = (0, Us.e)(),
        {
          openInGameMenuName: cs,
          openEverythingMenuName: Es
        } = (0, Ps.t)(["openInGameMenuName", "openEverythingMenuName"]),
        ks = !ns && null === cs && null === Es;
      (0, us.useEffect)((() => {
        ws.setShowing(ks)
      }), [ws, ks]);
      const Ms = Boolean(Gs.path);
      return (0, us.useEffect)((() => {
        if (Ms) return (0, os.f)()
      }), [Ms]), ks ? (0, qs.jsxs)(qs.Fragment, {
        children: [Gs.path && (0, qs.jsx)(bs.h, {
          placement: "topRight",
          children: (0, qs.jsx)(Qs, {
            path: Gs.path
          })
        }), Gs.reward && (0, qs.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${xs.d}ms`
          },
          children: [(0, qs.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, qs.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, qs.jsx)(Zs.e, {
              itemName: Gs.reward.icon,
              amount: 1
            })
          }), (0, qs.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, qs.jsx)("strong", {
              children: Gs.reward.title
            }), (0, qs.jsx)("span", {
              children: Gs.reward.text
            })]
          })]
        }, Gs.reward.id)]
      }) : null
    }

    function Qs(ss) {
      let {
        path: ws
      } = ss;
      const Gs = ws.steps[ws.step],
        us = (0, Es.m)(Gs);
      return (0, qs.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, qs.jsx)("span", {
          className: "Smp2PathTitle",
          children: ws.title
        }), (0, qs.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: ws.steps.map(((ss, Gs) => (0, qs.jsx)("span", {
            className: cs()("Smp2PathSegment", {
              Filled: Gs < ws.step,
              Current: Gs === ws.step
            })
          }, ss.key)))
        }), (0, qs.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, qs.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, qs.jsx)(Zs.e, {
              itemName: Gs.icon,
              amount: 1
            })
          }), (0, qs.jsx)("span", {
            className: "Smp2PathStepText",
            children: Gs.text
          }), us > 1 && (0, qs.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [ws.progress, "/", us]
          })]
        }, `${ws.step}`)]
      })
    }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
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

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);