export const id = 223;
export const ids = [223];
export const modules = {
  42236: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => Bk,
      j: () => Ek,
      l: () => dk,
      m: () => Ck,
      o: () => Ik,
      p: () => bk
    });
    var rk = jk(39079),
      Yk = jk(4343),
      Qk = jk(4349),
      wk = jk(12575),
      Tk = jk(1963),
      ck = jk(6672),
      yk = jk(76),
      Uk = jk(94),
      Ak = jk(1413);

    function Ck() {
      var kk;
      return (0, Tk.h)(Yk.d, (0, Yk.D)()), (0, Ak.jsx)(Ak.Fragment, {
        children: null === (kk = (0, Yk.D)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Ek(kk) {
      var Rk;
      let {
        show: jk
      } = kk;
      (0, Tk.h)(Yk.d, (0, Yk.D)());
      const ck = null === (Rk = (0, Yk.D)()) || void 0 === Rk ? void 0 : Rk.menu;
      return (0, yk.useEffect)((() => {
        var kk;
        jk || (null === ck || void 0 === ck || null === (kk = ck.onClose) || void 0 === kk || kk.call(ck), (0, Qk.s)())
      }), [jk, ck]), (0, yk.useEffect)((() => jk ? (0, wk.g)(Qk.z, Qk.f) : void 0), [jk]), (0, Ak.jsx)(rk.b, {
        showing: jk,
        globallyUniqueKey: "clientGameMenu",
        children: null === ck || void 0 === ck ? void 0 : ck.content
      })
    }
    const Gk = new Map;

    function Lk(kk) {
      let Rk = Gk.get(kk);
      return Rk || (Rk = new ck.e, Gk.set(kk, Rk)), Rk
    }

    function Dk(kk) {
      let {
        placement: Rk = "bottom"
      } = kk;
      const jk = (0, yk.useRef)(null);
      return (0, yk.useLayoutEffect)((() => Lk(Rk).claim(jk.current)), [Rk]), (0, Ak.jsx)("div", {
        ref: jk,
        id: `clientGameHud-${Rk}`,
        style: {
          display: "contents"
        }
      })
    }

    function bk(kk) {
      return (0, ck.g)(Lk(kk))
    }

    function Bk(kk) {
      let {
        children: Rk,
        placement: jk = "bottom"
      } = kk;
      const rk = bk(jk);
      return rk ? (0, Uk.createPortal)(Rk, rk) : null
    }
    const Ik = new ck.e;

    function dk() {
      const kk = (0, ck.g)(Ik);
      return (0, Ak.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, Ak.jsx)(Dk, {
          placement: "topCentre"
        })
      })
    }
  },
  39079: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(6990),
      Yk = jk(6978);

    function Qk(kk) {
      let {
        children: Rk,
        showing: jk,
        globallyUniqueKey: Qk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: Tk = !0,
        keepsMovement: ck = !1
      } = kk;
      return (0, Yk.d)(!0, jk, Qk, ck), (0, rk.e)(Tk, jk), jk || wk ? Rk : null
    }
  },
  12575: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      g: () => Yk
    });
    let rk = null;
    const Yk = function(kk) {
        const Rk = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rk = Rk, () => {
          rk === Rk && (rk = null)
        }
      },
      Qk = () => {
        var kk;
        return null !== (kk = rk) && void 0 !== kk && kk.canCycle() ? rk.cycle : null
      }
  },
  68704: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      Smp2OnboardingUi: () => Dk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(66377),
      Tk = jk(29),
      ck = jk(42236),
      yk = jk(4055),
      Uk = jk(2757),
      Ak = jk(1606),
      Ck = jk(5331),
      Ek = jk(1386),
      Gk = jk(66369),
      Lk = jk(1413);

    function Dk(kk) {
      let {
        store: Rk
      } = kk;
      const jk = function(kk) {
          const [Rk, jk] = (0, rk.useState)((() => kk.get()));
          return (0, rk.useEffect)((() => {
            const Rk = Tk.l.subscribe(Gk.c, (kk => {
              jk(kk)
            }));
            return jk(kk.get()), () => {
              Tk.l.unsubscribe(Rk)
            }
          }), [kk]), Rk
        }(Rk),
        Yk = (0, Ck.e)(),
        Qk = (0, Ek.l)().length > 0,
        wk = !Yk && !Qk;
      (0, rk.useEffect)((() => {
        Rk.setShowing(wk)
      }), [Rk, wk]);
      const Dk = Boolean(jk.path);
      return (0, rk.useEffect)((() => {
        if (Dk) return (0, yk.i)()
      }), [Dk]), wk ? (0, Lk.jsxs)(Lk.Fragment, {
        children: [jk.path && (0, Lk.jsx)(ck.f, {
          placement: "topRight",
          children: (0, Lk.jsx)(bk, {
            path: jk.path
          })
        }), jk.reward && (0, Lk.jsxs)(Ak.b, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Gk.g}ms`
          },
          children: [(0, Lk.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Lk.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Lk.jsx)(Uk.c, {
              itemName: jk.reward.icon,
              amount: 1
            })
          }), (0, Lk.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Lk.jsx)("strong", {
              children: jk.reward.title
            }), (0, Lk.jsx)("span", {
              children: jk.reward.text
            })]
          })]
        }, jk.reward.id)]
      }) : null
    }

    function bk(kk) {
      let {
        path: Rk
      } = kk;
      const jk = Rk.steps[Rk.step],
        rk = (0, wk.g)(jk);
      return (0, Lk.jsxs)(Ak.b, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Lk.jsx)("span", {
          className: "Smp2PathTitle",
          children: Rk.title
        }), (0, Lk.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Rk.steps.map(((kk, jk) => (0, Lk.jsx)("span", {
            className: Qk()("Smp2PathSegment", {
              Filled: jk < Rk.step,
              Current: jk === Rk.step
            })
          }, kk.key)))
        }), (0, Lk.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Lk.jsx)(Ak.b, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Lk.jsx)(Uk.c, {
              itemName: jk.icon,
              amount: 1
            })
          }), (0, Lk.jsx)("span", {
            className: "Smp2PathStepText",
            children: jk.text
          }), rk > 1 && (0, Lk.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Rk.progress, "/", rk]
          })]
        }, `${Rk.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);