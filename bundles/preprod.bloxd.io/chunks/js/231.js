export const id = 231;
export const ids = [231];
export const modules = {
  43062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => ck,
      g: () => Kk,
      h: () => yk,
      k: () => uk,
      m: () => Ak,
      p: () => xk
    });
    var Xk = Ck(40088),
      Sk = Ck(4791),
      Tk = Ck(4796),
      wk = Ck(13606),
      ik = Ck(1994),
      Gk = Ck(7345),
      Vk = Ck(62),
      Yk = Ck(83),
      dk = Ck(1402);

    function uk() {
      var kk;
      return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
        children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Kk(kk) {
      var ek;
      let {
        show: Ck
      } = kk;
      (0, ik.i)(Sk.e, (0, Sk.x)());
      const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
      return (0, Vk.useEffect)((() => {
        var kk;
        Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
      }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
        showing: Ck,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gk || void 0 === Gk ? void 0 : Gk.content
      })
    }
    const Qk = new Map;

    function Jk(kk) {
      let ek = Qk.get(kk);
      return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
    }

    function Pk(kk) {
      let {
        placement: ek = "bottom"
      } = kk;
      const Ck = (0, Vk.useRef)(null);
      return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
        ref: Ck,
        id: `clientGameHud-${ek}`,
        style: {
          display: "contents"
        }
      })
    }

    function xk(kk) {
      return (0, Gk.f)(Jk(kk))
    }

    function ck(kk) {
      let {
        children: ek,
        placement: Ck = "bottom"
      } = kk;
      const Xk = xk(Ck);
      return Xk ? (0, Yk.createPortal)(ek, Xk) : null
    }
    const Ak = new Gk.d;

    function yk() {
      const kk = (0, Gk.f)(Ak);
      return (0, dk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, dk.jsx)(Pk, {
          placement: "topCentre"
        })
      })
    }
  },
  40088: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk
    });
    var Xk = Ck(7716),
      Sk = Ck(7706);

    function Tk(kk) {
      let {
        children: ek,
        showing: Ck,
        globallyUniqueKey: Tk,
        alwaysMountChildren: wk = !1,
        doGameplayStartStopOnShow: ik = !0,
        keepsMovement: Gk = !1
      } = kk;
      return (0, Sk.e)(!0, Ck, Tk, Gk), (0, Xk.e)(ik, Ck), Ck || wk ? ek : null
    }
  },
  13606: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      f: () => Sk
    });
    let Xk = null;
    const Sk = function(kk) {
        const ek = {
          cycle: kk,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Xk = ek, () => {
          Xk === ek && (Xk = null)
        }
      },
      Tk = () => {
        var kk;
        return null !== (kk = Xk) && void 0 !== kk && kk.canCycle() ? Xk.cycle : null
      }
  },
  68940: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      Smp2OnboardingUi: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(66429),
      ik = Ck(26),
      Gk = Ck(43062),
      Vk = Ck(4247),
      Yk = Ck(2921),
      dk = Ck(1579),
      uk = Ck(6002),
      Kk = Ck(1369),
      Qk = Ck(66422),
      Jk = Ck(1402);

    function Pk(kk) {
      let {
        store: ek
      } = kk;
      const Ck = function(kk) {
          const [ek, Ck] = (0, Xk.useState)((() => kk.get()));
          return (0, Xk.useEffect)((() => {
            const ek = ik.k.subscribe(Qk.c, (kk => {
              Ck(kk)
            }));
            return Ck(kk.get()), () => {
              ik.k.unsubscribe(ek)
            }
          }), [kk]), ek
        }(ek),
        Sk = (0, uk.d)(),
        Tk = (0, Kk.m)().length > 0,
        wk = !Sk && !Tk;
      (0, Xk.useEffect)((() => {
        ek.setShowing(wk)
      }), [ek, wk]);
      const Pk = Boolean(Ck.path);
      return (0, Xk.useEffect)((() => {
        if (Pk) return (0, Vk.e)()
      }), [Pk]), wk ? (0, Jk.jsxs)(Jk.Fragment, {
        children: [Ck.path && (0, Jk.jsx)(Gk.f, {
          placement: "topRight",
          children: (0, Jk.jsx)(xk, {
            path: Ck.path
          })
        }), Ck.reward && (0, Jk.jsxs)(dk.e, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${Qk.f}ms`
          },
          children: [(0, Jk.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Jk.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Jk.jsx)(Yk.d, {
              itemName: Ck.reward.icon,
              amount: 1
            })
          }), (0, Jk.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Jk.jsx)("strong", {
              children: Ck.reward.title
            }), (0, Jk.jsx)("span", {
              children: Ck.reward.text
            })]
          })]
        }, Ck.reward.id)]
      }) : null
    }

    function xk(kk) {
      let {
        path: ek
      } = kk;
      const Ck = ek.steps[ek.step],
        Xk = (0, wk.m)(Ck);
      return (0, Jk.jsxs)(dk.e, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, Jk.jsx)("span", {
          className: "Smp2PathTitle",
          children: ek.title
        }), (0, Jk.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: ek.steps.map(((kk, Ck) => (0, Jk.jsx)("span", {
            className: Tk()("Smp2PathSegment", {
              Filled: Ck < ek.step,
              Current: Ck === ek.step
            })
          }, kk.key)))
        }), (0, Jk.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Jk.jsx)(dk.e, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, Jk.jsx)(Yk.d, {
              itemName: Ck.icon,
              amount: 1
            })
          }), (0, Jk.jsx)("span", {
            className: "Smp2PathStepText",
            children: Ck.text
          }), Xk > 1 && (0, Jk.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [ek.progress, "/", Xk]
          })]
        }, `${ek.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);