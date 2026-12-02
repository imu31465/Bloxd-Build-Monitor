export const id = 28;
export const ids = [28];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  39795: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => aU,
      g: () => sU,
      i: () => rU,
      j: () => pU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(68),
      VU = yU(76),
      kU = yU(1697),
      MU = yU(1799),
      ZU = yU(1695),
      nU = yU(1532),
      TU = yU(1440),
      hU = yU(39804),
      PU = yU(1548);

    function pU(UU) {
      const [oU, yU] = (0, DU.useState)((() => (0, hU.l)(UU)));
      return (0, DU.useEffect)((() => (yU((0, hU.l)(UU)), (0, hU.F)((() => {
        yU((0, hU.l)(UU))
      })))), [UU]), oU
    }

    function mU(UU, oU) {
      "function" === typeof UU ? UU(oU) : UU && (UU.current = oU)
    }

    function CU(UU) {
      let {
        tutorial: oU,
        step: yU,
        enabled: qU = !0
      } = UU;
      const RU = pU(oU);
      return qU && RU === yU
    }

    function wU(UU, oU) {
      const yU = (0, hU.m)(UU),
        qU = yU.indexOf(oU);
      return !yU.slice(qU + 1).some((oU => (0, hU.t)(UU, oU)))
    }

    function KU(UU, oU, yU, qU) {
      let {
        tutorial: RU,
        step: DU,
        waitForClick: VU = !1,
        onPrevious: kU
      } = UU;
      const MU = oU && (0, hU.r)(RU, DU),
        ZU = oU && !wU(RU, DU),
        TU = VU ? qU : yU;
      let PU = null;
      MU ? PU = () => {
        null === kU || void 0 === kU || kU(), (0, hU.n)(RU, DU)
      } : ZU && (PU = () => {
        (0, hU.j)(RU)
      }), (0, nU.u)("popup", null !== TU && void 0 !== TU ? TU : yU, PU, oU && null !== TU, null, MU ? void 0 : "controller:menusSkipTutorial")
    }

    function FU(UU) {
      let {
        tutorial: oU,
        step: yU,
        text: qU,
        waitForClick: RU = !1,
        onPrevious: DU
      } = UU;
      const {
        t: VU
      } = (0, TU.J)(), kU = wU(oU, yU);
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)("div", {
          className: "TutorialStepText",
          children: qU
        }), (0, PU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hU.r)(oU, yU) && (0, PU.jsx)(MU.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === DU || void 0 === DU || DU(), (0, hU.n)(oU, yU)
            },
            children: VU("tutorial:back")
          }), !RU && (0, PU.jsx)(MU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hU.e)(yU)
            },
            padDefaultFocus: !0,
            children: VU(kU ? "tutorial:done" : "tutorial:next")
          }), !kU && (0, PU.jsx)(MU.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hU.j)(oU)
            },
            children: VU("tutorial:skip")
          })]
        })]
      })
    }
    const eU = 6;

    function lU(UU) {
      let {
        rect: oU,
        margin: yU
      } = UU;
      const qU = Math.max(0, oU.top - yU),
        RU = oU.bottom + yU,
        DU = Math.max(0, oU.left - yU),
        VU = oU.right + yU;
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, PU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: qU
          }
        }), (0, PU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: RU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, PU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qU,
            left: 0,
            width: DU,
            height: RU - qU
          }
        }), (0, PU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qU,
            left: VU,
            right: 0,
            height: RU - qU
          }
        })]
      })
    }

    function sU(UU) {
      let {
        target: oU,
        placement: yU,
        boxRef: qU,
        className: MU,
        spotlight: nU = !0,
        spotlightMargin: TU = eU,
        children: hU
      } = UU;
      const {
        getArrowProps: pU,
        getTooltipProps: mU,
        setTooltipRef: CU,
        setTriggerRef: wU,
        update: KU
      } = (0, kU.e)({
        placement: yU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, TU]
      });
      (0, DU.useLayoutEffect)((() => {
        wU(oU)
      }), [oU, wU]);
      const FU = function(UU, oU) {
        const [yU, qU] = (0, DU.useState)(null);
        return (0, DU.useEffect)((() => {
          if (!oU || !UU) return void qU(null);
          let yU = 0,
            RU = null;
          const DU = () => {
            const oU = UU.getBoundingClientRect();
            RU && oU.left === RU.left && oU.top === RU.top && oU.width === RU.width && oU.height === RU.height || (RU = oU, qU(oU)), yU = requestAnimationFrame(DU)
          };
          return DU(), () => {
            cancelAnimationFrame(yU)
          }
        }), [UU, oU]), yU
      }(oU, nU);
      (0, DU.useEffect)((() => {
        null === KU || void 0 === KU || KU()
      }), [FU, KU]), (0, DU.useEffect)((() => {
        if (nU || !oU || !KU) return;
        const UU = new ResizeObserver((() => {
          KU()
        }));
        return UU.observe(oU), oU.parentElement && UU.observe(oU.parentElement), () => {
          UU.disconnect()
        }
      }), [oU, nU, KU]), (0, DU.useEffect)((() => {
        nU && (null === oU || void 0 === oU || oU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [oU, nU]);
      const sU = (0, DU.useCallback)((UU => {
        CU(UU), qU && (qU.current = UU)
      }), [CU, qU]);
      return (0, VU.createPortal)((0, PU.jsxs)(PU.Fragment, {
        children: [FU && (0, PU.jsx)(lU, {
          rect: FU,
          margin: TU
        }), (0, PU.jsxs)("div", {
          ref: sU,
          ...mU({
            className: RU()("tooltip-container SmallTextLight TutorialStep", MU)
          }),
          children: [hU, (0, PU.jsx)("div", {
            ...pU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, ZU.o)())
    }
    const rU = (0, DU.forwardRef)((function(UU, oU) {
      let {
        placement: yU = "right",
        children: qU,
        ...RU
      } = UU;
      const VU = CU(RU),
        kU = (0, DU.useRef)(null),
        MU = (0, DU.useRef)(null);
      KU(RU, VU, kU, MU);
      const [ZU, nU] = (0, DU.useState)(null), TU = qU.ref, hU = (0, DU.useCallback)((UU => {
        MU.current = UU, nU(UU), mU(oU, UU), mU(TU, UU)
      }), [oU, TU]);
      return (0, PU.jsxs)(PU.Fragment, {
        children: [(0, DU.cloneElement)(qU, {
          ref: hU
        }), VU && (0, PU.jsx)(sU, {
          target: ZU,
          placement: yU,
          boxRef: kU,
          children: (0, PU.jsx)(FU, {
            ...RU
          })
        })]
      })
    }));

    function aU(UU) {
      const oU = CU(UU),
        yU = (0, DU.useRef)(null);
      return KU(UU, oU, yU, null), oU ? (0, VU.createPortal)((0, PU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, PU.jsx)("div", {
          ref: yU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, PU.jsx)(FU, {
            ...UU
          })
        })
      }), (0, ZU.o)()) : null
    }
  },
  36608: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      e: () => MU,
      h: () => ZU,
      l: () => nU,
      n: () => pU
    });
    var qU = yU(68),
      RU = yU(4929),
      DU = yU(3884),
      VU = yU(28);
    const kU = 8,
      MU = "InGameHeaderContainer",
      ZU = "TopRightElements";

    function nU(UU) {
      const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const oU = document.querySelector(`.${MU}`),
          yU = document.querySelector(`.${ZU}`),
          qU = () => {
            const qU = UU.getBoundingClientRect(),
              RU = oU ? oU.getBoundingClientRect().right : 0,
              VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
              MU = qU.left < RU + kU,
              ZU = qU.right > VU - kU;
            DU(MU || ZU)
          };
        qU();
        const RU = new ResizeObserver(qU);
        return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
          RU.disconnect()
        }
      }), [UU, oU]), yU
    }
    const TU = `.InGameUi .${MU}`,
      hU = [TU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PU = 1e3;

    function pU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [RU, MU] = (0, qU.useState)(null);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const qU = new ResizeObserver((() => {
          ZU()
        }));
        qU.observe(UU), oU && oU !== UU && qU.observe(oU);
        let RU = [];

        function ZU() {
          var DU, VU, ZU;
          const nU = UU.getBoundingClientRect(),
            PU = function() {
              const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const oU of UU) RU.includes(oU) || qU.observe(oU);
              for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
              return RU = UU, UU
            }(),
            pU = PU.filter((UU => {
              const oU = UU.getBoundingClientRect();
              return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
            }));
          if (0 === pU.length && !yU) return void MU(null);
          const mU = PU.find((UU => UU.matches(TU))),
            CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
            wU = null !== (VU = null === oU || void 0 === oU || null === (ZU = oU.offsetParent) || void 0 === ZU ? void 0 : ZU.getBoundingClientRect().top) && void 0 !== VU ? VU : 0;
          MU(Math.ceil(CU + kU / 2) - Math.round(wU))
        }
        const nU = setInterval(ZU, PU);
        ZU(), window.addEventListener("resize", ZU);
        const pU = (0, VU.o)(DU.h, ZU);
        return () => {
          qU.disconnect(), clearInterval(nU), window.removeEventListener("resize", ZU), pU()
        }
      }), [UU, oU, yU]), RU
    }
  },
  10680: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU
    });
    var qU = yU(68);

    function RU(UU, oU) {
      (0, qU.useEffect)((() => {
        var yU;
        null === (yU = UU.current) || void 0 === yU || yU.toggleAttribute("inert", oU)
      }), [UU, oU])
    }
  },
  41002: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => ZU,
      g: () => qU,
      i: () => kU,
      j: () => RU,
      n: () => VU,
      r: () => DU
    });
    const qU = 1.001,
      RU = .501,
      DU = .025,
      VU = .75,
      kU = .08,
      MU = 4;

    function ZU() {
      const UU = RU,
        oU = DU,
        yU = UU - oU / 2,
        qU = (2 * UU - 2 * oU) / (2 * MU - 1),
        VU = [];
      for (const RU of [-yU, yU])
        for (const DU of [-yU, yU])
          for (let yU = 0; yU < MU; yU++) {
            const kU = -UU + oU + qU * (2 * yU + .5);
            VU.push([qU, oU, oU, kU, RU, DU]), VU.push([oU, qU, oU, RU, kU, DU]), VU.push([oU, oU, qU, RU, DU, kU])
          }
      for (const RU of [-yU, yU])
        for (const UU of [-yU, yU])
          for (const qU of [-yU, yU]) VU.push([oU, oU, oU, RU, UU, qU]);
      return VU
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  41451: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      e: () => kU,
      f: () => MU,
      i: () => nU,
      j: () => TU,
      n: () => ZU
    });
    const qU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      RU = [0, 1, 2, 0, 2, 3],
      DU = [4, 5];

    function VU(UU, oU, yU, qU, RU) {
      for (let VU = 0; VU < 6; VU++) DU.includes(VU) === RU && hU(UU, oU, yU, qU, VU)
    }

    function kU(UU, oU, yU, qU) {
      for (let RU = 0; RU < 6; RU++) hU(UU, oU, yU, qU, RU)
    }

    function MU(UU, oU, yU, DU, VU) {
      for (let kU = 0; kU < 6; kU++)
        for (const MU of [0, 1]) {
          const [ZU, nU, TU] = [MU + 2, MU + 1, (MU + 3) % 4], hU = UU.length / 3;
          for (const [oU, RU] of [
              [MU, nU],
              [ZU, nU],
              [ZU, TU],
              [MU, TU]
            ])
            for (let MU = 0; MU < 3; MU++) {
              const ZU = qU[3 * (4 * kU + oU) + MU],
                nU = qU[3 * (4 * kU + RU) + MU];
              UU.push((ZU + (nU - ZU) * VU) * DU / 2 + yU[MU])
            }
          for (const UU of RU) oU.push(hU + UU)
        }
    }

    function ZU(UU, oU, yU) {
      const qU = [oU[0] - UU[0], oU[1] - UU[1], oU[2] - UU[2]],
        RU = [(UU[0] + oU[0]) / 2, (UU[1] + oU[1]) / 2, (UU[2] + oU[2]) / 2],
        DU = [];
      for (let VU = 0; VU < 3; VU++) {
        const kU = (VU + 1) % 3,
          MU = (VU + 2) % 3;
        for (const ZU of [UU[kU], oU[kU]])
          for (const nU of [UU[MU], oU[MU]]) {
            const UU = [0, 0, 0],
              oU = [yU, yU, yU];
            UU[VU] = RU[VU], oU[VU] = qU[VU] + yU, UU[kU] = ZU, UU[MU] = nU, DU.push([UU, oU])
          }
      }
      return DU
    }

    function nU(UU, oU, yU) {
      const qU = oU[0][0],
        RU = [],
        DU = [];
      for (const [VU, MU] of oU) kU(RU, DU, [VU[0] - qU[0], VU[1] - qU[1], VU[2] - qU[2]], MU);
      return UU.createGameMesh({
        positions: RU,
        indices: DU
      }, yU, qU)
    }

    function TU(UU, oU, yU, qU) {
      const RU = [],
        DU = [];
      for (const [VU, MU, ZU, nU, TU, hU] of oU) kU(RU, DU, [nU + .5, TU + .5, hU + .5], [VU, MU, ZU]);
      return UU.createGameMesh({
        positions: RU,
        indices: DU
      }, yU, qU)
    }

    function hU(UU, oU, yU, DU, VU) {
      let [kU, MU, ZU] = yU, [nU, TU, hU] = DU;
      const PU = UU.length / 3;
      for (let RU = 4 * VU; RU < 4 * VU + 4; RU++) UU.push(qU[3 * RU] * nU / 2 + kU, qU[3 * RU + 1] * TU / 2 + MU, qU[3 * RU + 2] * hU / 2 + ZU);
      for (const qU of RU) oU.push(PU + qU)
    }
  },
  42617: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU,
      c: () => MU,
      g: () => VU,
      h: () => ZU,
      k: () => nU
    });
    var qU = yU(42621),
      RU = yU(41451);
    const DU = .35,
      VU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      kU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      MU = [.95, .2, .15];
    class ZU {
      constructor() {
        this.groups = []
      }
      add(UU, oU, yU, RU, DU) {
        let VU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qU.d;
        for (const qU of this.groups)
          if (hU(qU, RU, DU)) return qU.cells.push(UU, oU, yU), void qU.boxes.push(VU);
        this.groups.push({
          rgb: RU,
          look: DU,
          cells: [UU, oU, yU],
          boxes: [VU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class nU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const oU = [];
        for (const yU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: oU
            } = UU;
            return hU(oU, yU.rgb, yU.look) && PU(oU, yU)
          })); - 1 === UU ? oU.push(this.build(yU)) : (oU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = oU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const oU of UU) this.api.disposeGameMesh(oU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: oU,
          look: yU,
          boxes: qU
        } = UU, VU = [oU[0] + (1 - oU[0]) * DU, oU[1] + (1 - oU[1]) * DU, oU[2] + (1 - oU[2]) * DU], kU = [this.buildMesh(UU.cells, oU, yU.alpha, ((UU, oU, RU, DU) => {
          TU(UU, oU, RU, qU[DU], yU.size, !1)
        })), this.buildMesh(UU.cells, VU, yU.alpha, ((UU, oU, RU, DU) => {
          TU(UU, oU, RU, qU[DU], yU.size, !0)
        }))];
        return yU.crossed && kU.push(this.buildMesh(UU.cells, oU, .9, ((UU, oU, qU) => {
          (0, RU.f)(UU, oU, qU, yU.size + .01, .12)
        }))), {
          group: UU,
          meshes: kU
        }
      }
      buildMesh(UU, oU, yU, qU) {
        const RU = [UU[0], UU[1], UU[2]],
          DU = [],
          VU = [];
        for (let kU = 0; kU < UU.length; kU += 3) qU(DU, VU, [UU[kU] - RU[0] + .5, UU[kU + 1] - RU[1] + .5, UU[kU + 2] - RU[2] + .5], kU / 3);
        return this.api.createGameMesh({
          positions: DU,
          indices: VU
        }, {
          rgb: [oU[0], oU[1], oU[2]],
          alpha: yU
        }, RU)
      }
    }

    function TU(UU, oU, yU, qU, DU, VU) {
      for (let kU = 0; kU < qU.length; kU += 6) {
        const MU = [0, 0, 0],
          ZU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) MU[UU] = yU[UU] + ((qU[kU + UU] + qU[kU + UU + 3]) / 2 - .5) * DU, ZU[UU] = (qU[kU + UU + 3] - qU[kU + UU]) * DU;
        (0, RU.d)(UU, oU, MU, ZU, VU)
      }
    }

    function hU(UU, oU, yU) {
      return UU.rgb[0] === oU[0] && UU.rgb[1] === oU[1] && UU.rgb[2] === oU[2] && UU.look === yU
    }

    function PU(UU, oU) {
      if (UU.cells.length !== oU.cells.length) return !1;
      for (let yU = 0; yU < UU.cells.length; yU++)
        if (UU.cells[yU] !== oU.cells[yU]) return !1;
      return UU.boxes.every(((UU, yU) => UU === oU.boxes[yU]))
    }
  },
  42626: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => Cq
    });
    const qU = [0, 90, 180, 270],
      RU = "plotsBlueprintRequest";
    var DU = yU(68),
      VU = yU(3796),
      kU = yU(21),
      MU = yU(1793),
      ZU = yU(2399),
      nU = yU(1440),
      TU = yU(1350),
      hU = yU.n(TU),
      PU = yU(1980),
      pU = yU(42628),
      mU = yU(39550),
      CU = yU(1721),
      wU = yU(2325),
      KU = yU(2390),
      FU = yU(5265),
      eU = yU(2105);

    function lU() {}
    const sU = (0, DU.createContext)({
      hint: null,
      journalRef: lU,
      placementCardRef: lU,
      buildRef: lU
    });
    var rU = yU(28);
    const aU = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      OU = {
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
      JU = ["small", "medium", "large"].flatMap((UU => aU.flat().filter((oU => OU[oU].tier === UU))));

    function GU(UU) {
      return OU[UU]
    }
    const YU = new Map(aU.flatMap((UU => UU.slice(1).map(((oU, yU) => [oU, UU[yU]])))));

    function QU(UU) {
      var oU;
      return null !== (oU = YU.get(UU)) && void 0 !== oU ? oU : null
    }
    const AU = {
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

    function HU(UU, oU) {
      const yU = new Set(UU),
        qU = function(UU) {
          const oU = new Set(UU);
          return new Set(JU.filter((UU => {
            const yU = QU(UU);
            return null === yU || oU.has(yU)
          })))
        }(yU);
      return JU.map((UU => {
        const RU = UU === oU;
        if (yU.has(UU)) return {
          id: UU,
          active: RU,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const DU = AU[UU],
          VU = void 0 === DU || DU.firstBuild && yU.size > 0 ? null : DU.key;
        return qU.has(UU) ? {
          id: UU,
          active: RU,
          note: VU,
          state: "open",
          unlockedBy: null
        } : {
          id: UU,
          active: RU,
          note: VU,
          state: "locked",
          unlockedBy: QU(UU)
        }
      }))
    }
    const bU = "plotsJournalChanged";
    class xU {
      constructor(UU, oU) {
        this.api = UU, this.placement = oU, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.CT(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = UU => {
          this.placement.start(UU), (0, VU.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(RU, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      HT(UU) {
        let [, oU, yU] = UU;
        this.pages = HU(oU, yU), rU.m.MT(bU, this.pages, !0)
      }
      openFromServer(UU) {
        let [, oU] = UU;
        this.openRequested = oU, this.NT()
      }
      NT() {
        const UU = this.openRequested;
        null === UU || kU.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, PU.j)() || (0, eU.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = UU, (0, VU.E)()))
      }
      CT(UU) {
        this.reported.has(UU) || (this.reported.add(UU), this.api.sendMessageToServer(RU, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: UU
        }))
      }
    }
    var NU = yU(1548);
    const zU = "KeyJ";

    function vU(UU) {
      let {
        journal: oU
      } = UU;
      const yU = (0, MU.l)(bU, oU.getPages()),
        {
          isTouchScreen: qU
        } = (0, kU.q)(["isTouchScreen"]),
        {
          t: RU
        } = (0, nU.J)(),
        ZU = (0, DU.useContext)(sU),
        TU = null !== yU;
      return (0, DU.useEffect)((() => TU ? (0, pU.b)(zU) : void 0), [TU]), (0, FU.c)((UU => TU && UU.code === zU && !UU.repeat && !(0, eU.isTypingInInput)()), (UU => {
        (0, PU.M)(UU, !0, VU.E)
      })), null === yU ? null : (0, NU.jsx)(mU.d, {
        placement: "topRight",
        children: (0, NU.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, NU.jsxs)("button", {
            ref: ZU.journalRef,
            type: "button",
            className: hU()("PlotsJournalButton SmallTextBold", {
              Touch: qU
            }),
            onClick: VU.E,
            children: [(0, NU.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, NU.jsx)(wU.d, {
                itemName: "Book",
                amount: 0
              })
            }), RU("plotsGame:journalButton"), !qU && (0, NU.jsx)(KU.d, {
              className: "PlotsJournalButtonKey",
              keyCode: zU
            }), "openJournal" === ZU.hint && (0, NU.jsx)(CU.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var tU = yU(11120);
    const gU = [0, 90, 180, 270],
      LU = /^(meta\|rot\d)\|([lrud]+)$/,
      IU = "nesw",
      BU = /^meta\|([nesw]*)\|?(Stacked)?$/,
      jU = function(UU) {
        const oU = new WeakMap;
        return (yU, qU) => {
          let RU = oU.get(yU);
          return void 0 === RU && (RU = UU(yU, qU), oU.set(yU, RU)), RU
        }
      }((UU => new SU(UU)));
    class SU {
      constructor(UU) {
        this.blockMetadata = UU, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const oU = new Set(Object.keys(UU).map((oU => UU[oU].id)));
        oU.add(0), this.maxBlockId = Math.max(...oU)
      }
      static
      for (UU) {
        return jU(UU)
      }
      getBlockIdMapping(UU, oU) {
        const yU = this.getBlockIdMappingKey(UU, oU);
        let qU = this.blockIdMappings.get(yU);
        return void 0 === qU && gU.includes(UU) && (qU = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, UU, oU), this.blockIdMappings.set(yU, qU)), qU
      }
      turnBlockId(UU, oU, yU) {
        return this.mapBlockId(this.blockMetadata[UU], oU, this.getRotationMapping(oU, yU), yU)
      }
      getBlockIdMappingKey(UU, oU) {
        return `r${UU}|m${Number(oU)}`
      }
      createBlockIdMapping(UU, oU, yU, qU) {
        const RU = new Uint16Array(oU + 1),
          DU = this.getRotationMapping(yU, qU);
        for (const VU in UU) {
          const oU = UU[VU];
          RU[oU.id] = this.mapBlockId(oU, yU, DU, qU)
        }
        return RU
      }
      getRotationMapping(UU, oU) {
        const yU = Math.round(UU / 90),
          qU = new Uint8Array(4);
        for (let RU = 0; RU < 4; RU++) qU[RU] = (4 + RU - yU) % 4;
        if (oU) {
          let UU = qU[0];
          qU[0] = qU[1], qU[1] = UU, UU = qU[2], qU[2] = qU[3], qU[3] = UU
        }
        return qU
      }
      mapBlockId(UU, oU, yU, qU) {
        var RU;
        const {
          blockMetadata: DU
        } = this, VU = Math.round(oU / 90), {
          id: kU,
          meta: MU
        } = UU, {
          rot: ZU,
          rootName: nU,
          metaStr: TU
        } = MU;
        let hU;
        const [, PU, pU] = null !== (RU = BU.exec(TU)) && void 0 !== RU ? RU : [];
        if (void 0 !== PU) {
          var mU, CU;
          hU = null !== (mU = null === (CU = DU[`${nU}|meta|${[IU.split("").filter(((UU,oU)=>PU.split("").some((UU=>{const yU=IU.indexOf(UU);return((qU?3-yU:yU)+VU)%4===oU})))).join(""),pU].filter(Boolean).join("|")}`]) || void 0 === CU ? void 0 : CU.id) && void 0 !== mU ? mU : kU
        } else if (null === ZU) hU = kU;
        else {
          var wU, KU;
          const UU = yU[ZU - 1] + 1;
          let oU = TU.replace(`rot${ZU}`, `rot${UU}`);
          qU && MU.stairsCorner && (oU = oU.replace(/(Left|Right)$/, (UU => "Left" === UU ? "Right" : "Left"))), qU && "Chest" === nU && (oU = oU.replace(/\|(left|right)$/, ((UU, oU) => "left" === oU ? "|right" : "|left")));
          const RU = LU.exec(oU);
          if (qU && null !== RU) {
            const UU = "lrud".split("").filter((UU => RU[2].includes("l" === UU ? "r" : "r" === UU ? "l" : UU)));
            oU = `${RU[1]}|${UU.join("")}`
          }
          const VU = `${nU}|${oU}`;
          if (hU = null !== (wU = null === (KU = DU[VU]) || void 0 === KU ? void 0 : KU.id) && void 0 !== wU ? wU : null, null === hU) {
            const UU = DU[nU];
            hU = UU.rootMetaDesc === VU ? UU.id : kU
          }
        }
        return hU
      }
    }

    function dU(UU, oU, yU) {
      let {
        xRotationMappedOrigin: qU,
        shouldSwapXZ: RU
      } = yU;
      const DU = RU ? oU : UU;
      return null === qU ? DU : qU - DU
    }

    function uU(UU, oU, yU) {
      let {
        zRotationMappedOrigin: qU,
        shouldSwapXZ: RU
      } = yU;
      const DU = RU ? UU : oU;
      return null === qU ? DU : qU - DU
    }
    const XU = {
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
      EU = new Map;

    function WU(UU, oU) {
      const yU = `${UU}|${oU}`;
      let qU = EU.get(yU);
      if (void 0 === qU) {
        const {
          size: RU,
          palette: DU,
          layers: VU
        } = XU[UU], kU = 90 === oU || 270 === oU, [MU, ZU] = kU ? [RU[2], RU[0]] : [RU[0], RU[2]], nU = function(UU, oU, yU) {
          let qU = null,
            RU = null,
            DU = !1;
          switch (UU) {
            case 0:
              break;
            case 90:
              qU = oU - 1, DU = !0;
              break;
            case 180:
              qU = oU - 1, RU = yU - 1;
              break;
            case 270:
              RU = yU - 1, DU = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${UU}`)
          }
          return {
            xRotationMappedOrigin: qU,
            zRotationMappedOrigin: RU,
            shouldSwapXZ: DU
          }
        }(oU, MU, ZU), TU = SU.for(tU.i), hU = DU.map((UU => (0, tU.g)(TU.turnBlockId((0, tU.j)(UU), oU, !1)))), PU = [];
        VU.forEach(((UU, oU) => {
          UU.split(" ").forEach(((UU, yU) => {
            for (let qU = 0; qU < UU.length; qU++)
              if ("." !== UU[qU]) {
                const RU = [dU(qU, yU, nU), oU, uU(qU, yU, nU)];
                PU.push({
                  offset: RU,
                  block: hU[UU.charCodeAt(qU) - "a".charCodeAt(0)]
                })
              }
          }))
        })), qU = {
          size: [MU, RU[1], ZU],
          cells: PU
        }, EU.set(yU, qU)
      }
      return qU
    }
    const cU = "plotsBuildProgressChanged",
      iU = new Map;

    function fU(UU, oU, yU) {
      let qU = 0,
        RU = 0;
      return function(UU) {
        let oU = iU.get(UU);
        if (void 0 === oU) {
          const qU = [];
          for (const {
              offset: oU
            }
            of WU(UU, 0).cells) {
            var yU;
            qU[oU[1]] = (null !== (yU = qU[oU[1]]) && void 0 !== yU ? yU : 0) + 1
          }
          oU = qU, iU.set(UU, oU)
        }
        return oU
      }(UU).forEach(((UU, yU) => {
        qU += UU, yU > oU && (RU += UU)
      })), {
        id: UU,
        filled: qU - RU - yU,
        total: qU
      }
    }
    class Uo {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(UU) {
        this.shown = UU, this.topOpen = 0, null === UU && this.MT(null)
      }
      update(UU, oU, yU) {
        const qU = this.shown;
        null !== qU && (UU >= oU && (this.topOpen = yU), this.MT(fU(qU.id, oU - qU.y, UU >= oU ? yU : this.topOpen + yU)))
      }
      MT(UU) {
        const oU = this.progress;
        (null === UU || void 0 === UU ? void 0 : UU.id) === (null === oU || void 0 === oU ? void 0 : oU.id) && (null === UU || void 0 === UU ? void 0 : UU.filled) === (null === oU || void 0 === oU ? void 0 : oU.filled) && (null === UU || void 0 === UU ? void 0 : UU.total) === (null === oU || void 0 === oU ? void 0 : oU.total) || (this.progress = UU, rU.m.MT(cU, UU, !0))
      }
    }
    const oo = "plotsPlotChanged",
      yo = "plotsGuideChanged",
      qo = "plotsGuideDone";
    class Ro {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(UU) {
        this.plot = UU, rU.m.MT(oo, UU, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(UU) {
        this.guide = UU, rU.m.MT(yo, UU, !0)
      }
      receiveGuideDone() {
        rU.m.MT(qo, void 0, !0)
      }
    }
    var Do = yU(1532),
      Vo = yU(41497),
      ko = yU(39795),
      Mo = yU(1831);

    function Zo(UU) {
      let {
        onSkip: oU,
        className: yU
      } = UU;
      const {
        t: qU
      } = (0, nU.J)();
      return (0, NU.jsx)("button", {
        type: "button",
        className: hU()("PlotsGuideSkipButton", yU),
        ...(0, Mo.e)(oU, "pointerup"),
        children: qU("tutorial:skip")
      })
    }

    function no(UU) {
      let {
        target: oU,
        placement: yU,
        spotlight: qU = null,
        children: RU
      } = UU;
      const {
        t: VU
      } = (0, nU.J)(), kU = (0, DU.useRef)(oU);
      return kU.current = oU, (0, Do.u)("popup", kU, null === qU ? null : qU.onSkip, null !== qU, null, "controller:menusSkipTutorial"), (0, NU.jsxs)(ko.g, {
        target: oU,
        placement: yU,
        className: hU()("PlotsGuideBubble", {
          Passive: null === qU
        }),
        spotlight: null !== qU,
        spotlightMargin: 30,
        children: [(0, NU.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, NU.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Vo,
            alt: "",
            draggable: !1
          }), (0, NU.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: VU("plotsGame:maverickName")
          }), null !== qU && (0, NU.jsx)(Zo, {
            onSkip: qU.onSkip
          })]
        }), (0, NU.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: RU
        })]
      })
    }

    function To(UU) {
      let {
        className: oU,
        icon: yU,
        title: qU,
        children: RU
      } = UU;
      return (0, NU.jsxs)("div", {
        className: hU()("PlotsCard", oU),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, NU.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, NU.jsx)(CU.c, {
            name: yU
          })
        }), (0, NU.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, NU.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: qU
          }), RU]
        })]
      })
    }

    function ho(UU) {
      let {
        progress: oU,
        goal: yU
      } = UU;
      const qU = Math.min(oU, yU);
      return (0, NU.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, NU.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": yU,
          "aria-valuenow": qU,
          children: (0, NU.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${qU/yU})`
            }
          })
        }), (0, NU.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [qU, "/", yU]
        })]
      })
    }

    function Po(UU) {
      let {
        progress: oU,
        guide: yU
      } = UU;
      const {
        t: qU
      } = (0, nU.J)(), {
        isTouchScreen: RU
      } = (0, kU.q)(["isTouchScreen"]), DU = oU.filled < 5;
      return (0, NU.jsxs)(NU.Fragment, {
        children: [(DU || oU.total - oU.filled <= 5) && (0, NU.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, NU.jsx)("div", {
            ref: yU.bindHand,
            className: "PlotsGuideHand",
            children: (0, NU.jsx)(CU.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, NU.jsx)(mU.d, {
          placement: "bottom",
          children: (0, NU.jsxs)(To, {
            icon: "hammer",
            title: qU(GU(oU.id).displayName.translationKey),
            children: [DU && (0, NU.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: RU ? qU("plotsGame:guideBuildTouch") : po(qU)
            }), (0, NU.jsx)(ho, {
              progress: oU.filled,
              goal: oU.total
            })]
          })
        })]
      })
    }

    function po(UU) {
      const oU = ZU.s["alt-fire"][0];
      return "Mouse3" === oU ? UU("plotsGame:guideBuildRightClick") : UU("plotsGame:guideBuildKeys", {
        key: (0, ZU.l)(oU)
      })
    }

    function mo() {
      return (0, NU.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, NU.jsx)(CU.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Co = yU(1560),
      wo = yU(4084),
      Ko = yU(41408),
      Fo = yU(41351),
      eo = yU(41115),
      so = yU(39831),
      ro = yU(11150),
      ao = yU(11164),
      Oo = yU(411),
      Jo = yU(40721);
    const Go = new Map([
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
      Yo = [...so.c.blockRemoveActionRoots, ...eo.e, ...ro.i, "Board", "Code Block", "Custom Lobby Block"],
      Qo = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Ao = null;

    function Ho() {
      return Ao ??= function() {
        const UU = bo(),
          oU = Math.max(...UU.map((UU => tU.i[UU].id))) + 1,
          yU = new Int32Array(oU),
          qU = new Int32Array(oU),
          RU = new Uint8Array(oU).fill(1),
          DU = new Uint8Array(oU),
          VU = new Uint8Array(oU),
          kU = new Array(oU).fill("Air"),
          MU = new Map,
          ZU = UU => {
            let oU = MU.get(UU);
            return void 0 === oU && (oU = MU.size + 1, MU.set(UU, oU)), oU
          },
          nU = new Set(Yo);
        for (const hU of UU) {
          var TU;
          const {
            id: UU,
            meta: oU,
            altActionable: MU,
            canBePlacedOver: PU
          } = tU.i[hU];
          yU[UU] = ZU(xo(hU));
          const pU = oU.stairsCorner;
          if (null === pU) qU[UU] = yU[UU];
          else {
            const yU = pU.endsWith("Right");
            qU[UU] = ZU(`${oU.rootName}|rot${yU?oU.rot%4+1:oU.rot}|${oU.halfblockPlacement}|${pU.replace("Right","Left")}`)
          }
          RU[UU] = PU ? 1 : 0, DU[UU] = MU || null !== oU.open || hU in Jo.c || nU.has(oU.rootName) || void 0 !== (0, eo.g)(oU.rootName) ? 1 : 0;
          const {
            rootName: mU
          } = oU;
          VU[UU] = null !== oU.open || eo.e.includes(mU) || mU.includes("Bookshelf") || mU.includes("Mailbox") ? 1 : 0, kU[UU] = null !== (TU = (0, Fo.e)(UU)) && void 0 !== TU ? TU : mU
        }
        return {
          kinds: yU,
          shapes: qU,
          empty: RU,
          inUse: DU,
          ownAltActionMessage: VU,
          placingItems: kU
        }
      }(), Ao
    }

    function bo() {
      return Object.keys(tU.i).filter((UU => tU.i[UU].name === UU))
    }

    function xo(UU) {
      var oU;
      const yU = tU.i[UU],
        {
          rootName: qU,
          rot: RU
        } = yU.meta,
        [, ...DU] = (null !== (oU = yU.rootMetaDesc) && void 0 !== oU ? oU : UU).split("|"),
        VU = DU.filter((UU => !("meta" === UU || Qo.test(UU) || (0, ao.D)(yU) && /^[nesw]+$/.test(UU) || ro.i.includes(qU) && /^[lrud]+$/.test(UU) || Oo.K.includes(qU) && /^(left|right)$/.test(UU))));
      return [qU, ...VU].map((UU => "fenceGate" === yU.model && UU === `rot${RU}` ? "rot" + ((RU - 1) % 2 + 1) : UU)).join("|")
    }

    function No(UU, oU) {
      const {
        kinds: yU,
        shapes: qU
      } = Ho();
      return yU[UU] === yU[oU] || qU[UU] === qU[oU]
    }

    function zo(UU) {
      return 1 === Ho().empty[UU]
    }

    function vo(UU) {
      return Ho().placingItems[UU]
    }

    function to(UU) {
      return Go.get(tU.i[UU].meta.rootName)
    }
    var go = yU(42621),
      Lo = yU(224);
    class Io {
      constructor(UU) {
        this.api = UU, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(UU) {
        const oU = Lo.f.rT;
        this.chunks = [];
        for (let yU = 0; yU < UU.length; yU += 3) {
          const qU = Math.floor(UU[yU] / oU),
            RU = Math.floor(UU[yU + 1] / oU),
            DU = Math.floor(UU[yU + 2] / oU);
          this.watches(qU, RU, DU) || this.chunks.push(qU, RU, DU)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const UU = performance.now();
        if (UU - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = UU;
        let oU = !1;
        for (let yU = 0; yU < this.chunks.length; yU += 3) {
          const UU = this.api.getChunkVersion(this.chunks[yU], this.chunks[yU + 1], this.chunks[yU + 2]);
          this.versions[yU / 3] !== UU && (this.versions[yU / 3] = UU, oU = !0)
        }
        return oU
      }
      watches(UU, oU, yU) {
        for (let qU = 0; qU < this.chunks.length; qU += 3)
          if (this.chunks[qU] === UU && this.chunks[qU + 1] === oU && this.chunks[qU + 2] === yU) return !0;
        return !1
      }
    }
    var Bo = yU(42617);

    function jo(UU, oU, yU, qU, RU) {
      if (!UU.isBlockInLoadedChunk(oU, qU - 6, yU) || !UU.isBlockInLoadedChunk(oU, qU + 6 + RU, yU) || !UU.canModifyBlockAt(oU, qU, yU)) return NaN;
      let DU = qU - 1;
      if (0 !== UU.getBlockId(oU, DU, yU)) {
        for (; DU < qU + 6 && 0 !== UU.getBlockId(oU, DU + 1, yU);) DU++;
        return DU
      }
      for (; DU > qU - 6;)
        if (DU--, 0 !== UU.getBlockId(oU, DU, yU)) return DU;
      return NaN
    }

    function So(UU, oU, yU, qU, RU) {
      let DU = 0;
      for (let VU = qU + 1; VU <= qU + RU; VU++) 0 !== UU.getBlockId(oU, VU, yU) && DU++;
      return DU
    }

    function uo(UU) {
      const oU = new Map;
      for (const VU of UU) {
        var yU;
        if (Number.isNaN(VU)) return null;
        oU.set(VU, (null !== (yU = oU.get(VU)) && void 0 !== yU ? yU : 0) + 1)
      }
      let qU = NaN,
        RU = 0;
      for (const [VU, kU] of oU)(kU > RU || kU === RU && VU < qU) && (qU = VU, RU = kU);
      let DU = 0;
      for (const VU of UU) DU += Math.abs(VU - qU);
      return DU
    }

    function Xo(UU, oU, yU, qU) {
      const {
        eye: RU,
        forward: DU,
        tanHalfFovX: VU,
        tanHalfFovY: kU
      } = UU, [MU, ZU] = function(UU) {
        let [oU, yU, qU] = UU;
        const RU = Math.hypot(oU, qU),
          [DU, VU] = [qU / RU, -oU / RU];
        return [
          [DU, 0, VU],
          [yU * VU, qU * DU - oU * VU, -yU * DU]
        ]
      }(DU), [nU, TU] = [oU * VU, yU * kU], hU = DU[0] + nU * MU[0] + TU * ZU[0], PU = DU[1] + TU * ZU[1], pU = DU[2] + nU * MU[2] + TU * ZU[2], mU = (qU - RU[1]) / PU;
      return mU > 0 && mU < 1 / 0 ? [RU[0] + mU * hU, RU[2] + mU * pU] : null
    }
    const Eo = "plotsBlueprintPlacementChanged",
      Wo = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class co {
      constructor(UU, oU) {
        this.api = UU, this.localPlayerId = oU, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = UU => {
          var oU, yU, qU, DU;
          const VU = null !== (oU = null === (yU = this.placing) || void 0 === yU ? void 0 : yU.rotation) && void 0 !== oU ? oU : 0,
            {
              size: kU
            } = WU(UU, VU),
            MU = this.api.SF(this.localPlayerId),
            [ZU, nU] = null !== (qU = null !== (DU = function(UU, oU, yU, qU) {
              const [RU, DU, VU] = oU, [kU, MU, ZU] = [Math.floor(yU[0]), Math.floor(yU[1]), Math.floor(yU[2])], nU = 6 + Math.max(RU, VU) / 2, [TU, hU] = [Math.ceil(nU + RU / 2), Math.ceil(nU + VU / 2)], [PU, pU] = [kU - TU, ZU - hU], [mU, CU] = [2 * TU + 1, 2 * hU + 1], wU = new Float64Array(mU * CU), KU = new Uint16Array(mU * CU);
              for (let rU = 0; rU < mU; rU++)
                for (let oU = 0; oU < CU; oU++) {
                  const yU = jo(UU, PU + rU, pU + oU, MU, DU);
                  wU[rU * CU + oU] = yU, Number.isNaN(yU) || (KU[rU * CU + oU] = So(UU, PU + rU, pU + oU, yU, DU))
                }
              const FU = Math.hypot(qU[0], qU[2]),
                eU = [];
              let lU = null,
                sU = 1 / 0;
              for (let rU = 0; rU + RU <= mU; rU++)
                for (let UU = 0; UU + VU <= CU; UU++) {
                  const [oU, DU] = [PU + rU, pU + UU], [MU, TU] = [oU + RU / 2 - yU[0], DU + VU / 2 - yU[2]], hU = Math.hypot(MU, TU);
                  if (hU > nU || kU >= oU - 2 && kU < oU + RU + 2 && ZU >= DU - 2 && ZU < DU + VU + 2) continue;
                  eU.length = 0;
                  let mU = 0;
                  for (let yU = 0; yU < RU; yU++)
                    for (let oU = 0; oU < VU; oU++) eU.push(wU[(rU + yU) * CU + UU + oU]), mU += KU[(rU + yU) * CU + UU + oU];
                  const aU = uo(eU);
                  if (null === aU) continue;
                  const OU = hU + 3 * (aU + mU) + (1 - (0 === FU ? 1 : (MU * qU[0] + TU * qU[2]) / (hU * FU))) / 2 * 6;
                  OU < sU && (sU = OU, lU = [oU, DU])
                }
              return lU
            }(this.api, kU, MU, this.camera.forward)) && void 0 !== DU ? DU : this.cornerOnTarget(kU)) && void 0 !== qU ? qU : [Math.floor(MU[0]) + 2, Math.floor(MU[2])];
          this.placing = {
            id: UU,
            rotation: VU,
            corner: [ZU, this.playerLevel(), nU],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(RU, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: UU,
            rotation: oU,
            corner: yU
          } = this.placing, RU = qU[(qU.indexOf(oU) + 1) % qU.length], [DU, , VU] = WU(UU, oU).size, [kU, , MU] = WU(UU, RU).size;
          this.moveTo(yU[0] + Math.floor(DU / 2) - Math.floor(kU / 2), yU[2] + Math.floor(VU / 2) - Math.floor(MU / 2), RU)
        }, this.hoverAt = (UU, oU) => {
          this.placing.hover = [UU, oU], this.moveCentreTo(this.camera, UU, oU)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (UU, oU) => {
          const yU = this.placing,
            {
              eye: qU,
              forward: RU,
              tanHalfFovX: DU,
              tanHalfFovY: VU
            } = this.camera,
            kU = {
              eye: [qU[0], qU[1], qU[2]],
              forward: [RU[0], RU[1], RU[2]],
              tanHalfFovX: DU,
              tanHalfFovY: VU
            },
            MU = yU.corner[1],
            ZU = Xo(kU, UU, oU, MU);
          yU.hover = null, yU.drag = ZU && {
            view: kU,
            ground: ZU,
            corner: [yU.corner[0], yU.corner[2]],
            level: MU
          }
        }, this.dragTo = (UU, oU) => {
          const yU = this.placing.drag,
            qU = yU && Xo(yU.view, UU, oU, yU.level);
          null !== yU && null !== qU && this.moveTo(yU.corner[0] + Math.round(qU[0] - yU.ground[0]), yU.corner[1] + Math.round(qU[1] - yU.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const UU = this.view;
          UU.waiting || (UU.blocked ? this.MT({
            ...UU,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const UU = this.placing,
            {
              id: oU,
              rotation: yU,
              corner: qU
            } = UU;
          this.api.sendMessageToServer(RU, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: oU,
            plotsCornerX: qU[0],
            plotsCornerY: qU[1],
            plotsCornerZ: qU[2],
            plotsRotation: yU
          }), UU.sent = {
            atMs: performance.now(),
            corner: [...qU],
            rotation: yU,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(RU, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Io(UU), this.meshes = new Bo.k(UU)
      }
      getView() {
        return this.view
      }
      NT() {
        const UU = this.placing;
        null !== UU && (null !== UU.sent && !UU.sent.timedOut && performance.now() - UU.sent.atMs > Ko.b ? (UU.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(UU) || this.chunkWatch.changed() || this.view.settled !== io(UU, this.view.blocked)) && this.update())
      }
      afterRender(UU) {
        ! function(UU, oU) {
          for (let yU = 0; yU < 3; yU++) oU.eye[yU] = UU.cameraPosition[yU], oU.forward[yU] = UU.cameraDirection[yU];
          oU.tanHalfFovX = UU.tanHalfFovX, oU.tanHalfFovY = UU.tanHalfFovY
        }(UU, this.camera);
        const oU = this.placing;
        null !== oU && null !== oU.hover && this.moveCentreTo(this.camera, oU.hover[0], oU.hover[1])
      }
      HT(UU) {
        const oU = this.placing;
        if (null === oU || null === oU.sent || "active" !== UU[0]) return;
        const {
          sent: yU
        } = oU, [, qU, RU, DU, VU, kU, MU] = UU;
        RU && qU === oU.id && MU === yU.rotation && DU === yU.corner[0] && VU === yU.corner[1] && kU === yU.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(UU) {
        let [oU, , yU] = UU;
        const qU = this.api.getTargetedBlock();
        if (null === qU) return null;
        const [RU, , DU] = qU.position;
        return [RU - Math.floor(oU / 2), DU - Math.floor(yU / 2)]
      }
      playerLevel() {
        var UU;
        const [oU, yU, qU] = this.api.SF(this.localPlayerId);
        if (null !== (UU = this.api.getLocalPlayerMovement()) && void 0 !== UU && UU.onGround) return Math.ceil(yU - .01);
        const [RU, DU, VU] = [Math.floor(oU), Math.floor(yU), Math.floor(qU)];
        for (let kU = DU; kU >= DU - 2; kU--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(RU, kU, VU))) return kU + 1;
        return DU
      }
      followPlayerLevel(UU) {
        if (fo(UU)) return !1;
        const oU = this.playerLevel();
        return oU !== UU.corner[1] && (UU.corner[1] = oU, !0)
      }
      moveCentreTo(UU, oU, yU) {
        const qU = this.placing,
          RU = Xo(UU, oU, yU, qU.corner[1]);
        if (null !== RU) {
          const [UU, , oU] = WU(qU.id, qU.rotation).size;
          this.moveTo(Math.round(RU[0] - UU / 2), Math.round(RU[1] - oU / 2))
        }
      }
      moveTo(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const qU = this.placing;
        if (fo(qU)) return;
        const [RU, DU, VU] = qU.corner;
        if (this.centreOnPlot(RU, VU) && !this.centreOnPlot(UU, oU, yU))
          if (this.centreOnPlot(UU, VU, yU)) oU = VU;
          else {
            if (!this.centreOnPlot(RU, oU, yU)) return;
            UU = RU
          } UU === RU && oU === VU && yU === qU.rotation || (qU.rotation = yU, qU.corner = [UU, DU, oU], qU.moved = !0, qU.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: qU,
          corner: RU
        } = this.placing, [DU, , VU] = WU(qU, yU).size;
        return this.api.canModifyBlockAt(UU + Math.floor(DU / 2), RU[1], oU + Math.floor(VU / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.MT(null)
      }
      update() {
        const {
          id: UU,
          rotation: oU,
          corner: yU,
          refusals: qU
        } = this.placing, RU = new Bo.h, DU = [];
        let VU = !1,
          kU = 0;
        for (const {
            offset: TU,
            block: hU
          }
          of WU(UU, oU).cells) {
          const [UU, oU, qU] = [yU[0] + TU[0], yU[1] + TU[1], yU[2] + TU[2]];
          DU.push(UU, oU, qU);
          const MU = !this.api.canModifyBlockAt(UU, oU, qU),
            ZU = this.api.getBlockId(UU, oU, qU),
            nU = !zo(ZU) && !No(this.api.blockNameToBlockId(hU), ZU);
          VU ||= MU, kU += nU ? 1 : 0, MU || nU ? RU.add(UU, oU, qU, Bo.c, Bo.b) : RU.add(UU, oU, qU, to(hU), Wo, (0, go.g)(hU))
        }
        this.chunkWatch.watch(DU), this.meshes.show(RU.toArray());
        const MU = this.view,
          ZU = fo(this.placing),
          nU = io(this.placing, VU);
        (null === MU || void 0 === MU ? void 0 : MU.id) === UU && MU.blocked === VU && MU.toClear === kU && MU.waiting === ZU && MU.refusals === qU && MU.settled === nU || this.MT({
          id: UU,
          blocked: VU,
          toClear: kU,
          waiting: ZU,
          refusals: qU,
          settled: nU
        })
      }
      MT(UU) {
        this.view = UU, rU.m.MT(Eo, UU, !0)
      }
    }

    function io(UU, oU) {
      let {
        moved: yU,
        stillSinceMs: qU
      } = UU;
      return !oU && performance.now() - qU >= (yU ? 1500 : 6e3)
    }

    function fo(UU) {
      let {
        sent: oU
      } = UU;
      return null !== oU && !oU.timedOut
    }
    var Uy = yU(5910);
    class oy {
      constructor(UU) {
        this.placement = UU, this.press = null
      }
      down(UU) {
        if (null !== this.press) return !1;
        const {
          id: oU,
          mouse: yU,
          x: qU,
          y: RU,
          atMs: DU
        } = UU;
        return this.press = {
          id: oU,
          mouse: yU,
          x: qU,
          y: RU,
          atMs: DU,
          moved: !1
        }, yU || this.placement.beginDrag(UU.ndcX, UU.ndcY), !0
      }
      move(UU) {
        const oU = this.press;
        null !== oU && oU.id === UU.id && (oU.moved ||= Math.hypot(UU.x - oU.x, UU.y - oU.y) > 8), UU.mouse ? this.placement.hoverAt(UU.ndcX, UU.ndcY) : (null === oU || void 0 === oU ? void 0 : oU.id) === UU.id && this.placement.dragTo(UU.ndcX, UU.ndcY)
      }
      up(UU) {
        const oU = this.press;
        (null === oU || void 0 === oU ? void 0 : oU.id) === UU.id && (this.move(UU), this.end(), !oU.moved && (oU.mouse || UU.atMs - oU.atMs <= 250) && this.placement.tap())
      }
      cancel(UU) {
        var oU;
        (null === (oU = this.press) || void 0 === oU ? void 0 : oU.id) === UU && this.end()
      }
      leave(UU) {
        let {
          id: oU,
          mouse: yU
        } = UU;
        yU && this.placement.endHover(), this.cancel(oU)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const yy = "PlotsPlacementLayer";

    function qy(UU) {
      let {
        placement: oU
      } = UU;
      return null === (0, MU.l)(Eo, oU.getView()) ? null : (0, NU.jsx)(Ry, {
        placement: oU
      })
    }

    function Ry(UU) {
      let {
        placement: oU
      } = UU;
      (0, Uy.e)(!0, !0, yy);
      const yU = (0, DU.useMemo)((() => new oy(oU)), [oU]);
      return (0, NU.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: UU => {
          "mouse" === UU.pointerType && 0 !== UU.button || !yU.down(Dy(UU)) || UU.currentTarget.setPointerCapture(UU.pointerId)
        },
        onPointerMove: UU => {
          yU.move(Dy(UU))
        },
        onPointerUp: UU => {
          yU.up(Dy(UU))
        },
        onPointerCancel: UU => {
          yU.cancel(UU.pointerId)
        },
        onLostPointerCapture: UU => {
          yU.cancel(UU.pointerId)
        },
        onPointerLeave: UU => {
          yU.leave(Dy(UU))
        },
        "aria-hidden": !0
      })
    }

    function Dy(UU) {
      const {
        left: oU,
        top: yU,
        width: qU,
        height: RU
      } = UU.currentTarget.getBoundingClientRect();
      return {
        id: UU.pointerId,
        mouse: "mouse" === UU.pointerType,
        x: UU.clientX,
        y: UU.clientY,
        ndcX: (UU.clientX - oU) / qU * 2 - 1,
        ndcY: 1 - (UU.clientY - yU) / RU * 2,
        atMs: UU.timeStamp
      }
    }

    function Vy() {
      return (0, Co.n)().some((UU => UU !== Co.c && UU !== yy))
    }
    const ky = 2500;

    function My(UU) {
      let {
        hud: oU,
        guide: yU,
        tracker: qU,
        placement: RU,
        children: VU
      } = UU;
      const {
        t: TU
      } = (0, nU.J)(), {
        isTouchScreen: hU
      } = (0, kU.q)(["isTouchScreen"]), PU = (0, MU.l)(yo, oU.getGuide()), pU = (0, MU.l)(oo, oU.getPlot()), mU = (0, MU.l)(cU, qU.get()), CU = function(UU) {
        const {
          openInGameMenuName: oU,
          openEverythingMenuName: yU,
          loadingOverlayVisible: qU
        } = (0, kU.q)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), RU = (0, wo.b)(), [VU, ZU] = (0, DU.useState)(Vy);
        (0, DU.useEffect)((() => {
          const UU = () => {
            ZU(Vy())
          };
          UU();
          const oU = (0, Co.j)(UU),
            yU = (0, Co.h)(UU);
          return () => {
            oU(), yU()
          }
        }), []);
        const nU = (0, MU.l)(Eo, UU.getView()),
          TU = "clientGame" === oU;
        return {
          hudHidden: RU || qU,
          journalOpen: TU,
          covered: VU || null !== yU || null !== oU && !TU,
          placing: null === nU ? null : nU.settled ? "placeBuild" : "placeSpot"
        }
      }(RU), wU = function(UU, oU, yU) {
        return "none" === UU[0] || yU.hudHidden || yU.journalOpen || yU.covered ? null : null !== yU.placing ? yU.placing : null !== oU ? "build" : "choose" === UU[1] ? "openJournal" : null
      }(PU, null === mU ? null : mU.id, CU), KU = function() {
        const [UU, oU] = (0, DU.useState)(null), [yU, qU] = (0, DU.useState)(!1);
        return (0, MU.i)(qo, (() => {
          oU(performance.now())
        })), (0, DU.useEffect)((() => {
          if (null === UU) return;
          const oU = window.setTimeout((() => {
              qU(!0)
            }), ky),
            yU = window.setTimeout((() => {
              qU(!1)
            }), 7500);
          return () => {
            window.clearTimeout(oU), window.clearTimeout(yU)
          }
        }), [UU]), yU
      }() && !CU.hudHidden && !CU.covered && !CU.journalOpen && null === CU.placing, [FU, eU] = (0, DU.useState)(!1);
      (0, DU.useEffect)((() => {
        CU.journalOpen && eU(!0)
      }), [CU.journalOpen]);
      const [lU, rU] = (0, DU.useState)(null), [aU, OU] = (0, DU.useState)(null), [JU, GU] = (0, DU.useState)(null), YU = (0, DU.useMemo)((() => ({
        hint: wU,
        journalRef: rU,
        placementCardRef: OU,
        buildRef: GU
      })), [wU]), QU = "plot" === pU[0] && "own" === pU[5], AU = hU && !FU && QU ? {
        onSkip: yU.skip
      } : null;
      return (0, NU.jsxs)(sU.Provider, {
        value: YU,
        children: [VU, "openJournal" === wU && null !== lU && (0, NU.jsx)(no, {
          target: lU,
          placement: "left",
          spotlight: AU,
          children: hU ? TU("plotsGame:guideOpenJournal") : TU("plotsGame:guideOpenJournalKeys", {
            key: (0, ZU.l)(zU)
          })
        }), "placeSpot" === wU && null !== aU && (0, NU.jsxs)(NU.Fragment, {
          children: [hU && (0, NU.jsx)(mo, {}), (0, NU.jsx)(no, {
            target: aU,
            placement: "top",
            children: TU(hU ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === wU && null !== JU && null !== aU && (0, NU.jsx)(no, {
          target: hU ? JU : aU,
          placement: "top",
          children: TU(hU ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === wU && null !== mU && (0, NU.jsx)(Po, {
          progress: mU,
          guide: yU
        }), KU && null !== lU && (0, NU.jsx)(no, {
          target: lU,
          placement: "left",
          children: TU("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Zy = yU(41426),
      ny = yU(41430);
    class Ty {
      constructor(UU, oU, yU) {
        this.api = UU, this.localPlayerId = oU, this.nextCell = yU, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = UU => {
          this.hand = UU
        }
      }
      afterRender(UU) {
        const oU = this.hand;
        if (null === oU) return;
        const yU = this.nextCell.get();
        if (null === yU) return void(0, Zy.d)(oU, !0);
        const qU = (0, ny.d)(oU, UU, this.api.getPositionView(this.localPlayerId), yU, 1, 40);
        null !== qU && (0, Zy.c)(oU, Math.round(100 * qU.x) / 100, Math.round(100 * qU.y) / 100)
      }
    }
    var hy = yU(1799),
      Py = yU(5897),
      py = yU(926);
    const my = {
        farm_hut: yU.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: yU.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: yU.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: yU.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: yU.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: yU.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: yU.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: yU.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: yU.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: yU.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: yU.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: yU.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Cy = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      wy = ["market_stand", "rusticHome_tent", "farm_hut"].map((UU => ({
        id: UU,
        blocks: WU(UU, 0).cells.length
      }))).sort(((UU, oU) => UU.blocks - oU.blocks)).map(((UU, oU) => ({
        ...UU,
        effortKey: Cy[oU]
      })));

    function Ky(UU) {
      let {
        onBuild: oU
      } = UU;
      const {
        t: yU
      } = (0, nU.J)();
      return (0, NU.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, NU.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, NU.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: yU("plotsGame:guidePickTitle")
          }), (0, NU.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, NU.jsx)("img", {
              src: Vo,
              alt: "",
              draggable: !1
            }), yU("plotsGame:guidePickNote")]
          }), (0, NU.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: wy.map((UU => {
              let {
                id: qU,
                blocks: RU,
                effortKey: DU
              } = UU;
              return (0, NU.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, NU.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    oU(qU)
                  },
                  children: (0, NU.jsx)("img", {
                    src: my[qU],
                    alt: "",
                    draggable: !1
                  })
                }), (0, NU.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, NU.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, NU.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: yU(GU(qU).displayName.translationKey)
                    }), (0, NU.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: yU(DU)
                    }), (0, NU.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: yU("plotsGame:journalBlocks", {
                        blocks: String(RU)
                      })
                    })]
                  }), (0, NU.jsx)(hy.l, {
                    onClick: () => {
                      oU(qU)
                    },
                    children: yU("plotsGame:placementBuild")
                  })]
                })]
              }, qU)
            }))
          })]
        })
      })
    }

    function Fy(UU) {
      let {
        direction: oU,
        disabled: yU,
        onTurn: qU
      } = UU;
      const {
        t: RU
      } = (0, nU.J)();
      return (0, NU.jsx)("div", {
        className: hU()("PlotsJournalArrow", oU),
        children: (0, NU.jsx)(hy.e, {
          disabled: yU,
          ariaLabel: RU("Forward" === oU ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            qU(oU)
          },
          children: (0, NU.jsx)(CU.c, {
            name: "angle-up"
          })
        })
      })
    }
    var ey = yU(10680);
    const ly = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function sy(UU) {
      let {
        page: oU,
        building: yU,
        onBuild: qU,
        onPutAway: RU
      } = UU;
      const {
        t: DU
      } = (0, nU.J)(), {
        displayName: VU,
        tier: kU
      } = GU(oU.id), MU = WU(oU.id, 0).cells.length, ZU = "locked" === oU.state, TU = yU ? hy.e : hy.l;
      return (0, NU.jsxs)("article", {
        className: hU()("PlotsJournalPage", {
          Locked: ZU
        }),
        children: [(0, NU.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: DU(VU.translationKey)
        }), (0, NU.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [DU(ly[kU]), " \xb7 ", DU("plotsGame:journalBlocks", {
            blocks: String(MU)
          })]
        }), (0, NU.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [JU.map((UU => (0, NU.jsx)("img", {
            className: hU()({
              Shown: UU === oU.id
            }),
            src: my[UU],
            alt: "",
            draggable: !1
          }, UU))), "completed" === oU.state && (0, NU.jsx)("span", {
            className: "PlotsJournalStamp",
            children: DU("plotsGame:journalBuilt")
          }), ZU && (0, NU.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, NU.jsx)(CU.c, {
              name: "lock"
            })
          })]
        }), null !== oU.note && (0, NU.jsx)("p", {
          className: "PlotsJournalNote",
          children: DU(oU.note)
        }), (0, NU.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === oU.state && (0, NU.jsx)("p", {
            className: "PlotsJournalHint",
            children: DU("plotsGame:journalLocked", {
              name: DU(GU(oU.unlockedBy).displayName.translationKey)
            })
          }), oU.active && (0, NU.jsxs)(NU.Fragment, {
            children: [(0, NU.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: DU("plotsGame:journalBuilding")
            }), (0, NU.jsx)(hy.g, {
              onClick: RU,
              children: DU("plotsGame:journalPutAway")
            })]
          }), !ZU && !oU.active && (0, NU.jsx)(TU, {
            onClick: () => {
              qU(oU.id)
            },
            children: DU("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ry(UU) {
      let {
        className: oU,
        page: yU,
        hidden: qU,
        building: RU,
        journal: VU
      } = UU;
      const kU = (0, DU.useRef)(null);
      return (0, ey.e)(kU, qU), (0, NU.jsxs)("div", {
        ref: kU,
        className: hU()("PlotsJournalSide", oU),
        children: [void 0 !== yU && (0, NU.jsx)(sy, {
          page: yU,
          building: RU,
          onBuild: VU.build,
          onPutAway: VU.putAway
        }), void 0 === yU && (0, NU.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var ay = yU(2298);

    function Oy(UU) {
      return Math.cos((0, ay.m)(UU))
    }

    function Jy(UU) {
      return (0, ay.D)(Math.acos(Oo.d.clamp(UU, -1, 1)))
    }

    function Gy(UU, oU, yU, qU, RU) {
      const DU = Math.abs(oU - UU),
        VU = (0, ay.D)(RU / (yU * Math.abs(Math.sin((0, ay.m)(UU))))),
        kU = 450 * Math.min(1, DU / qU),
        MU = VU > 0 ? 3 * DU / VU : 1 / 0;
      return Math.round(Math.max(120, Math.min(kU, MU)))
    }
    class Yy {
      constructor() {
        this.samples = []
      }
      add(UU, oU) {
        for (this.samples.push({
            x: UU,
            at: oU
          }); oU - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const UU = this.samples[0],
          oU = this.samples[this.samples.length - 1];
        return oU.at > UU.at ? (oU.x - UU.x) / (oU.at - UU.at) : 0
      }
    }
    var Qy = yU(4935);

    function Ay(UU) {
      return Jy(new DOMMatrixReadOnly(getComputedStyle(UU).transform).m11)
    }

    function Hy(UU, oU) {
      UU.style.transform = `rotateY(${-oU}deg)`, UU.classList.add("Turning")
    }

    function by(UU, oU, yU) {
      const [qU, RU] = (0, DU.useState)(yU), VU = (0, DU.useRef)(null), kU = (0, DU.useRef)(null), MU = (0, DU.useRef)({
        Forward: null,
        Back: null
      }), ZU = oU ? 2 : 1, nU = oU ? 180 : 90, TU = qU - qU % ZU, hU = TU > 0, PU = TU + ZU < UU, pU = (0, DU.useCallback)((() => {
        const UU = kU.current;
        return null === UU ? TU : (kU.current = null, UU.animation.cancel(), (oU = MU.current[UU.direction]).style.transform = "", oU.classList.remove("Turning"), null === UU.next ? TU : (RU(UU.next), UU.next));
        var oU
      }), [TU]), mU = (0, DU.useCallback)(((UU, oU, yU, qU) => {
        const RU = MU.current[UU],
          DU = Ay(RU),
          VU = oU === ("Forward" === UU) ? nU : 0;
        Hy(RU, VU);
        const TU = RU.animate([{
          transform: `rotateY(${-DU}deg)`
        }, {
          transform: `rotateY(${-VU}deg)`
        }], {
          duration: (0, Qy.d)() ? 0 : Gy(DU, VU, RU.offsetWidth, nU, VU > DU ? -yU : yU),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        kU.current = {
          direction: UU,
          animation: TU,
          next: oU ? qU + ("Forward" === UU ? ZU : -ZU) : null
        }, TU.onfinish = () => {
          var UU;
          (null === (UU = kU.current) || void 0 === UU ? void 0 : UU.animation) === TU && pU()
        }
      }), [ZU, nU, pU]), CU = (0, DU.useCallback)((oU => {
        if (null !== VU.current) return;
        const yU = pU();
        ("Forward" === oU ? yU + ZU < UU : yU > 0) && mU(oU, !0, 0, yU)
      }), [pU, mU, ZU, UU]);
      (0, DU.useEffect)((() => () => {
        var UU;
        null === (UU = kU.current) || void 0 === UU || UU.animation.cancel()
      }), []), (0, DU.useEffect)((() => {
        const UU = UU => {
          var oU;
          UU.pointerId !== (null === (oU = VU.current) || void 0 === oU ? void 0 : oU.pointerId) || VU.current.following || (VU.current = null)
        };
        return window.addEventListener("pointerup", UU), () => {
          window.removeEventListener("pointerup", UU)
        }
      }), []);
      const wU = (UU, oU, yU) => {
          const qU = function(UU, oU, yU, qU) {
            return (UU < 0 ? yU : qU) ? Oo.d.clampAbs(UU, oU) : Math.sign(UU) * oU * (1 - 1 / (.55 * Math.abs(UU) / oU + 1))
          }(UU.base + yU, ZU * UU.width, PU, hU);
          return "Forward" === oU ? Math.min(qU, 0) : Math.max(qU, 0)
        },
        KU = (UU, oU) => {
          const yU = VU.current;
          if (VU.current = null, null === yU.direction) return;
          yU.speed.add(UU, oU);
          const qU = yU.speed.get(),
            RU = wU(yU, yU.direction, UU - yU.x);
          mU(yU.direction, null !== function(UU, oU, yU, qU, RU) {
            if (Math.abs(oU) >= .3 ? Math.sign(oU) !== Math.sign(UU) : Math.abs(UU) < .5 * yU) return null;
            const DU = UU < 0 ? "Forward" : "Back";
            return ("Forward" === DU ? qU : RU) ? DU : null
          }(RU, qU, ZU * yU.width, PU, hU), qU, TU)
        },
        FU = {
          onPointerDown: UU => {
            var oU;
            if (!UU.isPrimary || 0 !== UU.button || null !== kU.current && null !== UU.target.closest("button")) return;
            const yU = new Yy;
            yU.add(UU.clientX, UU.timeStamp);
            const qU = MU.current.Forward.offsetWidth,
              RU = kU.current;
            kU.current = null;
            let DU = 0;
            if (null !== RU) {
              const oU = MU.current[RU.direction],
                yU = Ay(oU);
              RU.animation.cancel(), Hy(oU, yU), DU = function(UU, oU, yU, qU) {
                return (UU < 0 ? yU : qU) ? UU : Math.sign(UU) * oU * (1 / (1 - Math.min(Math.abs(UU) / oU, .99)) - 1) / .55
              }(function(UU, oU, yU, qU) {
                return yU * (Oy(oU) - Oy("Forward" === UU ? 0 : qU))
              }(RU.direction, yU, qU, nU), ZU * qU, PU, hU), UU.currentTarget.setPointerCapture(UU.pointerId)
            }
            VU.current = {
              pointerId: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              base: DU,
              width: qU,
              following: null !== RU,
              direction: null !== (oU = null === RU || void 0 === RU ? void 0 : RU.direction) && void 0 !== oU ? oU : null,
              speed: yU
            }
          },
          onPointerMove: UU => {
            const oU = VU.current;
            if (null === oU || UU.pointerId !== oU.pointerId) return;
            if (0 === UU.buttons) return void KU(UU.clientX, UU.timeStamp);
            const yU = UU.clientX - oU.x;
            !oU.following && function(UU, oU) {
              return Math.abs(UU) > 8 && Math.abs(UU) > Math.abs(oU)
            }(yU, UU.clientY - oU.y) && (oU.following = !0, oU.direction = yU < 0 ? "Forward" : "Back", UU.currentTarget.setPointerCapture(UU.pointerId)), null !== oU.direction && (oU.speed.add(UU.clientX, UU.timeStamp), Hy(MU.current[oU.direction], function(UU, oU, yU, qU) {
              const RU = yU * Oy("Forward" === UU ? 0 : qU) + oU;
              return Oo.d.clamp(Jy(RU / yU), 0, qU)
            }(oU.direction, wU(oU, oU.direction, yU), oU.width, nU)))
          },
          onPointerUp: UU => {
            var oU;
            UU.pointerId === (null === (oU = VU.current) || void 0 === oU ? void 0 : oU.pointerId) && KU(UU.clientX, UU.timeStamp)
          },
          onPointerCancel: UU => {
            const oU = VU.current;
            UU.pointerId === (null === oU || void 0 === oU ? void 0 : oU.pointerId) && (VU.current = null, null !== oU.direction && mU(oU.direction, !1, 0, TU))
          }
        };
      return {
        first: TU,
        step: ZU,
        canGoBack: hU,
        canGoForward: PU,
        turnPage: CU,
        leaves: MU,
        pagesHandlers: FU
      }
    }

    function xy(UU, oU) {
      return UU > oU && UU >= 600
    }

    function Ny(UU) {
      let {
        journal: oU,
        hud: yU,
        guide: qU
      } = UU;
      const {
        t: RU
      } = (0, nU.J)(), kU = (0, MU.l)(bU, oU.getPages()), ZU = (0, MU.l)(yo, yU.getGuide()), TU = kU.find((UU => UU.active)), PU = (pU = ZU, mU = void 0 === TU ? null : TU.id, "active" === pU[0] && null === mU);
      var pU, mU;
      const CU = (0, py.k)(xy),
        {
          first: wU,
          step: KU,
          canGoBack: lU,
          canGoForward: sU,
          turnPage: rU,
          leaves: aU,
          pagesHandlers: OU
        } = by(kU.length, CU, (() => function(UU) {
          const oU = UU.findIndex((UU => UU.active));
          return -1 !== oU ? oU : Math.max(0, UU.findIndex((UU => "open" === UU.state)))
        }(kU)));
      (0, DU.useEffect)((() => {
        oU.onOpened()
      }), [oU]), (0, FU.c)((UU => !PU && ("ArrowLeft" === UU.code || "ArrowRight" === UU.code) && !(0, eU.isTypingInInput)()), (UU => {
        UU.stopPropagation(), rU("ArrowLeft" === UU.code ? "Back" : "Forward")
      }));
      const JU = void 0 !== TU,
        GU = (UU, yU, qU) => (0, NU.jsx)(ry, {
          className: UU,
          page: yU >= 0 && yU < kU.length ? kU[yU] : void 0,
          hidden: qU,
          building: JU,
          journal: oU
        });
      return (0, NU.jsx)(Py.e, {
        close: VU.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, NU.jsxs)("section", {
          className: hU()("PlotsJournal", {
            Spread: CU
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": RU("plotsGame:journalTitle"),
          children: [(0, NU.jsx)(hy.i, {
            className: "PlotsJournalClose",
            onClick: VU.r
          }), "active" === ZU[0] && (0, NU.jsx)(Zo, {
            className: "PlotsJournalGuideSkip",
            onSkip: qU.skip
          }), PU && (0, NU.jsx)(Ky, {
            onBuild: oU.build
          }), !PU && (0, NU.jsx)(Fy, {
            direction: "Back",
            disabled: !lU,
            onTurn: rU
          }), (0, NU.jsx)("div", {
            hidden: PU,
            className: "PlotsJournalBookPages",
            ...OU,
            children: (0, NU.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [CU && GU("Left", wU - 2, !0), GU("Right", wU + 2 * KU - 1, !0), (0, NU.jsxs)("div", {
                ref: UU => {
                  aU.current.Back = UU
                },
                className: "PlotsJournalLeaf Back",
                children: [GU("Recto", wU - 1, !0), CU && GU("Verso", wU, !1)]
              }), (0, NU.jsxs)("div", {
                ref: UU => {
                  aU.current.Forward = UU
                },
                className: "PlotsJournalLeaf Forward",
                children: [GU("Recto", wU + KU - 1, !1), CU && GU("Verso", wU + KU, !0)]
              })]
            })
          }), !PU && (0, NU.jsx)(Fy, {
            direction: "Forward",
            disabled: !sU,
            onTurn: rU
          })]
        })
      })
    }

    function zy(UU, oU, yU, qU, RU) {
      const DU = Math.hypot(...oU.dir);
      if (!Number.isFinite(DU) || 0 === DU) return -1;
      const {
        from: VU,
        reach: kU,
        solid: MU
      } = oU, ZU = [oU.dir[0] / DU, oU.dir[1] / DU, oU.dir[2] / DU], nU = null === MU ? kU : Math.min(kU, function(UU, oU, yU) {
        const qU = vy(UU, oU, yU);
        if (qU !== 1 / 0) return qU;
        return (yU[0] + .5 - UU[0]) * oU[0] + (yU[1] + .5 - UU[1]) * oU[1] + (yU[2] + .5 - UU[2]) * oU[2]
      }(VU, ZU, MU) + .75);
      let TU = -1,
        hU = 1 / 0,
        PU = 1 / 0;
      for (let pU = 0; pU < UU.length; pU += 4) {
        const oU = [UU[pU], UU[pU + 1], UU[pU + 2]],
          DU = RU(pU) ? kU : nU;
        let MU = -1,
          mU = vy(VU, ZU, oU);
        if (mU > DU) {
          const UU = [oU[0] + .5 - VU[0], oU[1] + .5 - VU[1], oU[2] + .5 - VU[2]];
          if (mU = UU[0] * ZU[0] + UU[1] * ZU[1] + UU[2] * ZU[2], mU <= 0 || mU > DU) continue;
          if (MU = Math.hypot(UU[0] - mU * ZU[0], UU[1] - mU * ZU[1], UU[2] - mU * ZU[2]), MU > .7 || !qU(pU)) continue
        }(MU < hU || MU === hU && mU < PU) && yU(pU) && (TU = pU, hU = MU, PU = mU)
      }
      return TU
    }

    function vy(UU, oU, yU) {
      let qU = 0,
        RU = 1 / 0;
      for (let DU = 0; DU < 3; DU++) {
        const VU = yU[DU] - UU[DU];
        if (0 === oU[DU]) {
          if (VU > 0 || VU + 1 < 0) return 1 / 0;
          continue
        }
        const kU = VU / oU[DU],
          MU = (VU + 1) / oU[DU];
        qU = Math.max(qU, Math.min(kU, MU)), RU = Math.min(RU, Math.max(kU, MU))
      }
      return qU <= RU ? qU : 1 / 0
    }
    var ty = yU(39808),
      gy = yU(41002),
      Ly = yU(41451);
    const Iy = [1, 1, 1];
    class By {
      constructor(UU) {
        this.api = UU, this.meshes = null, this.shown = null
      }
      show(UU) {
        if (!(0, ty.e)(UU, this.shown))
          if (this.shown = null === UU ? null : [UU[0], UU[1], UU[2]], null !== this.meshes)
            for (const oU of this.meshes) this.api.setGameMesh(oU, null === UU ? {
              visible: !1
            } : {
              anchor: UU,
              visible: !0
            });
          else if (null !== UU) {
          const oU = [gy.g, gy.g, gy.g, 0, 0, 0];
          this.meshes = [this.build([oU], gy.i, UU), this.build((0, gy.d)(), gy.n, UU)]
        }
      }
      dispose() {
        for (const oU of null !== (UU = this.meshes) && void 0 !== UU ? UU : []) {
          var UU;
          this.api.disposeGameMesh(oU)
        }
        this.meshes = null, this.shown = null
      }
      build(UU, oU, yU) {
        return (0, Ly.j)(this.api, UU, {
          rgb: Iy,
          alpha: oU,
          onTop: !0
        }, yU)
      }
    }

    function jy(UU, oU) {
      const yU = Lo.f.ew / 2;
      return UU[0] < oU[0] + yU && UU[0] + 1 > oU[0] - yU && UU[1] < oU[1] + Lo.f.lw && UU[1] + 1 > oU[1] && UU[2] < oU[2] + yU && UU[2] + 1 > oU[2] - yU
    }

    function Sy(UU, oU) {
      return UU.getClientOption(oU, "blockReach") + 1
    }
    class dy {
      constructor(UU, oU, yU) {
        this.api = UU, this.localPlayerId = oU, this.foreseen = yU, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(UU) {
        this.cells = UU
      }
      playerMoved() {
        return uy(this.api.getPositionView(this.localPlayerId)).some(((UU, oU) => UU !== this.playerCells[oU]))
      }
      OP(UU) {
        const oU = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...uy(oU)), this.next = this.pickFrom(null === UU ? [oU[0], oU[1] + 1, oU[2]] : (0, ty.c)(UU), (() => !1)), this.next
      }
      pickFrom(UU, oU) {
        const yU = this.api.getPositionView(this.localPlayerId),
          qU = [yU[0], yU[1] + Lo.f.lw * Lo.f.playerEyeToHeightRatio, yU[2]],
          RU = Sy(this.api, this.localPlayerId),
          {
            cells: DU
          } = this,
          VU = UU => [DU[UU], DU[UU + 1], DU[UU + 2]],
          kU = function(UU, oU, yU, qU, RU, DU) {
            let VU = -1,
              kU = -1,
              MU = 1 / 0;
            for (let ZU = 0; ZU < UU.length; ZU += oU) {
              const oU = (DU(ZU) ? 2 : 0) + (qU(ZU) ? 1 : 0);
              if (oU < kU || RU(ZU)) continue;
              const nU = (UU[ZU] + .5 - yU[0]) ** 2 + (UU[ZU + 1] + .5 - yU[1]) ** 2 + (UU[ZU + 2] + .5 - yU[2]) ** 2;
              (oU > kU || nU < MU) && (VU = ZU, kU = oU, MU = nU)
            }
            return VU
          }(DU, 4, UU, (UU => 1 === DU[UU + 3]), (UU => {
            const qU = VU(UU);
            return jy(qU, yU) || this.foreseen.has(qU.join()) || oU(qU)
          }), (UU => function(UU, oU, yU) {
            return (oU[0] + .5 - UU[0]) ** 2 + (oU[1] + .5 - UU[1]) ** 2 + (oU[2] + .5 - UU[2]) ** 2 <= yU ** 2
          }(qU, VU(UU), RU)));
        return -1 === kU ? null : VU(kU)
      }
    }

    function uy(UU) {
      let [oU, yU, qU] = UU;
      const RU = Lo.f.ew / 2;
      return [Math.floor(oU), Math.floor(yU), Math.floor(qU), Math.floor(oU - RU), Math.floor(oU + RU), Math.floor(yU + Lo.f.lw), Math.floor(qU - RU), Math.floor(qU + RU)]
    }
    class Xy {
      constructor(UU, oU, yU) {
        this.api = UU, this.localPlayerId = oU, this.pickNext = yU, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(UU) {
        const [oU, , yU] = UU.cameraDirection, qU = Math.hypot(oU, yU);
        qU > .001 && (this.heading = [oU / qU, yU / qU])
      }
      tapped(UU, oU, yU) {
        const qU = Sy(this.api, this.localPlayerId),
          {
            origin: RU,
            direction: DU
          } = this.api.getActionRay(),
          VU = [...RU],
          kU = [
            [VU, [VU[0] + DU[0] * qU, VU[1] + DU[1] * qU, VU[2] + DU[2] * qU]]
          ];
        null !== UU && kU.push([VU, (0, ty.c)(UU)]), this.tap = {
          lines: kU,
          next: oU,
          ms: yU
        }
      }
      filled(UU, oU) {
        this.tap = null, this.turnFrom(UU, oU), this.retry(oU)
      }
      arrived(UU, oU) {
        const {
          tap: yU
        } = this;
        if (null === yU || oU - yU.ms > 1500) return null;
        const qU = (0, ty.c)(UU);
        return (0, ty.e)(yU.next, UU) || yU.lines.some((UU => {
          let [oU, yU] = UU;
          return function(UU, oU, yU) {
            const qU = [yU[0] - oU[0], yU[1] - oU[1], yU[2] - oU[2]],
              RU = [UU[0] - oU[0], UU[1] - oU[1], UU[2] - oU[2]],
              DU = qU[0] ** 2 + qU[1] ** 2 + qU[2] ** 2,
              VU = 0 === DU ? 0 : Math.min(1, Math.max(0, (RU[0] * qU[0] + RU[1] * qU[1] + RU[2] * qU[2]) / DU));
            return Math.hypot(RU[0] - qU[0] * VU, RU[1] - qU[1] * VU, RU[2] - qU[2] * VU)
          }(qU, oU, yU) <= .9
        })) ? (this.tap = null, this.turnFrom(UU, oU), yU.ms) : null
      }
      turnFrom(UU, oU) {
        this.pending = {
          from: UU,
          ms: oU,
          turnMs: Math.max(50, Math.min(250, oU - this.lastFillMs))
        }, this.lastFillMs = oU
      }
      retry(UU) {
        const {
          pending: oU
        } = this;
        if (null === oU) return;
        if (UU - oU.ms > 1500) return void(this.pending = null);
        const yU = this.pickNext((0, ty.c)(oU.from), (UU => (0, ty.e)(UU, oU.from)));
        if (null === yU) return;
        this.pending = null;
        const {
          turning: qU
        } = this;
        if (null !== qU && UU < qU.endMs && (0, ty.e)(qU.to, yU)) return;
        const RU = this.api.getActionRay().origin,
          DU = [yU[0] + .5 - RU[0], yU[1] + .5 - RU[1], yU[2] + .5 - RU[2]],
          VU = Math.hypot(DU[0], DU[2]);
        if (VU < .3) {
          const UU = Math.max(VU, .001);
          DU[0] = this.heading[0] * UU, DU[2] = this.heading[1] * UU
        }
        this.api.turnCamera(DU, oU.turnMs), this.turning = {
          to: yU,
          endMs: UU + oU.turnMs
        }
      }
    }
    class Ey {
      constructor(UU, oU, yU, qU) {
        this.api = UU, this.localPlayerId = oU, this.juice = yU, this.tracker = qU, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Io(UU), this.meshes = new Bo.k(UU), this.outline = new By(UU), this.nextCell = new dy(UU, oU, this.foreseen), this.turn = new Xy(UU, oU, ((UU, oU) => this.nextCell.pickFrom(UU, oU)))
      }
      HT(UU) {
        const oU = "active" === UU[0] ? `${UU[1]}|${UU[3]}|${UU[4]}|${UU[5]}|${UU[6]}` : "";
        if ("active" !== UU[0]) "built" === UU[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , yU, qU, RU, DU] = UU;
          oU !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = yU) : yU === this.layerY ? this.burstUnlisted(qU) : yU > this.layerY && this.finishLayer(yU), this.layerY = yU, this.layerCells.has(yU) || this.layerCells.set(yU, qU.filter(Wy)), this.ghostCells = qU, this.palette = RU, this.occupiedCells = DU
        }
        oU !== this.blueprint && (this.tracker.show("active" === UU[0] && UU[2] ? {
          id: UU[1],
          y: UU[4]
        } : null), this.blueprint = oU, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((UU => this.api.blockNameToBlockId(UU))), this.chunkWatch.watch([...this.ghostCells.filter(Wy), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(UU) {
        this.burstUnlisted([]), UU > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = UU)
      }
      NT() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const UU = performance.now();
        let oU = !1;
        for (const [qU, RU] of this.foreseen) {
          var yU;
          if (UU - RU > 1e3) this.foreseen.delete(qU), oU = !0, (null === (yU = this.lastFilled) || void 0 === yU ? void 0 : yU.join()) === qU && (this.lastFilled = this.lastSeenFilled)
        }(oU || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(UU) {
        const oU = new Set;
        for (let RU = 0; RU < UU.length; RU += 4) oU.add(`${UU[RU]},${UU[RU+1]},${UU[RU+2]}`);
        const yU = [],
          {
            ghostCells: qU
          } = this;
        for (let RU = 0; RU < qU.length; RU += 4) {
          const UU = `${qU[RU]},${qU[RU+1]},${qU[RU+2]}`;
          !oU.has(UU) && this.open.delete(UU) && yU.push(this.filledCell(RU))
        }
        this.burst(yU)
      }
      refresh() {
        const {
          ghostCells: UU,
          palette: oU,
          occupiedCells: yU
        } = this, qU = new Bo.h, RU = new Set, DU = [], VU = [];
        let kU = 0;
        for (let MU = 0; MU < UU.length; MU += 4) {
          const [yU, ZU, nU, TU] = [UU[MU], UU[MU + 1], UU[MU + 2], UU[MU + 3]], hU = this.api.getBlockId(yU, ZU, nU), PU = `${yU},${ZU},${nU}`, pU = No(this.blockIds[TU], hU);
          !pU && zo(hU) ? qU.add(yU, ZU, nU, to(oU[TU]), Bo.g, (0, go.g)(oU[TU])) : pU ? this.open.has(PU) && DU.push(this.filledCell(MU)) : qU.add(yU, ZU, nU, Bo.c, Bo.b), pU || kU++, !pU && this.api.isBlockInLoadedChunk(yU, ZU, nU) && (RU.add(PU), VU.push(yU, ZU, nU, zo(hU) ? 0 : 1))
        }
        this.open = RU, this.nextCell.setCells(VU), this.tracker.update(this.layerY, this.topLayerY, kU);
        for (let MU = 0; MU < yU.length; MU += 3) {
          const [UU, oU, RU] = [yU[MU], yU[MU + 1], yU[MU + 2]];
          zo(this.api.getBlockId(UU, oU, RU)) || qU.add(UU, oU, RU, Bo.c, Bo.b)
        }
        this.meshes.show(qU.toArray()), this.burst(DU), this.showNext(), this.turn.retry(performance.now())
      }
      burst(UU) {
        const oU = performance.now(),
          yU = [];
        for (const [RU, DU, VU] of UU) {
          const UU = [RU, DU, VU];
          this.lastSeenFilled = UU, this.foreseen.delete(UU.join()) || yU.push(UU)
        }
        const qU = this.isHolding(oU);
        for (const RU of yU) {
          if (this.lastFilled = RU, qU && this.pressFilled) {
            this.turn.filled(RU, oU);
            continue
          }
          const UU = this.turn.arrived(RU, oU);
          if (null !== UU) {
            this.pressFilled = qU;
            for (const [oU, yU] of this.foreseen) yU <= UU && this.foreseen.delete(oU)
          }
        }
        this.juice.filled(UU)
      }
      showNext() {
        var UU;
        this.outline.show(null !== (UU = this.aimed) && void 0 !== UU ? UU : this.nextCell.OP(this.lastFilled))
      }
      afterRender(UU) {
        var oU;
        this.turn.look(UU);
        const yU = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === yU ? null : yU.position), this.outline.show(null !== (oU = this.aimed) && void 0 !== oU ? oU : this.nextCell.get())
      }
      isHolding(UU) {
        return null !== this.altMs && UU - this.altMs <= 500
      }
      attemptAltAction(UU) {
        const oU = performance.now();
        if (this.isHolding(oU) || (this.pressFilled = !1), this.altMs = oU, this.pressFilled) return "preventPlacement";
        const yU = this.findAimed(UU);
        if (null !== yU) return this.foreseen.set(yU.join(), oU), this.lastFilled = yU, this.aimed = null, this.showNext(), this.turn.filled(yU, oU), this.pressFilled = !0, "preventPlacement";
        {
          const yU = this.nextCell.get();
          null !== yU && this.turn.tapped(UU, yU, oU)
        }
      }
      holdPressOnEntity() {
        const UU = performance.now();
        this.pressFilled && this.isHolding(UU) && (this.altMs = UU)
      }
      findAimed(UU) {
        return function(UU, oU, yU, qU, RU, DU, VU) {
          const kU = UU.PDU(oU),
            MU = null === kU || null === UU.blockNameToBlockId(kU.name, !0) ? null : kU.name,
            ZU = UU.getPositionView(oU),
            {
              origin: nU,
              direction: TU
            } = UU.getActionRay(),
            hU = zy(qU, {
              from: nU,
              dir: TU,
              reach: Sy(UU, oU),
              solid: yU
            }, (oU => {
              const yU = [qU[oU], qU[oU + 1], qU[oU + 2]];
              return !No(RU[qU[oU + 3]], UU.getBlockId(...yU)) && !VU.has(yU.join()) && UU.isBlockInLoadedChunk(...yU) && !jy(yU, ZU)
            }), (UU => null === MU || MU === vo(RU[qU[UU + 3]])), (UU => null !== DU && qU[UU] === DU[0] && qU[UU + 1] === DU[1] && qU[UU + 2] === DU[2]));
          return -1 === hU ? null : [qU[hU], qU[hU + 1], qU[hU + 2]]
        }(this.api, this.localPlayerId, UU, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(UU) {
        const {
          ghostCells: oU
        } = this, [yU, qU, RU] = to(this.palette[oU[UU + 3]]);
        return [oU[UU], oU[UU + 1], oU[UU + 2], yU, qU, RU]
      }
    }

    function Wy(UU, oU) {
      return oU % 4 !== 3
    }
    class cy {
      constructor(UU) {
        this.api = UU, this.sent = !1
      }
      NT() {
        this.sent || kU.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var iy = yU(3363),
      fy = yU(42149);

    function Uq(UU, oU, yU) {
      const qU = [255 * UU, 255 * oU, 255 * yU],
        [RU, DU, VU] = qU.map((UU => UU + .4 * (255 - UU)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / fy.b,
        maxLifeTime: .55 / fy.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * fy.b * fy.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...qU, 1],
          maxColor: [RU, DU, VU, 1]
        }, {
          timeFraction: 1,
          minColor: [...qU, 0],
          maxColor: [RU, DU, VU, 0]
        }],
        blendMode: iy.f.Standard
      }
    }
    const oq = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / fy.b,
      maxLifeTime: .9 / fy.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * fy.b * fy.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: iy.f.OneOne
    };
    class yq {
      constructor(UU, oU) {
        this.api = UU, this.localPlayerId = oU, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(UU) {
        if (this.api.particlesEnabled())
          for (const [oU, yU, qU, RU, DU, VU] of UU.slice(0, 3)) {
            const UU = `${RU},${DU},${VU}`;
            let kU = this.chips.get(UU);
            void 0 === kU && (kU = this.api.createParticles(Uq(RU, DU, VU), {
              pos: [oU + .5, yU + .5, qU + .5]
            }), this.chips.set(UU, kU));
            for (let oU = 0; oU < 8; oU++) this.setPoint(oU, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            kU.emitPoints([oU + .5, yU + .5, qU + .5], this.points, 8)
          }
      }
      layerDone(UU) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const oU = UU.length / 3;
        if (0 === oU || !this.api.particlesEnabled()) return;
        const yU = Math.min(oU, 48),
          [qU, RU, DU] = [UU[0] + .5, UU[1] + 1, UU[2] + .5];
        let VU = 0;
        for (let kU = 0; kU < yU; kU++) {
          const MU = 3 * Math.floor(kU * oU / yU);
          for (let oU = 0; oU < 2; oU++) this.setPoint(VU++, UU[MU] + Math.random() - qU, UU[MU + 1] + 1 - RU, UU[MU + 2] + Math.random() - DU, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(oq, {
          pos: [qU, RU, DU]
        }), this.sparkles.emitPoints([qU, RU, DU], this.points, VU)
      }
      dispose() {
        var UU;
        for (const oU of this.chips.values()) oU.stop();
        this.chips.clear(), null === (UU = this.sparkles) || void 0 === UU || UU.stop(), this.sparkles = null
      }
      setPoint(UU, oU, yU, qU, RU) {
        const DU = 4 * UU;
        this.points[DU] = oU, this.points[DU + 1] = yU, this.points[DU + 2] = qU, this.points[DU + 3] = RU
      }
    }
    const qq = "SpecialAction1",
      Rq = "KeyY",
      Dq = "KeyX";

    function Vq(UU) {
      let {
        placement: oU
      } = UU;
      const yU = (0, MU.l)(Eo, oU.getView()),
        {
          t: qU
        } = (0, nU.J)(),
        {
          isTouchScreen: RU
        } = (0, kU.q)(["isTouchScreen"]),
        VU = (0, DU.useContext)(sU),
        TU = null !== yU,
        pU = TU && !yU.blocked && !yU.waiting;
      if ((0, FU.c)((UU => TU && !UU.repeat && !(0, eU.isTypingInInput)() && !(0, PU.j)() && !RU), (UU => {
          const yU = function(UU, oU, yU) {
            if (UU === Dq) return oU.stop;
            if (UU === Rq) return yU ? oU.build : Mq;
            return ZU.s[qq].includes(UU) ? oU.rotate : null
          }(UU.code, oU, pU);
          null !== yU && (UU.stopPropagation(), yU())
        })), !TU) return null;
      let CU = RU ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return yU.blocked ? CU = "plotsGame:placementOffPlot" : yU.toClear > 0 ? CU = "plotsGame:placementClear" : "placeSpot" !== VU.hint && "placeBuild" !== VU.hint || (CU = null), (0, NU.jsx)(mU.d, {
        placement: "bottom",
        children: (0, NU.jsxs)("div", {
          ref: VU.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, NU.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: qU(GU(yU.id).displayName.translationKey)
          }), null !== CU && (0, NU.jsx)("div", {
            className: hU()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: yU.refusals > 0
            }),
            children: qU(CU)
          }, yU.refusals), (0, NU.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, NU.jsxs)(hy.e, {
              onClick: oU.rotate,
              children: [(0, NU.jsx)(kq, {
                noaAction: qq
              }), qU("plotsGame:placementRotate")]
            }), (0, NU.jsxs)(hy.L, {
              onClick: oU.stop,
              children: [(0, NU.jsx)(kq, {
                keyCode: Dq
              }), qU("general:cancel")]
            }), (0, NU.jsx)("span", {
              ref: VU.buildRef,
              className: hU()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === VU.hint && pU && RU
              }),
              children: (0, NU.jsxs)(hy.l, {
                disabled: !pU,
                onClick: oU.build,
                children: [(0, NU.jsx)(kq, {
                  keyCode: Rq
                }), qU("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function kq(UU) {
      return (0, NU.jsx)(KU.d, {
        className: "PlotsPlacementKey",
        ...UU
      })
    }

    function Mq() {}
    var Zq = yU(3673),
      nq = yU(36608),
      Tq = yU(2385),
      hq = yU(1517);
    const Pq = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function pq(UU) {
      let {
        hud: oU
      } = UU;
      const yU = (0, MU.l)(oo, oU.getPlot()),
        [qU, RU] = (0, DU.useState)(null),
        VU = (0, nq.l)(qU);
      if ("none" === yU[0]) return null;
      const [, kU, ZU, nU, TU, PU] = yU;
      return (0, NU.jsx)("div", {
        className: hU()("PlotsPlotBannerContainer", {
          Below: VU
        }),
        children: (0, NU.jsx)(mq, {
          plotX: kU,
          plotZ: ZU,
          ownerName: nU,
          ownerId: TU,
          relation: PU,
          plaqueRef: RU
        }, `${kU},${ZU}`)
      })
    }

    function mq(UU) {
      var oU, yU;
      let {
        plotX: qU,
        plotZ: RU,
        ownerName: DU,
        ownerId: VU,
        relation: kU,
        plaqueRef: MU
      } = UU;
      const {
        t: ZU
      } = (0, nU.J)(), TU = (0, Tq.i)("hiddenPlayerNames"), PU = (0, Tq.i)("players"), pU = null === VU ? null : null !== (oU = null === (yU = PU.byId[VU]) || void 0 === yU ? void 0 : yU.cosmetics) && void 0 !== oU ? oU : null, mU = ZU("plotsGame:plotBannerCoords", {
        x: qU,
        z: RU
      }), wU = "own" === kU || null !== DU;
      return (0, NU.jsxs)("div", {
        ref: MU,
        className: hU()("PlotsPlotBanner", {
          Own: "own" === kU,
          Shared: "shared" === kU
        }),
        role: "status",
        children: [(0, NU.jsxs)("span", {
          className: hU()("PlotsPlotBannerSeal", {
            Face: null !== pU
          }),
          children: [null !== pU && (0, NU.jsx)(Zq.b, {
            cosmetics: pU
          }), null === pU && (0, NU.jsx)(CU.c, {
            name: Pq[kU]
          })]
        }), (0, NU.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, NU.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === kU && ZU("plotsGame:plotBannerYours"), "own" !== kU && null !== DU && ZU("plotsGame:plotBannerOwner", {
              name: (0, hq.h)(DU, TU)
            }), !wU && mU]
          }), wU && (0, NU.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [mU, "shared" === kU && (0, NU.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: ZU("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Cq = function(UU, oU, yU, qU) {
      let {
        localPlayerId: RU
      } = qU;
      const kU = new Ro;
      let MU = null,
        ZU = null,
        nU = null,
        TU = null,
        hU = null,
        PU = null;
      const pU = [];
      return {
        onCreate: UU => {
          MU = new yq(UU, RU);
          const oU = new Uo;
          ZU = new Ey(UU, RU, MU, oU), nU = new co(UU, RU), TU = new xU(UU, nU), hU = new Ty(UU, RU, ZU.nextCell), PU = new cy(UU), pU.push((0, VU.T)((0, DU.createElement)(My, {
            hud: kU,
            guide: hU,
            tracker: oU,
            placement: nU
          }, (0, DU.createElement)(pq, {
            hud: kU
          }), (0, DU.createElement)(vU, {
            journal: TU
          }), (0, DU.createElement)(qy, {
            placement: nU
          }), (0, DU.createElement)(Vq, {
            placement: nU
          })), {
            content: (0, DU.createElement)(Ny, {
              journal: TU,
              hud: kU,
              guide: hU
            })
          }))
        },
        NT: () => {
          PU.NT(), ZU.NT(), nU.NT(), TU.NT()
        },
        onPlayerAttemptAltAction: (UU, oU, yU, qU, RU, DU) => {
          if (null !== DU) return void ZU.holdPressOnEntity();
          const VU = void 0 === oU ? null : [oU, yU, qU];
          return ZU.attemptAltAction(VU)
        },
        onPlayerClickUp: () => {
          ZU.endPress()
        },
        onAfterRender: (UU, oU) => {
          nU.afterRender(oU), ZU.afterRender(oU), hU.afterRender(oU)
        },
        onClose: () => {
          for (const UU of pU) UU();
          MU.dispose(), ZU.dispose(), nU.dispose(), MU = null, ZU = null, nU = null, TU = null, hU = null, PU = null
        },
        onReceivedMessageFromServer: (UU, oU) => {
          if ("plotsPlot" === UU) kU.receivePlot(oU);
          else if ("plotsBlueprint" === UU) {
            const UU = oU;
            ZU.HT(UU), nU.HT(UU)
          } else "plotsJournal" === UU ? TU.HT(oU) : "plotsJournalOpen" === UU ? TU.openFromServer(oU) : "plotsPreviewEnd" === UU ? nU.endFromServer() : "plotsGuide" === UU ? kU.receiveGuide(oU) : "plotsGuideDone" === UU && kU.receiveGuideDone()
        }
      }
    }
  },
  41430: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU
    });
    var qU = yU(41426);
    const RU = 5,
      DU = [0, 0, 0],
      VU = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function kU(UU, oU, yU, kU, MU, ZU) {
      let [nU, TU, hU] = kU;
      const PU = (nU + .5 - yU[0]) ** 2 + (TU - yU[1]) ** 2 + (hU + .5 - yU[2]) ** 2;
      let pU = null;
      PU <= ZU ** 2 && (DU[0] = nU + .5, DU[1] = TU + MU, DU[2] = hU + .5, pU = oU.projectWorldPosToViewport(DU));
      const mU = null !== pU && pU.x > -RU && pU.x < 100 + RU && pU.y > -RU && pU.y < 100 + RU;
      return (0, qU.d)(UU, !mU), mU ? (VU.x = pU.x, VU.y = pU.y, VU.distSq = PU, VU) : null
    }
  },
  42149: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU,
      e: () => DU
    });
    const qU = 1 / .6,
      RU = {
        kind: "smokePuff"
      };
    class DU {
      constructor(UU, oU, yU) {
        this.style = UU, this.capacity = oU, this.half = yU, this.particles = null, this.lastFrame = -1
      }
      emit(UU, oU, yU) {
        let DU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return yU !== this.lastFrame && (this.lastFrame = yU, this.particles || (this.particles = UU.createParticles(function(UU, oU) {
          const [
            [yU, DU, VU],
            [kU, MU, ZU]
          ] = UU.colours;
          return {
            texture: UU.soft ? RU : "square_particle",
            capacity: oU,
            minLifeTime: UU.life[0] / qU,
            maxLifeTime: UU.life[1] / qU,
            minEmitPower: UU.power[0] * qU,
            maxEmitPower: UU.power[1] * qU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * qU * qU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [yU, DU, VU, UU.alpha],
              maxColor: [kU, MU, ZU, UU.alpha]
            }, {
              timeFraction: 1,
              minColor: [yU, DU, VU, 0],
              maxColor: [kU, MU, ZU, 0]
            }],
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: oU,
          half: this.half
        })), this.particles.moveTo(oU, this.half), this.particles.emit(DU), !0)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
    }
  },
  42628: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      f: () => kU,
      h: () => MU
    });
    const qU = new Map,
      RU = [];

    function DU() {
      for (const UU of RU) UU()
    }

    function VU(UU) {
      var oU;
      return qU.set(UU, (null !== (oU = qU.get(UU)) && void 0 !== oU ? oU : 0) + 1), DU(), () => {
        const oU = qU.get(UU) - 1;
        0 === oU ? qU.delete(UU) : qU.set(UU, oU), DU()
      }
    }

    function kU() {
      return [...qU.keys()]
    }

    function MU(UU) {
      RU.push(UU)
    }
  },
  39804: (UU, oU, yU) => {
    yU.d(oU, {
      A: () => vU,
      E: () => xU,
      F: () => tU,
      b: () => MU,
      e: () => YU,
      g: () => kU,
      j: () => bU,
      l: () => JU,
      m: () => sU,
      n: () => HU,
      r: () => AU,
      t: () => OU,
      x: () => NU,
      z: () => zU
    });
    var qU = yU(38);
    const RU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      DU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      VU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      kU = DU.filter((UU => "docsButton" !== UU)),
      MU = VU.filter((UU => "aiHelperButton" !== UU)),
      ZU = "codeEditorTutorials",
      nU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      TU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hU = null,
      PU = null;
    const pU = new Set,
      mU = new Set;
    let CU = null;
    const wU = new Set,
      KU = new Set;

    function FU() {
      KU.forEach((UU => {
        UU()
      }))
    }

    function eU() {
      if (!hU) {
        const UU = qU.k.getItem(ZU);
        hU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return hU
    }

    function lU(UU) {
      const oU = eU();
      oU[UU] || (hU = {
        ...oU,
        [UU]: !0
      }, qU.k.setItem(ZU, hU))
    }

    function sU(UU) {
      return "docsOverview" === UU ? DU : "aiHelperOverview" === UU ? VU : PU ? RU[PU] : []
    }

    function rU(UU) {
      return ("worldCodeButton" !== UU || !eU().worldCodeIntroShown) && !wU.has(UU)
    }

    function aU(UU) {
      var oU;
      return (null === (oU = CU) || void 0 === oU ? void 0 : oU.name) === UU ? CU.stepsDone : pU
    }

    function OU(UU, oU) {
      if (! function(UU) {
          return CU ? CU.name === UU : "welcome" === UU
        }(UU) || !rU(oU) || aU(UU).has(oU)) return !1;
      if (CU) return !0;
      const yU = nU[oU];
      return yU ? !eU()[yU] || mU.has(oU) : !eU()[TU[UU]]
    }

    function JU(UU) {
      var oU;
      return null !== (oU = sU(UU).find((oU => OU(UU, oU)))) && void 0 !== oU ? oU : null
    }

    function GU(UU) {
      var oU;
      lU(TU[UU]), (null === (oU = CU) || void 0 === oU ? void 0 : oU.name) === UU && (CU = null)
    }

    function YU(UU) {
      const oU = (CU ? [CU.name] : ["welcome", "docsOverview"]).find((oU => JU(oU) === UU));
      if (!oU) return;
      aU(oU).add(UU);
      const yU = nU[UU];
      yU && (lU(yU), CU || mU.add(UU)), null === JU(oU) && GU(oU), FU()
    }

    function QU(UU, oU) {
      const yU = sU(UU),
        qU = aU(UU);
      for (let RU = yU.indexOf(oU) - 1; RU >= 0; RU--)
        if (qU.has(yU[RU]) && rU(yU[RU])) return yU[RU];
      return null
    }

    function AU(UU, oU) {
      return null !== QU(UU, oU)
    }

    function HU(UU, oU) {
      const yU = QU(UU, oU);
      yU && (aU(UU).delete(yU), FU())
    }

    function bU(UU) {
      GU(UU), "welcome" === UU && sU("welcome").forEach((UU => {
        const oU = nU[UU];
        oU && lU(oU)
      })), FU()
    }

    function xU(UU) {
      CU = {
        name: UU,
        stepsDone: new Set
      }, FU()
    }

    function NU() {
      (CU || 0 !== pU.size || 0 !== mU.size) && (CU = null, pU.clear(), mU.clear(), FU())
    }

    function zU(UU, oU) {
      const yU = oU ? UU : PU === UU ? null : PU;
      yU !== PU && (PU = yU, FU())
    }

    function vU(UU, oU) {
      wU.has(UU) === oU && (oU ? wU.delete(UU) : wU.add(UU), FU())
    }

    function tU(UU) {
      return KU.add(UU), () => {
        KU.delete(UU)
      }
    }
  },
  41426: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      d: () => DU
    });
    const qU = new WeakMap;

    function RU(UU) {
      let oU = qU.get(UU);
      return oU || (oU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, qU.set(UU, oU)), oU
    }

    function DU(UU, oU) {
      const yU = RU(UU);
      yU.hidden !== oU && (yU.hidden = oU, UU.hidden = oU)
    }

    function VU(UU, oU, yU) {
      const qU = RU(UU);
      qU.x === oU && qU.y === yU || (qU.x = oU, qU.y = yU, UU.style.translate = `${oU}vw ${yU}vh`)
    }
  },
  41364: (UU, oU, yU) => {
    yU.d(oU, {
      C: () => rU,
      D: () => lU,
      F: () => eU,
      G: () => hU,
      K: () => mU,
      L: () => wU,
      N: () => RU,
      c: () => nU,
      g: () => MU,
      j: () => FU,
      k: () => ZU,
      o: () => kU,
      p: () => VU,
      t: () => DU,
      x: () => PU,
      z: () => sU
    });
    var qU = yU(11191);

    function RU(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    const DU = 2e3,
      VU = .005,
      kU = .001,
      MU = 2,
      ZU = "Fluid Tank",
      nU = "Coolant Mixer",
      TU = 144;

    function hU(UU) {
      const oU = UU.split("|")[0];
      return (0, qU.k)(oU) ? oU === qU.d ? "cryo" : "water" : null
    }
    const PU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      pU = 63;

    function mU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const yU = oU ? function(UU, oU, yU) {
        const qU = PU.findIndex((qU => {
          let [RU, DU, VU] = qU;
          return RU === UU && DU === oU && VU === yU
        }));
        return qU < 0 ? 0 : 1 << qU
      }(oU[0], oU[1], oU[2]) : 0;
      return "maker" === UU ? {
        kind: UU,
        faces: yU
      } : "user" === UU ? {
        kind: UU,
        faces: pU & ~yU
      } : {
        kind: UU,
        faces: pU
      }
    }

    function CU(UU) {
      return "pipe" === UU || "tank" === UU || "maker" === UU
    }

    function wU(UU, oU, yU) {
      return 0 !== (UU.faces & 1 << yU) && 0 !== (oU.faces & 1 << (1 ^ yU)) && (CU(UU.kind) || CU(oU.kind))
    }
    const KU = (UU, oU, yU, qU) => ({
        input: UU,
        inputAmount: qU,
        output: oU,
        outputAmount: yU
      }),
      FU = {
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
          recipes: [KU("Uranium Grit", "Uranium Pellet", 1, 12), KU("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [KU("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: TU,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function eU(UU, oU) {
      return 1e3 * (null !== oU && void 0 !== oU ? oU : 0) / UU.opMs
    }

    function lU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const yU = eU(FU["Coolant Mixer"], TU) * oU;
      return UU <= 0 ? 0 : Math.ceil(UU / yU - 1e-9)
    }
    const sU = "baf2Water",
      rU = "baf2WaterRequest"
  },
  42621: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => VU,
      g: () => TU
    });
    var qU = yU(11120),
      RU = yU(11148),
      DU = yU(11155);
    const VU = [0, 0, 0, 1, 1, 1],
      kU = (0, RU.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      MU = (0, RU.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      ZU = (0, RU.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      nU = [0, 1, 2, 3].map((UU => (0, RU.e)((0, RU.p)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function TU(UU) {
      const {
        YC: oU,
        model: yU,
        blockModel: RU,
        meta: TU
      } = qU.i[UU];
      return void 0 !== oU ? oU : "CentreCross" === yU ? kU : null !== RU && void 0 !== RU && RU.startsWith("torch") ? TU.halfblockPlacement === DU.b.side ? nU[TU.rot - 1] : TU.halfblockPlacement === DU.b.top ? ZU : MU : VU
    }
  },
  41351: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => xU,
      e: () => NU
    });
    var qU = yU(11120),
      RU = yU(11150);
    const DU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var VU = yU(11164),
      kU = yU(41147),
      MU = yU(11155);
    const ZU = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function nU(UU) {
      let [oU, yU] = UU;
      return [-yU, oU]
    }

    function TU(UU, oU) {
      return UU[0] === oU[0] && UU[1] === oU[1]
    }

    function hU(UU, oU) {
      return UU[0] * oU[0] + UU[1] * oU[1] === 0
    }
    const PU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var pU = yU(11189);

    function mU(UU, oU, yU, qU, RU) {
      return oU < pU.t || oU >= pU.t + pU.v || Math.floor(UU / pU.x) === Math.floor(qU / pU.x) && Math.floor(yU / pU.x) === Math.floor(RU / pU.x)
    }
    const CU = "Splitter",
      wU = "Sorting Gate",
      KU = new Set(pU.J),
      FU = new Set([...pU.J, "Belt Loader", "Fast Loader", wU]),
      eU = new Set(pU.w),
      lU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function sU(UU) {
      var oU, yU;
      return null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.meta.rootName) && void 0 !== oU ? oU : ""
    }

    function rU(UU) {
      return sU(UU) === pU.m && (0, pU.Y)(qU.i[UU].name)
    }
    var aU = yU(11153),
      OU = yU(11177);
    const JU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function GU(UU) {
      var oU, yU;
      const RU = null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta;
      return (null === RU || void 0 === RU ? void 0 : RU.rootName) !== OU.l ? null : {
        rot: null !== (yU = RU.rot) && void 0 !== yU ? yU : 1,
        half: (0, OU.d)(RU.rootName, RU.metaStr)
      }
    }

    function YU(UU, oU, yU, qU) {
      return GU(UU(oU, yU, qU))
    }

    function QU(UU, oU) {
      return null !== oU ? (0, OU.c)(OU.l, UU, oU) : 1 === UU ? OU.l : `${OU.l}|meta|rot${UU}`
    }

    function AU(UU, oU, yU, qU, RU) {
      let {
        rot: DU,
        half: VU
      } = RU;
      const [kU, MU] = (0, OU.i)(DU, VU), ZU = YU(UU, oU + kU, yU, qU + MU);
      return null !== ZU && ZU.rot === DU && ZU.half === OU.o[VU]
    }
    var HU = yU(41357);
    const bU = [new class {
      constructor() {
        this.reshapeOffsets = PU
      }
      handles(UU) {
        var oU;
        return "Stairs" === (null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.model)
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, oU, yU, RU, DU) {
        const VU = this.stairsOf(DU),
          kU = this.cornerAt(UU, oU, yU, RU, VU),
          ZU = VU.half === MU.b.top ? "top" : "bot";
        return (0, qU.j)(`${qU.i[DU].meta.rootName}|meta|rot${VU.rot}|${ZU}${null===kU?"":`|${kU}`}`)
      }
      stairsOf(UU) {
        const {
          rot: oU,
          halfblockPlacement: yU
        } = qU.i[UU].meta;
        return {
          rot: oU,
          half: yU
        }
      }
      stairsAt(UU, oU, yU, qU) {
        const RU = UU(oU, yU, qU);
        return this.handles(RU) ? this.stairsOf(RU) : null
      }
      cornerAt(UU, oU, yU, qU, RU) {
        let {
          rot: DU,
          half: VU
        } = RU;
        const kU = ZU[DU],
          MU = RU => {
            let [kU, MU] = RU;
            const ZU = this.stairsAt(UU, oU + kU, yU, qU + MU);
            return null !== ZU && ZU.rot === DU && ZU.half === VU
          },
          PU = this.stairsAt(UU, oU + kU[0], yU, qU + kU[1]);
        if (null !== PU && PU.half === VU) {
          const UU = ZU[PU.rot];
          if (hU(kU, UU) && !MU([-UU[0], -UU[1]])) return TU(UU, nU(kU)) ? "outerLeft" : "outerRight"
        }
        const pU = this.stairsAt(UU, oU - kU[0], yU, qU - kU[1]);
        if (null !== pU && pU.half === VU) {
          const UU = ZU[pU.rot];
          if (hU(kU, UU) && !MU(UU)) return TU(UU, nU(kU)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = DU, this.rootIds = new Set(RU.i.map((UU => (0, qU.j)(UU))))
      }
      handles(UU) {
        var oU;
        const yU = null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta;
        return void 0 !== yU && this.rootIds.has(yU.rootId)
      }
      affects(UU) {
        return this.handles(UU)
      }
      placedBy(UU) {
        return qU.i[UU].meta.rootName === RU.q ? null : RU.q
      }
      shape(UU, oU, yU, DU, VU) {
        const {
          rootId: kU,
          rootName: MU,
          rot: ZU
        } = qU.i[VU].meta;
        let nU = 0;
        return RU.A[ZU].forEach(((RU, VU) => {
          var MU;
          let [TU, hU, PU] = RU;
          const pU = null === (MU = qU.i[UU(oU + TU, yU + hU, DU + PU)]) || void 0 === MU ? void 0 : MU.meta;
          (null === pU || void 0 === pU ? void 0 : pU.rootId) === kU && pU.rot === ZU && (nU |= 1 << VU)
        })), (0, qU.j)((0, RU.g)(MU, ZU, nU))
      }
    }, ...VU.b.map((UU => new kU.d(UU))), new class {
      constructor() {
        this.reshapeOffsets = lU
      }
      handles(UU) {
        const oU = sU(UU);
        return KU.has(oU) || oU === pU.m
      }
      affects(UU) {
        const oU = sU(UU);
        return FU.has(oU) || eU.has(oU) || oU === CU || oU === pU.m || void 0 !== pU.e[oU]
      }
      shape(UU, oU, yU, RU, DU, VU) {
        const {
          rootName: kU,
          rot: MU
        } = qU.i[DU].meta;
        return kU === pU.m ? VU ? DU : function(UU, oU, yU, RU, DU) {
          const [VU, kU] = pU.i[DU - 1];
          for (let MU = 1; MU <= pU.I; MU++) {
            const [ZU, nU] = [oU - VU * MU, RU - kU * MU], TU = UU(ZU, yU, nU);
            if (sU(TU) === pU.m && qU.i[TU].meta.rot === DU && mU(oU, yU, RU, ZU, nU)) return (0, qU.j)((0, pU.db)(DU, !rU(TU)))
          }
          return (0, qU.j)((0, pU.db)(DU, !1))
        }(UU, oU, yU, RU, MU) : (0, qU.j)((0, pU.N)(kU, MU, function(UU, oU, yU, RU, DU) {
          const [VU, kU] = pU.i[DU - 1], MU = (DU, VU) => function(UU, oU, yU) {
            var RU;
            const DU = null === (RU = qU.i[UU]) || void 0 === RU ? void 0 : RU.meta;
            if (!DU) return !1;
            const VU = DU.rootName,
              kU = FU.has(VU) || rU(UU);
            if (!kU && !eU.has(VU) && VU !== CU) return !1;
            const [MU, ZU] = pU.i[DU.rot - 1];
            if (kU && MU === -oU && ZU === -yU) return !0;
            if (eU.has(VU)) return MU === oU && ZU === yU;
            const nU = qU.i[UU].name;
            return (VU === CU ? (0, pU.ab)(nU, MU, ZU) : VU === wU ? [(0, pU.R)(nU, MU, ZU)] : []).some((UU => {
              let [qU, RU] = UU;
              return qU === -oU && RU === -yU
            }))
          }(UU(oU + DU, yU, RU + VU), DU, VU), ZU = UU(oU - VU, yU, RU - kU), nU = sU(ZU) === CU && qU.i[ZU].meta.rot === DU, TU = 1 === pU.e[sU(UU(oU, yU - 1, RU))] || -1 === pU.e[sU(UU(oU, yU + 1, RU))];
          if (TU || nU || MU(-VU, -kU)) return null;
          const hU = MU(-kU, VU),
            PU = MU(kU, -VU);
          if (hU === PU) return null;
          return hU ? "turnLeft" : "turnRight"
        }(UU, oU, yU, RU, MU)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = JU, this.rootId = (0, qU.j)(OU.l)
      }
      handles(UU) {
        var oU;
        return (null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta.rootId) === this.rootId
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, oU, yU, RU, DU, VU, kU) {
        const MU = GU(DU);
        return VU ? (0, qU.j)(QU(MU.rot, this.reshapedHalf(UU, oU, yU, RU, MU))) : (0, qU.j)(QU(MU.rot, kU ? null : this.placedHalf(UU, oU, yU, RU, MU.rot)))
      }
      placedHalf(UU, oU, yU, qU, RU) {
        const [DU, VU] = aU.b[RU];
        for (const [kU, MU] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const ZU = oU + MU * DU,
            nU = qU + MU * VU,
            TU = YU(UU, ZU, yU, nU);
          if (null !== TU && TU.rot === RU && (null === TU.half || !AU(UU, ZU, yU, nU, TU))) return kU
        }
        return null
      }
      reshapedHalf(UU, oU, yU, qU, RU) {
        if (null !== RU.half && AU(UU, oU, yU, qU, RU)) return RU.half;
        for (const DU of ["right", "left"]) {
          const [VU, kU] = (0, OU.i)(RU.rot, DU), MU = YU(UU, oU + VU, yU, qU + kU);
          if (null !== MU && MU.rot === RU.rot && MU.half === OU.o[DU]) return DU
        }
        return null
      }
    }, new HU.c];

    function xU(UU, oU, yU, qU, RU) {
      let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        VU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const kU of bU)
        if (kU.handles(RU)) return kU.shape(UU, oU, yU, qU, RU, DU, VU);
      return RU
    }

    function NU(UU) {
      for (const qU of bU) {
        var oU, yU;
        if (qU.handles(UU)) return null !== (oU = null === (yU = qU.placedBy) || void 0 === yU ? void 0 : yU.call(qU, UU)) && void 0 !== oU ? oU : null
      }
      return null
    }
  },
  41357: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => OU,
      e: () => eU,
      h: () => FU
    });
    var qU = yU(11120),
      RU = yU(11146),
      DU = yU(11191),
      VU = yU(41364),
      kU = yU(11189);
    const MU = (0, VU.K)("pipe"),
      ZU = (0, VU.K)("tank"),
      nU = (0, VU.K)("port"),
      TU = "Reactor Port";

    function hU(UU, oU, yU) {
      const qU = new Set([DU.e, DU.d, TU, ...oU, ...yU, ...UU ? [VU.k] : []]);
      return {
        makers: new Set(oU),
        roots: qU
      }
    }
    const PU = {
        water: hU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", VU.c]),
        cryo: hU(!1, [VU.c], [])
      },
      pU = new Set([...PU.water.roots, ...PU.cryo.roots]),
      mU = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      CU = RU.d.map((UU => mU[UU])),
      wU = CU.map((UU => {
        let [oU, yU, qU] = UU;
        return VU.x.findIndex((UU => {
          let [RU, DU, VU] = UU;
          return RU === oU && DU === yU && VU === qU
        }))
      }));

    function KU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const yU = qU.i[UU],
        RU = null === yU || void 0 === yU ? void 0 : yU.meta.rootName,
        hU = PU[oU];
      if (!RU || !hU.roots.has(RU)) return null;
      if ((0, DU.k)(RU)) return (0, VU.G)(yU.name) === oU ? MU : null;
      if (RU === VU.k) return ZU;
      if (RU === TU) return yU.name.endsWith("|Water") ? nU : null;
      const [pU, mU] = kU.i[(yU.meta.rot || 1) - 1];
      return (0, VU.K)(hU.makers.has(RU) ? "maker" : "user", [-pU, 0, -mU])
    }

    function FU(UU, oU, yU, RU) {
      let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: kU
      } = PU[DU];
      return CU.some(((ZU, nU) => {
        var TU, hU;
        let [PU, pU, mU] = ZU;
        const CU = UU(oU + PU, yU + pU, RU + mU),
          FU = KU(CU, DU);
        return null !== FU && kU.has(null !== (TU = null === (hU = qU.i[CU]) || void 0 === hU ? void 0 : hU.meta.rootName) && void 0 !== TU ? TU : "") && !(0, VU.L)(MU, FU, wU[nU])
      }))
    }

    function eU(UU) {
      const oU = qU.i[UU];
      return oU ? (0, VU.G)(oU.name) : null
    }
    let lU = null;

    function sU(UU) {
      if (!lU) {
        lU = new Map;
        for (const UU of ["water", "cryo"])
          for (let oU = 0; oU < 64; oU++)
            for (const yU of [!1, !0]) lU.set((0, DU.m)(UU, oU, yU), {
              bP: UU,
              mask: oU,
              full: yU
            })
      }
      return lU.get(UU)
    }
    const rU = new Map(Array.from({
      length: DU.i + 1
    }, ((UU, oU) => [(0, DU.q)(oU), oU])));

    function aU(UU, oU, yU, RU, DU, VU) {
      return CU.some(((kU, MU) => {
        var ZU, nU, TU;
        let [hU, PU, pU] = kU;
        if (0 === (VU >> MU & 1)) return !1;
        const mU = null !== (ZU = null === (nU = qU.i[UU(oU + hU, yU + PU, RU + pU)]) || void 0 === nU ? void 0 : nU.name) && void 0 !== ZU ? ZU : "",
          CU = sU(mU);
        return CU ? CU.bP === DU && CU.full : (null !== (TU = function(UU) {
          var oU;
          return null !== (oU = rU.get(UU)) && void 0 !== oU ? oU : null
        }(mU)) && void 0 !== TU ? TU : 0) > 0
      }))
    }
    class OU {
      constructor() {
        this.reshapeOffsets = CU
      }
      handles(UU) {
        return null !== eU(UU)
      }
      affects(UU) {
        var oU, yU;
        return pU.has(null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.meta.rootName) && void 0 !== oU ? oU : "")
      }
      placedBy(UU) {
        var oU;
        return (null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta.rootName) === DU.d ? DU.e : null
      }
      shape(UU, oU, yU, RU, kU, ZU) {
        var nU, TU, hU;
        const PU = null !== (nU = null === (TU = qU.i[kU]) || void 0 === TU ? void 0 : TU.name) && void 0 !== nU ? nU : "",
          pU = ZU || PU !== DU.e ? null !== (hU = (0, VU.G)(PU)) && void 0 !== hU ? hU : "water" : function(UU, oU, yU, qU) {
            return CU.some(((RU, DU) => {
              let [kU, ZU, nU] = RU;
              const TU = KU(UU(oU + kU, yU + ZU, qU + nU), "cryo");
              return null !== TU && "port" !== TU.kind && (0, VU.L)(MU, TU, wU[DU])
            })) ? "cryo" : "water"
          }(UU, oU, yU, RU),
          mU = function(UU, oU, yU, qU) {
            let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              DU = 0;
            return CU.forEach(((kU, ZU) => {
              let [nU, TU, hU] = kU;
              const PU = KU(UU(oU + nU, yU + TU, qU + hU), RU);
              PU && (0, VU.L)(MU, PU, wU[ZU]) && (DU |= 1 << ZU)
            })), DU
          }(UU, oU, yU, RU, pU),
          FU = ZU ? function(UU) {
            var oU;
            return !0 === (null === (oU = sU(UU)) || void 0 === oU ? void 0 : oU.full)
          }(PU) : aU(UU, oU, yU, RU, pU, mU);
        return (0, qU.j)((0, DU.m)(pU, mU, FU))
      }
    }
  },
  39808: (UU, oU, yU) => {
    function qU(UU, oU) {
      return null === UU || null === oU ? UU === oU : UU[0] === oU[0] && UU[1] === oU[1] && UU[2] === oU[2]
    }

    function RU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    yU.d(oU, {
      c: () => RU,
      e: () => qU
    })
  },
  41115: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => qU,
      g: () => DU
    });
    const qU = ["Chest", "Loot Chest", "Moonstone Chest"],
      RU = [{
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

    function DU(UU) {
      return RU.find((oU => oU.exactMatch ? UU === oU.name : UU.includes(oU.name)))
    }
  },
  39834: (UU, oU, yU) => {
    function qU(UU) {
      return UU.includes("Leaf Bed")
    }

    function RU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
    }

    function DU(UU) {
      return UU.includes(" Strongbed")
    }

    function VU(UU) {
      return qU(UU) || RU(UU) || DU(UU)
    }
    yU.d(oU, {
      d: () => VU,
      f: () => qU,
      i: () => DU,
      m: () => RU
    })
  },
  39831: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => ZU
    });
    var qU = yU(39834),
      RU = yU(11120);
    const DU = [],
      VU = [],
      kU = [],
      MU = [];
    for (const nU of Object.keys(RU.m))(0, qU.f)(nU) ? DU.push(nU) : (0, qU.m)(nU) && VU.push(nU), (0, qU.i)(nU) && kU.push(nU), (nU.includes(" Bed Head") || nU.includes(" Strongbed Head")) && MU.push(nU);
    const ZU = {
      leafBeds: DU,
      woolBeds: VU,
      strongBeds: kU,
      beds: [...DU, ...VU, ...kU],
      bedHeads: MU,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41497: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);