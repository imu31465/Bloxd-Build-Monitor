export const id = 201;
export const ids = [201];
export const modules = {
  40474: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      g: () => AT,
      k: () => WT,
      m: () => MT,
      o: () => mT,
      r: () => DT,
      t: () => ST
    });
    var dT = NT(37346),
      yT = NT(4103),
      rT = NT(4105),
      xT = NT(11384),
      YT = NT(1826),
      GT = NT(40089),
      oT = NT(78),
      VT = NT(93),
      hT = NT(1513);

    function mT() {
      var TT;
      return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
        children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
      })
    }

    function WT(TT) {
      var wT;
      let {
        show: NT
      } = TT;
      (0, YT.j)(yT.h, (0, yT.D)());
      const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
      return (0, oT.useEffect)((() => {
        var TT;
        NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
      }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
        showing: NT,
        globallyUniqueKey: "clientGameMenu",
        children: null === GT || void 0 === GT ? void 0 : GT.content
      })
    }
    const BT = new Map;

    function FT(TT) {
      let wT = BT.get(TT);
      return wT || (wT = new GT.e, BT.set(TT, wT)), wT
    }

    function RT(TT) {
      let {
        placement: wT = "bottom"
      } = TT;
      const NT = (0, oT.useRef)(null);
      return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
        ref: NT,
        id: `clientGameHud-${wT}`,
        style: {
          display: "contents"
        }
      })
    }

    function ST(TT) {
      return (0, GT.h)(FT(TT))
    }

    function AT(TT) {
      let {
        children: wT,
        placement: NT = "bottom"
      } = TT;
      const dT = ST(NT);
      return dT ? (0, VT.createPortal)(wT, dT) : null
    }
    const DT = new GT.e;

    function MT() {
      const TT = (0, GT.h)(DT);
      return (0, hT.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === TT ? void 0 : {
          "--top-hud-floor": `${TT}px`
        },
        children: (0, hT.jsx)(RT, {
          placement: "topCentre"
        })
      })
    }
  },
  37346: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(6498),
      yT = NT(6485);

    function rT(TT) {
      let {
        children: wT,
        showing: NT,
        globallyUniqueKey: rT,
        alwaysMountChildren: xT = !1,
        doGameplayStartStopOnShow: YT = !0,
        keepsMovement: GT = !1
      } = TT;
      return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
    }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  66666: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Smp2OnboardingUi: () => RT
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(64297),
      YT = NT(32),
      GT = NT(40474),
      oT = NT(3837),
      VT = NT(2628),
      hT = NT(1501),
      mT = NT(5002),
      WT = NT(26),
      BT = NT(64292),
      FT = NT(1513);

    function RT(TT) {
      let {
        store: wT
      } = TT;
      const NT = function(TT) {
          const [wT, NT] = (0, dT.useState)((() => TT.get()));
          return (0, dT.useEffect)((() => {
            const wT = YT.h.subscribe(BT.b, (TT => {
              NT(TT)
            }));
            return NT(TT.get()), () => {
              YT.h.unsubscribe(wT)
            }
          }), [TT]), wT
        }(wT),
        yT = (0, mT.c)(),
        {
          openInGameMenuName: rT,
          openEverythingMenuName: xT
        } = (0, WT.i)(["openInGameMenuName", "openEverythingMenuName"]),
        RT = !yT && null === rT && null === xT;
      (0, dT.useEffect)((() => {
        wT.setShowing(RT)
      }), [wT, RT]);
      const AT = Boolean(NT.path);
      return (0, dT.useEffect)((() => {
        if (AT) return (0, oT.f)()
      }), [AT]), RT ? (0, FT.jsxs)(FT.Fragment, {
        children: [NT.path && (0, FT.jsx)(GT.g, {
          placement: "topRight",
          children: (0, FT.jsx)(ST, {
            path: NT.path
          })
        }), NT.reward && (0, FT.jsxs)(hT.d, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${BT.e}ms`
          },
          children: [(0, FT.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, FT.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, FT.jsx)(VT.b, {
              itemName: NT.reward.icon,
              amount: 1
            })
          }), (0, FT.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, FT.jsx)("strong", {
              children: NT.reward.title
            }), (0, FT.jsx)("span", {
              children: NT.reward.text
            })]
          })]
        }, NT.reward.id)]
      }) : null
    }

    function ST(TT) {
      let {
        path: wT
      } = TT;
      const NT = wT.steps[wT.step],
        dT = (0, xT.e)(NT);
      return (0, FT.jsxs)(hT.d, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, FT.jsx)("span", {
          className: "Smp2PathTitle",
          children: wT.title
        }), (0, FT.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: wT.steps.map(((TT, NT) => (0, FT.jsx)("span", {
            className: rT()("Smp2PathSegment", {
              Filled: NT < wT.step,
              Current: NT === wT.step
            })
          }, TT.key)))
        }), (0, FT.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, FT.jsx)(hT.d, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, FT.jsx)(VT.b, {
              itemName: NT.icon,
              amount: 1
            })
          }), (0, FT.jsx)("span", {
            className: "Smp2PathStepText",
            children: NT.text
          }), dT > 1 && (0, FT.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [wT.progress, "/", dT]
          })]
        }, `${wT.step}`)]
      })
    }
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);