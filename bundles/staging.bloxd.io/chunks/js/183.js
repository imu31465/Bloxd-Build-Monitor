export const id = 183;
export const ids = [183];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  55024: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Smp2OnboardingUi: () => ar
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr),
      Cr = tr(41774),
      br = tr(33),
      kr = tr(38839),
      Sr = tr(3362),
      Rr = tr(2227),
      Nr = tr(3939),
      yr = tr(26),
      qr = tr(41765),
      Br = tr(1423);

    function ar(rr) {
      let {
        store: Lr
      } = rr;
      const tr = function(rr) {
          const [Lr, tr] = (0, pr.useState)((() => rr.get()));
          return (0, pr.useEffect)((() => {
            const Lr = br.l.subscribe(qr.c, (rr => {
              tr(rr)
            }));
            return tr(rr.get()), () => {
              br.l.unsubscribe(Lr)
            }
          }), [rr]), Lr
        }(Lr),
        sr = (0, Nr.d)(),
        {
          openInGameMenuName: Kr,
          openEverythingMenuName: Cr
        } = (0, yr.q)(["openInGameMenuName", "openEverythingMenuName"]),
        ar = !sr && null === Kr && null === Cr;
      (0, pr.useEffect)((() => {
        Lr.setShowing(ar)
      }), [Lr, ar]);
      const Zr = Boolean(tr.path);
      return (0, pr.useEffect)((() => {
        if (Zr) return (0, Sr.h)()
      }), [Zr]), ar ? (0, Br.jsxs)(Br.Fragment, {
        children: [tr.path && (0, Br.jsx)(kr.g, {
          placement: "topRight",
          children: (0, Br.jsx)(er, {
            path: tr.path
          })
        }), tr.reward && (0, Br.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${qr.e}ms`
          },
          children: [(0, Br.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, Br.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, Br.jsx)(Rr.b, {
              itemName: tr.reward.icon,
              amount: 1
            })
          }), (0, Br.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, Br.jsx)("strong", {
              children: tr.reward.title
            }), (0, Br.jsx)("span", {
              children: tr.reward.text
            })]
          })]
        }, tr.reward.id)]
      }) : null
    }

    function er(rr) {
      let {
        path: Lr
      } = rr;
      const tr = Lr.steps[Lr.step],
        pr = (0, Cr.m)(tr);
      return (0, Br.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, Br.jsx)("span", {
          className: "Smp2PathTitle",
          children: Lr.title
        }), (0, Br.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: Lr.steps.map(((rr, tr) => (0, Br.jsx)("span", {
            className: Kr()("Smp2PathSegment", {
              Filled: tr < Lr.step,
              Current: tr === Lr.step
            })
          }, rr.key)))
        }), (0, Br.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, Br.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, Br.jsx)(Rr.b, {
              itemName: tr.icon,
              amount: 1
            })
          }), (0, Br.jsx)("span", {
            className: "Smp2PathStepText",
            children: tr.text
          }), pr > 1 && (0, Br.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [Lr.progress, "/", pr]
          })]
        }, `${Lr.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);