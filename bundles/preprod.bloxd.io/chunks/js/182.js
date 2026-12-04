export const id = 182;
export const ids = [182];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  56663: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Smp2OnboardingUi: () => Vs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(42723),
      Xs = xs(19),
      rs = xs(39810),
      Es = xs(3574),
      qs = xs(2492),
      Ns = xs(4126),
      Ks = xs(16),
      ws = xs(42721),
      Ls = xs(1518);

    function Vs(ss) {
      let {
        store: ds
      } = ss;
      const xs = function(ss) {
          const [ds, xs] = (0, fs.useState)((() => ss.get()));
          return (0, fs.useEffect)((() => {
            const ds = Xs.k.subscribe(ws.b, (ss => {
              xs(ss)
            }));
            return xs(ss.get()), () => {
              Xs.k.unsubscribe(ds)
            }
          }), [ss]), ds
        }(ds),
        Bs = (0, Ns.b)(),
        {
          openInGameMenuName: Gs,
          openEverythingMenuName: Ys
        } = (0, Ks.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Vs = !Bs && null === Gs && null === Ys;
      (0, fs.useEffect)((() => {
        ds.setShowing(Vs)
      }), [ds, Vs]);
      const is = Boolean(xs.path);
      return (0, fs.useEffect)((() => {
        if (is) return (0, Es.c)()
      }), [is]), Vs ? (0, Ls.jsxs)(Ls.Fragment, {
        children: [xs.path && (0, Ls.jsx)(rs.h, {
          placement: "topRight",
          children: (0, Ls.jsx)(Fs, {
            path: xs.path
          })
        }), xs.reward && (0, Ls.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${ws.d}ms`
          },
          children: [(0, Ls.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Ls.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Ls.jsx)(qs.d, {
              itemName: xs.reward.icon,
              amount: 1
            })
          }), (0, Ls.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Ls.jsx)("strong", {
              children: xs.reward.title
            }), (0, Ls.jsx)("span", {
              children: xs.reward.text
            })]
          })]
        }, xs.reward.id)]
      }) : null
    }

    function Fs(ss) {
      let {
        path: ds
      } = ss;
      const xs = ds.steps[ds.step],
        fs = (0, Ys.j)(xs);
      return (0, Ls.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Ls.jsx)("span", {
          className: "Smp2PathTitle",
          children: ds.title
        }), (0, Ls.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: ds.steps.map(((ss, xs) => (0, Ls.jsx)("span", {
            className: Gs()("Smp2PathSegment", {
              Filled: xs < ds.step,
              Current: xs === ds.step
            })
          }, ss.key)))
        }), (0, Ls.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Ls.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Ls.jsx)(qs.d, {
              itemName: xs.icon,
              amount: 1
            })
          }), (0, Ls.jsx)("span", {
            className: "Smp2PathStepText",
            children: xs.text
          }), fs > 1 && (0, Ls.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [ds.progress, "/", fs]
          })]
        }, `${ds.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);