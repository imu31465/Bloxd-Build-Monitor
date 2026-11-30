export const id = 178;
export const ids = [178];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  54606: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Smp2OnboardingUi: () => As
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(41367),
      ls = fs(28),
      Fs = fs(38680),
      vs = fs(3273),
      Us = fs(2137),
      Hs = fs(3811),
      as = fs(20),
      Bs = fs(41358),
      Os = fs(1357);

    function As(ss) {
      let {
        store: Qs
      } = ss;
      const fs = function(ss) {
          const [Qs, fs] = (0, Ts.useState)((() => ss.get()));
          return (0, Ts.useEffect)((() => {
            const Qs = ls.k.subscribe(Bs.b, (ss => {
              fs(ss)
            }));
            return fs(ss.get()), () => {
              ls.k.unsubscribe(Qs)
            }
          }), [ss]), Qs
        }(Qs),
        ws = (0, Hs.e)(),
        {
          openInGameMenuName: Ds,
          openEverythingMenuName: Ks
        } = (0, as.o)(["openInGameMenuName", "openEverythingMenuName"]),
        As = !ws && null === Ds && null === Ks;
      (0, Ts.useEffect)((() => {
        Qs.setShowing(As)
      }), [Qs, As]);
      const ys = Boolean(fs.path);
      return (0, Ts.useEffect)((() => {
        if (ys) return (0, vs.e)()
      }), [ys]), As ? (0, Os.jsxs)(Os.Fragment, {
        children: [fs.path && (0, Os.jsx)(Fs.f, {
          placement: "topRight",
          children: (0, Os.jsx)(Ms, {
            path: fs.path
          })
        }), fs.reward && (0, Os.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Bs.f}ms`
          },
          children: [(0, Os.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Os.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Os.jsx)(Us.e, {
              itemName: fs.reward.icon,
              amount: 1
            })
          }), (0, Os.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Os.jsx)("strong", {
              children: fs.reward.title
            }), (0, Os.jsx)("span", {
              children: fs.reward.text
            })]
          })]
        }, fs.reward.id)]
      }) : null
    }

    function Ms(ss) {
      let {
        path: Qs
      } = ss;
      const fs = Qs.steps[Qs.step],
        Ts = (0, Ks.k)(fs);
      return (0, Os.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Os.jsx)("span", {
          className: "Smp2PathTitle",
          children: Qs.title
        }), (0, Os.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Qs.steps.map(((ss, fs) => (0, Os.jsx)("span", {
            className: Ds()("Smp2PathSegment", {
              Filled: fs < Qs.step,
              Current: fs === Qs.step
            })
          }, ss.key)))
        }), (0, Os.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Os.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Os.jsx)(Us.e, {
              itemName: fs.icon,
              amount: 1
            })
          }), (0, Os.jsx)("span", {
            className: "Smp2PathStepText",
            children: fs.text
          }), Ts > 1 && (0, Os.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Qs.progress, "/", Ts]
          })]
        }, `${Qs.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);