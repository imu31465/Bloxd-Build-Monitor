export const id = 182;
export const ids = [182];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  54148: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Smp2OnboardingUi: () => NX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(40942),
      oX = CX(27),
      iX = CX(38128),
      LX = CX(3087),
      cX = CX(2124),
      dX = CX(3692),
      hX = CX(23),
      PX = CX(40935),
      GX = CX(1373);

    function NX(XX) {
      let {
        store: RX
      } = XX;
      const CX = function(XX) {
          const [RX, CX] = (0, fX.useState)((() => XX.get()));
          return (0, fX.useEffect)((() => {
            const RX = oX.j.subscribe(PX.e, (XX => {
              CX(XX)
            }));
            return CX(XX.get()), () => {
              oX.j.unsubscribe(RX)
            }
          }), [XX]), RX
        }(RX),
        aX = (0, dX.e)(),
        {
          openInGameMenuName: nX,
          openEverythingMenuName: AX
        } = (0, hX.n)(["openInGameMenuName", "openEverythingMenuName"]),
        NX = !aX && null === nX && null === AX;
      (0, fX.useEffect)((() => {
        RX.setShowing(NX)
      }), [RX, NX]);
      const bX = Boolean(CX.path);
      return (0, fX.useEffect)((() => {
        if (bX) return (0, LX.d)()
      }), [bX]), NX ? (0, GX.jsxs)(GX.Fragment, {
        children: [CX.path && (0, GX.jsx)(iX.c, {
          placement: "topRight",
          children: (0, GX.jsx)(eX, {
            path: CX.path
          })
        }), CX.reward && (0, GX.jsxs)("div", {
          className: "Smp2RewardCard",
          role: "status",
          style: {
            "--smp2-reward-show-ms": `${PX.g}ms`
          },
          children: [(0, GX.jsx)("span", {
            className: "Smp2RewardBurst",
            "aria-hidden": "true"
          }), (0, GX.jsx)("div", {
            className: "Smp2RewardIcon",
            children: (0, GX.jsx)(cX.b, {
              itemName: CX.reward.icon,
              amount: 1
            })
          }), (0, GX.jsxs)("div", {
            className: "Smp2RewardText",
            children: [(0, GX.jsx)("strong", {
              children: CX.reward.title
            }), (0, GX.jsx)("span", {
              children: CX.reward.text
            })]
          })]
        }, CX.reward.id)]
      }) : null
    }

    function eX(XX) {
      let {
        path: RX
      } = XX;
      const CX = RX.steps[RX.step],
        fX = (0, AX.n)(CX);
      return (0, GX.jsxs)("div", {
        className: "Smp2PathCard",
        children: [(0, GX.jsx)("span", {
          className: "Smp2PathTitle",
          children: RX.title
        }), (0, GX.jsx)("div", {
          className: "Smp2PathSegments",
          "aria-hidden": "true",
          children: RX.steps.map(((XX, CX) => (0, GX.jsx)("span", {
            className: nX()("Smp2PathSegment", {
              Filled: CX < RX.step,
              Current: CX === RX.step
            })
          }, XX.key)))
        }), (0, GX.jsxs)("div", {
          className: "Smp2PathStep",
          children: [(0, GX.jsx)("div", {
            className: "Smp2PathStepIcon",
            children: (0, GX.jsx)(cX.b, {
              itemName: CX.icon,
              amount: 1
            })
          }), (0, GX.jsx)("span", {
            className: "Smp2PathStepText",
            children: CX.text
          }), fX > 1 && (0, GX.jsxs)("span", {
            className: "Smp2PathStepProgress",
            children: [RX.progress, "/", fX]
          })]
        }, `${RX.step}`)]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);