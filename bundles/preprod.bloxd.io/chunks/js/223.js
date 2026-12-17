export const id = 223;
export const ids = [223];
export const modules = {
  42057: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      h: () => pO,
      j: () => zO,
      l: () => CO,
      m: () => gO,
      o: () => wO,
      p: () => XO
    });
    var TO = MO(38945),
      SO = MO(4260),
      HO = MO(4269),
      IO = MO(12540),
      uO = MO(1926),
      kO = MO(6643),
      aO = MO(63),
      QO = MO(80),
      LO = MO(1386);

    function gO() {
      var OO;
      return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
        children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function zO(OO) {
      var DO;
      let {
        show: MO
      } = OO;
      (0, uO.g)(SO.d, (0, SO.B)());
      const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
      return (0, aO.useEffect)((() => {
        var OO;
        MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
      }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
        showing: MO,
        globallyUniqueKey: "clientGameMenu",
        children: null === kO || void 0 === kO ? void 0 : kO.content
      })
    }
    const EO = new Map;

    function PO(OO) {
      let DO = EO.get(OO);
      return DO || (DO = new kO.e, EO.set(OO, DO)), DO
    }

    function xO(OO) {
      let {
        placement: DO = "bottom"
      } = OO;
      const MO = (0, aO.useRef)(null);
      return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
        ref: MO,
        id: `clientGameHud-${DO}`,
        style: {
          display: "contents"
        }
      })
    }

    function XO(OO) {
      return (0, kO.i)(PO(OO))
    }

    function pO(OO) {
      let {
        children: DO,
        placement: MO = "bottom"
      } = OO;
      const TO = XO(MO);
      return TO ? (0, QO.createPortal)(DO, TO) : null
    }
    const wO = new kO.e;

    function CO() {
      const OO = (0, kO.i)(wO);
      return (0, LO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, LO.jsx)(xO, {
          placement: "topCentre"
        })
      })
    }
  },
  38945: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(6977),
      SO = MO(6963);

    function HO(OO) {
      let {
        children: DO,
        showing: MO,
        globallyUniqueKey: HO,
        alwaysMountChildren: IO = !1,
        doGameplayStartStopOnShow: uO = !0,
        keepsMovement: kO = !1
      } = OO;
      return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
    }
  },
  12540: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;
    const SO = function(OO) {
        const DO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return TO = DO, () => {
          TO === DO && (TO = null)
        }
      },
      HO = () => {
        var OO;
        return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
      }
  },
  68962: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      Smp2OnboardingUi: () => xO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(66659),
      uO = MO(18),
      kO = MO(42057),
      aO = MO(3966),
      QO = MO(2743),
      LO = MO(1564),
      gO = MO(5266),
      zO = MO(1357),
      EO = MO(66655),
      PO = MO(1386);

    function xO(OO) {
      let {
        store: DO
      } = OO;
      const MO = function(OO) {
          const [DO, MO] = (0, TO.useState)((() => OO.get()));
          return (0, TO.useEffect)((() => {
            const DO = uO.k.subscribe(EO.e, (OO => {
              MO(OO)
            }));
            return MO(OO.get()), () => {
              uO.k.unsubscribe(DO)
            }
          }), [OO]), DO
        }(DO),
        SO = (0, gO.c)(),
        HO = (0, zO.n)().length > 0,
        IO = !SO && !HO;
      (0, TO.useEffect)((() => {
        DO.setShowing(IO)
      }), [DO, IO]);
      const xO = Boolean(MO.path);
      return (0, TO.useEffect)((() => {
        if (xO) return (0, aO.e)()
      }), [xO]), IO ? (0, PO.jsxs)(PO.Fragment, {
        children: [MO.path && (0, PO.jsx)(kO.h, {
          placement: "topRight",
          children: (0, PO.jsx)(XO, {
            path: MO.path
          })
        }), MO.reward && (0, PO.jsxs)(LO.b, {
          level: 3,
          surface: "hud",
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${EO.f}ms`
          },
          children: [(0, PO.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, PO.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, PO.jsx)(QO.e, {
              itemName: MO.reward.icon,
              amount: 1
            })
          }), (0, PO.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, PO.jsx)("strong", {
              children: MO.reward.title
            }), (0, PO.jsx)("span", {
              children: MO.reward.text
            })]
          })]
        }, MO.reward.id)]
      }) : null
    }

    function XO(OO) {
      let {
        path: DO
      } = OO;
      const MO = DO.steps[DO.step],
        TO = (0, IO.l)(MO);
      return (0, PO.jsxs)(LO.b, {
        level: 2,
        surface: "hud",
        className: "Smp2PathCard",
        children: [(0, PO.jsx)("span", {
          className: "Smp2PathTitle",
          children: DO.title
        }), (0, PO.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: DO.steps.map(((OO, MO) => (0, PO.jsx)("span", {
            className: HO()("Smp2PathSegment", {
              Filled: MO < DO.step,
              Current: MO === DO.step
            })
          }, OO.key)))
        }), (0, PO.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, PO.jsx)(LO.b, {
            level: 2,
            surface: "tint",
            className: "Smp2PathStepIcon",
            children: (0, PO.jsx)(QO.e, {
              itemName: MO.icon,
              amount: 1
            })
          }), (0, PO.jsx)("span", {
            className: "Smp2PathStepText",
            children: MO.text
          }), TO > 1 && (0, PO.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [DO.progress, "/", TO]
          })]
        }, `${DO.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);