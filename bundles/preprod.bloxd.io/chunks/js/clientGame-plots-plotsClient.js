export const id = 28;
export const ids = [28];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  40196: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => PU,
      g: () => sU,
      j: () => GU,
      l: () => xU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(55),
      pU = FU(76),
      nU = FU(1688),
      NU = FU(1796),
      dU = FU(1679),
      AU = FU(1530),
      oU = FU(1424),
      WU = FU(40200),
      KU = FU(1548);

    function xU(UU) {
      const [uU, FU] = (0, gU.useState)((() => (0, WU.m)(UU)));
      return (0, gU.useEffect)((() => (FU((0, WU.m)(UU)), (0, WU.A)((() => {
        FU((0, WU.m)(UU))
      })))), [UU]), uU
    }

    function LU(UU, uU) {
      "function" === typeof UU ? UU(uU) : UU && (UU.current = uU)
    }

    function eU(UU) {
      let {
        tutorial: uU,
        step: FU,
        enabled: tU = !0
      } = UU;
      const aU = xU(uU);
      return tU && aU === FU
    }

    function bU(UU, uU) {
      const FU = (0, WU.n)(UU),
        tU = FU.indexOf(uU);
      return !FU.slice(tU + 1).some((uU => (0, WU.q)(UU, uU)))
    }

    function qU(UU, uU, FU, tU) {
      let {
        tutorial: aU,
        step: gU,
        waitForClick: pU = !1,
        onPrevious: nU
      } = UU;
      const NU = uU && (0, WU.p)(aU, gU),
        dU = uU && !bU(aU, gU),
        oU = pU ? tU : FU;
      let KU = null;
      NU ? KU = () => {
        null === nU || void 0 === nU || nU(), (0, WU.o)(aU, gU)
      } : dU && (KU = () => {
        (0, WU.k)(aU)
      }), (0, AU.v)("popup", null !== oU && void 0 !== oU ? oU : FU, KU, uU && null !== oU, null, NU ? void 0 : "controller:menusSkipTutorial")
    }

    function CU(UU) {
      let {
        tutorial: uU,
        step: FU,
        text: tU,
        waitForClick: aU = !1,
        onPrevious: gU
      } = UU;
      const {
        t: pU
      } = (0, oU.C)(), nU = bU(uU, FU);
      return (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsx)("div", {
          className: "TutorialStepText",
          children: tU
        }), (0, KU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, WU.p)(uU, FU) && (0, KU.jsx)(NU.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === gU || void 0 === gU || gU(), (0, WU.o)(uU, FU)
            },
            children: pU("tutorial:back")
          }), !aU && (0, KU.jsx)(NU.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, WU.d)(FU)
            },
            padDefaultFocus: !0,
            children: pU(nU ? "tutorial:done" : "tutorial:next")
          }), !nU && (0, KU.jsx)(NU.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, WU.k)(uU)
            },
            children: pU("tutorial:skip")
          })]
        })]
      })
    }
    const vU = 6;

    function iU(UU) {
      let {
        rect: uU,
        margin: FU
      } = UU;
      const tU = Math.max(0, uU.top - FU),
        aU = uU.bottom + FU,
        gU = Math.max(0, uU.left - FU),
        pU = uU.right + FU;
      return (0, KU.jsxs)(KU.Fragment, {
        children: [(0, KU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: tU
          }
        }), (0, KU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, KU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tU,
            left: 0,
            width: gU,
            height: aU - tU
          }
        }), (0, KU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tU,
            left: pU,
            right: 0,
            height: aU - tU
          }
        })]
      })
    }

    function sU(UU) {
      let {
        target: uU,
        placement: FU,
        boxRef: tU,
        className: NU,
        spotlight: AU = !0,
        spotlightMargin: oU = vU,
        children: WU
      } = UU;
      const {
        getArrowProps: xU,
        getTooltipProps: LU,
        setTooltipRef: eU,
        setTriggerRef: bU,
        update: qU
      } = (0, nU.c)({
        placement: FU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, oU]
      });
      (0, gU.useLayoutEffect)((() => {
        bU(uU)
      }), [uU, bU]);
      const CU = function(UU, uU) {
        const [FU, tU] = (0, gU.useState)(null);
        return (0, gU.useEffect)((() => {
          if (!uU || !UU) return void tU(null);
          let FU = 0,
            aU = null;
          const gU = () => {
            const uU = UU.getBoundingClientRect();
            aU && uU.left === aU.left && uU.top === aU.top && uU.width === aU.width && uU.height === aU.height || (aU = uU, tU(uU)), FU = requestAnimationFrame(gU)
          };
          return gU(), () => {
            cancelAnimationFrame(FU)
          }
        }), [UU, uU]), FU
      }(uU, AU);
      (0, gU.useEffect)((() => {
        null === qU || void 0 === qU || qU()
      }), [CU, qU]), (0, gU.useEffect)((() => {
        if (AU || !uU || !qU) return;
        const UU = new ResizeObserver((() => {
          qU()
        }));
        return UU.observe(uU), uU.parentElement && UU.observe(uU.parentElement), () => {
          UU.disconnect()
        }
      }), [uU, AU, qU]), (0, gU.useEffect)((() => {
        AU && (null === uU || void 0 === uU || uU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [uU, AU]);
      const sU = (0, gU.useCallback)((UU => {
        eU(UU), tU && (tU.current = UU)
      }), [eU, tU]);
      return (0, pU.createPortal)((0, KU.jsxs)(KU.Fragment, {
        children: [CU && (0, KU.jsx)(iU, {
          rect: CU,
          margin: oU
        }), (0, KU.jsxs)("div", {
          ref: sU,
          ...LU({
            className: aU()("tooltip-container SmallTextLight TutorialStep", NU)
          }),
          children: [WU, (0, KU.jsx)("div", {
            ...xU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, dU.h)())
    }
    const GU = (0, gU.forwardRef)((function(UU, uU) {
      let {
        placement: FU = "right",
        children: tU,
        ...aU
      } = UU;
      const pU = eU(aU),
        nU = (0, gU.useRef)(null),
        NU = (0, gU.useRef)(null);
      qU(aU, pU, nU, NU);
      const [dU, AU] = (0, gU.useState)(null), oU = tU.ref, WU = (0, gU.useCallback)((UU => {
        NU.current = UU, AU(UU), LU(uU, UU), LU(oU, UU)
      }), [uU, oU]);
      return (0, KU.jsxs)(KU.Fragment, {
        children: [(0, gU.cloneElement)(tU, {
          ref: WU
        }), pU && (0, KU.jsx)(sU, {
          target: dU,
          placement: FU,
          boxRef: nU,
          children: (0, KU.jsx)(CU, {
            ...aU
          })
        })]
      })
    }));

    function PU(UU) {
      const uU = eU(UU),
        FU = (0, gU.useRef)(null);
      return qU(UU, uU, FU, null), uU ? (0, pU.createPortal)((0, KU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, KU.jsx)("div", {
          ref: FU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, KU.jsx)(CU, {
            ...UU
          })
        })
      }), (0, dU.h)()) : null
    }
  },
  36932: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => NU,
      f: () => dU,
      j: () => AU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(5075),
      gU = FU(4003),
      pU = FU(25);
    const nU = 8,
      NU = "InGameHeaderContainer",
      dU = "TopRightElements";

    function AU(UU) {
      const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = document.querySelector(`.${NU}`),
          FU = document.querySelector(`.${dU}`),
          tU = () => {
            const tU = UU.getBoundingClientRect(),
              aU = uU ? uU.getBoundingClientRect().right : 0,
              pU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
              NU = tU.left < aU + nU,
              dU = tU.right > pU - nU;
            gU(NU || dU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        return aU.observe(UU), uU && aU.observe(uU), FU && aU.observe(FU), () => {
          aU.disconnect()
        }
      }), [UU, uU]), FU
    }
    const oU = `.InGameUi .${NU}`,
      WU = [oU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KU = 1e3;

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aU, NU] = (0, tU.useState)(null);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const tU = new ResizeObserver((() => {
          dU()
        }));
        tU.observe(UU), uU && uU !== UU && tU.observe(uU);
        let aU = [];

        function dU() {
          var gU, pU, dU;
          const AU = UU.getBoundingClientRect(),
            KU = function() {
              const UU = WU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const uU of UU) aU.includes(uU) || tU.observe(uU);
              for (const uU of aU) UU.includes(uU) || tU.unobserve(uU);
              return aU = UU, UU
            }(),
            xU = KU.filter((UU => {
              const uU = UU.getBoundingClientRect();
              return uU.width > 0 && uU.height > 0 && AU.left < uU.right + nU && AU.right > uU.left - nU
            }));
          if (0 === xU.length && !FU) return void NU(null);
          const LU = KU.find((UU => UU.matches(oU))),
            eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
            bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
          NU(Math.ceil(eU + nU / 2) - Math.round(bU))
        }
        const AU = setInterval(dU, KU);
        dU(), window.addEventListener("resize", dU);
        const xU = (0, pU.j)(gU.e, dU);
        return () => {
          tU.disconnect(), clearInterval(AU), window.removeEventListener("resize", dU), xU()
        }
      }), [UU, uU, FU]), aU
    }
  },
  10926: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    var tU = FU(55);

    function aU(UU, uU) {
      (0, tU.useEffect)((() => {
        var FU;
        null === (FU = UU.current) || void 0 === FU || FU.toggleAttribute("inert", uU)
      }), [UU, uU])
    }
  },
  41397: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU,
      i: () => tU,
      j: () => AU,
      m: () => aU,
      n: () => pU,
      p: () => nU,
      r: () => NU,
      s: () => dU,
      v: () => gU
    });
    const tU = 1.001,
      aU = .501,
      gU = .025,
      pU = .75,
      nU = .25,
      NU = 1 - (1 - pU) / (1 - nU);

    function dU(UU) {
      return UU * (1 - nU) / (1 - nU * UU)
    }
    const AU = .08,
      oU = 4;

    function WU() {
      const UU = aU,
        uU = gU,
        FU = UU - uU / 2,
        tU = (2 * UU - 2 * uU) / (2 * oU - 1),
        pU = [];
      for (const aU of [-FU, FU])
        for (const gU of [-FU, FU])
          for (let FU = 0; FU < oU; FU++) {
            const nU = -UU + uU + tU * (2 * FU + .5);
            pU.push([tU, uU, uU, nU, aU, gU]), pU.push([uU, tU, uU, aU, nU, gU]), pU.push([uU, uU, tU, aU, gU, nU])
          }
      for (const aU of [-FU, FU])
        for (const UU of [-FU, FU])
          for (const tU of [-FU, FU]) pU.push([uU, uU, uU, aU, UU, tU]);
      return pU
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  41856: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      e: () => pU,
      g: () => nU,
      j: () => dU,
      m: () => oU,
      p: () => WU,
      t: () => AU
    });
    const tU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aU = [0, 1, 2, 0, 2, 3],
      gU = [4, 5];

    function pU(UU, uU, FU, tU, aU) {
      for (let pU = 0; pU < 6; pU++) gU.includes(pU) === aU && KU(UU, uU, FU, tU, pU)
    }

    function nU(UU, uU, FU, tU) {
      for (let aU = 0; aU < 6; aU++) KU(UU, uU, FU, tU, aU)
    }

    function NU(UU, uU, FU, tU, aU) {
      for (let gU = 0; gU < 3; gU++) {
        const [pU, NU] = [(gU + 1) % 3, (gU + 2) % 3];
        for (const dU of [-1, 1])
          for (const AU of [-1, 1]) {
            const oU = [FU[0], FU[1], FU[2]];
            oU[pU] += dU * tU[pU] / 2, oU[NU] += AU * tU[NU] / 2;
            const WU = [aU, aU, aU];
            WU[gU] = tU[gU] + aU, nU(UU, uU, oU, WU)
          }
      }
    }

    function dU(UU, uU, FU, gU, pU) {
      for (let nU = 0; nU < 6; nU++)
        for (const NU of [0, 1]) {
          const [dU, AU, oU] = [NU + 2, NU + 1, (NU + 3) % 4], WU = UU.length / 3;
          for (const [uU, aU] of [
              [NU, AU],
              [dU, AU],
              [dU, oU],
              [NU, oU]
            ])
            for (let NU = 0; NU < 3; NU++) {
              const dU = tU[3 * (4 * nU + uU) + NU],
                AU = tU[3 * (4 * nU + aU) + NU];
              UU.push((dU + (AU - dU) * pU) * gU / 2 + FU[NU])
            }
          for (const UU of aU) uU.push(WU + UU)
        }
    }

    function AU(UU, uU, FU) {
      const tU = [uU[0] - UU[0], uU[1] - UU[1], uU[2] - UU[2]],
        aU = [(UU[0] + uU[0]) / 2, (UU[1] + uU[1]) / 2, (UU[2] + uU[2]) / 2],
        gU = [];
      for (let pU = 0; pU < 3; pU++) {
        const nU = (pU + 1) % 3,
          NU = (pU + 2) % 3;
        for (const dU of [UU[nU], uU[nU]])
          for (const AU of [UU[NU], uU[NU]]) {
            const UU = [0, 0, 0],
              uU = [FU, FU, FU];
            UU[pU] = aU[pU], uU[pU] = tU[pU] + FU, UU[nU] = dU, UU[NU] = AU, gU.push([UU, uU])
          }
      }
      return gU
    }

    function oU(UU, uU, FU) {
      const tU = uU[0][0],
        aU = [],
        gU = [];
      for (const [pU, NU] of uU) nU(aU, gU, [pU[0] - tU[0], pU[1] - tU[1], pU[2] - tU[2]], NU);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function WU(UU, uU, FU, tU) {
      const aU = [],
        gU = [];
      for (const [pU, NU, dU, AU, oU, WU] of uU) nU(aU, gU, [AU + .5, oU + .5, WU + .5], [pU, NU, dU]);
      return UU.createGameMesh({
        positions: aU,
        indices: gU
      }, FU, tU)
    }

    function KU(UU, uU, FU, gU, pU) {
      let [nU, NU, dU] = FU, [AU, oU, WU] = gU;
      const KU = UU.length / 3;
      for (let aU = 4 * pU; aU < 4 * pU + 4; aU++) UU.push(tU[3 * aU] * AU / 2 + nU, tU[3 * aU + 1] * oU / 2 + NU, tU[3 * aU + 2] * WU / 2 + dU);
      for (const tU of aU) uU.push(KU + tU)
    }
  },
  43021: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => NU,
      j: () => pU,
      n: () => dU,
      r: () => AU
    });
    var tU = FU(43027),
      aU = FU(41856);
    const gU = .35,
      pU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      nU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      NU = [.95, .2, .15];
    class dU {
      constructor() {
        this.groups = []
      }
      add(UU, uU, FU, aU, gU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tU.b;
        for (const tU of this.groups)
          if (WU(tU, aU, gU)) return tU.cells.push(UU, uU, FU), void tU.boxes.push(pU);
        this.groups.push({
          rgb: aU,
          look: gU,
          cells: [UU, uU, FU],
          boxes: [pU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class AU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const uU = [];
        for (const FU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: uU
            } = UU;
            return WU(uU, FU.rgb, FU.look) && KU(uU, FU)
          })); - 1 === UU ? uU.push(this.build(FU)) : (uU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = uU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const uU of UU) this.api.disposeGameMesh(uU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: uU,
          look: FU,
          boxes: tU
        } = UU, pU = [uU[0] + (1 - uU[0]) * gU, uU[1] + (1 - uU[1]) * gU, uU[2] + (1 - uU[2]) * gU], nU = [this.buildMesh(UU.cells, uU, FU.alpha, ((UU, uU, aU, gU) => {
          oU(UU, uU, aU, tU[gU], FU.size, !1)
        })), this.buildMesh(UU.cells, pU, FU.alpha, ((UU, uU, aU, gU) => {
          oU(UU, uU, aU, tU[gU], FU.size, !0)
        }))];
        return FU.crossed && nU.push(this.buildMesh(UU.cells, uU, .9, ((UU, uU, tU) => {
          (0, aU.j)(UU, uU, tU, FU.size + .01, .12)
        }))), {
          group: UU,
          meshes: nU
        }
      }
      buildMesh(UU, uU, FU, tU) {
        const aU = [UU[0], UU[1], UU[2]],
          gU = [],
          pU = [];
        for (let nU = 0; nU < UU.length; nU += 3) tU(gU, pU, [UU[nU] - aU[0] + .5, UU[nU + 1] - aU[1] + .5, UU[nU + 2] - aU[2] + .5], nU / 3);
        return this.api.createGameMesh({
          positions: gU,
          indices: pU
        }, {
          rgb: [uU[0], uU[1], uU[2]],
          alpha: FU
        }, aU)
      }
    }

    function oU(UU, uU, FU, tU, gU, pU) {
      for (let nU = 0; nU < tU.length; nU += 6) {
        const NU = [0, 0, 0],
          dU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) NU[UU] = FU[UU] + ((tU[nU + UU] + tU[nU + UU + 3]) / 2 - .5) * gU, dU[UU] = (tU[nU + UU + 3] - tU[nU + UU]) * gU;
        (0, aU.e)(UU, uU, NU, dU, pU)
      }
    }

    function WU(UU, uU, FU) {
      return UU.rgb[0] === uU[0] && UU.rgb[1] === uU[1] && UU.rgb[2] === uU[2] && UU.look === FU
    }

    function KU(UU, uU) {
      if (UU.cells.length !== uU.cells.length) return !1;
      for (let FU = 0; FU < UU.cells.length; FU++)
        if (UU.cells[FU] !== uU.cells[FU]) return !1;
      return UU.boxes.every(((UU, FU) => UU === uU.boxes[FU]))
    }
  },
  43035: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Lt
    });
    const tU = [0, 90, 180, 270],
      aU = "plotsBlueprintRequest";
    var gU = FU(55),
      pU = FU(3919),
      nU = FU(22),
      NU = FU(1789),
      dU = FU(2371),
      AU = FU(1424),
      oU = FU(1331),
      WU = FU.n(oU),
      KU = FU(1999),
      xU = FU(43042),
      LU = FU(39947),
      eU = FU(1712),
      bU = FU(2539),
      qU = FU(2365),
      CU = FU(5415),
      vU = FU(2155);

    function iU() {}
    const sU = (0, gU.createContext)({
      hint: null,
      journalRef: iU,
      placementCardRef: iU,
      buildRef: iU
    });
    var GU = FU(25);
    const PU = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      hU = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      EU = ["small", "medium", "large"].flatMap((UU => PU.flat().filter((uU => hU[uU].tier === UU))));

    function yU(UU) {
      return hU[UU]
    }
    const cU = new Map(PU.flatMap((UU => UU.slice(1).map(((uU, FU) => [uU, UU[FU]])))));

    function zU(UU) {
      var uU;
      return null !== (uU = cU.get(UU)) && void 0 !== uU ? uU : null
    }
    const JU = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function SU(UU, uU) {
      const FU = new Set(UU),
        tU = function(UU) {
          const uU = new Set(UU);
          return new Set(EU.filter((UU => {
            const FU = zU(UU);
            return null === FU || uU.has(FU)
          })))
        }(FU);
      return EU.map((UU => {
        const aU = UU === uU;
        if (FU.has(UU)) return {
          id: UU,
          active: aU,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const gU = JU[UU],
          pU = void 0 === gU || gU.firstBuild && FU.size > 0 ? null : gU.key;
        return tU.has(UU) ? {
          id: UU,
          active: aU,
          note: pU,
          state: "open",
          unlockedBy: null
        } : {
          id: UU,
          active: aU,
          note: pU,
          state: "locked",
          unlockedBy: zU(UU)
        }
      }))
    }
    const ZU = "plotsJournalChanged";
    class jU {
      constructor(UU, uU) {
        this.api = UU, this.placement = uU, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.bo(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = UU => {
          this.placement.start(UU), (0, pU.l)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(aU, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      ro(UU) {
        let [, uU, FU] = UU;
        this.pages = SU(uU, FU), GU.h.ao(ZU, this.pages, !0)
      }
      openFromServer(UU) {
        let [, uU] = UU;
        this.openRequested = uU, this.Bo()
      }
      Bo() {
        const UU = this.openRequested;
        null === UU || nU.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, KU.n)() || (0, vU.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = UU, (0, pU.E)()))
      }
      bo(UU) {
        this.reported.has(UU) || (this.reported.add(UU), this.api.sendMessageToServer(aU, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: UU
        }))
      }
    }
    var QU = FU(1548);
    const rU = "KeyJ";

    function IU(UU) {
      let {
        journal: uU
      } = UU;
      const FU = (0, NU.h)(ZU, uU.getPages()),
        {
          isTouchScreen: tU
        } = (0, nU.m)(["isTouchScreen"]),
        {
          t: aU
        } = (0, AU.C)(),
        dU = (0, gU.useContext)(sU),
        oU = null !== FU;
      return (0, gU.useEffect)((() => oU ? (0, xU.c)(rU) : void 0), [oU]), (0, CU.b)((UU => oU && UU.code === rU && !UU.repeat && !(0, vU.isTypingInInput)()), (UU => {
        (0, KU.P)(UU, !0, pU.E)
      })), null === FU ? null : (0, QU.jsx)(LU.g, {
        placement: "topRight",
        children: (0, QU.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, QU.jsxs)("button", {
            ref: dU.journalRef,
            type: "button",
            className: WU()("PlotsJournalButton SmallTextBold", {
              Touch: tU
            }),
            onClick: pU.E,
            children: [(0, QU.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, QU.jsx)(bU.e, {
                itemName: "Book",
                amount: 0
              })
            }), aU("plotsGame:journalButton"), !tU && (0, QU.jsx)(qU.d, {
              className: "PlotsJournalButtonKey",
              keyCode: rU
            }), "openJournal" === dU.hint && (0, QU.jsx)(eU.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var kU = FU(11314);
    const BU = [0, 90, 180, 270],
      MU = /^(meta\|rot\d)\|([lrud]+)$/,
      XU = "nesw",
      RU = /^meta\|([nesw]*)\|?(Stacked)?$/,
      fU = function(UU) {
        const uU = new WeakMap;
        return (FU, tU) => {
          let aU = uU.get(FU);
          return void 0 === aU && (aU = UU(FU, tU), uU.set(FU, aU)), aU
        }
      }((UU => new lU(UU)));
    class lU {
      constructor(UU) {
        this.blockMetadata = UU, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const uU = new Set(Object.keys(UU).map((uU => UU[uU].id)));
        uU.add(0), this.maxBlockId = Math.max(...uU)
      }
      static
      for (UU) {
        return fU(UU)
      }
      getBlockIdMapping(UU, uU) {
        const FU = this.getBlockIdMappingKey(UU, uU);
        let tU = this.blockIdMappings.get(FU);
        return void 0 === tU && BU.includes(UU) && (tU = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, UU, uU), this.blockIdMappings.set(FU, tU)), tU
      }
      turnBlockId(UU, uU, FU) {
        return this.mapBlockId(this.blockMetadata[UU], uU, this.getRotationMapping(uU, FU), FU)
      }
      getBlockIdMappingKey(UU, uU) {
        return `r${UU}|m${Number(uU)}`
      }
      createBlockIdMapping(UU, uU, FU, tU) {
        const aU = new Uint16Array(uU + 1),
          gU = this.getRotationMapping(FU, tU);
        for (const pU in UU) {
          const uU = UU[pU];
          aU[uU.id] = this.mapBlockId(uU, FU, gU, tU)
        }
        return aU
      }
      getRotationMapping(UU, uU) {
        const FU = Math.round(UU / 90),
          tU = new Uint8Array(4);
        for (let aU = 0; aU < 4; aU++) tU[aU] = (4 + aU - FU) % 4;
        if (uU) {
          let UU = tU[0];
          tU[0] = tU[1], tU[1] = UU, UU = tU[2], tU[2] = tU[3], tU[3] = UU
        }
        return tU
      }
      mapBlockId(UU, uU, FU, tU) {
        var aU;
        const {
          blockMetadata: gU
        } = this, pU = Math.round(uU / 90), {
          id: nU,
          meta: NU
        } = UU, {
          rot: dU,
          rootName: AU,
          metaStr: oU
        } = NU;
        let WU;
        const [, KU, xU] = null !== (aU = RU.exec(oU)) && void 0 !== aU ? aU : [];
        if (void 0 !== KU) {
          var LU, eU;
          WU = null !== (LU = null === (eU = gU[`${AU}|meta|${[XU.split("").filter(((UU,uU)=>KU.split("").some((UU=>{const FU=XU.indexOf(UU);return((tU?3-FU:FU)+pU)%4===uU})))).join(""),xU].filter(Boolean).join("|")}`]) || void 0 === eU ? void 0 : eU.id) && void 0 !== LU ? LU : nU
        } else if (null === dU) WU = nU;
        else {
          var bU, qU;
          const UU = FU[dU - 1] + 1;
          let uU = oU.replace(`rot${dU}`, `rot${UU}`);
          tU && NU.stairsCorner && (uU = uU.replace(/(Left|Right)$/, (UU => "Left" === UU ? "Right" : "Left"))), tU && "Chest" === AU && (uU = uU.replace(/\|(left|right)$/, ((UU, uU) => "left" === uU ? "|right" : "|left")));
          const aU = MU.exec(uU);
          if (tU && null !== aU) {
            const UU = "lrud".split("").filter((UU => aU[2].includes("l" === UU ? "r" : "r" === UU ? "l" : UU)));
            uU = `${aU[1]}|${UU.join("")}`
          }
          const pU = `${AU}|${uU}`;
          if (WU = null !== (bU = null === (qU = gU[pU]) || void 0 === qU ? void 0 : qU.id) && void 0 !== bU ? bU : null, null === WU) {
            const UU = gU[AU];
            WU = UU.rootMetaDesc === pU ? UU.id : nU
          }
        }
        return WU
      }
    }

    function OU(UU, uU, FU) {
      let {
        xRotationMappedOrigin: tU,
        shouldSwapXZ: aU
      } = FU;
      const gU = aU ? uU : UU;
      return null === tU ? gU : tU - gU
    }

    function TU(UU, uU, FU) {
      let {
        zRotationMappedOrigin: tU,
        shouldSwapXZ: aU
      } = FU;
      const gU = aU ? UU : uU;
      return null === tU ? gU : tU - gU
    }
    const HU = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      mU = new Map;

    function wU(UU, uU) {
      const FU = `${UU}|${uU}`;
      let tU = mU.get(FU);
      if (void 0 === tU) {
        const {
          size: aU,
          palette: gU,
          layers: pU
        } = HU[UU], nU = 90 === uU || 270 === uU, [NU, dU] = nU ? [aU[2], aU[0]] : [aU[0], aU[2]], AU = function(UU, uU, FU) {
          let tU = null,
            aU = null,
            gU = !1;
          switch (UU) {
            case 0:
              break;
            case 90:
              tU = uU - 1, gU = !0;
              break;
            case 180:
              tU = uU - 1, aU = FU - 1;
              break;
            case 270:
              aU = FU - 1, gU = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${UU}`)
          }
          return {
            xRotationMappedOrigin: tU,
            zRotationMappedOrigin: aU,
            shouldSwapXZ: gU
          }
        }(uU, NU, dU), oU = lU.for(kU.j), WU = gU.map((UU => (0, kU.h)(oU.turnBlockId((0, kU.l)(UU), uU, !1)))), KU = [];
        pU.forEach(((UU, uU) => {
          UU.split(" ").forEach(((UU, FU) => {
            for (let tU = 0; tU < UU.length; tU++)
              if ("." !== UU[tU]) {
                const aU = [OU(tU, FU, AU), uU, TU(tU, FU, AU)];
                KU.push({
                  offset: aU,
                  block: WU[UU.charCodeAt(tU) - "a".charCodeAt(0)]
                })
              }
          }))
        })), tU = {
          size: [NU, aU[1], dU],
          cells: KU
        }, mU.set(FU, tU)
      }
      return tU
    }
    const YU = "plotsBuildProgressChanged",
      VU = new Map;

    function DU(UU, uU, FU) {
      let tU = 0,
        aU = 0;
      return function(UU) {
        let uU = VU.get(UU);
        if (void 0 === uU) {
          const tU = [];
          for (const {
              offset: uU
            }
            of wU(UU, 0).cells) {
            var FU;
            tU[uU[1]] = (null !== (FU = tU[uU[1]]) && void 0 !== FU ? FU : 0) + 1
          }
          uU = tU, VU.set(UU, uU)
        }
        return uU
      }(UU).forEach(((UU, FU) => {
        tU += UU, FU > uU && (aU += UU)
      })), {
        id: UU,
        filled: tU - aU - FU,
        total: tU
      }
    }
    class Uu {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(UU) {
        this.shown = UU, this.topOpen = 0, null === UU && this.ao(null)
      }
      update(UU, uU, FU) {
        const tU = this.shown;
        null !== tU && (UU >= uU && (this.topOpen = FU), this.ao(DU(tU.id, uU - tU.y, UU >= uU ? FU : this.topOpen + FU)))
      }
      ao(UU) {
        const uU = this.progress;
        (null === UU || void 0 === UU ? void 0 : UU.id) === (null === uU || void 0 === uU ? void 0 : uU.id) && (null === UU || void 0 === UU ? void 0 : UU.filled) === (null === uU || void 0 === uU ? void 0 : uU.filled) && (null === UU || void 0 === UU ? void 0 : UU.total) === (null === uU || void 0 === uU ? void 0 : uU.total) || (this.progress = UU, GU.h.ao(YU, UU, !0))
      }
    }
    const uu = "plotsPlotChanged",
      Fu = "plotsGuideChanged",
      tu = "plotsGuideDone";
    class au {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(UU) {
        this.plot = UU, GU.h.ao(uu, UU, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(UU) {
        this.guide = UU, GU.h.ao(Fu, UU, !0)
      }
      receiveGuideDone() {
        GU.h.ao(tu, void 0, !0)
      }
    }
    var gu = FU(1530),
      pu = FU(41900),
      nu = FU(40196),
      Nu = FU(1828);

    function du(UU) {
      let {
        onSkip: uU,
        className: FU
      } = UU;
      const {
        t: tU
      } = (0, AU.C)();
      return (0, QU.jsx)("button", {
        type: "button",
        className: WU()("PlotsGuideSkipButton", FU),
        ...(0, Nu.d)(uU, "pointerup"),
        children: tU("tutorial:skip")
      })
    }

    function Au(UU) {
      let {
        target: uU,
        placement: FU,
        spotlight: tU = null,
        children: aU
      } = UU;
      const {
        t: pU
      } = (0, AU.C)(), nU = (0, gU.useRef)(uU);
      return nU.current = uU, (0, gu.v)("popup", nU, null === tU ? null : tU.onSkip, null !== tU, null, "controller:menusSkipTutorial"), (0, QU.jsxs)(nu.g, {
        target: uU,
        placement: FU,
        className: WU()("PlotsGuideBubble", {
          Passive: null === tU
        }),
        spotlight: null !== tU,
        spotlightMargin: 30,
        children: [(0, QU.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, QU.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: pu,
            alt: "",
            draggable: !1
          }), (0, QU.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: pU("plotsGame:maverickName")
          }), null !== tU && (0, QU.jsx)(du, {
            onSkip: tU.onSkip
          })]
        }), (0, QU.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: aU
        })]
      })
    }

    function ou(UU) {
      let {
        className: uU,
        icon: FU,
        title: tU,
        children: aU
      } = UU;
      return (0, QU.jsxs)("div", {
        className: WU()("PlotsCard", uU),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, QU.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, QU.jsx)(eU.c, {
            name: FU
          })
        }), (0, QU.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, QU.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: tU
          }), aU]
        })]
      })
    }

    function Wu(UU) {
      let {
        progress: uU,
        goal: FU
      } = UU;
      const tU = Math.min(uU, FU);
      return (0, QU.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, QU.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FU,
          "aria-valuenow": tU,
          children: (0, QU.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${tU/FU})`
            }
          })
        }), (0, QU.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [tU, "/", FU]
        })]
      })
    }

    function Ku(UU) {
      let {
        progress: uU,
        guide: FU
      } = UU;
      const {
        t: tU
      } = (0, AU.C)(), {
        isTouchScreen: aU
      } = (0, nU.m)(["isTouchScreen"]), gU = uU.filled < 5;
      return (0, QU.jsxs)(QU.Fragment, {
        children: [(gU || uU.total - uU.filled <= 5) && (0, QU.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, QU.jsx)("div", {
            ref: FU.bindHand,
            className: "PlotsGuideHand",
            children: (0, QU.jsx)(eU.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, QU.jsx)(LU.g, {
          placement: "bottom",
          children: (0, QU.jsxs)(ou, {
            icon: "hammer",
            title: tU(yU(uU.id).displayName.translationKey),
            children: [gU && (0, QU.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: aU ? tU("plotsGame:guideBuildTouch") : xu(tU)
            }), (0, QU.jsx)(Wu, {
              progress: uU.filled,
              goal: uU.total
            })]
          })
        })]
      })
    }

    function xu(UU) {
      const uU = dU.s["alt-fire"][0];
      return "Mouse3" === uU ? UU("plotsGame:guideBuildRightClick") : UU("plotsGame:guideBuildKeys", {
        key: (0, dU.j)(uU)
      })
    }

    function Lu() {
      return (0, QU.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, QU.jsx)(eU.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var eu = FU(1565),
      bu = FU(4199),
      qu = FU(41801),
      Cu = FU(41730),
      vu = FU(41515),
      iu = FU(40237),
      su = FU(11343),
      Gu = FU(11367),
      Pu = FU(384),
      hu = FU(41137);
    const Eu = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      yu = [...iu.d.blockRemoveActionRoots, ...vu.d, ...su.f, "Board", "Code Block", "Custom Lobby Block"],
      cu = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let zu = null;

    function Ju() {
      return zu ??= function() {
        const UU = Su(),
          uU = Math.max(...UU.map((UU => kU.j[UU].id))) + 1,
          FU = new Int32Array(uU),
          tU = new Int32Array(uU),
          aU = new Uint8Array(uU).fill(1),
          gU = new Uint8Array(uU),
          pU = new Uint8Array(uU),
          nU = new Array(uU).fill("Air"),
          NU = new Map,
          dU = UU => {
            let uU = NU.get(UU);
            return void 0 === uU && (uU = NU.size + 1, NU.set(UU, uU)), uU
          },
          AU = new Set(yu);
        for (const WU of UU) {
          var oU;
          const {
            id: UU,
            meta: uU,
            altActionable: NU,
            canBePlacedOver: KU
          } = kU.j[WU];
          FU[UU] = dU(Zu(WU));
          const xU = uU.stairsCorner;
          if (null === xU) tU[UU] = FU[UU];
          else {
            const FU = xU.endsWith("Right");
            tU[UU] = dU(`${uU.rootName}|rot${FU?uU.rot%4+1:uU.rot}|${uU.halfblockPlacement}|${xU.replace("Right","Left")}`)
          }
          aU[UU] = KU ? 1 : 0, gU[UU] = NU || null !== uU.open || WU in hu.e || AU.has(uU.rootName) || void 0 !== (0, vu.g)(uU.rootName) ? 1 : 0;
          const {
            rootName: LU
          } = uU;
          pU[UU] = null !== uU.open || vu.d.includes(LU) || LU.includes("Bookshelf") || LU.includes("Mailbox") ? 1 : 0, nU[UU] = null !== (oU = (0, Cu.d)(UU)) && void 0 !== oU ? oU : LU
        }
        return {
          kinds: FU,
          shapes: tU,
          empty: aU,
          inUse: gU,
          ownAltActionMessage: pU,
          placingItems: nU
        }
      }(), zu
    }

    function Su() {
      return Object.keys(kU.j).filter((UU => kU.j[UU].name === UU))
    }

    function Zu(UU) {
      var uU;
      const FU = kU.j[UU],
        {
          rootName: tU,
          rot: aU
        } = FU.meta,
        [, ...gU] = (null !== (uU = FU.rootMetaDesc) && void 0 !== uU ? uU : UU).split("|"),
        pU = gU.filter((UU => !("meta" === UU || cu.test(UU) || (0, Gu.B)(FU) && /^[nesw]+$/.test(UU) || su.f.includes(tU) && /^[lrud]+$/.test(UU) || Pu.G.includes(tU) && /^(left|right)$/.test(UU))));
      return [tU, ...pU].map((UU => "fenceGate" === FU.model && UU === `rot${aU}` ? "rot" + ((aU - 1) % 2 + 1) : UU)).join("|")
    }

    function ju(UU, uU) {
      const {
        kinds: FU,
        shapes: tU
      } = Ju();
      return FU[UU] === FU[uU] || tU[UU] === tU[uU]
    }

    function Qu(UU) {
      return 1 === Ju().empty[UU]
    }

    function ru(UU) {
      return Ju().placingItems[UU]
    }

    function Iu(UU) {
      return Eu.get(kU.j[UU].meta.rootName)
    }
    var ku = FU(43027),
      Bu = FU(221);
    class Mu {
      constructor(UU) {
        this.api = UU, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(UU) {
        const uU = Bu.e.Eo;
        this.chunks = [];
        for (let FU = 0; FU < UU.length; FU += 3) {
          const tU = Math.floor(UU[FU] / uU),
            aU = Math.floor(UU[FU + 1] / uU),
            gU = Math.floor(UU[FU + 2] / uU);
          this.watches(tU, aU, gU) || this.chunks.push(tU, aU, gU)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const UU = performance.now();
        if (UU - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = UU;
        let uU = !1;
        for (let FU = 0; FU < this.chunks.length; FU += 3) {
          const UU = this.api.getChunkVersion(this.chunks[FU], this.chunks[FU + 1], this.chunks[FU + 2]);
          this.versions[FU / 3] !== UU && (this.versions[FU / 3] = UU, uU = !0)
        }
        return uU
      }
      watches(UU, uU, FU) {
        for (let tU = 0; tU < this.chunks.length; tU += 3)
          if (this.chunks[tU] === UU && this.chunks[tU + 1] === uU && this.chunks[tU + 2] === FU) return !0;
        return !1
      }
    }
    var Xu = FU(43021);

    function Ru(UU, uU, FU, tU, aU) {
      if (!UU.isBlockInLoadedChunk(uU, tU - 6, FU) || !UU.isBlockInLoadedChunk(uU, tU + 6 + aU, FU) || !UU.canModifyBlockAt(uU, tU, FU)) return NaN;
      let gU = tU - 1;
      if (0 !== UU.getBlockId(uU, gU, FU)) {
        for (; gU < tU + 6 && 0 !== UU.getBlockId(uU, gU + 1, FU);) gU++;
        return gU
      }
      for (; gU > tU - 6;)
        if (gU--, 0 !== UU.getBlockId(uU, gU, FU)) return gU;
      return NaN
    }

    function fu(UU, uU, FU, tU, aU) {
      let gU = 0;
      for (let pU = tU + 1; pU <= tU + aU; pU++) 0 !== UU.getBlockId(uU, pU, FU) && gU++;
      return gU
    }

    function lu(UU) {
      const uU = new Map;
      for (const pU of UU) {
        var FU;
        if (Number.isNaN(pU)) return null;
        uU.set(pU, (null !== (FU = uU.get(pU)) && void 0 !== FU ? FU : 0) + 1)
      }
      let tU = NaN,
        aU = 0;
      for (const [pU, nU] of uU)(nU > aU || nU === aU && pU < tU) && (tU = pU, aU = nU);
      let gU = 0;
      for (const pU of UU) gU += Math.abs(pU - tU);
      return gU
    }

    function Ou(UU, uU, FU, tU) {
      const {
        eye: aU,
        forward: gU,
        tanHalfFovX: pU,
        tanHalfFovY: nU
      } = UU, [NU, dU] = function(UU) {
        let [uU, FU, tU] = UU;
        const aU = Math.hypot(uU, tU),
          [gU, pU] = [tU / aU, -uU / aU];
        return [
          [gU, 0, pU],
          [FU * pU, tU * gU - uU * pU, -FU * gU]
        ]
      }(gU), [AU, oU] = [uU * pU, FU * nU], WU = gU[0] + AU * NU[0] + oU * dU[0], KU = gU[1] + oU * dU[1], xU = gU[2] + AU * NU[2] + oU * dU[2], LU = (tU - aU[1]) / KU;
      return LU > 0 && LU < 1 / 0 ? [aU[0] + LU * WU, aU[2] + LU * xU] : null
    }
    const Tu = "plotsBlueprintPlacementChanged",
      Hu = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class mu {
      constructor(UU, uU) {
        this.api = UU, this.localPlayerId = uU, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = UU => {
          var uU, FU, tU, gU;
          const pU = null !== (uU = null === (FU = this.placing) || void 0 === FU ? void 0 : FU.rotation) && void 0 !== uU ? uU : 0,
            {
              size: nU
            } = wU(UU, pU),
            NU = this.api.mC(this.localPlayerId),
            [dU, AU] = null !== (tU = null !== (gU = function(UU, uU, FU, tU) {
              const [aU, gU, pU] = uU, [nU, NU, dU] = [Math.floor(FU[0]), Math.floor(FU[1]), Math.floor(FU[2])], AU = 6 + Math.max(aU, pU) / 2, [oU, WU] = [Math.ceil(AU + aU / 2), Math.ceil(AU + pU / 2)], [KU, xU] = [nU - oU, dU - WU], [LU, eU] = [2 * oU + 1, 2 * WU + 1], bU = new Float64Array(LU * eU), qU = new Uint16Array(LU * eU);
              for (let GU = 0; GU < LU; GU++)
                for (let uU = 0; uU < eU; uU++) {
                  const FU = Ru(UU, KU + GU, xU + uU, NU, gU);
                  bU[GU * eU + uU] = FU, Number.isNaN(FU) || (qU[GU * eU + uU] = fu(UU, KU + GU, xU + uU, FU, gU))
                }
              const CU = Math.hypot(tU[0], tU[2]),
                vU = [];
              let iU = null,
                sU = 1 / 0;
              for (let GU = 0; GU + aU <= LU; GU++)
                for (let UU = 0; UU + pU <= eU; UU++) {
                  const [uU, gU] = [KU + GU, xU + UU], [NU, oU] = [uU + aU / 2 - FU[0], gU + pU / 2 - FU[2]], WU = Math.hypot(NU, oU);
                  if (WU > AU || nU >= uU - 2 && nU < uU + aU + 2 && dU >= gU - 2 && dU < gU + pU + 2) continue;
                  vU.length = 0;
                  let LU = 0;
                  for (let FU = 0; FU < aU; FU++)
                    for (let uU = 0; uU < pU; uU++) vU.push(bU[(GU + FU) * eU + UU + uU]), LU += qU[(GU + FU) * eU + UU + uU];
                  const PU = lu(vU);
                  if (null === PU) continue;
                  const hU = WU + 3 * (PU + LU) + (1 - (0 === CU ? 1 : (NU * tU[0] + oU * tU[2]) / (WU * CU))) / 2 * 6;
                  hU < sU && (sU = hU, iU = [uU, gU])
                }
              return iU
            }(this.api, nU, NU, this.camera.forward)) && void 0 !== gU ? gU : this.cornerOnTarget(nU)) && void 0 !== tU ? tU : [Math.floor(NU[0]) + 2, Math.floor(NU[2])];
          this.placing = {
            id: UU,
            rotation: pU,
            corner: [dU, this.playerLevel(), AU],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(aU, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: UU,
            rotation: uU,
            corner: FU
          } = this.placing, aU = tU[(tU.indexOf(uU) + 1) % tU.length], [gU, , pU] = wU(UU, uU).size, [nU, , NU] = wU(UU, aU).size;
          this.moveTo(FU[0] + Math.floor(gU / 2) - Math.floor(nU / 2), FU[2] + Math.floor(pU / 2) - Math.floor(NU / 2), aU)
        }, this.hoverAt = (UU, uU) => {
          this.placing.hover = [UU, uU], this.moveCentreTo(this.camera, UU, uU)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (UU, uU) => {
          const FU = this.placing,
            {
              eye: tU,
              forward: aU,
              tanHalfFovX: gU,
              tanHalfFovY: pU
            } = this.camera,
            nU = {
              eye: [tU[0], tU[1], tU[2]],
              forward: [aU[0], aU[1], aU[2]],
              tanHalfFovX: gU,
              tanHalfFovY: pU
            },
            NU = FU.corner[1],
            dU = Ou(nU, UU, uU, NU);
          FU.hover = null, FU.drag = dU && {
            view: nU,
            ground: dU,
            corner: [FU.corner[0], FU.corner[2]],
            level: NU
          }
        }, this.dragTo = (UU, uU) => {
          const FU = this.placing.drag,
            tU = FU && Ou(FU.view, UU, uU, FU.level);
          null !== FU && null !== tU && this.moveTo(FU.corner[0] + Math.round(tU[0] - FU.ground[0]), FU.corner[1] + Math.round(tU[1] - FU.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const UU = this.view;
          UU.waiting || (UU.blocked ? this.ao({
            ...UU,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const UU = this.placing,
            {
              id: uU,
              rotation: FU,
              corner: tU
            } = UU;
          this.api.sendMessageToServer(aU, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: uU,
            plotsCornerX: tU[0],
            plotsCornerY: tU[1],
            plotsCornerZ: tU[2],
            plotsRotation: FU
          }), UU.sent = {
            atMs: performance.now(),
            corner: [...tU],
            rotation: FU,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(aU, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Mu(UU), this.meshes = new Xu.r(UU)
      }
      getView() {
        return this.view
      }
      Bo() {
        const UU = this.placing;
        null !== UU && (null !== UU.sent && !UU.sent.timedOut && performance.now() - UU.sent.atMs > qu.d ? (UU.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(UU) || this.chunkWatch.changed() || this.view.settled !== wu(UU, this.view.blocked)) && this.update())
      }
      afterRender(UU) {
        ! function(UU, uU) {
          for (let FU = 0; FU < 3; FU++) uU.eye[FU] = UU.cameraPosition[FU], uU.forward[FU] = UU.cameraDirection[FU];
          uU.tanHalfFovX = UU.tanHalfFovX, uU.tanHalfFovY = UU.tanHalfFovY
        }(UU, this.camera);
        const uU = this.placing;
        null !== uU && null !== uU.hover && this.moveCentreTo(this.camera, uU.hover[0], uU.hover[1])
      }
      ro(UU) {
        const uU = this.placing;
        if (null === uU || null === uU.sent || "active" !== UU[0]) return;
        const {
          sent: FU
        } = uU, [, tU, aU, gU, pU, nU, NU] = UU;
        aU && tU === uU.id && NU === FU.rotation && gU === FU.corner[0] && pU === FU.corner[1] && nU === FU.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(UU) {
        let [uU, , FU] = UU;
        const tU = this.api.getTargetedBlock();
        if (null === tU) return null;
        const [aU, , gU] = tU.position;
        return [aU - Math.floor(uU / 2), gU - Math.floor(FU / 2)]
      }
      playerLevel() {
        var UU;
        const [uU, FU, tU] = this.api.mC(this.localPlayerId);
        if (null !== (UU = this.api.getLocalPlayerMovement()) && void 0 !== UU && UU.onGround) return Math.ceil(FU - .01);
        const [aU, gU, pU] = [Math.floor(uU), Math.floor(FU), Math.floor(tU)];
        for (let nU = gU; nU >= gU - 2; nU--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(aU, nU, pU))) return nU + 1;
        return gU
      }
      followPlayerLevel(UU) {
        if (Yu(UU)) return !1;
        const uU = this.playerLevel();
        return uU !== UU.corner[1] && (UU.corner[1] = uU, !0)
      }
      moveCentreTo(UU, uU, FU) {
        const tU = this.placing,
          aU = Ou(UU, uU, FU, tU.corner[1]);
        if (null !== aU) {
          const [UU, , uU] = wU(tU.id, tU.rotation).size;
          this.moveTo(Math.round(aU[0] - UU / 2), Math.round(aU[1] - uU / 2))
        }
      }
      moveTo(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const tU = this.placing;
        if (Yu(tU)) return;
        const [aU, gU, pU] = tU.corner;
        if (this.centreOnPlot(aU, pU) && !this.centreOnPlot(UU, uU, FU))
          if (this.centreOnPlot(UU, pU, FU)) uU = pU;
          else {
            if (!this.centreOnPlot(aU, uU, FU)) return;
            UU = aU
          } UU === aU && uU === pU && FU === tU.rotation || (tU.rotation = FU, tU.corner = [UU, gU, uU], tU.moved = !0, tU.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: tU,
          corner: aU
        } = this.placing, [gU, , pU] = wU(tU, FU).size;
        return this.api.canModifyBlockAt(UU + Math.floor(gU / 2), aU[1], uU + Math.floor(pU / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.ao(null)
      }
      update() {
        const {
          id: UU,
          rotation: uU,
          corner: FU,
          refusals: tU
        } = this.placing, aU = new Xu.n, gU = [];
        let pU = !1,
          nU = 0;
        for (const {
            offset: oU,
            block: WU
          }
          of wU(UU, uU).cells) {
          const [UU, uU, tU] = [FU[0] + oU[0], FU[1] + oU[1], FU[2] + oU[2]];
          gU.push(UU, uU, tU);
          const NU = !this.api.canModifyBlockAt(UU, uU, tU),
            dU = this.api.getBlockId(UU, uU, tU),
            AU = !Qu(dU) && !ju(this.api.blockNameToBlockId(WU), dU);
          pU ||= NU, nU += AU ? 1 : 0, NU || AU ? aU.add(UU, uU, tU, Xu.h, Xu.e) : aU.add(UU, uU, tU, Iu(WU), Hu, (0, ku.e)(WU))
        }
        this.chunkWatch.watch(gU), this.meshes.show(aU.toArray());
        const NU = this.view,
          dU = Yu(this.placing),
          AU = wu(this.placing, pU);
        (null === NU || void 0 === NU ? void 0 : NU.id) === UU && NU.blocked === pU && NU.toClear === nU && NU.waiting === dU && NU.refusals === tU && NU.settled === AU || this.ao({
          id: UU,
          blocked: pU,
          toClear: nU,
          waiting: dU,
          refusals: tU,
          settled: AU
        })
      }
      ao(UU) {
        this.view = UU, GU.h.ao(Tu, UU, !0)
      }
    }

    function wu(UU, uU) {
      let {
        moved: FU,
        stillSinceMs: tU
      } = UU;
      return !uU && performance.now() - tU >= (FU ? 1500 : 6e3)
    }

    function Yu(UU) {
      let {
        sent: uU
      } = UU;
      return null !== uU && !uU.timedOut
    }
    var Vu = FU(6053);
    class Du {
      constructor(UU) {
        this.placement = UU, this.press = null
      }
      down(UU) {
        if (null !== this.press) return !1;
        const {
          id: uU,
          mouse: FU,
          x: tU,
          y: aU,
          atMs: gU
        } = UU;
        return this.press = {
          id: uU,
          mouse: FU,
          x: tU,
          y: aU,
          atMs: gU,
          moved: !1
        }, FU || this.placement.beginDrag(UU.ndcX, UU.ndcY), !0
      }
      move(UU) {
        const uU = this.press;
        null !== uU && uU.id === UU.id && (uU.moved ||= Math.hypot(UU.x - uU.x, UU.y - uU.y) > 8), UU.mouse ? this.placement.hoverAt(UU.ndcX, UU.ndcY) : (null === uU || void 0 === uU ? void 0 : uU.id) === UU.id && this.placement.dragTo(UU.ndcX, UU.ndcY)
      }
      up(UU) {
        const uU = this.press;
        (null === uU || void 0 === uU ? void 0 : uU.id) === UU.id && (this.move(UU), this.end(), !uU.moved && (uU.mouse || UU.atMs - uU.atMs <= 250) && this.placement.tap())
      }
      cancel(UU) {
        var uU;
        (null === (uU = this.press) || void 0 === uU ? void 0 : uU.id) === UU && this.end()
      }
      leave(UU) {
        let {
          id: uU,
          mouse: FU
        } = UU;
        FU && this.placement.endHover(), this.cancel(uU)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const UF = "PlotsPlacementLayer";

    function uF(UU) {
      let {
        placement: uU
      } = UU;
      return null === (0, NU.h)(Tu, uU.getView()) ? null : (0, QU.jsx)(FF, {
        placement: uU
      })
    }

    function FF(UU) {
      let {
        placement: uU
      } = UU;
      (0, Vu.d)(!0, !0, UF);
      const FU = (0, gU.useMemo)((() => new Du(uU)), [uU]);
      return (0, QU.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: UU => {
          "mouse" === UU.pointerType && 0 !== UU.button || !FU.down(tF(UU)) || UU.currentTarget.setPointerCapture(UU.pointerId)
        },
        onPointerMove: UU => {
          FU.move(tF(UU))
        },
        onPointerUp: UU => {
          FU.up(tF(UU))
        },
        onPointerCancel: UU => {
          FU.cancel(UU.pointerId)
        },
        onLostPointerCapture: UU => {
          FU.cancel(UU.pointerId)
        },
        onPointerLeave: UU => {
          FU.leave(tF(UU))
        },
        "aria-hidden": !0
      })
    }

    function tF(UU) {
      const {
        left: uU,
        top: FU,
        width: tU,
        height: aU
      } = UU.currentTarget.getBoundingClientRect();
      return {
        id: UU.pointerId,
        mouse: "mouse" === UU.pointerType,
        x: UU.clientX,
        y: UU.clientY,
        ndcX: (UU.clientX - uU) / tU * 2 - 1,
        ndcY: 1 - (UU.clientY - FU) / aU * 2,
        atMs: UU.timeStamp
      }
    }

    function aF() {
      return (0, eu.s)().some((UU => UU !== eu.c && UU !== UF))
    }
    const gF = 2500;

    function pF(UU) {
      let {
        hud: uU,
        guide: FU,
        tracker: tU,
        placement: aU,
        children: pU
      } = UU;
      const {
        t: oU
      } = (0, AU.C)(), {
        isTouchScreen: WU
      } = (0, nU.m)(["isTouchScreen"]), KU = (0, NU.h)(Fu, uU.getGuide()), xU = (0, NU.h)(uu, uU.getPlot()), LU = (0, NU.h)(YU, tU.get()), eU = function(UU) {
        const {
          openInGameMenuName: uU,
          openEverythingMenuName: FU,
          loadingOverlayVisible: tU
        } = (0, nU.m)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), aU = (0, bu.b)(), [pU, dU] = (0, gU.useState)(aF);
        (0, gU.useEffect)((() => {
          const UU = () => {
            dU(aF())
          };
          UU();
          const uU = (0, eu.q)(UU),
            FU = (0, eu.m)(UU);
          return () => {
            uU(), FU()
          }
        }), []);
        const AU = (0, NU.h)(Tu, UU.getView()),
          oU = "clientGame" === uU;
        return {
          hudHidden: aU || tU,
          journalOpen: oU,
          covered: pU || null !== FU || null !== uU && !oU,
          placing: null === AU ? null : AU.settled ? "placeBuild" : "placeSpot"
        }
      }(aU), bU = function(UU, uU, FU) {
        return "none" === UU[0] || FU.hudHidden || FU.journalOpen || FU.covered ? null : null !== FU.placing ? FU.placing : null !== uU ? "build" : "choose" === UU[1] ? "openJournal" : null
      }(KU, null === LU ? null : LU.id, eU), qU = function() {
        const [UU, uU] = (0, gU.useState)(null), [FU, tU] = (0, gU.useState)(!1);
        return (0, NU.d)(tu, (() => {
          uU(performance.now())
        })), (0, gU.useEffect)((() => {
          if (null === UU) return;
          const uU = window.setTimeout((() => {
              tU(!0)
            }), gF),
            FU = window.setTimeout((() => {
              tU(!1)
            }), 7500);
          return () => {
            window.clearTimeout(uU), window.clearTimeout(FU)
          }
        }), [UU]), FU
      }() && !eU.hudHidden && !eU.covered && !eU.journalOpen && null === eU.placing, [CU, vU] = (0, gU.useState)(!1);
      (0, gU.useEffect)((() => {
        eU.journalOpen && vU(!0)
      }), [eU.journalOpen]);
      const [iU, GU] = (0, gU.useState)(null), [PU, hU] = (0, gU.useState)(null), [EU, yU] = (0, gU.useState)(null), cU = (0, gU.useMemo)((() => ({
        hint: bU,
        journalRef: GU,
        placementCardRef: hU,
        buildRef: yU
      })), [bU]), zU = "plot" === xU[0] && "own" === xU[5], JU = WU && !CU && zU ? {
        onSkip: FU.skip
      } : null;
      return (0, QU.jsxs)(sU.Provider, {
        value: cU,
        children: [pU, "openJournal" === bU && null !== iU && (0, QU.jsx)(Au, {
          target: iU,
          placement: "left",
          spotlight: JU,
          children: WU ? oU("plotsGame:guideOpenJournal") : oU("plotsGame:guideOpenJournalKeys", {
            key: (0, dU.j)(rU)
          })
        }), "placeSpot" === bU && null !== PU && (0, QU.jsxs)(QU.Fragment, {
          children: [WU && (0, QU.jsx)(Lu, {}), (0, QU.jsx)(Au, {
            target: PU,
            placement: "top",
            children: oU(WU ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === bU && null !== EU && null !== PU && (0, QU.jsx)(Au, {
          target: WU ? EU : PU,
          placement: "top",
          children: oU(WU ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === bU && null !== LU && (0, QU.jsx)(Ku, {
          progress: LU,
          guide: FU
        }), qU && null !== iU && (0, QU.jsx)(Au, {
          target: iU,
          placement: "left",
          children: oU("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var nF = FU(41820),
      NF = FU(41829);
    class dF {
      constructor(UU, uU, FU) {
        this.api = UU, this.localPlayerId = uU, this.nextCell = FU, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = UU => {
          this.hand = UU
        }
      }
      afterRender(UU) {
        const uU = this.hand;
        if (null === uU) return;
        const FU = this.nextCell.get();
        if (null === FU) return void(0, nF.i)(uU, !0);
        const tU = (0, NF.e)(uU, UU, this.api.getPositionView(this.localPlayerId), FU, 1, 40);
        null !== tU && (0, nF.e)(uU, Math.round(100 * tU.x) / 100, Math.round(100 * tU.y) / 100)
      }
    }
    var AF = FU(1796),
      oF = FU(6043),
      WF = FU(904);
    const KF = {
        farm_hut: FU.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: FU.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: FU.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: FU.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: FU.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: FU.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: FU.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: FU.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: FU.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: FU.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: FU.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: FU.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      xF = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      LF = ["market_stand", "rusticHome_tent", "farm_hut"].map((UU => ({
        id: UU,
        blocks: wU(UU, 0).cells.length
      }))).sort(((UU, uU) => UU.blocks - uU.blocks)).map(((UU, uU) => ({
        ...UU,
        effortKey: xF[uU]
      })));

    function eF(UU) {
      let {
        onBuild: uU
      } = UU;
      const {
        t: FU
      } = (0, AU.C)();
      return (0, QU.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, QU.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, QU.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: FU("plotsGame:guidePickTitle")
          }), (0, QU.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, QU.jsx)("img", {
              src: pu,
              alt: "",
              draggable: !1
            }), FU("plotsGame:guidePickNote")]
          }), (0, QU.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: LF.map((UU => {
              let {
                id: tU,
                blocks: aU,
                effortKey: gU
              } = UU;
              return (0, QU.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, QU.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    uU(tU)
                  },
                  children: (0, QU.jsx)("img", {
                    src: KF[tU],
                    alt: "",
                    draggable: !1
                  })
                }), (0, QU.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, QU.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, QU.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: FU(yU(tU).displayName.translationKey)
                    }), (0, QU.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: FU(gU)
                    }), (0, QU.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: FU("plotsGame:journalBlocks", {
                        blocks: String(aU)
                      })
                    })]
                  }), (0, QU.jsx)(AF.r, {
                    onClick: () => {
                      uU(tU)
                    },
                    children: FU("plotsGame:placementBuild")
                  })]
                })]
              }, tU)
            }))
          })]
        })
      })
    }

    function bF(UU) {
      let {
        direction: uU,
        disabled: FU,
        onTurn: tU
      } = UU;
      const {
        t: aU
      } = (0, AU.C)();
      return (0, QU.jsx)("div", {
        className: WU()("PlotsJournalArrow", uU),
        children: (0, QU.jsx)(AF.f, {
          disabled: FU,
          ariaLabel: aU("Forward" === uU ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            tU(uU)
          },
          children: (0, QU.jsx)(eU.c, {
            name: "angle-up"
          })
        })
      })
    }
    var qF = FU(10926);
    const CF = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function vF(UU) {
      let {
        page: uU,
        building: FU,
        onBuild: tU,
        onPutAway: aU
      } = UU;
      const {
        t: gU
      } = (0, AU.C)(), {
        displayName: pU,
        tier: nU
      } = yU(uU.id), NU = wU(uU.id, 0).cells.length, dU = "locked" === uU.state, oU = FU ? AF.f : AF.r;
      return (0, QU.jsxs)("article", {
        className: WU()("PlotsJournalPage", {
          Locked: dU
        }),
        children: [(0, QU.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: gU(pU.translationKey)
        }), (0, QU.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [gU(CF[nU]), " \xb7 ", gU("plotsGame:journalBlocks", {
            blocks: String(NU)
          })]
        }), (0, QU.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [EU.map((UU => (0, QU.jsx)("img", {
            className: WU()({
              Shown: UU === uU.id
            }),
            src: KF[UU],
            alt: "",
            draggable: !1
          }, UU))), "completed" === uU.state && (0, QU.jsx)("span", {
            className: "PlotsJournalStamp",
            children: gU("plotsGame:journalBuilt")
          }), dU && (0, QU.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, QU.jsx)(eU.c, {
              name: "lock"
            })
          })]
        }), null !== uU.note && (0, QU.jsx)("p", {
          className: "PlotsJournalNote",
          children: gU(uU.note)
        }), (0, QU.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === uU.state && (0, QU.jsx)("p", {
            className: "PlotsJournalHint",
            children: gU("plotsGame:journalLocked", {
              name: gU(yU(uU.unlockedBy).displayName.translationKey)
            })
          }), uU.active && (0, QU.jsxs)(QU.Fragment, {
            children: [(0, QU.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: gU("plotsGame:journalBuilding")
            }), (0, QU.jsx)(AF.j, {
              onClick: aU,
              children: gU("plotsGame:journalPutAway")
            })]
          }), !dU && !uU.active && (0, QU.jsx)(oU, {
            onClick: () => {
              tU(uU.id)
            },
            children: gU("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function iF(UU) {
      let {
        className: uU,
        page: FU,
        hidden: tU,
        building: aU,
        journal: pU
      } = UU;
      const nU = (0, gU.useRef)(null);
      return (0, qF.d)(nU, tU), (0, QU.jsxs)("div", {
        ref: nU,
        className: WU()("PlotsJournalSide", uU),
        children: [void 0 !== FU && (0, QU.jsx)(vF, {
          page: FU,
          building: aU,
          onBuild: pU.build,
          onPutAway: pU.putAway
        }), void 0 === FU && (0, QU.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var sF = FU(2358);

    function GF(UU) {
      return Math.cos((0, sF.p)(UU))
    }

    function PF(UU) {
      return (0, sF.E)(Math.acos(Pu.c.clamp(UU, -1, 1)))
    }

    function hF(UU, uU, FU, tU, aU) {
      const gU = Math.abs(uU - UU),
        pU = (0, sF.E)(aU / (FU * Math.abs(Math.sin((0, sF.p)(UU))))),
        nU = 450 * Math.min(1, gU / tU),
        NU = pU > 0 ? 3 * gU / pU : 1 / 0;
      return Math.round(Math.max(120, Math.min(nU, NU)))
    }
    class EF {
      constructor() {
        this.samples = []
      }
      add(UU, uU) {
        for (this.samples.push({
            x: UU,
            at: uU
          }); uU - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const UU = this.samples[0],
          uU = this.samples[this.samples.length - 1];
        return uU.at > UU.at ? (uU.x - UU.x) / (uU.at - UU.at) : 0
      }
    }
    var yF = FU(5079);

    function cF(UU) {
      return PF(new DOMMatrixReadOnly(getComputedStyle(UU).transform).m11)
    }

    function zF(UU, uU) {
      UU.style.transform = `rotateY(${-uU}deg)`, UU.classList.add("Turning")
    }

    function JF(UU, uU, FU) {
      const [tU, aU] = (0, gU.useState)(FU), pU = (0, gU.useRef)(null), nU = (0, gU.useRef)(null), NU = (0, gU.useRef)({
        Forward: null,
        Back: null
      }), dU = uU ? 2 : 1, AU = uU ? 180 : 90, oU = tU - tU % dU, WU = oU > 0, KU = oU + dU < UU, xU = (0, gU.useCallback)((() => {
        const UU = nU.current;
        return null === UU ? oU : (nU.current = null, UU.animation.cancel(), (uU = NU.current[UU.direction]).style.transform = "", uU.classList.remove("Turning"), null === UU.next ? oU : (aU(UU.next), UU.next));
        var uU
      }), [oU]), LU = (0, gU.useCallback)(((UU, uU, FU, tU) => {
        const aU = NU.current[UU],
          gU = cF(aU),
          pU = uU === ("Forward" === UU) ? AU : 0;
        zF(aU, pU);
        const oU = aU.animate([{
          transform: `rotateY(${-gU}deg)`
        }, {
          transform: `rotateY(${-pU}deg)`
        }], {
          duration: (0, yF.e)() ? 0 : hF(gU, pU, aU.offsetWidth, AU, pU > gU ? -FU : FU),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        nU.current = {
          direction: UU,
          animation: oU,
          next: uU ? tU + ("Forward" === UU ? dU : -dU) : null
        }, oU.onfinish = () => {
          var UU;
          (null === (UU = nU.current) || void 0 === UU ? void 0 : UU.animation) === oU && xU()
        }
      }), [dU, AU, xU]), eU = (0, gU.useCallback)((uU => {
        if (null !== pU.current) return;
        const FU = xU();
        ("Forward" === uU ? FU + dU < UU : FU > 0) && LU(uU, !0, 0, FU)
      }), [xU, LU, dU, UU]);
      (0, gU.useEffect)((() => () => {
        var UU;
        null === (UU = nU.current) || void 0 === UU || UU.animation.cancel()
      }), []), (0, gU.useEffect)((() => {
        const UU = UU => {
          var uU;
          UU.pointerId !== (null === (uU = pU.current) || void 0 === uU ? void 0 : uU.pointerId) || pU.current.following || (pU.current = null)
        };
        return window.addEventListener("pointerup", UU), () => {
          window.removeEventListener("pointerup", UU)
        }
      }), []);
      const bU = (UU, uU, FU) => {
          const tU = function(UU, uU, FU, tU) {
            return (UU < 0 ? FU : tU) ? Pu.c.clampAbs(UU, uU) : Math.sign(UU) * uU * (1 - 1 / (.55 * Math.abs(UU) / uU + 1))
          }(UU.base + FU, dU * UU.width, KU, WU);
          return "Forward" === uU ? Math.min(tU, 0) : Math.max(tU, 0)
        },
        qU = (UU, uU) => {
          const FU = pU.current;
          if (pU.current = null, null === FU.direction) return;
          FU.speed.add(UU, uU);
          const tU = FU.speed.get(),
            aU = bU(FU, FU.direction, UU - FU.x);
          LU(FU.direction, null !== function(UU, uU, FU, tU, aU) {
            if (Math.abs(uU) >= .3 ? Math.sign(uU) !== Math.sign(UU) : Math.abs(UU) < .5 * FU) return null;
            const gU = UU < 0 ? "Forward" : "Back";
            return ("Forward" === gU ? tU : aU) ? gU : null
          }(aU, tU, dU * FU.width, KU, WU), tU, oU)
        },
        CU = {
          onPointerDown: UU => {
            var uU;
            if (!UU.isPrimary || 0 !== UU.button || null !== nU.current && null !== UU.target.closest("button")) return;
            const FU = new EF;
            FU.add(UU.clientX, UU.timeStamp);
            const tU = NU.current.Forward.offsetWidth,
              aU = nU.current;
            nU.current = null;
            let gU = 0;
            if (null !== aU) {
              const uU = NU.current[aU.direction],
                FU = cF(uU);
              aU.animation.cancel(), zF(uU, FU), gU = function(UU, uU, FU, tU) {
                return (UU < 0 ? FU : tU) ? UU : Math.sign(UU) * uU * (1 / (1 - Math.min(Math.abs(UU) / uU, .99)) - 1) / .55
              }(function(UU, uU, FU, tU) {
                return FU * (GF(uU) - GF("Forward" === UU ? 0 : tU))
              }(aU.direction, FU, tU, AU), dU * tU, KU, WU), UU.currentTarget.setPointerCapture(UU.pointerId)
            }
            pU.current = {
              pointerId: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              base: gU,
              width: tU,
              following: null !== aU,
              direction: null !== (uU = null === aU || void 0 === aU ? void 0 : aU.direction) && void 0 !== uU ? uU : null,
              speed: FU
            }
          },
          onPointerMove: UU => {
            const uU = pU.current;
            if (null === uU || UU.pointerId !== uU.pointerId) return;
            if (0 === UU.buttons) return void qU(UU.clientX, UU.timeStamp);
            const FU = UU.clientX - uU.x;
            !uU.following && function(UU, uU) {
              return Math.abs(UU) > 8 && Math.abs(UU) > Math.abs(uU)
            }(FU, UU.clientY - uU.y) && (uU.following = !0, uU.direction = FU < 0 ? "Forward" : "Back", UU.currentTarget.setPointerCapture(UU.pointerId)), null !== uU.direction && (uU.speed.add(UU.clientX, UU.timeStamp), zF(NU.current[uU.direction], function(UU, uU, FU, tU) {
              const aU = FU * GF("Forward" === UU ? 0 : tU) + uU;
              return Pu.c.clamp(PF(aU / FU), 0, tU)
            }(uU.direction, bU(uU, uU.direction, FU), uU.width, AU)))
          },
          onPointerUp: UU => {
            var uU;
            UU.pointerId === (null === (uU = pU.current) || void 0 === uU ? void 0 : uU.pointerId) && qU(UU.clientX, UU.timeStamp)
          },
          onPointerCancel: UU => {
            const uU = pU.current;
            UU.pointerId === (null === uU || void 0 === uU ? void 0 : uU.pointerId) && (pU.current = null, null !== uU.direction && LU(uU.direction, !1, 0, oU))
          }
        };
      return {
        first: oU,
        step: dU,
        canGoBack: WU,
        canGoForward: KU,
        turnPage: eU,
        leaves: NU,
        pagesHandlers: CU
      }
    }

    function SF(UU, uU) {
      return UU > uU && UU >= 600
    }

    function ZF(UU) {
      let {
        journal: uU,
        hud: FU,
        guide: tU
      } = UU;
      const {
        t: aU
      } = (0, AU.C)(), nU = (0, NU.h)(ZU, uU.getPages()), dU = (0, NU.h)(Fu, FU.getGuide()), oU = nU.find((UU => UU.active)), KU = (xU = dU, LU = void 0 === oU ? null : oU.id, "active" === xU[0] && null === LU);
      var xU, LU;
      const eU = (0, WF.m)(SF),
        {
          first: bU,
          step: qU,
          canGoBack: iU,
          canGoForward: sU,
          turnPage: GU,
          leaves: PU,
          pagesHandlers: hU
        } = JF(nU.length, eU, (() => function(UU) {
          const uU = UU.findIndex((UU => UU.active));
          return -1 !== uU ? uU : Math.max(0, UU.findIndex((UU => "open" === UU.state)))
        }(nU)));
      (0, gU.useEffect)((() => {
        uU.onOpened()
      }), [uU]), (0, CU.b)((UU => !KU && ("ArrowLeft" === UU.code || "ArrowRight" === UU.code) && !(0, vU.isTypingInInput)()), (UU => {
        UU.stopPropagation(), GU("ArrowLeft" === UU.code ? "Back" : "Forward")
      }));
      const EU = void 0 !== oU,
        yU = (UU, FU, tU) => (0, QU.jsx)(iF, {
          className: UU,
          page: FU >= 0 && FU < nU.length ? nU[FU] : void 0,
          hidden: tU,
          building: EU,
          journal: uU
        });
      return (0, QU.jsx)(oF.c, {
        close: pU.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, QU.jsxs)("section", {
          className: WU()("PlotsJournal", {
            Spread: eU
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": aU("plotsGame:journalTitle"),
          children: [(0, QU.jsx)(AF.n, {
            className: "PlotsJournalClose",
            onClick: pU.o
          }), "active" === dU[0] && (0, QU.jsx)(du, {
            className: "PlotsJournalGuideSkip",
            onSkip: tU.skip
          }), KU && (0, QU.jsx)(eF, {
            onBuild: uU.build
          }), !KU && (0, QU.jsx)(bF, {
            direction: "Back",
            disabled: !iU,
            onTurn: GU
          }), (0, QU.jsx)("div", {
            hidden: KU,
            className: "PlotsJournalBookPages",
            ...hU,
            children: (0, QU.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [eU && yU("Left", bU - 2, !0), yU("Right", bU + 2 * qU - 1, !0), (0, QU.jsxs)("div", {
                ref: UU => {
                  PU.current.Back = UU
                },
                className: "PlotsJournalLeaf Back",
                children: [yU("Recto", bU - 1, !0), eU && yU("Verso", bU, !1)]
              }), (0, QU.jsxs)("div", {
                ref: UU => {
                  PU.current.Forward = UU
                },
                className: "PlotsJournalLeaf Forward",
                children: [yU("Recto", bU + qU - 1, !1), eU && yU("Verso", bU + qU, !0)]
              })]
            })
          }), !KU && (0, QU.jsx)(bF, {
            direction: "Forward",
            disabled: !sU,
            onTurn: GU
          })]
        })
      })
    }

    function jF(UU, uU, FU, tU, aU) {
      const gU = Math.hypot(...uU.dir);
      if (!Number.isFinite(gU) || 0 === gU) return -1;
      const {
        from: pU,
        reach: nU,
        solid: NU
      } = uU, dU = [uU.dir[0] / gU, uU.dir[1] / gU, uU.dir[2] / gU], AU = null === NU ? nU : Math.min(nU, function(UU, uU, FU) {
        const tU = QF(UU, uU, FU);
        if (tU !== 1 / 0) return tU;
        return (FU[0] + .5 - UU[0]) * uU[0] + (FU[1] + .5 - UU[1]) * uU[1] + (FU[2] + .5 - UU[2]) * uU[2]
      }(pU, dU, NU) + .75);
      let oU = -1,
        WU = 1 / 0,
        KU = 1 / 0;
      for (let xU = 0; xU < UU.length; xU += 4) {
        const uU = [UU[xU], UU[xU + 1], UU[xU + 2]],
          gU = aU(xU) ? nU : AU;
        let NU = -1,
          LU = QF(pU, dU, uU);
        if (LU > gU) {
          const UU = [uU[0] + .5 - pU[0], uU[1] + .5 - pU[1], uU[2] + .5 - pU[2]];
          if (LU = UU[0] * dU[0] + UU[1] * dU[1] + UU[2] * dU[2], LU <= 0 || LU > gU) continue;
          if (NU = Math.hypot(UU[0] - LU * dU[0], UU[1] - LU * dU[1], UU[2] - LU * dU[2]), NU > .7 || !tU(xU)) continue
        }(NU < WU || NU === WU && LU < KU) && FU(xU) && (oU = xU, WU = NU, KU = LU)
      }
      return oU
    }

    function QF(UU, uU, FU) {
      let tU = 0,
        aU = 1 / 0;
      for (let gU = 0; gU < 3; gU++) {
        const pU = FU[gU] - UU[gU];
        if (0 === uU[gU]) {
          if (pU > 0 || pU + 1 < 0) return 1 / 0;
          continue
        }
        const nU = pU / uU[gU],
          NU = (pU + 1) / uU[gU];
        tU = Math.max(tU, Math.min(nU, NU)), aU = Math.min(aU, Math.max(nU, NU))
      }
      return tU <= aU ? tU : 1 / 0
    }
    var rF = FU(40203),
      IF = FU(41397),
      kF = FU(41856);
    const BF = [1, 1, 1];
    class MF {
      constructor(UU) {
        this.api = UU, this.meshes = null, this.shown = null
      }
      show(UU) {
        if (!(0, rF.f)(UU, this.shown))
          if (this.shown = null === UU ? null : [UU[0], UU[1], UU[2]], null !== this.meshes)
            for (const uU of this.meshes) this.api.setGameMesh(uU, null === UU ? {
              visible: !1
            } : {
              anchor: UU,
              visible: !0
            });
          else if (null !== UU) {
          const uU = [IF.i, IF.i, IF.i, 0, 0, 0];
          this.meshes = [this.build([uU], IF.j, UU), this.build((0, IF.e)(), IF.n, UU)]
        }
      }
      dispose() {
        for (const uU of null !== (UU = this.meshes) && void 0 !== UU ? UU : []) {
          var UU;
          this.api.disposeGameMesh(uU)
        }
        this.meshes = null, this.shown = null
      }
      build(UU, uU, FU) {
        return (0, kF.p)(this.api, UU, {
          rgb: BF,
          alpha: uU,
          onTop: !0
        }, FU)
      }
    }

    function XF(UU, uU) {
      const FU = Bu.e.hb / 2;
      return UU[0] < uU[0] + FU && UU[0] + 1 > uU[0] - FU && UU[1] < uU[1] + Bu.e.Eb && UU[1] + 1 > uU[1] && UU[2] < uU[2] + FU && UU[2] + 1 > uU[2] - FU
    }

    function RF(UU, uU) {
      return UU.getClientOption(uU, "blockReach") + 1
    }
    class fF {
      constructor(UU, uU, FU) {
        this.api = UU, this.localPlayerId = uU, this.foreseen = FU, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(UU) {
        this.cells = UU
      }
      playerMoved() {
        return lF(this.api.getPositionView(this.localPlayerId)).some(((UU, uU) => UU !== this.playerCells[uU]))
      }
      hK(UU) {
        const uU = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...lF(uU)), this.next = this.pickFrom(null === UU ? [uU[0], uU[1] + 1, uU[2]] : (0, rF.b)(UU), (() => !1)), this.next
      }
      pickFrom(UU, uU) {
        const FU = this.api.getPositionView(this.localPlayerId),
          tU = [FU[0], FU[1] + Bu.e.Eb * Bu.e.playerEyeToHeightRatio, FU[2]],
          aU = RF(this.api, this.localPlayerId),
          {
            cells: gU
          } = this,
          pU = UU => [gU[UU], gU[UU + 1], gU[UU + 2]],
          nU = function(UU, uU, FU, tU, aU, gU) {
            let pU = -1,
              nU = -1,
              NU = 1 / 0;
            for (let dU = 0; dU < UU.length; dU += uU) {
              const uU = (gU(dU) ? 2 : 0) + (tU(dU) ? 1 : 0);
              if (uU < nU || aU(dU)) continue;
              const AU = (UU[dU] + .5 - FU[0]) ** 2 + (UU[dU + 1] + .5 - FU[1]) ** 2 + (UU[dU + 2] + .5 - FU[2]) ** 2;
              (uU > nU || AU < NU) && (pU = dU, nU = uU, NU = AU)
            }
            return pU
          }(gU, 4, UU, (UU => 1 === gU[UU + 3]), (UU => {
            const tU = pU(UU);
            return XF(tU, FU) || this.foreseen.has(tU.join()) || uU(tU)
          }), (UU => function(UU, uU, FU) {
            return (uU[0] + .5 - UU[0]) ** 2 + (uU[1] + .5 - UU[1]) ** 2 + (uU[2] + .5 - UU[2]) ** 2 <= FU ** 2
          }(tU, pU(UU), aU)));
        return -1 === nU ? null : pU(nU)
      }
    }

    function lF(UU) {
      let [uU, FU, tU] = UU;
      const aU = Bu.e.hb / 2;
      return [Math.floor(uU), Math.floor(FU), Math.floor(tU), Math.floor(uU - aU), Math.floor(uU + aU), Math.floor(FU + Bu.e.Eb), Math.floor(tU - aU), Math.floor(tU + aU)]
    }
    class OF {
      constructor(UU, uU, FU) {
        this.api = UU, this.localPlayerId = uU, this.pickNext = FU, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(UU) {
        const [uU, , FU] = UU.cameraDirection, tU = Math.hypot(uU, FU);
        tU > .001 && (this.heading = [uU / tU, FU / tU])
      }
      tapped(UU, uU, FU) {
        const tU = RF(this.api, this.localPlayerId),
          {
            origin: aU,
            direction: gU
          } = this.api.getActionRay(),
          pU = [...aU],
          nU = [
            [pU, [pU[0] + gU[0] * tU, pU[1] + gU[1] * tU, pU[2] + gU[2] * tU]]
          ];
        null !== UU && nU.push([pU, (0, rF.b)(UU)]), this.tap = {
          lines: nU,
          next: uU,
          ms: FU
        }
      }
      filled(UU, uU) {
        this.tap = null, this.turnFrom(UU, uU), this.retry(uU)
      }
      arrived(UU, uU) {
        const {
          tap: FU
        } = this;
        if (null === FU || uU - FU.ms > 1500) return null;
        const tU = (0, rF.b)(UU);
        return (0, rF.f)(FU.next, UU) || FU.lines.some((UU => {
          let [uU, FU] = UU;
          return function(UU, uU, FU) {
            const tU = [FU[0] - uU[0], FU[1] - uU[1], FU[2] - uU[2]],
              aU = [UU[0] - uU[0], UU[1] - uU[1], UU[2] - uU[2]],
              gU = tU[0] ** 2 + tU[1] ** 2 + tU[2] ** 2,
              pU = 0 === gU ? 0 : Math.min(1, Math.max(0, (aU[0] * tU[0] + aU[1] * tU[1] + aU[2] * tU[2]) / gU));
            return Math.hypot(aU[0] - tU[0] * pU, aU[1] - tU[1] * pU, aU[2] - tU[2] * pU)
          }(tU, uU, FU) <= .9
        })) ? (this.tap = null, this.turnFrom(UU, uU), FU.ms) : null
      }
      turnFrom(UU, uU) {
        this.pending = {
          from: UU,
          ms: uU,
          turnMs: Math.max(50, Math.min(250, uU - this.lastFillMs))
        }, this.lastFillMs = uU
      }
      retry(UU) {
        const {
          pending: uU
        } = this;
        if (null === uU) return;
        if (UU - uU.ms > 1500) return void(this.pending = null);
        const FU = this.pickNext((0, rF.b)(uU.from), (UU => (0, rF.f)(UU, uU.from)));
        if (null === FU) return;
        this.pending = null;
        const {
          turning: tU
        } = this;
        if (null !== tU && UU < tU.endMs && (0, rF.f)(tU.to, FU)) return;
        const aU = this.api.getActionRay().origin,
          gU = [FU[0] + .5 - aU[0], FU[1] + .5 - aU[1], FU[2] + .5 - aU[2]],
          pU = Math.hypot(gU[0], gU[2]);
        if (pU < .3) {
          const UU = Math.max(pU, .001);
          gU[0] = this.heading[0] * UU, gU[2] = this.heading[1] * UU
        }
        this.api.turnCamera(gU, uU.turnMs), this.turning = {
          to: FU,
          endMs: UU + uU.turnMs
        }
      }
    }
    class TF {
      constructor(UU, uU, FU, tU) {
        this.api = UU, this.localPlayerId = uU, this.juice = FU, this.tracker = tU, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Mu(UU), this.meshes = new Xu.r(UU), this.outline = new MF(UU), this.nextCell = new fF(UU, uU, this.foreseen), this.turn = new OF(UU, uU, ((UU, uU) => this.nextCell.pickFrom(UU, uU)))
      }
      ro(UU) {
        const uU = "active" === UU[0] ? `${UU[1]}|${UU[3]}|${UU[4]}|${UU[5]}|${UU[6]}` : "";
        if ("active" !== UU[0]) "built" === UU[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , FU, tU, aU, gU] = UU;
          uU !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = FU) : FU === this.layerY ? this.burstUnlisted(tU) : FU > this.layerY && this.finishLayer(FU), this.layerY = FU, this.layerCells.has(FU) || this.layerCells.set(FU, tU.filter(HF)), this.ghostCells = tU, this.palette = aU, this.occupiedCells = gU
        }
        uU !== this.blueprint && (this.tracker.show("active" === UU[0] && UU[2] ? {
          id: UU[1],
          y: UU[4]
        } : null), this.blueprint = uU, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((UU => this.api.blockNameToBlockId(UU))), this.chunkWatch.watch([...this.ghostCells.filter(HF), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(UU) {
        this.burstUnlisted([]), UU > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = UU)
      }
      Bo() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const UU = performance.now();
        let uU = !1;
        for (const [tU, aU] of this.foreseen) {
          var FU;
          if (UU - aU > 1e3) this.foreseen.delete(tU), uU = !0, (null === (FU = this.lastFilled) || void 0 === FU ? void 0 : FU.join()) === tU && (this.lastFilled = this.lastSeenFilled)
        }(uU || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(UU) {
        const uU = new Set;
        for (let aU = 0; aU < UU.length; aU += 4) uU.add(`${UU[aU]},${UU[aU+1]},${UU[aU+2]}`);
        const FU = [],
          {
            ghostCells: tU
          } = this;
        for (let aU = 0; aU < tU.length; aU += 4) {
          const UU = `${tU[aU]},${tU[aU+1]},${tU[aU+2]}`;
          !uU.has(UU) && this.open.delete(UU) && FU.push(this.filledCell(aU))
        }
        this.burst(FU)
      }
      refresh() {
        const {
          ghostCells: UU,
          palette: uU,
          occupiedCells: FU
        } = this, tU = new Xu.n, aU = new Set, gU = [], pU = [];
        let nU = 0;
        for (let NU = 0; NU < UU.length; NU += 4) {
          const [FU, dU, AU, oU] = [UU[NU], UU[NU + 1], UU[NU + 2], UU[NU + 3]], WU = this.api.getBlockId(FU, dU, AU), KU = `${FU},${dU},${AU}`, xU = ju(this.blockIds[oU], WU);
          !xU && Qu(WU) ? tU.add(FU, dU, AU, Iu(uU[oU]), Xu.j, (0, ku.e)(uU[oU])) : xU ? this.open.has(KU) && gU.push(this.filledCell(NU)) : tU.add(FU, dU, AU, Xu.h, Xu.e), xU || nU++, !xU && this.api.isBlockInLoadedChunk(FU, dU, AU) && (aU.add(KU), pU.push(FU, dU, AU, Qu(WU) ? 0 : 1))
        }
        this.open = aU, this.nextCell.setCells(pU), this.tracker.update(this.layerY, this.topLayerY, nU);
        for (let NU = 0; NU < FU.length; NU += 3) {
          const [UU, uU, aU] = [FU[NU], FU[NU + 1], FU[NU + 2]];
          Qu(this.api.getBlockId(UU, uU, aU)) || tU.add(UU, uU, aU, Xu.h, Xu.e)
        }
        this.meshes.show(tU.toArray()), this.burst(gU), this.showNext(), this.turn.retry(performance.now())
      }
      burst(UU) {
        const uU = performance.now(),
          FU = [];
        for (const [aU, gU, pU] of UU) {
          const UU = [aU, gU, pU];
          this.lastSeenFilled = UU, this.foreseen.delete(UU.join()) || FU.push(UU)
        }
        const tU = this.isHolding(uU);
        for (const aU of FU) {
          if (this.lastFilled = aU, tU && this.pressFilled) {
            this.turn.filled(aU, uU);
            continue
          }
          const UU = this.turn.arrived(aU, uU);
          if (null !== UU) {
            this.pressFilled = tU;
            for (const [uU, FU] of this.foreseen) FU <= UU && this.foreseen.delete(uU)
          }
        }
        this.juice.filled(UU)
      }
      showNext() {
        var UU;
        this.outline.show(null !== (UU = this.aimed) && void 0 !== UU ? UU : this.nextCell.hK(this.lastFilled))
      }
      afterRender(UU) {
        var uU;
        this.turn.look(UU);
        const FU = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === FU ? null : FU.position), this.outline.show(null !== (uU = this.aimed) && void 0 !== uU ? uU : this.nextCell.get())
      }
      isHolding(UU) {
        return null !== this.altMs && UU - this.altMs <= 500
      }
      attemptAltAction(UU) {
        const uU = performance.now();
        if (this.isHolding(uU) || (this.pressFilled = !1), this.altMs = uU, this.pressFilled) return "preventPlacement";
        const FU = this.findAimed(UU);
        if (null !== FU) return this.foreseen.set(FU.join(), uU), this.lastFilled = FU, this.aimed = null, this.showNext(), this.turn.filled(FU, uU), this.pressFilled = !0, "preventPlacement";
        {
          const FU = this.nextCell.get();
          null !== FU && this.turn.tapped(UU, FU, uU)
        }
      }
      holdPressOnEntity() {
        const UU = performance.now();
        this.pressFilled && this.isHolding(UU) && (this.altMs = UU)
      }
      findAimed(UU) {
        return function(UU, uU, FU, tU, aU, gU, pU) {
          const nU = UU.kaU(uU),
            NU = null === nU || null === UU.blockNameToBlockId(nU.name, !0) ? null : nU.name,
            dU = UU.getPositionView(uU),
            {
              origin: AU,
              direction: oU
            } = UU.getActionRay(),
            WU = jF(tU, {
              from: AU,
              dir: oU,
              reach: RF(UU, uU),
              solid: FU
            }, (uU => {
              const FU = [tU[uU], tU[uU + 1], tU[uU + 2]];
              return !ju(aU[tU[uU + 3]], UU.getBlockId(...FU)) && !pU.has(FU.join()) && UU.isBlockInLoadedChunk(...FU) && !XF(FU, dU)
            }), (UU => null === NU || NU === ru(aU[tU[UU + 3]])), (UU => null !== gU && tU[UU] === gU[0] && tU[UU + 1] === gU[1] && tU[UU + 2] === gU[2]));
          return -1 === WU ? null : [tU[WU], tU[WU + 1], tU[WU + 2]]
        }(this.api, this.localPlayerId, UU, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(UU) {
        const {
          ghostCells: uU
        } = this, [FU, tU, aU] = Iu(this.palette[uU[UU + 3]]);
        return [uU[UU], uU[UU + 1], uU[UU + 2], FU, tU, aU]
      }
    }

    function HF(UU, uU) {
      return uU % 4 !== 3
    }
    class mF {
      constructor(UU) {
        this.api = UU, this.sent = !1
      }
      Bo() {
        this.sent || nU.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var wF = FU(3436),
      YF = FU(42528);

    function VF(UU, uU, FU) {
      const tU = [255 * UU, 255 * uU, 255 * FU],
        [aU, gU, pU] = tU.map((UU => UU + .4 * (255 - UU)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / YF.e,
        maxLifeTime: .55 / YF.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * YF.e * YF.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...tU, 1],
          maxColor: [aU, gU, pU, 1]
        }, {
          timeFraction: 1,
          minColor: [...tU, 0],
          maxColor: [aU, gU, pU, 0]
        }],
        blendMode: wF.g.Standard
      }
    }
    const DF = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / YF.e,
      maxLifeTime: .9 / YF.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * YF.e * YF.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: wF.g.OneOne
    };
    class Ut {
      constructor(UU, uU) {
        this.api = UU, this.localPlayerId = uU, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(UU) {
        if (this.api.particlesEnabled())
          for (const [uU, FU, tU, aU, gU, pU] of UU.slice(0, 3)) {
            const UU = `${aU},${gU},${pU}`;
            let nU = this.chips.get(UU);
            void 0 === nU && (nU = this.api.createParticles(VF(aU, gU, pU), {
              pos: [uU + .5, FU + .5, tU + .5]
            }), this.chips.set(UU, nU));
            for (let uU = 0; uU < 8; uU++) this.setPoint(uU, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            nU.emitPoints([uU + .5, FU + .5, tU + .5], this.points, 8)
          }
      }
      layerDone(UU) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const uU = UU.length / 3;
        if (0 === uU || !this.api.particlesEnabled()) return;
        const FU = Math.min(uU, 48),
          [tU, aU, gU] = [UU[0] + .5, UU[1] + 1, UU[2] + .5];
        let pU = 0;
        for (let nU = 0; nU < FU; nU++) {
          const NU = 3 * Math.floor(nU * uU / FU);
          for (let uU = 0; uU < 2; uU++) this.setPoint(pU++, UU[NU] + Math.random() - tU, UU[NU + 1] + 1 - aU, UU[NU + 2] + Math.random() - gU, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(DF, {
          pos: [tU, aU, gU]
        }), this.sparkles.emitPoints([tU, aU, gU], this.points, pU)
      }
      dispose() {
        var UU;
        for (const uU of this.chips.values()) uU.stop();
        this.chips.clear(), null === (UU = this.sparkles) || void 0 === UU || UU.stop(), this.sparkles = null
      }
      setPoint(UU, uU, FU, tU, aU) {
        const gU = 4 * UU;
        this.points[gU] = uU, this.points[gU + 1] = FU, this.points[gU + 2] = tU, this.points[gU + 3] = aU
      }
    }
    const ut = "SpecialAction1",
      Ft = "KeyY",
      tt = "KeyX";

    function gt(UU) {
      let {
        placement: uU
      } = UU;
      const FU = (0, NU.h)(Tu, uU.getView()),
        {
          t: tU
        } = (0, AU.C)(),
        {
          isTouchScreen: aU
        } = (0, nU.m)(["isTouchScreen"]),
        pU = (0, gU.useContext)(sU),
        oU = null !== FU,
        xU = oU && !FU.blocked && !FU.waiting;
      if ((0, CU.b)((UU => oU && !UU.repeat && !(0, vU.isTypingInInput)() && !(0, KU.n)() && !aU), (UU => {
          const FU = function(UU, uU, FU) {
            if (UU === tt) return uU.stop;
            if (UU === Ft) return FU ? uU.build : nt;
            return dU.s[ut].includes(UU) ? uU.rotate : null
          }(UU.code, uU, xU);
          null !== FU && (UU.stopPropagation(), FU())
        })), !oU) return null;
      let eU = aU ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return FU.blocked ? eU = "plotsGame:placementOffPlot" : FU.toClear > 0 ? eU = "plotsGame:placementClear" : "placeSpot" !== pU.hint && "placeBuild" !== pU.hint || (eU = null), (0, QU.jsx)(LU.g, {
        placement: "bottom",
        children: (0, QU.jsxs)("div", {
          ref: pU.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, QU.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: tU(yU(FU.id).displayName.translationKey)
          }), null !== eU && (0, QU.jsx)("div", {
            className: WU()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: FU.refusals > 0
            }),
            children: tU(eU)
          }, FU.refusals), (0, QU.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, QU.jsxs)(AF.f, {
              onClick: uU.rotate,
              children: [(0, QU.jsx)(pt, {
                noaAction: ut
              }), tU("plotsGame:placementRotate")]
            }), (0, QU.jsxs)(AF.W, {
              onClick: uU.stop,
              children: [(0, QU.jsx)(pt, {
                keyCode: tt
              }), tU("general:cancel")]
            }), (0, QU.jsx)("span", {
              ref: pU.buildRef,
              className: WU()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === pU.hint && xU && aU
              }),
              children: (0, QU.jsxs)(AF.r, {
                disabled: !xU,
                onClick: uU.build,
                children: [(0, QU.jsx)(pt, {
                  keyCode: Ft
                }), tU("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function pt(UU) {
      return (0, QU.jsx)(qU.d, {
        className: "PlotsPlacementKey",
        ...UU
      })
    }

    function nt() {}
    var Nt = FU(3763),
      dt = FU(36932),
      At = FU(2453),
      ot = FU(1512);
    const Wt = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Kt(UU) {
      let {
        hud: uU
      } = UU;
      const FU = (0, NU.h)(uu, uU.getPlot()),
        [tU, aU] = (0, gU.useState)(null),
        pU = (0, dt.j)(tU);
      if ("none" === FU[0]) return null;
      const [, nU, dU, AU, oU, KU] = FU;
      return (0, QU.jsx)("div", {
        className: WU()("PlotsPlotBannerContainer", {
          Below: pU
        }),
        children: (0, QU.jsx)(xt, {
          plotX: nU,
          plotZ: dU,
          ownerName: AU,
          ownerId: oU,
          relation: KU,
          plaqueRef: aU
        }, `${nU},${dU}`)
      })
    }

    function xt(UU) {
      var uU, FU;
      let {
        plotX: tU,
        plotZ: aU,
        ownerName: gU,
        ownerId: pU,
        relation: nU,
        plaqueRef: NU
      } = UU;
      const {
        t: dU
      } = (0, AU.C)(), oU = (0, At.h)("hiddenPlayerNames"), KU = (0, At.h)("players"), xU = null === pU ? null : null !== (uU = null === (FU = KU.byId[pU]) || void 0 === FU ? void 0 : FU.cosmetics) && void 0 !== uU ? uU : null, LU = dU("plotsGame:plotBannerCoords", {
        x: tU,
        z: aU
      }), bU = "own" === nU || null !== gU;
      return (0, QU.jsxs)("div", {
        ref: NU,
        className: WU()("PlotsPlotBanner", {
          Own: "own" === nU,
          Shared: "shared" === nU
        }),
        role: "status",
        children: [(0, QU.jsxs)("span", {
          className: WU()("PlotsPlotBannerSeal", {
            Face: null !== xU
          }),
          children: [null !== xU && (0, QU.jsx)(Nt.d, {
            cosmetics: xU
          }), null === xU && (0, QU.jsx)(eU.c, {
            name: Wt[nU]
          })]
        }), (0, QU.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, QU.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === nU && dU("plotsGame:plotBannerYours"), "own" !== nU && null !== gU && dU("plotsGame:plotBannerOwner", {
              name: (0, ot.g)(gU, oU)
            }), !bU && LU]
          }), bU && (0, QU.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [LU, "shared" === nU && (0, QU.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: dU("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Lt = function(UU, uU, FU, tU) {
      let {
        localPlayerId: aU
      } = tU;
      const nU = new au;
      let NU = null,
        dU = null,
        AU = null,
        oU = null,
        WU = null,
        KU = null;
      const xU = [];
      return {
        onCreate: UU => {
          NU = new Ut(UU, aU);
          const uU = new Uu;
          dU = new TF(UU, aU, NU, uU), AU = new mu(UU, aU), oU = new jU(UU, AU), WU = new dF(UU, aU, dU.nextCell), KU = new mF(UU), xU.push((0, pU.O)((0, gU.createElement)(pF, {
            hud: nU,
            guide: WU,
            tracker: uU,
            placement: AU
          }, (0, gU.createElement)(Kt, {
            hud: nU
          }), (0, gU.createElement)(IU, {
            journal: oU
          }), (0, gU.createElement)(uF, {
            placement: AU
          }), (0, gU.createElement)(gt, {
            placement: AU
          })), {
            content: (0, gU.createElement)(ZF, {
              journal: oU,
              hud: nU,
              guide: WU
            })
          }))
        },
        Bo: () => {
          KU.Bo(), dU.Bo(), AU.Bo(), oU.Bo()
        },
        onPlayerAttemptAltAction: (UU, uU, FU, tU, aU, gU) => {
          if (null !== gU) return void dU.holdPressOnEntity();
          const pU = void 0 === uU ? null : [uU, FU, tU];
          return dU.attemptAltAction(pU)
        },
        onPlayerClickUp: () => {
          dU.endPress()
        },
        onAfterRender: (UU, uU) => {
          AU.afterRender(uU), dU.afterRender(uU), WU.afterRender(uU)
        },
        onClose: () => {
          for (const UU of xU) UU();
          NU.dispose(), dU.dispose(), AU.dispose(), NU = null, dU = null, AU = null, oU = null, WU = null, KU = null
        },
        onReceivedMessageFromServer: (UU, uU) => {
          if ("plotsPlot" === UU) nU.receivePlot(uU);
          else if ("plotsBlueprint" === UU) {
            const UU = uU;
            dU.ro(UU), AU.ro(UU)
          } else "plotsJournal" === UU ? oU.ro(uU) : "plotsJournalOpen" === UU ? oU.openFromServer(uU) : "plotsPreviewEnd" === UU ? AU.endFromServer() : "plotsGuide" === UU ? nU.receiveGuide(uU) : "plotsGuideDone" === UU && nU.receiveGuideDone()
        }
      }
    }
  },
  41829: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(41820);
    const aU = 5,
      gU = [0, 0, 0],
      pU = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function nU(UU, uU, FU, nU, NU, dU) {
      let [AU, oU, WU] = nU;
      const KU = (AU + .5 - FU[0]) ** 2 + (oU - FU[1]) ** 2 + (WU + .5 - FU[2]) ** 2;
      let xU = null;
      KU <= dU ** 2 && (gU[0] = AU + .5, gU[1] = oU + NU, gU[2] = WU + .5, xU = uU.projectWorldPosToViewport(gU));
      const LU = null !== xU && xU.x > -aU && xU.x < 100 + aU && xU.y > -aU && xU.y < 100 + aU;
      return (0, tU.i)(UU, !LU), LU ? (pU.x = xU.x, pU.y = xU.y, pU.distSq = KU, pU) : null
    }
  },
  42528: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU,
      g: () => gU
    });
    const tU = 1 / .6,
      aU = {
        kind: "smokePuff"
      };
    class gU {
      constructor(UU, uU, FU) {
        this.style = UU, this.capacity = uU, this.half = FU, this.particles = null, this.lastFrame = -1
      }
      emit(UU, uU, FU) {
        let gU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return FU !== this.lastFrame && (this.lastFrame = FU, this.particles || (this.particles = UU.createParticles(function(UU, uU) {
          const [
            [FU, gU, pU],
            [nU, NU, dU]
          ] = UU.colours;
          return {
            texture: UU.soft ? aU : "square_particle",
            capacity: uU,
            minLifeTime: UU.life[0] / tU,
            maxLifeTime: UU.life[1] / tU,
            minEmitPower: UU.power[0] * tU,
            maxEmitPower: UU.power[1] * tU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * tU * tU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [FU, gU, pU, UU.alpha],
              maxColor: [nU, NU, dU, UU.alpha]
            }, {
              timeFraction: 1,
              minColor: [FU, gU, pU, 0],
              maxColor: [nU, NU, dU, 0]
            }],
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: uU,
          half: this.half
        })), this.particles.moveTo(uU, this.half), this.particles.emit(gU), !0)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
    }
  },
  43042: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      g: () => nU,
      i: () => NU
    });
    const tU = new Map,
      aU = [];

    function gU() {
      for (const UU of aU) UU()
    }

    function pU(UU) {
      var uU;
      return tU.set(UU, (null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : 0) + 1), gU(), () => {
        const uU = tU.get(UU) - 1;
        0 === uU ? tU.delete(UU) : tU.set(UU, uU), gU()
      }
    }

    function nU() {
      return [...tU.keys()]
    }

    function NU(UU) {
      aU.push(UU)
    }
  },
  40200: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => kU,
      b: () => NU,
      d: () => cU,
      g: () => nU,
      k: () => ZU,
      m: () => EU,
      n: () => sU,
      o: () => SU,
      p: () => JU,
      q: () => hU,
      r: () => QU,
      u: () => rU,
      v: () => IU,
      y: () => jU
    });
    var tU = FU(34);
    const aU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      gU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      nU = gU.filter((UU => "docsButton" !== UU)),
      NU = pU.filter((UU => "aiHelperButton" !== UU)),
      dU = "codeEditorTutorials",
      AU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      oU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let WU = null,
      KU = null;
    const xU = new Set,
      LU = new Set;
    let eU = null;
    const bU = new Set,
      qU = new Set;

    function CU() {
      qU.forEach((UU => {
        UU()
      }))
    }

    function vU() {
      if (!WU) {
        const UU = tU.g.getItem(dU);
        WU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return WU
    }

    function iU(UU) {
      const uU = vU();
      uU[UU] || (WU = {
        ...uU,
        [UU]: !0
      }, tU.g.setItem(dU, WU))
    }

    function sU(UU) {
      return "docsOverview" === UU ? gU : "aiHelperOverview" === UU ? pU : KU ? aU[KU] : []
    }

    function GU(UU) {
      return ("worldCodeButton" !== UU || !vU().worldCodeIntroShown) && !bU.has(UU)
    }

    function PU(UU) {
      var uU;
      return (null === (uU = eU) || void 0 === uU ? void 0 : uU.name) === UU ? eU.stepsDone : xU
    }

    function hU(UU, uU) {
      if (! function(UU) {
          return eU ? eU.name === UU : "welcome" === UU
        }(UU) || !GU(uU) || PU(UU).has(uU)) return !1;
      if (eU) return !0;
      const FU = AU[uU];
      return FU ? !vU()[FU] || LU.has(uU) : !vU()[oU[UU]]
    }

    function EU(UU) {
      var uU;
      return null !== (uU = sU(UU).find((uU => hU(UU, uU)))) && void 0 !== uU ? uU : null
    }

    function yU(UU) {
      var uU;
      iU(oU[UU]), (null === (uU = eU) || void 0 === uU ? void 0 : uU.name) === UU && (eU = null)
    }

    function cU(UU) {
      const uU = (eU ? [eU.name] : ["welcome", "docsOverview"]).find((uU => EU(uU) === UU));
      if (!uU) return;
      PU(uU).add(UU);
      const FU = AU[UU];
      FU && (iU(FU), eU || LU.add(UU)), null === EU(uU) && yU(uU), CU()
    }

    function zU(UU, uU) {
      const FU = sU(UU),
        tU = PU(UU);
      for (let aU = FU.indexOf(uU) - 1; aU >= 0; aU--)
        if (tU.has(FU[aU]) && GU(FU[aU])) return FU[aU];
      return null
    }

    function JU(UU, uU) {
      return null !== zU(UU, uU)
    }

    function SU(UU, uU) {
      const FU = zU(UU, uU);
      FU && (PU(UU).delete(FU), CU())
    }

    function ZU(UU) {
      yU(UU), "welcome" === UU && sU("welcome").forEach((UU => {
        const uU = AU[UU];
        uU && iU(uU)
      })), CU()
    }

    function jU(UU) {
      eU = {
        name: UU,
        stepsDone: new Set
      }, CU()
    }

    function QU() {
      (eU || 0 !== xU.size || 0 !== LU.size) && (eU = null, xU.clear(), LU.clear(), CU())
    }

    function rU(UU, uU) {
      const FU = uU ? UU : KU === UU ? null : KU;
      FU !== KU && (KU = FU, CU())
    }

    function IU(UU, uU) {
      bU.has(UU) === uU && (uU ? bU.delete(UU) : bU.add(UU), CU())
    }

    function kU(UU) {
      return qU.add(UU), () => {
        qU.delete(UU)
      }
    }
  },
  41820: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      i: () => gU
    });
    const tU = new WeakMap;

    function aU(UU) {
      let uU = tU.get(UU);
      return uU || (uU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, tU.set(UU, uU)), uU
    }

    function gU(UU, uU) {
      const FU = aU(UU);
      FU.hidden !== uU && (FU.hidden = uU, UU.hidden = uU)
    }

    function pU(UU, uU, FU) {
      const tU = aU(UU);
      tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
    }
  },
  41744: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => GU,
      F: () => iU,
      H: () => vU,
      I: () => WU,
      L: () => LU,
      M: () => bU,
      N: () => aU,
      c: () => AU,
      d: () => NU,
      g: () => CU,
      j: () => dU,
      l: () => nU,
      m: () => pU,
      q: () => gU,
      u: () => KU,
      x: () => sU
    });
    var tU = FU(11404);

    function aU(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    const gU = 2e3,
      pU = .005,
      nU = .001,
      NU = 2,
      dU = "Fluid Tank",
      AU = "Coolant Mixer",
      oU = 144;

    function WU(UU) {
      const uU = UU.split("|")[0];
      return (0, tU.j)(uU) ? uU === tU.c ? "cryo" : "water" : null
    }
    const KU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      xU = 63;

    function LU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FU = uU ? function(UU, uU, FU) {
        const tU = KU.findIndex((tU => {
          let [aU, gU, pU] = tU;
          return aU === UU && gU === uU && pU === FU
        }));
        return tU < 0 ? 0 : 1 << tU
      }(uU[0], uU[1], uU[2]) : 0;
      return "maker" === UU ? {
        kind: UU,
        faces: FU
      } : "user" === UU ? {
        kind: UU,
        faces: xU & ~FU
      } : {
        kind: UU,
        faces: xU
      }
    }

    function eU(UU) {
      return "pipe" === UU || "tank" === UU || "maker" === UU
    }

    function bU(UU, uU, FU) {
      return 0 !== (UU.faces & 1 << FU) && 0 !== (uU.faces & 1 << (1 ^ FU)) && (eU(UU.kind) || eU(uU.kind))
    }
    const qU = (UU, uU, FU, tU) => ({
        input: UU,
        inputAmount: tU,
        output: uU,
        outputAmount: FU
      }),
      CU = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [qU("Uranium Grit", "Uranium Pellet", 1, 12), qU("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [qU("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: oU,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function vU(UU, uU) {
      return 1e3 * (null !== uU && void 0 !== uU ? uU : 0) / UU.opMs
    }

    function iU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FU = vU(CU["Coolant Mixer"], oU) * uU;
      return UU <= 0 ? 0 : Math.ceil(UU / FU - 1e-9)
    }
    const sU = "baf2Water",
      GU = "baf2WaterRequest"
  },
  43027: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      e: () => oU
    });
    var tU = FU(11314),
      aU = FU(11340),
      gU = FU(11361);
    const pU = [0, 0, 0, 1, 1, 1],
      nU = (0, aU.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      NU = (0, aU.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      dU = (0, aU.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      AU = [0, 1, 2, 3].map((UU => (0, aU.d)((0, aU.m)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function oU(UU) {
      const {
        ke: uU,
        model: FU,
        blockModel: aU,
        meta: oU
      } = tU.j[UU];
      return void 0 !== uU ? uU : "CentreCross" === FU ? nU : null !== aU && void 0 !== aU && aU.startsWith("torch") ? oU.halfblockPlacement === gU.d.side ? AU[oU.rot - 1] : oU.halfblockPlacement === gU.d.top ? dU : NU : pU
    }
  },
  41730: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => jU,
      d: () => QU
    });
    var tU = FU(11314),
      aU = FU(11343);
    const gU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var pU = FU(11367),
      nU = FU(41559),
      NU = FU(11361);
    const dU = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function AU(UU) {
      let [uU, FU] = UU;
      return [-FU, uU]
    }

    function oU(UU, uU) {
      return UU[0] === uU[0] && UU[1] === uU[1]
    }

    function WU(UU, uU) {
      return UU[0] * uU[0] + UU[1] * uU[1] === 0
    }
    const KU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var xU = FU(11397);

    function LU(UU, uU, FU, tU, aU) {
      return uU < xU.n || uU >= xU.n + xU.p || Math.floor(UU / xU.s) === Math.floor(tU / xU.s) && Math.floor(FU / xU.s) === Math.floor(aU / xU.s)
    }
    const eU = "Splitter",
      bU = "Sorting Gate",
      qU = new Set(xU.E),
      CU = new Set([...xU.E, "Belt Loader", "Fast Loader", bU]),
      vU = new Set(xU.q),
      iU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function sU(UU) {
      var uU, FU;
      return null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : ""
    }

    function GU(UU) {
      return sU(UU) === xU.j && (0, xU.Q)(tU.j[UU].name)
    }
    var PU = FU(11352),
      hU = FU(11377);
    const EU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yU(UU) {
      var uU, FU;
      const aU = null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta;
      return (null === aU || void 0 === aU ? void 0 : aU.rootName) !== hU.n ? null : {
        rot: null !== (FU = aU.rot) && void 0 !== FU ? FU : 1,
        half: (0, hU.e)(aU.rootName, aU.metaStr)
      }
    }

    function cU(UU, uU, FU, tU) {
      return yU(UU(uU, FU, tU))
    }

    function zU(UU, uU) {
      return null !== uU ? (0, hU.c)(hU.n, UU, uU) : 1 === UU ? hU.n : `${hU.n}|meta|rot${UU}`
    }

    function JU(UU, uU, FU, tU, aU) {
      let {
        rot: gU,
        half: pU
      } = aU;
      const [nU, NU] = (0, hU.j)(gU, pU), dU = cU(UU, uU + nU, FU, tU + NU);
      return null !== dU && dU.rot === gU && dU.half === hU.o[pU]
    }
    var SU = FU(41736);
    const ZU = [new class {
      constructor() {
        this.reshapeOffsets = KU
      }
      handles(UU) {
        var uU;
        return "Stairs" === (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.model)
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, uU, FU, aU, gU) {
        const pU = this.stairsOf(gU),
          nU = this.cornerAt(UU, uU, FU, aU, pU),
          dU = pU.half === NU.d.top ? "top" : "bot";
        return (0, tU.l)(`${tU.j[gU].meta.rootName}|meta|rot${pU.rot}|${dU}${null===nU?"":`|${nU}`}`)
      }
      stairsOf(UU) {
        const {
          rot: uU,
          halfblockPlacement: FU
        } = tU.j[UU].meta;
        return {
          rot: uU,
          half: FU
        }
      }
      stairsAt(UU, uU, FU, tU) {
        const aU = UU(uU, FU, tU);
        return this.handles(aU) ? this.stairsOf(aU) : null
      }
      cornerAt(UU, uU, FU, tU, aU) {
        let {
          rot: gU,
          half: pU
        } = aU;
        const nU = dU[gU],
          NU = aU => {
            let [nU, NU] = aU;
            const dU = this.stairsAt(UU, uU + nU, FU, tU + NU);
            return null !== dU && dU.rot === gU && dU.half === pU
          },
          KU = this.stairsAt(UU, uU + nU[0], FU, tU + nU[1]);
        if (null !== KU && KU.half === pU) {
          const UU = dU[KU.rot];
          if (WU(nU, UU) && !NU([-UU[0], -UU[1]])) return oU(UU, AU(nU)) ? "outerLeft" : "outerRight"
        }
        const xU = this.stairsAt(UU, uU - nU[0], FU, tU - nU[1]);
        if (null !== xU && xU.half === pU) {
          const UU = dU[xU.rot];
          if (WU(nU, UU) && !NU(UU)) return oU(UU, AU(nU)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = gU, this.rootIds = new Set(aU.f.map((UU => (0, tU.l)(UU))))
      }
      handles(UU) {
        var uU;
        const FU = null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta;
        return void 0 !== FU && this.rootIds.has(FU.rootId)
      }
      affects(UU) {
        return this.handles(UU)
      }
      placedBy(UU) {
        return tU.j[UU].meta.rootName === aU.m ? null : aU.m
      }
      shape(UU, uU, FU, gU, pU) {
        const {
          rootId: nU,
          rootName: NU,
          rot: dU
        } = tU.j[pU].meta;
        let AU = 0;
        return aU.t[dU].forEach(((aU, pU) => {
          var NU;
          let [oU, WU, KU] = aU;
          const xU = null === (NU = tU.j[UU(uU + oU, FU + WU, gU + KU)]) || void 0 === NU ? void 0 : NU.meta;
          (null === xU || void 0 === xU ? void 0 : xU.rootId) === nU && xU.rot === dU && (AU |= 1 << pU)
        })), (0, tU.l)((0, aU.e)(NU, dU, AU))
      }
    }, ...pU.c.map((UU => new nU.b(UU))), new class {
      constructor() {
        this.reshapeOffsets = iU
      }
      handles(UU) {
        const uU = sU(UU);
        return qU.has(uU) || uU === xU.j
      }
      affects(UU) {
        const uU = sU(UU);
        return CU.has(uU) || vU.has(uU) || uU === eU || uU === xU.j || void 0 !== xU.d[uU]
      }
      shape(UU, uU, FU, aU, gU, pU) {
        const {
          rootName: nU,
          rot: NU
        } = tU.j[gU].meta;
        return nU === xU.j ? pU ? gU : function(UU, uU, FU, aU, gU) {
          const [pU, nU] = xU.g[gU - 1];
          for (let NU = 1; NU <= xU.C; NU++) {
            const [dU, AU] = [uU - pU * NU, aU - nU * NU], oU = UU(dU, FU, AU);
            if (sU(oU) === xU.j && tU.j[oU].meta.rot === gU && LU(uU, FU, aU, dU, AU)) return (0, tU.l)((0, xU.V)(gU, !GU(oU)))
          }
          return (0, tU.l)((0, xU.V)(gU, !1))
        }(UU, uU, FU, aU, NU) : (0, tU.l)((0, xU.H)(nU, NU, function(UU, uU, FU, aU, gU) {
          const [pU, nU] = xU.g[gU - 1], NU = (gU, pU) => function(UU, uU, FU) {
            var aU;
            const gU = null === (aU = tU.j[UU]) || void 0 === aU ? void 0 : aU.meta;
            if (!gU) return !1;
            const pU = gU.rootName,
              nU = CU.has(pU) || GU(UU);
            if (!nU && !vU.has(pU) && pU !== eU) return !1;
            const [NU, dU] = xU.g[gU.rot - 1];
            if (nU && NU === -uU && dU === -FU) return !0;
            if (vU.has(pU)) return NU === uU && dU === FU;
            const AU = tU.j[UU].name;
            return (pU === eU ? (0, xU.S)(AU, NU, dU) : pU === bU ? [(0, xU.K)(AU, NU, dU)] : []).some((UU => {
              let [tU, aU] = UU;
              return tU === -uU && aU === -FU
            }))
          }(UU(uU + gU, FU, aU + pU), gU, pU), dU = UU(uU - pU, FU, aU - nU), AU = sU(dU) === eU && tU.j[dU].meta.rot === gU, oU = 1 === xU.d[sU(UU(uU, FU - 1, aU))] || -1 === xU.d[sU(UU(uU, FU + 1, aU))];
          if (oU || AU || NU(-pU, -nU)) return null;
          const WU = NU(-nU, pU),
            KU = NU(nU, -pU);
          if (WU === KU) return null;
          return WU ? "turnLeft" : "turnRight"
        }(UU, uU, FU, aU, NU)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = EU, this.rootId = (0, tU.l)(hU.n)
      }
      handles(UU) {
        var uU;
        return (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta.rootId) === this.rootId
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, uU, FU, aU, gU, pU, nU) {
        const NU = yU(gU);
        return pU ? (0, tU.l)(zU(NU.rot, this.reshapedHalf(UU, uU, FU, aU, NU))) : (0, tU.l)(zU(NU.rot, nU ? null : this.placedHalf(UU, uU, FU, aU, NU.rot)))
      }
      placedHalf(UU, uU, FU, tU, aU) {
        const [gU, pU] = PU.d[aU];
        for (const [nU, NU] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const dU = uU + NU * gU,
            AU = tU + NU * pU,
            oU = cU(UU, dU, FU, AU);
          if (null !== oU && oU.rot === aU && (null === oU.half || !JU(UU, dU, FU, AU, oU))) return nU
        }
        return null
      }
      reshapedHalf(UU, uU, FU, tU, aU) {
        if (null !== aU.half && JU(UU, uU, FU, tU, aU)) return aU.half;
        for (const gU of ["right", "left"]) {
          const [pU, nU] = (0, hU.j)(aU.rot, gU), NU = cU(UU, uU + pU, FU, tU + nU);
          if (null !== NU && NU.rot === aU.rot && NU.half === hU.o[gU]) return gU
        }
        return null
      }
    }, new SU.b];

    function jU(UU, uU, FU, tU, aU) {
      let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const nU of ZU)
        if (nU.handles(aU)) return nU.shape(UU, uU, FU, tU, aU, gU, pU);
      return aU
    }

    function QU(UU) {
      for (const tU of ZU) {
        var uU, FU;
        if (tU.handles(UU)) return null !== (uU = null === (FU = tU.placedBy) || void 0 === FU ? void 0 : FU.call(tU, UU)) && void 0 !== uU ? uU : null
      }
      return null
    }
  },
  41736: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => hU,
      d: () => vU,
      h: () => CU
    });
    var tU = FU(11314),
      aU = FU(11335),
      gU = FU(11404),
      pU = FU(41744),
      nU = FU(11397);
    const NU = (0, pU.L)("pipe"),
      dU = (0, pU.L)("tank"),
      AU = (0, pU.L)("port"),
      oU = "Reactor Port";

    function WU(UU, uU, FU) {
      const tU = new Set([gU.f, gU.c, oU, ...uU, ...FU, ...UU ? [pU.j] : []]);
      return {
        makers: new Set(uU),
        roots: tU
      }
    }
    const KU = {
        water: WU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", pU.c]),
        cryo: WU(!1, [pU.c], [])
      },
      xU = new Set([...KU.water.roots, ...KU.cryo.roots]),
      LU = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      eU = aU.e.map((UU => LU[UU])),
      bU = eU.map((UU => {
        let [uU, FU, tU] = UU;
        return pU.u.findIndex((UU => {
          let [aU, gU, pU] = UU;
          return aU === uU && gU === FU && pU === tU
        }))
      }));

    function qU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const FU = tU.j[UU],
        aU = null === FU || void 0 === FU ? void 0 : FU.meta.rootName,
        WU = KU[uU];
      if (!aU || !WU.roots.has(aU)) return null;
      if ((0, gU.j)(aU)) return (0, pU.I)(FU.name) === uU ? NU : null;
      if (aU === pU.j) return dU;
      if (aU === oU) return FU.name.endsWith("|Water") ? AU : null;
      const [xU, LU] = nU.g[(FU.meta.rot || 1) - 1];
      return (0, pU.L)(WU.makers.has(aU) ? "maker" : "user", [-xU, 0, -LU])
    }

    function CU(UU, uU, FU, aU) {
      let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: nU
      } = KU[gU];
      return eU.some(((dU, AU) => {
        var oU, WU;
        let [KU, xU, LU] = dU;
        const eU = UU(uU + KU, FU + xU, aU + LU),
          CU = qU(eU, gU);
        return null !== CU && nU.has(null !== (oU = null === (WU = tU.j[eU]) || void 0 === WU ? void 0 : WU.meta.rootName) && void 0 !== oU ? oU : "") && !(0, pU.M)(NU, CU, bU[AU])
      }))
    }

    function vU(UU) {
      const uU = tU.j[UU];
      return uU ? (0, pU.I)(uU.name) : null
    }
    let iU = null;

    function sU(UU) {
      if (!iU) {
        iU = new Map;
        for (const UU of ["water", "cryo"])
          for (let uU = 0; uU < 64; uU++)
            for (const FU of [!1, !0]) iU.set((0, gU.l)(UU, uU, FU), {
              ZK: UU,
              mask: uU,
              full: FU
            })
      }
      return iU.get(UU)
    }
    const GU = new Map(Array.from({
      length: gU.g + 1
    }, ((UU, uU) => [(0, gU.m)(uU), uU])));

    function PU(UU, uU, FU, aU, gU, pU) {
      return eU.some(((nU, NU) => {
        var dU, AU, oU;
        let [WU, KU, xU] = nU;
        if (0 === (pU >> NU & 1)) return !1;
        const LU = null !== (dU = null === (AU = tU.j[UU(uU + WU, FU + KU, aU + xU)]) || void 0 === AU ? void 0 : AU.name) && void 0 !== dU ? dU : "",
          eU = sU(LU);
        return eU ? eU.ZK === gU && eU.full : (null !== (oU = function(UU) {
          var uU;
          return null !== (uU = GU.get(UU)) && void 0 !== uU ? uU : null
        }(LU)) && void 0 !== oU ? oU : 0) > 0
      }))
    }
    class hU {
      constructor() {
        this.reshapeOffsets = eU
      }
      handles(UU) {
        return null !== vU(UU)
      }
      affects(UU) {
        var uU, FU;
        return xU.has(null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : "")
      }
      placedBy(UU) {
        var uU;
        return (null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta.rootName) === gU.c ? gU.f : null
      }
      shape(UU, uU, FU, aU, nU, dU) {
        var AU, oU, WU;
        const KU = null !== (AU = null === (oU = tU.j[nU]) || void 0 === oU ? void 0 : oU.name) && void 0 !== AU ? AU : "",
          xU = dU || KU !== gU.f ? null !== (WU = (0, pU.I)(KU)) && void 0 !== WU ? WU : "water" : function(UU, uU, FU, tU) {
            return eU.some(((aU, gU) => {
              let [nU, dU, AU] = aU;
              const oU = qU(UU(uU + nU, FU + dU, tU + AU), "cryo");
              return null !== oU && "port" !== oU.kind && (0, pU.M)(NU, oU, bU[gU])
            })) ? "cryo" : "water"
          }(UU, uU, FU, aU),
          LU = function(UU, uU, FU, tU) {
            let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              gU = 0;
            return eU.forEach(((nU, dU) => {
              let [AU, oU, WU] = nU;
              const KU = qU(UU(uU + AU, FU + oU, tU + WU), aU);
              KU && (0, pU.M)(NU, KU, bU[dU]) && (gU |= 1 << dU)
            })), gU
          }(UU, uU, FU, aU, xU),
          CU = dU ? function(UU) {
            var uU;
            return !0 === (null === (uU = sU(UU)) || void 0 === uU ? void 0 : uU.full)
          }(KU) : PU(UU, uU, FU, aU, xU, LU);
        return (0, tU.l)((0, gU.l)(xU, LU, CU))
      }
    }
  },
  40203: (UU, uU, FU) => {
    function tU(UU, uU) {
      return null === UU || null === uU ? UU === uU : UU[0] === uU[0] && UU[1] === uU[1] && UU[2] === uU[2]
    }

    function aU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    FU.d(uU, {
      b: () => aU,
      f: () => tU
    })
  },
  41515: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => tU,
      g: () => gU
    });
    const tU = ["Chest", "Loot Chest", "Moonstone Chest"],
      aU = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function gU(UU) {
      return aU.find((uU => uU.exactMatch ? UU === uU.name : UU.includes(uU.name)))
    }
  },
  40242: (UU, uU, FU) => {
    function tU(UU) {
      return UU.includes("Leaf Bed")
    }

    function aU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
    }

    function gU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return tU(UU) || aU(UU) || gU(UU)
    }
    FU.d(uU, {
      e: () => pU,
      i: () => tU,
      k: () => gU,
      l: () => aU
    })
  },
  40237: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => dU
    });
    var tU = FU(40242),
      aU = FU(11314);
    const gU = [],
      pU = [],
      nU = [],
      NU = [];
    for (const AU of Object.keys(aU.o))(0, tU.i)(AU) ? gU.push(AU) : (0, tU.l)(AU) && pU.push(AU), (0, tU.k)(AU) && nU.push(AU), (AU.includes(" Bed Head") || AU.includes(" Strongbed Head")) && NU.push(AU);
    const dU = {
      leafBeds: gU,
      woolBeds: pU,
      strongBeds: nU,
      beds: [...gU, ...pU, ...nU],
      bedHeads: NU,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41900: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);