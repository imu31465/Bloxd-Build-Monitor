export const id = 187;
export const ids = [187];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  58001: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Smp2OnboardingUi: () => jN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(43734),
      KN = eN(27),
      HN = eN(40798),
      FN = eN(3778),
      fN = eN(2573),
      rN = eN(4917),
      dN = eN(21),
      LN = eN(43728),
      BN = eN(1521);

    function jN(NN) {
      let {
        store: nN
      } = NN;
      const eN = function(NN) {
          const [nN, eN] = (0, tN.useState)((() => NN.get()));
          return (0, tN.useEffect)((() => {
            const nN = KN.k.subscribe(LN.e, (NN => {
              eN(NN)
            }));
            return eN(NN.get()), () => {
              KN.k.unsubscribe(nN)
            }
          }), [NN]), nN
        }(nN),
        ON = (0, rN.e)(),
        {
          openInGameMenuName: VN,
          openEverythingMenuName: uN
        } = (0, dN.s)(["openInGameMenuName", "openEverythingMenuName"]),
        jN = !ON && null === VN && null === uN;
      (0, tN.useEffect)((() => {
        nN.setShowing(jN)
      }), [nN, jN]);
      const hN = Boolean(eN.path);
      return (0, tN.useEffect)((() => {
        if (hN) return (0, FN.d)()
      }), [hN]), jN ? (0, BN.jsxs)(BN.Fragment, {
        children: [eN.path && (0, BN.jsx)(HN.g, {
          placement: "topRight",
          children: (0, BN.jsx)(TN, {
            path: eN.path
          })
        }), eN.reward && (0, BN.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${LN.h}ms`
          },
          children: [(0, BN.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, BN.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, BN.jsx)(fN.e, {
              itemName: eN.reward.icon,
              amount: 1
            })
          }), (0, BN.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, BN.jsx)("strong", {
              children: eN.reward.title
            }), (0, BN.jsx)("span", {
              children: eN.reward.text
            })]
          })]
        }, eN.reward.id)]
      }) : null
    }

    function TN(NN) {
      let {
        path: nN
      } = NN;
      const eN = nN.steps[nN.step],
        tN = (0, uN.h)(eN);
      return (0, BN.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, BN.jsx)("span", {
          className: "Smp2PathTitle",
          children: nN.title
        }), (0, BN.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: nN.steps.map(((NN, eN) => (0, BN.jsx)("span", {
            className: VN()("Smp2PathSegment", {
              Filled: eN < nN.step,
              Current: eN === nN.step
            })
          }, NN.key)))
        }), (0, BN.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, BN.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, BN.jsx)(fN.e, {
              itemName: eN.icon,
              amount: 1
            })
          }), (0, BN.jsx)("span", {
            className: "Smp2PathStepText",
            children: eN.text
          }), tN > 1 && (0, BN.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [nN.progress, "/", tN]
          })]
        }, `${nN.step}`)]
      })
    }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);