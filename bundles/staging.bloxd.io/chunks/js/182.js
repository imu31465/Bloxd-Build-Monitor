export const id = 182;
export const ids = [182];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  54133: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Smp2OnboardingUi: () => nt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(40795),
      Dt = bt(19),
      Qt = bt(38134),
      Ct = bt(2993),
      Jt = bt(2051),
      Vt = bt(3666),
      pt = bt(16),
      It = bt(40787),
      Tt = bt(1317);

    function nt(tt) {
      let {
        store: jt
      } = tt;
      const bt = function(tt) {
          const [jt, bt] = (0, dt.useState)((() => tt.get()));
          return (0, dt.useEffect)((() => {
            const jt = Dt.k.subscribe(It.b, (tt => {
              bt(tt)
            }));
            return bt(tt.get()), () => {
              Dt.k.unsubscribe(jt)
            }
          }), [tt]), jt
        }(jt),
        qt = (0, Vt.e)(),
        {
          openInGameMenuName: Kt,
          openEverythingMenuName: Wt
        } = (0, pt.m)(["openInGameMenuName", "openEverythingMenuName"]),
        nt = !qt && null === Kt && null === Wt;
      (0, dt.useEffect)((() => {
        jt.setShowing(nt)
      }), [jt, nt]);
      const rt = Boolean(bt.path);
      return (0, dt.useEffect)((() => {
        if (rt) return (0, Ct.d)()
      }), [rt]), nt ? (0, Tt.jsxs)(Tt.Fragment, {
        children: [bt.path && (0, Tt.jsx)(Qt.f, {
          placement: "topRight",
          children: (0, Tt.jsx)(ot, {
            path: bt.path
          })
        }), bt.reward && (0, Tt.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${It.f}ms`
          },
          children: [(0, Tt.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Tt.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Tt.jsx)(Jt.d, {
              itemName: bt.reward.icon,
              amount: 1
            })
          }), (0, Tt.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Tt.jsx)("strong", {
              children: bt.reward.title
            }), (0, Tt.jsx)("span", {
              children: bt.reward.text
            })]
          })]
        }, bt.reward.id)]
      }) : null
    }

    function ot(tt) {
      let {
        path: jt
      } = tt;
      const bt = jt.steps[jt.step],
        dt = (0, Wt.k)(bt);
      return (0, Tt.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Tt.jsx)("span", {
          className: "Smp2PathTitle",
          children: jt.title
        }), (0, Tt.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: jt.steps.map(((tt, bt) => (0, Tt.jsx)("span", {
            className: Kt()("Smp2PathSegment", {
              Filled: bt < jt.step,
              Current: bt === jt.step
            })
          }, tt.key)))
        }), (0, Tt.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Tt.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Tt.jsx)(Jt.d, {
              itemName: bt.icon,
              amount: 1
            })
          }), (0, Tt.jsx)("span", {
            className: "Smp2PathStepText",
            children: bt.text
          }), dt > 1 && (0, Tt.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [jt.progress, "/", dt]
          })]
        }, `${jt.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);