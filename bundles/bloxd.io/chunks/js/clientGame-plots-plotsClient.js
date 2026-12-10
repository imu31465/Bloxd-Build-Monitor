export const id = 28;
export const ids = [28];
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
  41056: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => wN,
      e: () => JN,
      i: () => iN,
      k: () => BN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(77),
      uN = eN(99),
      KN = eN(1685),
      HN = eN(1797),
      FN = eN(1676),
      fN = eN(1507),
      rN = eN(1441),
      dN = eN(41065),
      LN = eN(1521);

    function BN(NN) {
      const [nN, eN] = (0, VN.useState)((() => (0, dN.p)(NN)));
      return (0, VN.useEffect)((() => (eN((0, dN.p)(NN)), (0, dN.Q)((() => {
        eN((0, dN.p)(NN))
      })))), [NN]), nN
    }

    function jN(NN, nN) {
      "function" === typeof NN ? NN(nN) : NN && (NN.current = nN)
    }

    function TN(NN) {
      let {
        tutorial: nN,
        step: eN,
        enabled: tN = !0
      } = NN;
      const ON = BN(nN);
      return tN && ON === eN
    }

    function hN(NN, nN) {
      const eN = (0, dN.r)(NN),
        tN = eN.indexOf(nN);
      return !eN.slice(tN + 1).some((nN => (0, dN.D)(NN, nN)))
    }

    function RN(NN, nN, eN, tN) {
      let {
        tutorial: ON,
        step: VN,
        waitForClick: uN = !1,
        onPrevious: KN
      } = NN;
      const HN = nN && (0, dN.z)(ON, VN),
        FN = nN && !hN(ON, VN),
        rN = uN ? tN : eN;
      let LN = null;
      HN ? LN = () => {
        null === KN || void 0 === KN || KN(), (0, dN.v)(ON, VN)
      } : FN && (LN = () => {
        (0, dN.l)(ON)
      }), (0, fN.p)("popup", null !== rN && void 0 !== rN ? rN : eN, LN, nN && null !== rN, null, HN ? void 0 : "controller:menusSkipTutorial")
    }

    function XN(NN) {
      let {
        tutorial: nN,
        step: eN,
        text: tN,
        waitForClick: ON = !1,
        onPrevious: VN
      } = NN;
      const {
        t: uN
      } = (0, rN.D)(), KN = hN(nN, eN);
      return (0, LN.jsxs)(LN.Fragment, {
        children: [(0, LN.jsx)("div", {
          className: "TutorialStepText",
          children: tN
        }), (0, LN.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, dN.z)(nN, eN) && (0, LN.jsx)(HN.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === VN || void 0 === VN || VN(), (0, dN.v)(nN, eN)
            },
            children: uN("tutorial:back")
          }), !ON && (0, LN.jsx)(HN.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, dN.g)(eN)
            },
            padDefaultFocus: !0,
            children: uN(KN ? "tutorial:done" : "tutorial:next")
          }), !KN && (0, LN.jsx)(HN.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, dN.l)(nN)
            },
            children: uN("tutorial:skip")
          })]
        })]
      })
    }
    const YN = 6;

    function gN(NN) {
      let {
        rect: nN,
        margin: eN
      } = NN;
      const tN = Math.max(0, nN.top - eN),
        ON = nN.bottom + eN,
        VN = Math.max(0, nN.left - eN),
        uN = nN.right + eN;
      return (0, LN.jsxs)(LN.Fragment, {
        children: [(0, LN.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: tN
          }
        }), (0, LN.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ON,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LN.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tN,
            left: 0,
            width: VN,
            height: ON - tN
          }
        }), (0, LN.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tN,
            left: uN,
            right: 0,
            height: ON - tN
          }
        })]
      })
    }

    function JN(NN) {
      let {
        target: nN,
        placement: eN,
        boxRef: tN,
        className: HN,
        spotlight: fN = !0,
        spotlightMargin: rN = YN,
        children: dN
      } = NN;
      const {
        getArrowProps: BN,
        getTooltipProps: jN,
        setTooltipRef: TN,
        setTriggerRef: hN,
        update: RN
      } = (0, KN.d)({
        placement: eN,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, rN]
      });
      (0, VN.useLayoutEffect)((() => {
        hN(nN)
      }), [nN, hN]);
      const XN = function(NN, nN) {
        const [eN, tN] = (0, VN.useState)(null);
        return (0, VN.useEffect)((() => {
          if (!nN || !NN) return void tN(null);
          let eN = 0,
            ON = null;
          const VN = () => {
            const nN = NN.getBoundingClientRect();
            ON && nN.left === ON.left && nN.top === ON.top && nN.width === ON.width && nN.height === ON.height || (ON = nN, tN(nN)), eN = requestAnimationFrame(VN)
          };
          return VN(), () => {
            cancelAnimationFrame(eN)
          }
        }), [NN, nN]), eN
      }(nN, fN);
      (0, VN.useEffect)((() => {
        null === RN || void 0 === RN || RN()
      }), [XN, RN]), (0, VN.useEffect)((() => {
        if (fN || !nN || !RN) return;
        const NN = new ResizeObserver((() => {
          RN()
        }));
        return NN.observe(nN), nN.parentElement && NN.observe(nN.parentElement), () => {
          NN.disconnect()
        }
      }), [nN, fN, RN]), (0, VN.useEffect)((() => {
        fN && (null === nN || void 0 === nN || nN.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [nN, fN]);
      const JN = (0, VN.useCallback)((NN => {
        TN(NN), tN && (tN.current = NN)
      }), [TN, tN]);
      return (0, uN.createPortal)((0, LN.jsxs)(LN.Fragment, {
        children: [XN && (0, LN.jsx)(gN, {
          rect: XN,
          margin: rN
        }), (0, LN.jsxs)("div", {
          ref: JN,
          ...jN({
            className: ON()("tooltip-container SmallTextLight TutorialStep", HN)
          }),
          children: [dN, (0, LN.jsx)("div", {
            ...BN({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, FN.i)())
    }
    const iN = (0, VN.forwardRef)((function(NN, nN) {
      let {
        placement: eN = "right",
        children: tN,
        ...ON
      } = NN;
      const uN = TN(ON),
        KN = (0, VN.useRef)(null),
        HN = (0, VN.useRef)(null);
      RN(ON, uN, KN, HN);
      const [FN, fN] = (0, VN.useState)(null), rN = tN.ref, dN = (0, VN.useCallback)((NN => {
        HN.current = NN, fN(NN), jN(nN, NN), jN(rN, NN)
      }), [nN, rN]);
      return (0, LN.jsxs)(LN.Fragment, {
        children: [(0, VN.cloneElement)(tN, {
          ref: dN
        }), uN && (0, LN.jsx)(JN, {
          target: FN,
          placement: eN,
          boxRef: KN,
          children: (0, LN.jsx)(XN, {
            ...ON
          })
        })]
      })
    }));

    function wN(NN) {
      const nN = TN(NN),
        eN = (0, VN.useRef)(null);
      return RN(NN, nN, eN, null), nN ? (0, uN.createPortal)((0, LN.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LN.jsx)("div", {
          ref: eN,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LN.jsx)(XN, {
            ...NN
          })
        })
      }), (0, FN.i)()) : null
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  42258: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN,
      g: () => tN,
      h: () => fN,
      k: () => ON,
      o: () => uN,
      q: () => KN,
      u: () => HN,
      y: () => FN,
      z: () => VN
    });
    const tN = 1.001,
      ON = .501,
      VN = .025,
      uN = .75,
      KN = .375,
      HN = 1 - (1 - uN) / (1 - KN);

    function FN(NN) {
      return NN * (1 - KN) / (1 - KN * NN)
    }
    const fN = .08,
      rN = 4;

    function dN() {
      const NN = ON,
        nN = VN,
        eN = NN - nN / 2,
        tN = (2 * NN - 2 * nN) / (2 * rN - 1),
        uN = [];
      for (const ON of [-eN, eN])
        for (const VN of [-eN, eN])
          for (let eN = 0; eN < rN; eN++) {
            const KN = -NN + nN + tN * (2 * eN + .5);
            uN.push([tN, nN, nN, KN, ON, VN]), uN.push([nN, tN, nN, ON, KN, VN]), uN.push([nN, nN, tN, ON, VN, KN])
          }
      for (const ON of [-eN, eN])
        for (const NN of [-eN, eN])
          for (const tN of [-eN, eN]) uN.push([nN, nN, nN, ON, NN, tN]);
      return uN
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
  42750: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      i: () => uN,
      m: () => KN,
      p: () => FN,
      r: () => rN,
      u: () => dN,
      y: () => fN
    });
    const tN = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ON = [0, 1, 2, 0, 2, 3],
      VN = [4, 5];

    function uN(NN, nN, eN, tN, ON) {
      for (let uN = 0; uN < 6; uN++) VN.includes(uN) === ON && LN(NN, nN, eN, tN, uN)
    }

    function KN(NN, nN, eN, tN) {
      for (let ON = 0; ON < 6; ON++) LN(NN, nN, eN, tN, ON)
    }

    function HN(NN, nN, eN, tN, ON) {
      for (let VN = 0; VN < 3; VN++) {
        const [uN, HN] = [(VN + 1) % 3, (VN + 2) % 3];
        for (const FN of [-1, 1])
          for (const fN of [-1, 1]) {
            const rN = [eN[0], eN[1], eN[2]];
            rN[uN] += FN * tN[uN] / 2, rN[HN] += fN * tN[HN] / 2;
            const dN = [ON, ON, ON];
            dN[VN] = tN[VN] + ON, KN(NN, nN, rN, dN)
          }
      }
    }

    function FN(NN, nN, eN, VN, uN) {
      for (let KN = 0; KN < 6; KN++)
        for (const HN of [0, 1]) {
          const [FN, fN, rN] = [HN + 2, HN + 1, (HN + 3) % 4], dN = NN.length / 3;
          for (const [nN, ON] of [
              [HN, fN],
              [FN, fN],
              [FN, rN],
              [HN, rN]
            ])
            for (let HN = 0; HN < 3; HN++) {
              const FN = tN[3 * (4 * KN + nN) + HN],
                fN = tN[3 * (4 * KN + ON) + HN];
              NN.push((FN + (fN - FN) * uN) * VN / 2 + eN[HN])
            }
          for (const NN of ON) nN.push(dN + NN)
        }
    }

    function fN(NN, nN, eN) {
      const tN = [nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2]],
        ON = [(NN[0] + nN[0]) / 2, (NN[1] + nN[1]) / 2, (NN[2] + nN[2]) / 2],
        VN = [];
      for (let uN = 0; uN < 3; uN++) {
        const KN = (uN + 1) % 3,
          HN = (uN + 2) % 3;
        for (const FN of [NN[KN], nN[KN]])
          for (const fN of [NN[HN], nN[HN]]) {
            const NN = [0, 0, 0],
              nN = [eN, eN, eN];
            NN[uN] = ON[uN], nN[uN] = tN[uN] + eN, NN[KN] = FN, NN[HN] = fN, VN.push([NN, nN])
          }
      }
      return VN
    }

    function rN(NN, nN, eN) {
      const tN = nN[0][0],
        ON = [],
        VN = [];
      for (const [uN, HN] of nN) KN(ON, VN, [uN[0] - tN[0], uN[1] - tN[1], uN[2] - tN[2]], HN);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function dN(NN, nN, eN, tN) {
      const ON = [],
        VN = [];
      for (const [uN, HN, FN, fN, rN, dN] of nN) KN(ON, VN, [fN + .5, rN + .5, dN + .5], [uN, HN, FN]);
      return NN.createGameMesh({
        positions: ON,
        indices: VN
      }, eN, tN)
    }

    function LN(NN, nN, eN, VN, uN) {
      let [KN, HN, FN] = eN, [fN, rN, dN] = VN;
      const LN = NN.length / 3;
      for (let ON = 4 * uN; ON < 4 * uN + 4; ON++) NN.push(tN[3 * ON] * fN / 2 + KN, tN[3 * ON + 1] * rN / 2 + HN, tN[3 * ON + 2] * dN / 2 + FN);
      for (const tN of ON) nN.push(LN + tN)
    }
  },
  43977: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      g: () => HN,
      k: () => uN,
      o: () => FN,
      p: () => fN
    });
    var tN = eN(43979),
      ON = eN(42750);
    const VN = .35,
      uN = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KN = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      HN = [.95, .2, .15];
    class FN {
      constructor() {
        this.groups = []
      }
      add(NN, nN, eN, ON, VN) {
        let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tN.c;
        for (const tN of this.groups)
          if (dN(tN, ON, VN)) return tN.cells.push(NN, nN, eN), void tN.boxes.push(uN);
        this.groups.push({
          rgb: ON,
          look: VN,
          cells: [NN, nN, eN],
          boxes: [uN]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class fN {
      constructor(NN) {
        this.api = NN, this.shown = []
      }
      show(NN) {
        const nN = [];
        for (const eN of NN) {
          const NN = this.shown.findIndex((NN => {
            let {
              group: nN
            } = NN;
            return dN(nN, eN.rgb, eN.look) && LN(nN, eN)
          })); - 1 === NN ? nN.push(this.build(eN)) : (nN.push(this.shown[NN]), this.shown.splice(NN, 1))
        }
        this.dispose(), this.shown = nN
      }
      dispose() {
        for (const {
            meshes: NN
          }
          of this.shown)
          for (const nN of NN) this.api.disposeGameMesh(nN);
        this.shown = []
      }
      build(NN) {
        const {
          rgb: nN,
          look: eN,
          boxes: tN
        } = NN, uN = [nN[0] + (1 - nN[0]) * VN, nN[1] + (1 - nN[1]) * VN, nN[2] + (1 - nN[2]) * VN], KN = [this.buildMesh(NN.cells, nN, eN.alpha, ((NN, nN, ON, VN) => {
          rN(NN, nN, ON, tN[VN], eN.size, !1)
        })), this.buildMesh(NN.cells, uN, eN.alpha, ((NN, nN, ON, VN) => {
          rN(NN, nN, ON, tN[VN], eN.size, !0)
        }))];
        return eN.crossed && KN.push(this.buildMesh(NN.cells, nN, .9, ((NN, nN, tN) => {
          (0, ON.p)(NN, nN, tN, eN.size + .01, .12)
        }))), {
          group: NN,
          meshes: KN
        }
      }
      buildMesh(NN, nN, eN, tN) {
        const ON = [NN[0], NN[1], NN[2]],
          VN = [],
          uN = [];
        for (let KN = 0; KN < NN.length; KN += 3) tN(VN, uN, [NN[KN] - ON[0] + .5, NN[KN + 1] - ON[1] + .5, NN[KN + 2] - ON[2] + .5], KN / 3);
        return this.api.createGameMesh({
          positions: VN,
          indices: uN
        }, {
          rgb: [nN[0], nN[1], nN[2]],
          alpha: eN
        }, ON)
      }
    }

    function rN(NN, nN, eN, tN, VN, uN) {
      for (let KN = 0; KN < tN.length; KN += 6) {
        const HN = [0, 0, 0],
          FN = [0, 0, 0];
        for (let NN = 0; NN < 3; NN++) HN[NN] = eN[NN] + ((tN[KN + NN] + tN[KN + NN + 3]) / 2 - .5) * VN, FN[NN] = (tN[KN + NN + 3] - tN[KN + NN]) * VN;
        (0, ON.i)(NN, nN, HN, FN, uN)
      }
    }

    function dN(NN, nN, eN) {
      return NN.rgb[0] === nN[0] && NN.rgb[1] === nN[1] && NN.rgb[2] === nN[2] && NN.look === eN
    }

    function LN(NN, nN) {
      if (NN.cells.length !== nN.cells.length) return !1;
      for (let eN = 0; eN < NN.cells.length; eN++)
        if (NN.cells[eN] !== nN.cells[eN]) return !1;
      return NN.boxes.every(((NN, eN) => NN === nN.boxes[eN]))
    }
  },
  43983: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => ht
    });
    const tN = [0, 90, 180, 270],
      ON = "plotsBlueprintRequest";
    var VN = eN(77),
      uN = eN(4036),
      KN = eN(21),
      HN = eN(1791),
      FN = eN(2400),
      fN = eN(1441),
      rN = eN(1354),
      dN = eN.n(rN),
      LN = eN(2004),
      BN = eN(43992),
      jN = eN(40798),
      TN = eN(1709),
      hN = eN(2573),
      RN = eN(2392),
      XN = eN(5881),
      YN = eN(2152);

    function gN() {}
    const JN = (0, VN.createContext)({
      hint: null,
      journalRef: gN,
      placementCardRef: gN,
      buildRef: gN
    });
    var iN = eN(27);
    const wN = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ZN = {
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
      bN = ["small", "medium", "large"].flatMap((NN => wN.flat().filter((nN => ZN[nN].tier === NN))));

    function GN(NN) {
      return ZN[NN]
    }
    const sN = new Map(wN.flatMap((NN => NN.slice(1).map(((nN, eN) => [nN, NN[eN]])))));

    function cN(NN) {
      var nN;
      return null !== (nN = sN.get(NN)) && void 0 !== nN ? nN : null
    }
    const oN = {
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

    function yN(NN, nN) {
      const eN = new Set(NN),
        tN = function(NN) {
          const nN = new Set(NN);
          return new Set(bN.filter((NN => {
            const eN = cN(NN);
            return null === eN || nN.has(eN)
          })))
        }(eN);
      return bN.map((NN => {
        const ON = NN === nN;
        if (eN.has(NN)) return {
          id: NN,
          active: ON,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const VN = oN[NN],
          uN = void 0 === VN || VN.firstBuild && eN.size > 0 ? null : VN.key;
        return tN.has(NN) ? {
          id: NN,
          active: ON,
          note: uN,
          state: "open",
          unlockedBy: null
        } : {
          id: NN,
          active: ON,
          note: uN,
          state: "locked",
          unlockedBy: cN(NN)
        }
      }))
    }
    const CN = "plotsJournalChanged";
    class MN {
      constructor(NN, nN) {
        this.api = NN, this.placement = nN, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Yr(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = NN => {
          this.placement.start(NN), (0, uN.k)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(ON, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      vr(NN) {
        let [, nN, eN] = NN;
        this.pages = yN(nN, eN), iN.k.dr(CN, this.pages, !0)
      }
      openFromServer(NN) {
        let [, nN] = NN;
        this.openRequested = nN, this.kr()
      }
      kr() {
        const NN = this.openRequested;
        null === NN || KN.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, LN.s)() || (0, YN.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = NN, (0, uN.D)()))
      }
      Yr(NN) {
        this.reported.has(NN) || (this.reported.add(NN), this.api.sendMessageToServer(ON, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: NN
        }))
      }
    }
    var DN = eN(1521);
    const pN = "KeyJ";

    function vN(NN) {
      let {
        journal: nN
      } = NN;
      const eN = (0, HN.f)(CN, nN.getPages()),
        {
          isTouchScreen: tN
        } = (0, KN.s)(["isTouchScreen"]),
        {
          t: ON
        } = (0, fN.D)(),
        FN = (0, VN.useContext)(JN),
        rN = null !== eN;
      return (0, VN.useEffect)((() => rN ? (0, BN.b)(pN) : void 0), [rN]), (0, XN.d)((NN => rN && NN.code === pN && !NN.repeat && !(0, YN.isTypingInInput)()), (NN => {
        (0, LN.W)(NN, !0, uN.D)
      })), null === eN ? null : (0, DN.jsx)(jN.g, {
        placement: "topRight",
        children: (0, DN.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, DN.jsxs)("button", {
            ref: FN.journalRef,
            type: "button",
            className: dN()("PlotsJournalButton SmallTextBold", {
              Touch: tN
            }),
            onClick: uN.D,
            children: [(0, DN.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, DN.jsx)(hN.e, {
                itemName: "Book",
                amount: 0
              })
            }), ON("plotsGame:journalButton"), !tN && (0, DN.jsx)(RN.b, {
              className: "PlotsJournalButtonKey",
              keyCode: pN
            }), "openJournal" === FN.hint && (0, DN.jsx)(TN.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var IN = eN(12141);
    const SN = [0, 90, 180, 270],
      kN = /^(meta\|rot\d)\|([lrud]+)$/,
      UN = "nesw",
      QN = /^meta\|([nesw]*)\|?(Stacked)?$/,
      lN = function(NN) {
        const nN = new WeakMap;
        return (eN, tN) => {
          let ON = nN.get(eN);
          return void 0 === ON && (ON = NN(eN, tN), nN.set(eN, ON)), ON
        }
      }((NN => new xN(NN)));
    class xN {
      constructor(NN) {
        this.blockMetadata = NN, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const nN = new Set(Object.keys(NN).map((nN => NN[nN].id)));
        nN.add(0), this.maxBlockId = Math.max(...nN)
      }
      static
      for (NN) {
        return lN(NN)
      }
      getBlockIdMapping(NN, nN) {
        const eN = this.getBlockIdMappingKey(NN, nN);
        let tN = this.blockIdMappings.get(eN);
        return void 0 === tN && SN.includes(NN) && (tN = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, NN, nN), this.blockIdMappings.set(eN, tN)), tN
      }
      turnBlockId(NN, nN, eN) {
        return this.mapBlockId(this.blockMetadata[NN], nN, this.getRotationMapping(nN, eN), eN)
      }
      getBlockIdMappingKey(NN, nN) {
        return `r${NN}|m${Number(nN)}`
      }
      createBlockIdMapping(NN, nN, eN, tN) {
        const ON = new Uint16Array(nN + 1),
          VN = this.getRotationMapping(eN, tN);
        for (const uN in NN) {
          const nN = NN[uN];
          ON[nN.id] = this.mapBlockId(nN, eN, VN, tN)
        }
        return ON
      }
      getRotationMapping(NN, nN) {
        const eN = Math.round(NN / 90),
          tN = new Uint8Array(4);
        for (let ON = 0; ON < 4; ON++) tN[ON] = (4 + ON - eN) % 4;
        if (nN) {
          let NN = tN[0];
          tN[0] = tN[1], tN[1] = NN, NN = tN[2], tN[2] = tN[3], tN[3] = NN
        }
        return tN
      }
      mapBlockId(NN, nN, eN, tN) {
        var ON;
        const {
          blockMetadata: VN
        } = this, uN = Math.round(nN / 90), {
          id: KN,
          meta: HN
        } = NN, {
          rot: FN,
          rootName: fN,
          metaStr: rN
        } = HN;
        let dN;
        const [, LN, BN] = null !== (ON = QN.exec(rN)) && void 0 !== ON ? ON : [];
        if (void 0 !== LN) {
          var jN, TN;
          dN = null !== (jN = null === (TN = VN[`${fN}|meta|${[UN.split("").filter(((NN,nN)=>LN.split("").some((NN=>{const eN=UN.indexOf(NN);return((tN?3-eN:eN)+uN)%4===nN})))).join(""),BN].filter(Boolean).join("|")}`]) || void 0 === TN ? void 0 : TN.id) && void 0 !== jN ? jN : KN
        } else if (null === FN) dN = KN;
        else {
          var hN, RN;
          const NN = eN[FN - 1] + 1;
          let nN = rN.replace(`rot${FN}`, `rot${NN}`);
          tN && HN.stairsCorner && (nN = nN.replace(/(Left|Right)$/, (NN => "Left" === NN ? "Right" : "Left"))), tN && "Chest" === fN && (nN = nN.replace(/\|(left|right)$/, ((NN, nN) => "left" === nN ? "|right" : "|left")));
          const ON = kN.exec(nN);
          if (tN && null !== ON) {
            const NN = "lrud".split("").filter((NN => ON[2].includes("l" === NN ? "r" : "r" === NN ? "l" : NN)));
            nN = `${ON[1]}|${NN.join("")}`
          }
          const uN = `${fN}|${nN}`;
          if (dN = null !== (hN = null === (RN = VN[uN]) || void 0 === RN ? void 0 : RN.id) && void 0 !== hN ? hN : null, null === dN) {
            const NN = VN[fN];
            dN = NN.rootMetaDesc === uN ? NN.id : KN
          }
        }
        return dN
      }
    }

    function aN(NN, nN, eN) {
      let {
        xRotationMappedOrigin: tN,
        shouldSwapXZ: ON
      } = eN;
      const VN = ON ? nN : NN;
      return null === tN ? VN : tN - VN
    }

    function PN(NN, nN, eN) {
      let {
        zRotationMappedOrigin: tN,
        shouldSwapXZ: ON
      } = eN;
      const VN = ON ? NN : nN;
      return null === tN ? VN : tN - VN
    }
    const EN = {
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
      mN = new Map;

    function WN(NN, nN) {
      const eN = `${NN}|${nN}`;
      let tN = mN.get(eN);
      if (void 0 === tN) {
        const {
          size: ON,
          palette: VN,
          layers: uN
        } = EN[NN], KN = 90 === nN || 270 === nN, [HN, FN] = KN ? [ON[2], ON[0]] : [ON[0], ON[2]], fN = function(NN, nN, eN) {
          let tN = null,
            ON = null,
            VN = !1;
          switch (NN) {
            case 0:
              break;
            case 90:
              tN = nN - 1, VN = !0;
              break;
            case 180:
              tN = nN - 1, ON = eN - 1;
              break;
            case 270:
              ON = eN - 1, VN = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${NN}`)
          }
          return {
            xRotationMappedOrigin: tN,
            zRotationMappedOrigin: ON,
            shouldSwapXZ: VN
          }
        }(nN, HN, FN), rN = xN.for(IN.j), dN = VN.map((NN => (0, IN.h)(rN.turnBlockId((0, IN.m)(NN), nN, !1)))), LN = [];
        uN.forEach(((NN, nN) => {
          NN.split(" ").forEach(((NN, eN) => {
            for (let tN = 0; tN < NN.length; tN++)
              if ("." !== NN[tN]) {
                const ON = [aN(tN, eN, fN), nN, PN(tN, eN, fN)];
                LN.push({
                  offset: ON,
                  block: dN[NN.charCodeAt(tN) - "a".charCodeAt(0)]
                })
              }
          }))
        })), tN = {
          size: [HN, ON[1], FN],
          cells: LN
        }, mN.set(eN, tN)
      }
      return tN
    }
    const zN = "plotsBuildProgressChanged",
      qN = new Map;

    function AN(NN, nN, eN) {
      let tN = 0,
        ON = 0;
      return function(NN) {
        let nN = qN.get(NN);
        if (void 0 === nN) {
          const tN = [];
          for (const {
              offset: nN
            }
            of WN(NN, 0).cells) {
            var eN;
            tN[nN[1]] = (null !== (eN = tN[nN[1]]) && void 0 !== eN ? eN : 0) + 1
          }
          nN = tN, qN.set(NN, nN)
        }
        return nN
      }(NN).forEach(((NN, eN) => {
        tN += NN, eN > nN && (ON += NN)
      })), {
        id: NN,
        filled: tN - ON - eN,
        total: tN
      }
    }
    class Nn {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(NN) {
        this.shown = NN, this.topOpen = 0, null === NN && this.dr(null)
      }
      update(NN, nN, eN) {
        const tN = this.shown;
        null !== tN && (NN >= nN && (this.topOpen = eN), this.dr(AN(tN.id, nN - tN.y, NN >= nN ? eN : this.topOpen + eN)))
      }
      dr(NN) {
        const nN = this.progress;
        (null === NN || void 0 === NN ? void 0 : NN.id) === (null === nN || void 0 === nN ? void 0 : nN.id) && (null === NN || void 0 === NN ? void 0 : NN.filled) === (null === nN || void 0 === nN ? void 0 : nN.filled) && (null === NN || void 0 === NN ? void 0 : NN.total) === (null === nN || void 0 === nN ? void 0 : nN.total) || (this.progress = NN, iN.k.dr(zN, NN, !0))
      }
    }
    const nn = "plotsPlotChanged",
      en = "plotsGuideChanged",
      tn = "plotsGuideDone";
    class On {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(NN) {
        this.plot = NN, iN.k.dr(nn, NN, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(NN) {
        this.guide = NN, iN.k.dr(en, NN, !0)
      }
      receiveGuideDone() {
        iN.k.dr(tn, void 0, !0)
      }
    }
    var Vn = eN(1507),
      un = eN(42822),
      Kn = eN(41056),
      Hn = eN(1837);

    function Fn(NN) {
      let {
        onSkip: nN,
        className: eN
      } = NN;
      const {
        t: tN
      } = (0, fN.D)();
      return (0, DN.jsx)("button", {
        type: "button",
        className: dN()("PlotsGuideSkipButton", eN),
        ...(0, Hn.e)(nN, "pointerup"),
        children: tN("tutorial:skip")
      })
    }

    function fn(NN) {
      let {
        target: nN,
        placement: eN,
        spotlight: tN = null,
        children: ON
      } = NN;
      const {
        t: uN
      } = (0, fN.D)(), KN = (0, VN.useRef)(nN);
      return KN.current = nN, (0, Vn.p)("popup", KN, null === tN ? null : tN.onSkip, null !== tN, null, "controller:menusSkipTutorial"), (0, DN.jsxs)(Kn.e, {
        target: nN,
        placement: eN,
        className: dN()("PlotsGuideBubble", {
          Passive: null === tN
        }),
        spotlight: null !== tN,
        spotlightMargin: 30,
        children: [(0, DN.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, DN.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: un,
            alt: "",
            draggable: !1
          }), (0, DN.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: uN("plotsGame:maverickName")
          }), null !== tN && (0, DN.jsx)(Fn, {
            onSkip: tN.onSkip
          })]
        }), (0, DN.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: ON
        })]
      })
    }

    function rn(NN) {
      let {
        className: nN,
        icon: eN,
        title: tN,
        children: ON
      } = NN;
      return (0, DN.jsxs)("div", {
        className: dN()("PlotsCard", nN),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, DN.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, DN.jsx)(TN.d, {
            name: eN
          })
        }), (0, DN.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, DN.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: tN
          }), ON]
        })]
      })
    }

    function dn(NN) {
      let {
        progress: nN,
        goal: eN
      } = NN;
      const tN = Math.min(nN, eN);
      return (0, DN.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, DN.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eN,
          "aria-valuenow": tN,
          children: (0, DN.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${tN/eN})`
            }
          })
        }), (0, DN.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [tN, "/", eN]
        })]
      })
    }

    function Ln(NN) {
      let {
        progress: nN,
        guide: eN
      } = NN;
      const {
        t: tN
      } = (0, fN.D)(), {
        isTouchScreen: ON
      } = (0, KN.s)(["isTouchScreen"]), VN = nN.filled < 5;
      return (0, DN.jsxs)(DN.Fragment, {
        children: [(VN || nN.total - nN.filled <= 5) && (0, DN.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, DN.jsx)("div", {
            ref: eN.bindHand,
            className: "PlotsGuideHand",
            children: (0, DN.jsx)(TN.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, DN.jsx)(jN.g, {
          placement: "bottom",
          children: (0, DN.jsxs)(rn, {
            icon: "hammer",
            title: tN(GN(nN.id).displayName.translationKey),
            children: [VN && (0, DN.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: ON ? tN("plotsGame:guideBuildTouch") : Bn(tN)
            }), (0, DN.jsx)(dn, {
              progress: nN.filled,
              goal: nN.total
            })]
          })
        })]
      })
    }

    function Bn(NN) {
      const nN = FN.s["alt-fire"][0];
      return "Mouse3" === nN ? NN("plotsGame:guideBuildRightClick") : NN("plotsGame:guideBuildKeys", {
        key: (0, FN.l)(nN)
      })
    }

    function jn() {
      return (0, DN.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, DN.jsx)(TN.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Tn = eN(1531),
      hn = eN(4917),
      Rn = eN(42712),
      Xn = eN(42637),
      Yn = eN(42382),
      gn = eN(41094),
      Jn = eN(12181),
      wn = eN(12198),
      Zn = eN(448),
      bn = eN(42023);
    const Gn = new Map([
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
      sn = [...gn.e.blockRemoveActionRoots, ...Yn.e, ...Jn.i, "Board", "Code Block", "Custom Lobby Block"],
      cn = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let yn = null;

    function Cn() {
      return yn ??= function() {
        const NN = Mn(),
          nN = Math.max(...NN.map((NN => IN.j[NN].id))) + 1,
          eN = new Int32Array(nN),
          tN = new Int32Array(nN),
          ON = new Uint8Array(nN).fill(1),
          VN = new Uint8Array(nN),
          uN = new Uint8Array(nN),
          KN = new Array(nN).fill("Air"),
          HN = new Map,
          FN = NN => {
            let nN = HN.get(NN);
            return void 0 === nN && (nN = HN.size + 1, HN.set(NN, nN)), nN
          },
          fN = new Set(sn);
        for (const dN of NN) {
          var rN;
          const {
            id: NN,
            meta: nN,
            altActionable: HN,
            canBePlacedOver: LN
          } = IN.j[dN];
          eN[NN] = FN(Dn(dN));
          const BN = nN.stairsCorner;
          if (null === BN) tN[NN] = eN[NN];
          else {
            const eN = BN.endsWith("Right");
            tN[NN] = FN(`${nN.rootName}|rot${eN?nN.rot%4+1:nN.rot}|${nN.halfblockPlacement}|${BN.replace("Right","Left")}`)
          }
          ON[NN] = LN ? 1 : 0, VN[NN] = HN || null !== nN.open || dN in bn.b || fN.has(nN.rootName) || void 0 !== (0, Yn.h)(nN.rootName) ? 1 : 0;
          const {
            rootName: jN
          } = nN;
          uN[NN] = null !== nN.open || Yn.e.includes(jN) || jN.includes("Bookshelf") || jN.includes("Mailbox") ? 1 : 0, KN[NN] = null !== (rN = (0, Xn.g)(NN)) && void 0 !== rN ? rN : jN
        }
        return {
          kinds: eN,
          shapes: tN,
          empty: ON,
          inUse: VN,
          ownAltActionMessage: uN,
          placingItems: KN
        }
      }(), yn
    }

    function Mn() {
      return Object.keys(IN.j).filter((NN => IN.j[NN].name === NN))
    }

    function Dn(NN) {
      var nN;
      const eN = IN.j[NN],
        {
          rootName: tN,
          rot: ON
        } = eN.meta,
        [, ...VN] = (null !== (nN = eN.rootMetaDesc) && void 0 !== nN ? nN : NN).split("|"),
        uN = VN.filter((NN => !("meta" === NN || cn.test(NN) || (0, wn.A)(eN) && /^[nesw]+$/.test(NN) || "single" === NN && !0 === IN.j[tN].connectedTexture || Jn.i.includes(tN) && /^[lrud]+$/.test(NN) || Zn.O.includes(tN) && /^(left|right)$/.test(NN))));
      return [tN, ...uN].map((NN => "fenceGate" === eN.model && NN === `rot${ON}` ? "rot" + ((ON - 1) % 2 + 1) : NN)).join("|")
    }

    function pn(NN, nN) {
      const {
        kinds: eN,
        shapes: tN
      } = Cn();
      return eN[NN] === eN[nN] || tN[NN] === tN[nN]
    }

    function vn(NN) {
      return 1 === Cn().empty[NN]
    }

    function In(NN) {
      return Cn().placingItems[NN]
    }

    function Sn(NN) {
      return Gn.get(IN.j[NN].meta.rootName)
    }
    var kn = eN(43979),
      Un = eN(888);
    class Qn {
      constructor(NN) {
        this.api = NN, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(NN) {
        const nN = Un.d.Gr;
        this.chunks = [];
        for (let eN = 0; eN < NN.length; eN += 3) {
          const tN = Math.floor(NN[eN] / nN),
            ON = Math.floor(NN[eN + 1] / nN),
            VN = Math.floor(NN[eN + 2] / nN);
          this.watches(tN, ON, VN) || this.chunks.push(tN, ON, VN)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const NN = performance.now();
        if (NN - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = NN;
        let nN = !1;
        for (let eN = 0; eN < this.chunks.length; eN += 3) {
          const NN = this.api.getChunkVersion(this.chunks[eN], this.chunks[eN + 1], this.chunks[eN + 2]);
          this.versions[eN / 3] !== NN && (this.versions[eN / 3] = NN, nN = !0)
        }
        return nN
      }
      watches(NN, nN, eN) {
        for (let tN = 0; tN < this.chunks.length; tN += 3)
          if (this.chunks[tN] === NN && this.chunks[tN + 1] === nN && this.chunks[tN + 2] === eN) return !0;
        return !1
      }
    }
    var xn = eN(43977);

    function an(NN, nN, eN, tN, ON) {
      if (!NN.isBlockInLoadedChunk(nN, tN - 6, eN) || !NN.isBlockInLoadedChunk(nN, tN + 6 + ON, eN) || !NN.canModifyBlockAt(nN, tN, eN)) return NaN;
      let VN = tN - 1;
      if (0 !== NN.getBlockId(nN, VN, eN)) {
        for (; VN < tN + 6 && 0 !== NN.getBlockId(nN, VN + 1, eN);) VN++;
        return VN
      }
      for (; VN > tN - 6;)
        if (VN--, 0 !== NN.getBlockId(nN, VN, eN)) return VN;
      return NaN
    }

    function Pn(NN, nN, eN, tN, ON) {
      let VN = 0;
      for (let uN = tN + 1; uN <= tN + ON; uN++) 0 !== NN.getBlockId(nN, uN, eN) && VN++;
      return VN
    }

    function En(NN) {
      const nN = new Map;
      for (const uN of NN) {
        var eN;
        if (Number.isNaN(uN)) return null;
        nN.set(uN, (null !== (eN = nN.get(uN)) && void 0 !== eN ? eN : 0) + 1)
      }
      let tN = NaN,
        ON = 0;
      for (const [uN, KN] of nN)(KN > ON || KN === ON && uN < tN) && (tN = uN, ON = KN);
      let VN = 0;
      for (const uN of NN) VN += Math.abs(uN - tN);
      return VN
    }

    function mn(NN, nN, eN, tN) {
      const {
        eye: ON,
        forward: VN,
        tanHalfFovX: uN,
        tanHalfFovY: KN
      } = NN, [HN, FN] = function(NN) {
        let [nN, eN, tN] = NN;
        const ON = Math.hypot(nN, tN),
          [VN, uN] = [tN / ON, -nN / ON];
        return [
          [VN, 0, uN],
          [eN * uN, tN * VN - nN * uN, -eN * VN]
        ]
      }(VN), [fN, rN] = [nN * uN, eN * KN], dN = VN[0] + fN * HN[0] + rN * FN[0], LN = VN[1] + rN * FN[1], BN = VN[2] + fN * HN[2] + rN * FN[2], jN = (tN - ON[1]) / LN;
      return jN > 0 && jN < 1 / 0 ? [ON[0] + jN * dN, ON[2] + jN * BN] : null
    }
    const Wn = "plotsBlueprintPlacementChanged",
      zn = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class qn {
      constructor(NN, nN) {
        this.api = NN, this.localPlayerId = nN, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = NN => {
          var nN, eN, tN, VN;
          const uN = null !== (nN = null === (eN = this.placing) || void 0 === eN ? void 0 : eN.rotation) && void 0 !== nN ? nN : 0,
            {
              size: KN
            } = WN(NN, uN),
            HN = this.api.EY(this.localPlayerId),
            [FN, fN] = null !== (tN = null !== (VN = function(NN, nN, eN, tN) {
              const [ON, VN, uN] = nN, [KN, HN, FN] = [Math.floor(eN[0]), Math.floor(eN[1]), Math.floor(eN[2])], fN = 6 + Math.max(ON, uN) / 2, [rN, dN] = [Math.ceil(fN + ON / 2), Math.ceil(fN + uN / 2)], [LN, BN] = [KN - rN, FN - dN], [jN, TN] = [2 * rN + 1, 2 * dN + 1], hN = new Float64Array(jN * TN), RN = new Uint16Array(jN * TN);
              for (let iN = 0; iN < jN; iN++)
                for (let nN = 0; nN < TN; nN++) {
                  const eN = an(NN, LN + iN, BN + nN, HN, VN);
                  hN[iN * TN + nN] = eN, Number.isNaN(eN) || (RN[iN * TN + nN] = Pn(NN, LN + iN, BN + nN, eN, VN))
                }
              const XN = Math.hypot(tN[0], tN[2]),
                YN = [];
              let gN = null,
                JN = 1 / 0;
              for (let iN = 0; iN + ON <= jN; iN++)
                for (let NN = 0; NN + uN <= TN; NN++) {
                  const [nN, VN] = [LN + iN, BN + NN], [HN, rN] = [nN + ON / 2 - eN[0], VN + uN / 2 - eN[2]], dN = Math.hypot(HN, rN);
                  if (dN > fN || KN >= nN - 2 && KN < nN + ON + 2 && FN >= VN - 2 && FN < VN + uN + 2) continue;
                  YN.length = 0;
                  let jN = 0;
                  for (let eN = 0; eN < ON; eN++)
                    for (let nN = 0; nN < uN; nN++) YN.push(hN[(iN + eN) * TN + NN + nN]), jN += RN[(iN + eN) * TN + NN + nN];
                  const wN = En(YN);
                  if (null === wN) continue;
                  const ZN = dN + 3 * (wN + jN) + (1 - (0 === XN ? 1 : (HN * tN[0] + rN * tN[2]) / (dN * XN))) / 2 * 6;
                  ZN < JN && (JN = ZN, gN = [nN, VN])
                }
              return gN
            }(this.api, KN, HN, this.camera.forward)) && void 0 !== VN ? VN : this.cornerOnTarget(KN)) && void 0 !== tN ? tN : [Math.floor(HN[0]) + 2, Math.floor(HN[2])];
          this.placing = {
            id: NN,
            rotation: uN,
            corner: [FN, this.playerLevel(), fN],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(ON, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: NN,
            rotation: nN,
            corner: eN
          } = this.placing, ON = tN[(tN.indexOf(nN) + 1) % tN.length], [VN, , uN] = WN(NN, nN).size, [KN, , HN] = WN(NN, ON).size;
          this.moveTo(eN[0] + Math.floor(VN / 2) - Math.floor(KN / 2), eN[2] + Math.floor(uN / 2) - Math.floor(HN / 2), ON)
        }, this.hoverAt = (NN, nN) => {
          this.placing.hover = [NN, nN], this.moveCentreTo(this.camera, NN, nN)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (NN, nN) => {
          const eN = this.placing,
            {
              eye: tN,
              forward: ON,
              tanHalfFovX: VN,
              tanHalfFovY: uN
            } = this.camera,
            KN = {
              eye: [tN[0], tN[1], tN[2]],
              forward: [ON[0], ON[1], ON[2]],
              tanHalfFovX: VN,
              tanHalfFovY: uN
            },
            HN = eN.corner[1],
            FN = mn(KN, NN, nN, HN);
          eN.hover = null, eN.drag = FN && {
            view: KN,
            ground: FN,
            corner: [eN.corner[0], eN.corner[2]],
            level: HN
          }
        }, this.dragTo = (NN, nN) => {
          const eN = this.placing.drag,
            tN = eN && mn(eN.view, NN, nN, eN.level);
          null !== eN && null !== tN && this.moveTo(eN.corner[0] + Math.round(tN[0] - eN.ground[0]), eN.corner[1] + Math.round(tN[1] - eN.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const NN = this.view;
          NN.waiting || (NN.blocked ? this.dr({
            ...NN,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const NN = this.placing,
            {
              id: nN,
              rotation: eN,
              corner: tN
            } = NN;
          this.api.sendMessageToServer(ON, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: nN,
            plotsCornerX: tN[0],
            plotsCornerY: tN[1],
            plotsCornerZ: tN[2],
            plotsRotation: eN
          }), NN.sent = {
            atMs: performance.now(),
            corner: [...tN],
            rotation: eN,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(ON, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Qn(NN), this.meshes = new xn.p(NN)
      }
      getView() {
        return this.view
      }
      kr() {
        const NN = this.placing;
        null !== NN && (null !== NN.sent && !NN.sent.timedOut && performance.now() - NN.sent.atMs > Rn.c ? (NN.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(NN) || this.chunkWatch.changed() || this.view.settled !== An(NN, this.view.blocked)) && this.update())
      }
      afterRender(NN) {
        ! function(NN, nN) {
          for (let eN = 0; eN < 3; eN++) nN.eye[eN] = NN.cameraPosition[eN], nN.forward[eN] = NN.cameraDirection[eN];
          nN.tanHalfFovX = NN.tanHalfFovX, nN.tanHalfFovY = NN.tanHalfFovY
        }(NN, this.camera);
        const nN = this.placing;
        null !== nN && null !== nN.hover && this.moveCentreTo(this.camera, nN.hover[0], nN.hover[1])
      }
      vr(NN) {
        const nN = this.placing;
        if (null === nN || null === nN.sent || "active" !== NN[0]) return;
        const {
          sent: eN
        } = nN, [, tN, ON, VN, uN, KN, HN] = NN;
        ON && tN === nN.id && HN === eN.rotation && VN === eN.corner[0] && uN === eN.corner[1] && KN === eN.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(NN) {
        let [nN, , eN] = NN;
        const tN = this.api.getTargetedBlock();
        if (null === tN) return null;
        const [ON, , VN] = tN.position;
        return [ON - Math.floor(nN / 2), VN - Math.floor(eN / 2)]
      }
      playerLevel() {
        var NN;
        const [nN, eN, tN] = this.api.EY(this.localPlayerId);
        if (null !== (NN = this.api.getLocalPlayerMovement()) && void 0 !== NN && NN.onGround) return Math.ceil(eN - .01);
        const [ON, VN, uN] = [Math.floor(nN), Math.floor(eN), Math.floor(tN)];
        for (let KN = VN; KN >= VN - 2; KN--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(ON, KN, uN))) return KN + 1;
        return VN
      }
      followPlayerLevel(NN) {
        if (Ne(NN)) return !1;
        const nN = this.playerLevel();
        return nN !== NN.corner[1] && (NN.corner[1] = nN, !0)
      }
      moveCentreTo(NN, nN, eN) {
        const tN = this.placing,
          ON = mn(NN, nN, eN, tN.corner[1]);
        if (null !== ON) {
          const [NN, , nN] = WN(tN.id, tN.rotation).size;
          this.moveTo(Math.round(ON[0] - NN / 2), Math.round(ON[1] - nN / 2))
        }
      }
      moveTo(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const tN = this.placing;
        if (Ne(tN)) return;
        const [ON, VN, uN] = tN.corner;
        if (this.centreOnPlot(ON, uN) && !this.centreOnPlot(NN, nN, eN))
          if (this.centreOnPlot(NN, uN, eN)) nN = uN;
          else {
            if (!this.centreOnPlot(ON, nN, eN)) return;
            NN = ON
          } NN === ON && nN === uN && eN === tN.rotation || (tN.rotation = eN, tN.corner = [NN, VN, nN], tN.moved = !0, tN.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: tN,
          corner: ON
        } = this.placing, [VN, , uN] = WN(tN, eN).size;
        return this.api.canModifyBlockAt(NN + Math.floor(VN / 2), ON[1], nN + Math.floor(uN / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.dr(null)
      }
      update() {
        const {
          id: NN,
          rotation: nN,
          corner: eN,
          refusals: tN
        } = this.placing, ON = new xn.o, VN = [];
        let uN = !1,
          KN = 0;
        for (const {
            offset: rN,
            block: dN
          }
          of WN(NN, nN).cells) {
          const [NN, nN, tN] = [eN[0] + rN[0], eN[1] + rN[1], eN[2] + rN[2]];
          VN.push(NN, nN, tN);
          const HN = !this.api.canModifyBlockAt(NN, nN, tN),
            FN = this.api.getBlockId(NN, nN, tN),
            fN = !vn(FN) && !pn(this.api.blockNameToBlockId(dN), FN);
          uN ||= HN, KN += fN ? 1 : 0, HN || fN ? ON.add(NN, nN, tN, xn.g, xn.e) : ON.add(NN, nN, tN, Sn(dN), zn, (0, kn.e)(dN))
        }
        this.chunkWatch.watch(VN), this.meshes.show(ON.toArray());
        const HN = this.view,
          FN = Ne(this.placing),
          fN = An(this.placing, uN);
        (null === HN || void 0 === HN ? void 0 : HN.id) === NN && HN.blocked === uN && HN.toClear === KN && HN.waiting === FN && HN.refusals === tN && HN.settled === fN || this.dr({
          id: NN,
          blocked: uN,
          toClear: KN,
          waiting: FN,
          refusals: tN,
          settled: fN
        })
      }
      dr(NN) {
        this.view = NN, iN.k.dr(Wn, NN, !0)
      }
    }

    function An(NN, nN) {
      let {
        moved: eN,
        stillSinceMs: tN
      } = NN;
      return !nN && performance.now() - tN >= (eN ? 1500 : 6e3)
    }

    function Ne(NN) {
      let {
        sent: nN
      } = NN;
      return null !== nN && !nN.timedOut
    }
    var ne = eN(6499);
    class ee {
      constructor(NN) {
        this.placement = NN, this.press = null
      }
      down(NN) {
        if (null !== this.press) return !1;
        const {
          id: nN,
          mouse: eN,
          x: tN,
          y: ON,
          atMs: VN
        } = NN;
        return this.press = {
          id: nN,
          mouse: eN,
          x: tN,
          y: ON,
          atMs: VN,
          moved: !1
        }, eN || this.placement.beginDrag(NN.ndcX, NN.ndcY), !0
      }
      move(NN) {
        const nN = this.press;
        null !== nN && nN.id === NN.id && (nN.moved ||= Math.hypot(NN.x - nN.x, NN.y - nN.y) > 8), NN.mouse ? this.placement.hoverAt(NN.ndcX, NN.ndcY) : (null === nN || void 0 === nN ? void 0 : nN.id) === NN.id && this.placement.dragTo(NN.ndcX, NN.ndcY)
      }
      up(NN) {
        const nN = this.press;
        (null === nN || void 0 === nN ? void 0 : nN.id) === NN.id && (this.move(NN), this.end(), !nN.moved && (nN.mouse || NN.atMs - nN.atMs <= 250) && this.placement.tap())
      }
      cancel(NN) {
        var nN;
        (null === (nN = this.press) || void 0 === nN ? void 0 : nN.id) === NN && this.end()
      }
      leave(NN) {
        let {
          id: nN,
          mouse: eN
        } = NN;
        eN && this.placement.endHover(), this.cancel(nN)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const te = "PlotsPlacementLayer";

    function Oe(NN) {
      let {
        placement: nN
      } = NN;
      return null === (0, HN.f)(Wn, nN.getView()) ? null : (0, DN.jsx)(Ve, {
        placement: nN
      })
    }

    function Ve(NN) {
      let {
        placement: nN
      } = NN;
      (0, ne.e)(!0, !0, te);
      const eN = (0, VN.useMemo)((() => new ee(nN)), [nN]);
      return (0, DN.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: NN => {
          "mouse" === NN.pointerType && 0 !== NN.button || !eN.down(ue(NN)) || NN.currentTarget.setPointerCapture(NN.pointerId)
        },
        onPointerMove: NN => {
          eN.move(ue(NN))
        },
        onPointerUp: NN => {
          eN.up(ue(NN))
        },
        onPointerCancel: NN => {
          eN.cancel(NN.pointerId)
        },
        onLostPointerCapture: NN => {
          eN.cancel(NN.pointerId)
        },
        onPointerLeave: NN => {
          eN.leave(ue(NN))
        },
        "aria-hidden": !0
      })
    }

    function ue(NN) {
      const {
        left: nN,
        top: eN,
        width: tN,
        height: ON
      } = NN.currentTarget.getBoundingClientRect();
      return {
        id: NN.pointerId,
        mouse: "mouse" === NN.pointerType,
        x: NN.clientX,
        y: NN.clientY,
        ndcX: (NN.clientX - nN) / tN * 2 - 1,
        ndcY: 1 - (NN.clientY - eN) / ON * 2,
        atMs: NN.timeStamp
      }
    }

    function Ke() {
      return (0, Tn.v)().some((NN => NN !== Tn.d && NN !== te))
    }
    const He = 2500;

    function Fe(NN) {
      let {
        hud: nN,
        guide: eN,
        tracker: tN,
        placement: ON,
        children: uN
      } = NN;
      const {
        t: rN
      } = (0, fN.D)(), {
        isTouchScreen: dN
      } = (0, KN.s)(["isTouchScreen"]), LN = (0, HN.f)(en, nN.getGuide()), BN = (0, HN.f)(nn, nN.getPlot()), jN = (0, HN.f)(zN, tN.get()), TN = function(NN) {
        const {
          openInGameMenuName: nN,
          openEverythingMenuName: eN,
          loadingOverlayVisible: tN
        } = (0, KN.s)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), ON = (0, hn.e)(), [uN, FN] = (0, VN.useState)(Ke);
        (0, VN.useEffect)((() => {
          const NN = () => {
            FN(Ke())
          };
          NN();
          const nN = (0, Tn.r)(NN),
            eN = (0, Tn.n)(NN);
          return () => {
            nN(), eN()
          }
        }), []);
        const fN = (0, HN.f)(Wn, NN.getView()),
          rN = "clientGame" === nN;
        return {
          hudHidden: ON || tN,
          journalOpen: rN,
          covered: uN || null !== eN || null !== nN && !rN,
          placing: null === fN ? null : fN.settled ? "placeBuild" : "placeSpot"
        }
      }(ON), hN = function(NN, nN, eN) {
        return "none" === NN[0] || eN.hudHidden || eN.journalOpen || eN.covered ? null : null !== eN.placing ? eN.placing : null !== nN ? "build" : "choose" === NN[1] ? "openJournal" : null
      }(LN, null === jN ? null : jN.id, TN), RN = function() {
        const [NN, nN] = (0, VN.useState)(null), [eN, tN] = (0, VN.useState)(!1);
        return (0, HN.e)(tn, (() => {
          nN(performance.now())
        })), (0, VN.useEffect)((() => {
          if (null === NN) return;
          const nN = window.setTimeout((() => {
              tN(!0)
            }), He),
            eN = window.setTimeout((() => {
              tN(!1)
            }), 7500);
          return () => {
            window.clearTimeout(nN), window.clearTimeout(eN)
          }
        }), [NN]), eN
      }() && !TN.hudHidden && !TN.covered && !TN.journalOpen && null === TN.placing, [XN, YN] = (0, VN.useState)(!1);
      (0, VN.useEffect)((() => {
        TN.journalOpen && YN(!0)
      }), [TN.journalOpen]);
      const [gN, iN] = (0, VN.useState)(null), [wN, ZN] = (0, VN.useState)(null), [bN, GN] = (0, VN.useState)(null), sN = (0, VN.useMemo)((() => ({
        hint: hN,
        journalRef: iN,
        placementCardRef: ZN,
        buildRef: GN
      })), [hN]), cN = "plot" === BN[0] && "own" === BN[5], oN = dN && !XN && cN ? {
        onSkip: eN.skip
      } : null;
      return (0, DN.jsxs)(JN.Provider, {
        value: sN,
        children: [uN, "openJournal" === hN && null !== gN && (0, DN.jsx)(fn, {
          target: gN,
          placement: "left",
          spotlight: oN,
          children: dN ? rN("plotsGame:guideOpenJournal") : rN("plotsGame:guideOpenJournalKeys", {
            key: (0, FN.l)(pN)
          })
        }), "placeSpot" === hN && null !== wN && (0, DN.jsxs)(DN.Fragment, {
          children: [dN && (0, DN.jsx)(jn, {}), (0, DN.jsx)(fn, {
            target: wN,
            placement: "top",
            children: rN(dN ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === hN && null !== bN && null !== wN && (0, DN.jsx)(fn, {
          target: dN ? bN : wN,
          placement: "top",
          children: rN(dN ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === hN && null !== jN && (0, DN.jsx)(Ln, {
          progress: jN,
          guide: eN
        }), RN && null !== gN && (0, DN.jsx)(fn, {
          target: gN,
          placement: "left",
          children: rN("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var fe = eN(42727),
      re = eN(42731);
    class de {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.nextCell = eN, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = NN => {
          this.hand = NN
        }
      }
      afterRender(NN) {
        const nN = this.hand;
        if (null === nN) return;
        const eN = this.nextCell.get();
        if (null === eN) return void(0, fe.g)(nN, !0);
        const tN = (0, re.b)(nN, NN, this.api.getPositionView(this.localPlayerId), eN, 1, 40);
        null !== tN && (0, fe.e)(nN, Math.round(100 * tN.x) / 100, Math.round(100 * tN.y) / 100)
      }
    }
    var Le = eN(1797),
      Be = eN(6488),
      je = eN(1229);
    const Te = {
        farm_hut: eN.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: eN.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: eN.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: eN.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: eN.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: eN.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: eN.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: eN.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: eN.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: eN.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: eN.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: eN.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      he = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Re = ["market_stand", "rusticHome_tent", "farm_hut"].map((NN => ({
        id: NN,
        blocks: WN(NN, 0).cells.length
      }))).sort(((NN, nN) => NN.blocks - nN.blocks)).map(((NN, nN) => ({
        ...NN,
        effortKey: he[nN]
      })));

    function Xe(NN) {
      let {
        onBuild: nN
      } = NN;
      const {
        t: eN
      } = (0, fN.D)();
      return (0, DN.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, DN.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, DN.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: eN("plotsGame:guidePickTitle")
          }), (0, DN.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, DN.jsx)("img", {
              src: un,
              alt: "",
              draggable: !1
            }), eN("plotsGame:guidePickNote")]
          }), (0, DN.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Re.map((NN => {
              let {
                id: tN,
                blocks: ON,
                effortKey: VN
              } = NN;
              return (0, DN.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, DN.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    nN(tN)
                  },
                  children: (0, DN.jsx)("img", {
                    src: Te[tN],
                    alt: "",
                    draggable: !1
                  })
                }), (0, DN.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, DN.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, DN.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: eN(GN(tN).displayName.translationKey)
                    }), (0, DN.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: eN(VN)
                    }), (0, DN.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: eN("plotsGame:journalBlocks", {
                        blocks: String(ON)
                      })
                    })]
                  }), (0, DN.jsx)(Le.m, {
                    onClick: () => {
                      nN(tN)
                    },
                    children: eN("plotsGame:placementBuild")
                  })]
                })]
              }, tN)
            }))
          })]
        })
      })
    }

    function Ye(NN) {
      let {
        direction: nN,
        disabled: eN,
        onTurn: tN
      } = NN;
      const {
        t: ON
      } = (0, fN.D)();
      return (0, DN.jsx)("div", {
        className: dN()("PlotsJournalArrow", nN),
        children: (0, DN.jsx)(Le.f, {
          disabled: eN,
          ariaLabel: ON("Forward" === nN ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            tN(nN)
          },
          children: (0, DN.jsx)(TN.d, {
            name: "angle-up"
          })
        })
      })
    }
    var ge = eN(5236);
    const Je = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function ie(NN) {
      let {
        page: nN,
        building: eN,
        onBuild: tN,
        onPutAway: ON
      } = NN;
      const {
        t: VN
      } = (0, fN.D)(), {
        displayName: uN,
        tier: KN
      } = GN(nN.id), HN = WN(nN.id, 0).cells.length, FN = "locked" === nN.state, rN = eN ? Le.f : Le.m;
      return (0, DN.jsxs)("article", {
        className: dN()("PlotsJournalPage", {
          Locked: FN
        }),
        children: [(0, DN.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: VN(uN.translationKey)
        }), (0, DN.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [VN(Je[KN]), " \xb7 ", VN("plotsGame:journalBlocks", {
            blocks: String(HN)
          })]
        }), (0, DN.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [bN.map((NN => (0, DN.jsx)("img", {
            className: dN()({
              Shown: NN === nN.id
            }),
            src: Te[NN],
            alt: "",
            draggable: !1
          }, NN))), "completed" === nN.state && (0, DN.jsx)("span", {
            className: "PlotsJournalStamp",
            children: VN("plotsGame:journalBuilt")
          }), FN && (0, DN.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, DN.jsx)(TN.d, {
              name: "lock"
            })
          })]
        }), null !== nN.note && (0, DN.jsx)("p", {
          className: "PlotsJournalNote",
          children: VN(nN.note)
        }), (0, DN.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === nN.state && (0, DN.jsx)("p", {
            className: "PlotsJournalHint",
            children: VN("plotsGame:journalLocked", {
              name: VN(GN(nN.unlockedBy).displayName.translationKey)
            })
          }), nN.active && (0, DN.jsxs)(DN.Fragment, {
            children: [(0, DN.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: VN("plotsGame:journalBuilding")
            }), (0, DN.jsx)(Le.h, {
              onClick: ON,
              children: VN("plotsGame:journalPutAway")
            })]
          }), !FN && !nN.active && (0, DN.jsx)(rN, {
            onClick: () => {
              tN(nN.id)
            },
            children: VN("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function we(NN) {
      let {
        className: nN,
        page: eN,
        hidden: tN,
        building: ON,
        journal: uN
      } = NN;
      const KN = (0, VN.useRef)(null);
      return (0, ge.b)(KN, tN), (0, DN.jsxs)("div", {
        ref: KN,
        className: dN()("PlotsJournalSide", nN),
        children: [void 0 !== eN && (0, DN.jsx)(ie, {
          page: eN,
          building: ON,
          onBuild: uN.build,
          onPutAway: uN.putAway
        }), void 0 === eN && (0, DN.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Ze = eN(2378);

    function be(NN) {
      return Math.cos((0, Ze.i)(NN))
    }

    function Ge(NN) {
      return (0, Ze.B)(Math.acos(Zn.d.clamp(NN, -1, 1)))
    }

    function se(NN, nN, eN, tN, ON) {
      const VN = Math.abs(nN - NN),
        uN = (0, Ze.B)(ON / (eN * Math.abs(Math.sin((0, Ze.i)(NN))))),
        KN = 450 * Math.min(1, VN / tN),
        HN = uN > 0 ? 3 * VN / uN : 1 / 0;
      return Math.round(Math.max(120, Math.min(KN, HN)))
    }
    class ce {
      constructor() {
        this.samples = []
      }
      add(NN, nN) {
        for (this.samples.push({
            x: NN,
            at: nN
          }); nN - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const NN = this.samples[0],
          nN = this.samples[this.samples.length - 1];
        return nN.at > NN.at ? (nN.x - NN.x) / (nN.at - NN.at) : 0
      }
    }
    var oe = eN(4658);

    function ye(NN) {
      return Ge(new DOMMatrixReadOnly(getComputedStyle(NN).transform).m11)
    }

    function Ce(NN, nN) {
      NN.style.transform = `rotateY(${-nN}deg)`, NN.classList.add("Turning")
    }

    function Me(NN, nN, eN) {
      const [tN, ON] = (0, VN.useState)(eN), uN = (0, VN.useRef)(null), KN = (0, VN.useRef)(null), HN = (0, VN.useRef)({
        Forward: null,
        Back: null
      }), FN = nN ? 2 : 1, fN = nN ? 180 : 90, rN = tN - tN % FN, dN = rN > 0, LN = rN + FN < NN, BN = (0, VN.useCallback)((() => {
        const NN = KN.current;
        return null === NN ? rN : (KN.current = null, NN.animation.cancel(), (nN = HN.current[NN.direction]).style.transform = "", nN.classList.remove("Turning"), null === NN.next ? rN : (ON(NN.next), NN.next));
        var nN
      }), [rN]), jN = (0, VN.useCallback)(((NN, nN, eN, tN) => {
        const ON = HN.current[NN],
          VN = ye(ON),
          uN = nN === ("Forward" === NN) ? fN : 0;
        Ce(ON, uN);
        const rN = ON.animate([{
          transform: `rotateY(${-VN}deg)`
        }, {
          transform: `rotateY(${-uN}deg)`
        }], {
          duration: (0, oe.b)() ? 0 : se(VN, uN, ON.offsetWidth, fN, uN > VN ? -eN : eN),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        KN.current = {
          direction: NN,
          animation: rN,
          next: nN ? tN + ("Forward" === NN ? FN : -FN) : null
        }, rN.onfinish = () => {
          var NN;
          (null === (NN = KN.current) || void 0 === NN ? void 0 : NN.animation) === rN && BN()
        }
      }), [FN, fN, BN]), TN = (0, VN.useCallback)((nN => {
        if (null !== uN.current) return;
        const eN = BN();
        ("Forward" === nN ? eN + FN < NN : eN > 0) && jN(nN, !0, 0, eN)
      }), [BN, jN, FN, NN]);
      (0, VN.useEffect)((() => () => {
        var NN;
        null === (NN = KN.current) || void 0 === NN || NN.animation.cancel()
      }), []), (0, VN.useEffect)((() => {
        const NN = NN => {
          var nN;
          NN.pointerId !== (null === (nN = uN.current) || void 0 === nN ? void 0 : nN.pointerId) || uN.current.following || (uN.current = null)
        };
        return window.addEventListener("pointerup", NN), () => {
          window.removeEventListener("pointerup", NN)
        }
      }), []);
      const hN = (NN, nN, eN) => {
          const tN = function(NN, nN, eN, tN) {
            return (NN < 0 ? eN : tN) ? Zn.d.clampAbs(NN, nN) : Math.sign(NN) * nN * (1 - 1 / (.55 * Math.abs(NN) / nN + 1))
          }(NN.base + eN, FN * NN.width, LN, dN);
          return "Forward" === nN ? Math.min(tN, 0) : Math.max(tN, 0)
        },
        RN = (NN, nN) => {
          const eN = uN.current;
          if (uN.current = null, null === eN.direction) return;
          eN.speed.add(NN, nN);
          const tN = eN.speed.get(),
            ON = hN(eN, eN.direction, NN - eN.x);
          jN(eN.direction, null !== function(NN, nN, eN, tN, ON) {
            if (Math.abs(nN) >= .3 ? Math.sign(nN) !== Math.sign(NN) : Math.abs(NN) < .5 * eN) return null;
            const VN = NN < 0 ? "Forward" : "Back";
            return ("Forward" === VN ? tN : ON) ? VN : null
          }(ON, tN, FN * eN.width, LN, dN), tN, rN)
        },
        XN = {
          onPointerDown: NN => {
            var nN;
            if (!NN.isPrimary || 0 !== NN.button || null !== KN.current && null !== NN.target.closest("button")) return;
            const eN = new ce;
            eN.add(NN.clientX, NN.timeStamp);
            const tN = HN.current.Forward.offsetWidth,
              ON = KN.current;
            KN.current = null;
            let VN = 0;
            if (null !== ON) {
              const nN = HN.current[ON.direction],
                eN = ye(nN);
              ON.animation.cancel(), Ce(nN, eN), VN = function(NN, nN, eN, tN) {
                return (NN < 0 ? eN : tN) ? NN : Math.sign(NN) * nN * (1 / (1 - Math.min(Math.abs(NN) / nN, .99)) - 1) / .55
              }(function(NN, nN, eN, tN) {
                return eN * (be(nN) - be("Forward" === NN ? 0 : tN))
              }(ON.direction, eN, tN, fN), FN * tN, LN, dN), NN.currentTarget.setPointerCapture(NN.pointerId)
            }
            uN.current = {
              pointerId: NN.pointerId,
              x: NN.clientX,
              y: NN.clientY,
              base: VN,
              width: tN,
              following: null !== ON,
              direction: null !== (nN = null === ON || void 0 === ON ? void 0 : ON.direction) && void 0 !== nN ? nN : null,
              speed: eN
            }
          },
          onPointerMove: NN => {
            const nN = uN.current;
            if (null === nN || NN.pointerId !== nN.pointerId) return;
            if (0 === NN.buttons) return void RN(NN.clientX, NN.timeStamp);
            const eN = NN.clientX - nN.x;
            !nN.following && function(NN, nN) {
              return Math.abs(NN) > 8 && Math.abs(NN) > Math.abs(nN)
            }(eN, NN.clientY - nN.y) && (nN.following = !0, nN.direction = eN < 0 ? "Forward" : "Back", NN.currentTarget.setPointerCapture(NN.pointerId)), null !== nN.direction && (nN.speed.add(NN.clientX, NN.timeStamp), Ce(HN.current[nN.direction], function(NN, nN, eN, tN) {
              const ON = eN * be("Forward" === NN ? 0 : tN) + nN;
              return Zn.d.clamp(Ge(ON / eN), 0, tN)
            }(nN.direction, hN(nN, nN.direction, eN), nN.width, fN)))
          },
          onPointerUp: NN => {
            var nN;
            NN.pointerId === (null === (nN = uN.current) || void 0 === nN ? void 0 : nN.pointerId) && RN(NN.clientX, NN.timeStamp)
          },
          onPointerCancel: NN => {
            const nN = uN.current;
            NN.pointerId === (null === nN || void 0 === nN ? void 0 : nN.pointerId) && (uN.current = null, null !== nN.direction && jN(nN.direction, !1, 0, rN))
          }
        };
      return {
        first: rN,
        step: FN,
        canGoBack: dN,
        canGoForward: LN,
        turnPage: TN,
        leaves: HN,
        pagesHandlers: XN
      }
    }

    function De(NN, nN) {
      return NN > nN && NN >= 600
    }

    function pe(NN) {
      let {
        journal: nN,
        hud: eN,
        guide: tN
      } = NN;
      const {
        t: ON
      } = (0, fN.D)(), KN = (0, HN.f)(CN, nN.getPages()), FN = (0, HN.f)(en, eN.getGuide()), rN = KN.find((NN => NN.active)), LN = (BN = FN, jN = void 0 === rN ? null : rN.id, "active" === BN[0] && null === jN);
      var BN, jN;
      const TN = (0, je.n)(De),
        {
          first: hN,
          step: RN,
          canGoBack: gN,
          canGoForward: JN,
          turnPage: iN,
          leaves: wN,
          pagesHandlers: ZN
        } = Me(KN.length, TN, (() => function(NN) {
          const nN = NN.findIndex((NN => NN.active));
          return -1 !== nN ? nN : Math.max(0, NN.findIndex((NN => "open" === NN.state)))
        }(KN)));
      (0, VN.useEffect)((() => {
        nN.onOpened()
      }), [nN]), (0, XN.d)((NN => !LN && ("ArrowLeft" === NN.code || "ArrowRight" === NN.code) && !(0, YN.isTypingInInput)()), (NN => {
        NN.stopPropagation(), iN("ArrowLeft" === NN.code ? "Back" : "Forward")
      }));
      const bN = void 0 !== rN,
        GN = (NN, eN, tN) => (0, DN.jsx)(we, {
          className: NN,
          page: eN >= 0 && eN < KN.length ? KN[eN] : void 0,
          hidden: tN,
          building: bN,
          journal: nN
        });
      return (0, DN.jsx)(Be.c, {
        close: uN.n,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, DN.jsxs)("section", {
          className: dN()("PlotsJournal", {
            Spread: TN
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": ON("plotsGame:journalTitle"),
          children: [(0, DN.jsx)(Le.i, {
            className: "PlotsJournalClose",
            onClick: uN.n
          }), "active" === FN[0] && (0, DN.jsx)(Fn, {
            className: "PlotsJournalGuideSkip",
            onSkip: tN.skip
          }), LN && (0, DN.jsx)(Xe, {
            onBuild: nN.build
          }), !LN && (0, DN.jsx)(Ye, {
            direction: "Back",
            disabled: !gN,
            onTurn: iN
          }), (0, DN.jsx)("div", {
            hidden: LN,
            className: "PlotsJournalBookPages",
            ...ZN,
            children: (0, DN.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [TN && GN("Left", hN - 2, !0), GN("Right", hN + 2 * RN - 1, !0), (0, DN.jsxs)("div", {
                ref: NN => {
                  wN.current.Back = NN
                },
                className: "PlotsJournalLeaf Back",
                children: [GN("Recto", hN - 1, !0), TN && GN("Verso", hN, !1)]
              }), (0, DN.jsxs)("div", {
                ref: NN => {
                  wN.current.Forward = NN
                },
                className: "PlotsJournalLeaf Forward",
                children: [GN("Recto", hN + RN - 1, !1), TN && GN("Verso", hN + RN, !0)]
              })]
            })
          }), !LN && (0, DN.jsx)(Ye, {
            direction: "Forward",
            disabled: !JN,
            onTurn: iN
          })]
        })
      })
    }

    function ve(NN, nN, eN, tN, ON) {
      const VN = Math.hypot(...nN.dir);
      if (!Number.isFinite(VN) || 0 === VN) return -1;
      const {
        from: uN,
        reach: KN,
        solid: HN
      } = nN, FN = [nN.dir[0] / VN, nN.dir[1] / VN, nN.dir[2] / VN], fN = null === HN ? KN : Math.min(KN, function(NN, nN, eN) {
        const tN = Ie(NN, nN, eN);
        if (tN !== 1 / 0) return tN;
        return (eN[0] + .5 - NN[0]) * nN[0] + (eN[1] + .5 - NN[1]) * nN[1] + (eN[2] + .5 - NN[2]) * nN[2]
      }(uN, FN, HN) + .75);
      let rN = -1,
        dN = 1 / 0,
        LN = 1 / 0;
      for (let BN = 0; BN < NN.length; BN += 4) {
        const nN = [NN[BN], NN[BN + 1], NN[BN + 2]],
          VN = ON(BN) ? KN : fN;
        let HN = -1,
          jN = Ie(uN, FN, nN);
        if (jN > VN) {
          const NN = [nN[0] + .5 - uN[0], nN[1] + .5 - uN[1], nN[2] + .5 - uN[2]];
          if (jN = NN[0] * FN[0] + NN[1] * FN[1] + NN[2] * FN[2], jN <= 0 || jN > VN) continue;
          if (HN = Math.hypot(NN[0] - jN * FN[0], NN[1] - jN * FN[1], NN[2] - jN * FN[2]), HN > .7 || !tN(BN)) continue
        }(HN < dN || HN === dN && jN < LN) && eN(BN) && (rN = BN, dN = HN, LN = jN)
      }
      return rN
    }

    function Ie(NN, nN, eN) {
      let tN = 0,
        ON = 1 / 0;
      for (let VN = 0; VN < 3; VN++) {
        const uN = eN[VN] - NN[VN];
        if (0 === nN[VN]) {
          if (uN > 0 || uN + 1 < 0) return 1 / 0;
          continue
        }
        const KN = uN / nN[VN],
          HN = (uN + 1) / nN[VN];
        tN = Math.max(tN, Math.min(KN, HN)), ON = Math.min(ON, Math.max(KN, HN))
      }
      return tN <= ON ? tN : 1 / 0
    }
    var Se = eN(41067),
      ke = eN(42258),
      Ue = eN(42750);
    const Qe = [1, 1, 1];
    class le {
      constructor(NN) {
        this.api = NN, this.meshes = null, this.shown = null
      }
      show(NN) {
        if (!(0, Se.e)(NN, this.shown))
          if (this.shown = null === NN ? null : [NN[0], NN[1], NN[2]], null !== this.meshes)
            for (const nN of this.meshes) this.api.setGameMesh(nN, null === NN ? {
              visible: !1
            } : {
              anchor: NN,
              visible: !0
            });
          else if (null !== NN) {
          const nN = [ke.g, ke.g, ke.g, 0, 0, 0];
          this.meshes = [this.build([nN], ke.h, NN), this.build((0, ke.e)(), ke.o, NN)]
        }
      }
      dispose() {
        for (const nN of null !== (NN = this.meshes) && void 0 !== NN ? NN : []) {
          var NN;
          this.api.disposeGameMesh(nN)
        }
        this.meshes = null, this.shown = null
      }
      build(NN, nN, eN) {
        return (0, Ue.u)(this.api, NN, {
          rgb: Qe,
          alpha: nN,
          onTop: !0
        }, eN)
      }
    }

    function xe(NN, nN) {
      const eN = Un.d.Rh / 2;
      return NN[0] < nN[0] + eN && NN[0] + 1 > nN[0] - eN && NN[1] < nN[1] + Un.d.Xh && NN[1] + 1 > nN[1] && NN[2] < nN[2] + eN && NN[2] + 1 > nN[2] - eN
    }

    function ae(NN, nN) {
      return NN.getClientOption(nN, "blockReach") + 1
    }
    class Pe {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.foreseen = eN, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(NN) {
        this.cells = NN
      }
      playerMoved() {
        return Ee(this.api.getPositionView(this.localPlayerId)).some(((NN, nN) => NN !== this.playerCells[nN]))
      }
      oL(NN) {
        const nN = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Ee(nN)), this.next = this.pickFrom(null === NN ? [nN[0], nN[1] + 1, nN[2]] : (0, Se.c)(NN), (() => !1)), this.next
      }
      pickFrom(NN, nN) {
        const eN = this.api.getPositionView(this.localPlayerId),
          tN = [eN[0], eN[1] + Un.d.Xh * Un.d.playerEyeToHeightRatio, eN[2]],
          ON = ae(this.api, this.localPlayerId),
          {
            cells: VN
          } = this,
          uN = NN => [VN[NN], VN[NN + 1], VN[NN + 2]],
          KN = function(NN, nN, eN, tN, ON, VN) {
            let uN = -1,
              KN = -1,
              HN = 1 / 0;
            for (let FN = 0; FN < NN.length; FN += nN) {
              const nN = (VN(FN) ? 2 : 0) + (tN(FN) ? 1 : 0);
              if (nN < KN || ON(FN)) continue;
              const fN = (NN[FN] + .5 - eN[0]) ** 2 + (NN[FN + 1] + .5 - eN[1]) ** 2 + (NN[FN + 2] + .5 - eN[2]) ** 2;
              (nN > KN || fN < HN) && (uN = FN, KN = nN, HN = fN)
            }
            return uN
          }(VN, 4, NN, (NN => 1 === VN[NN + 3]), (NN => {
            const tN = uN(NN);
            return xe(tN, eN) || this.foreseen.has(tN.join()) || nN(tN)
          }), (NN => function(NN, nN, eN) {
            return (nN[0] + .5 - NN[0]) ** 2 + (nN[1] + .5 - NN[1]) ** 2 + (nN[2] + .5 - NN[2]) ** 2 <= eN ** 2
          }(tN, uN(NN), ON)));
        return -1 === KN ? null : uN(KN)
      }
    }

    function Ee(NN) {
      let [nN, eN, tN] = NN;
      const ON = Un.d.Rh / 2;
      return [Math.floor(nN), Math.floor(eN), Math.floor(tN), Math.floor(nN - ON), Math.floor(nN + ON), Math.floor(eN + Un.d.Xh), Math.floor(tN - ON), Math.floor(tN + ON)]
    }
    class me {
      constructor(NN, nN, eN) {
        this.api = NN, this.localPlayerId = nN, this.pickNext = eN, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(NN) {
        const [nN, , eN] = NN.cameraDirection, tN = Math.hypot(nN, eN);
        tN > .001 && (this.heading = [nN / tN, eN / tN])
      }
      tapped(NN, nN, eN) {
        const tN = ae(this.api, this.localPlayerId),
          {
            origin: ON,
            direction: VN
          } = this.api.getActionRay(),
          uN = [...ON],
          KN = [
            [uN, [uN[0] + VN[0] * tN, uN[1] + VN[1] * tN, uN[2] + VN[2] * tN]]
          ];
        null !== NN && KN.push([uN, (0, Se.c)(NN)]), this.tap = {
          lines: KN,
          next: nN,
          ms: eN
        }
      }
      filled(NN, nN) {
        this.tap = null, this.turnFrom(NN, nN), this.retry(nN)
      }
      arrived(NN, nN) {
        const {
          tap: eN
        } = this;
        if (null === eN || nN - eN.ms > 1500) return null;
        const tN = (0, Se.c)(NN);
        return (0, Se.e)(eN.next, NN) || eN.lines.some((NN => {
          let [nN, eN] = NN;
          return function(NN, nN, eN) {
            const tN = [eN[0] - nN[0], eN[1] - nN[1], eN[2] - nN[2]],
              ON = [NN[0] - nN[0], NN[1] - nN[1], NN[2] - nN[2]],
              VN = tN[0] ** 2 + tN[1] ** 2 + tN[2] ** 2,
              uN = 0 === VN ? 0 : Math.min(1, Math.max(0, (ON[0] * tN[0] + ON[1] * tN[1] + ON[2] * tN[2]) / VN));
            return Math.hypot(ON[0] - tN[0] * uN, ON[1] - tN[1] * uN, ON[2] - tN[2] * uN)
          }(tN, nN, eN) <= .9
        })) ? (this.tap = null, this.turnFrom(NN, nN), eN.ms) : null
      }
      turnFrom(NN, nN) {
        this.pending = {
          from: NN,
          ms: nN,
          turnMs: Math.max(50, Math.min(250, nN - this.lastFillMs))
        }, this.lastFillMs = nN
      }
      retry(NN) {
        const {
          pending: nN
        } = this;
        if (null === nN) return;
        if (NN - nN.ms > 1500) return void(this.pending = null);
        const eN = this.pickNext((0, Se.c)(nN.from), (NN => (0, Se.e)(NN, nN.from)));
        if (null === eN) return;
        this.pending = null;
        const {
          turning: tN
        } = this;
        if (null !== tN && NN < tN.endMs && (0, Se.e)(tN.to, eN)) return;
        const ON = this.api.getActionRay().origin,
          VN = [eN[0] + .5 - ON[0], eN[1] + .5 - ON[1], eN[2] + .5 - ON[2]],
          uN = Math.hypot(VN[0], VN[2]);
        if (uN < .3) {
          const NN = Math.max(uN, .001);
          VN[0] = this.heading[0] * NN, VN[2] = this.heading[1] * NN
        }
        this.api.turnCamera(VN, nN.turnMs), this.turning = {
          to: eN,
          endMs: NN + nN.turnMs
        }
      }
    }
    class We {
      constructor(NN, nN, eN, tN) {
        this.api = NN, this.localPlayerId = nN, this.juice = eN, this.tracker = tN, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Qn(NN), this.meshes = new xn.p(NN), this.outline = new le(NN), this.nextCell = new Pe(NN, nN, this.foreseen), this.turn = new me(NN, nN, ((NN, nN) => this.nextCell.pickFrom(NN, nN)))
      }
      vr(NN) {
        const nN = "active" === NN[0] ? `${NN[1]}|${NN[3]}|${NN[4]}|${NN[5]}|${NN[6]}` : "";
        if ("active" !== NN[0]) "built" === NN[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , eN, tN, ON, VN] = NN;
          nN !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = eN) : eN === this.layerY ? this.burstUnlisted(tN) : eN > this.layerY && this.finishLayer(eN), this.layerY = eN, this.layerCells.has(eN) || this.layerCells.set(eN, tN.filter(ze)), this.ghostCells = tN, this.palette = ON, this.occupiedCells = VN
        }
        nN !== this.blueprint && (this.tracker.show("active" === NN[0] && NN[2] ? {
          id: NN[1],
          y: NN[4]
        } : null), this.blueprint = nN, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((NN => this.api.blockNameToBlockId(NN))), this.chunkWatch.watch([...this.ghostCells.filter(ze), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(NN) {
        this.burstUnlisted([]), NN > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = NN)
      }
      kr() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const NN = performance.now();
        let nN = !1;
        for (const [tN, ON] of this.foreseen) {
          var eN;
          if (NN - ON > 1e3) this.foreseen.delete(tN), nN = !0, (null === (eN = this.lastFilled) || void 0 === eN ? void 0 : eN.join()) === tN && (this.lastFilled = this.lastSeenFilled)
        }(nN || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(NN) {
        const nN = new Set;
        for (let ON = 0; ON < NN.length; ON += 4) nN.add(`${NN[ON]},${NN[ON+1]},${NN[ON+2]}`);
        const eN = [],
          {
            ghostCells: tN
          } = this;
        for (let ON = 0; ON < tN.length; ON += 4) {
          const NN = `${tN[ON]},${tN[ON+1]},${tN[ON+2]}`;
          !nN.has(NN) && this.open.delete(NN) && eN.push(this.filledCell(ON))
        }
        this.burst(eN)
      }
      refresh() {
        const {
          ghostCells: NN,
          palette: nN,
          occupiedCells: eN
        } = this, tN = new xn.o, ON = new Set, VN = [], uN = [];
        let KN = 0;
        for (let HN = 0; HN < NN.length; HN += 4) {
          const [eN, FN, fN, rN] = [NN[HN], NN[HN + 1], NN[HN + 2], NN[HN + 3]], dN = this.api.getBlockId(eN, FN, fN), LN = `${eN},${FN},${fN}`, BN = pn(this.blockIds[rN], dN);
          !BN && vn(dN) ? tN.add(eN, FN, fN, Sn(nN[rN]), xn.k, (0, kn.e)(nN[rN])) : BN ? this.open.has(LN) && VN.push(this.filledCell(HN)) : tN.add(eN, FN, fN, xn.g, xn.e), BN || KN++, !BN && this.api.isBlockInLoadedChunk(eN, FN, fN) && (ON.add(LN), uN.push(eN, FN, fN, vn(dN) ? 0 : 1))
        }
        this.open = ON, this.nextCell.setCells(uN), this.tracker.update(this.layerY, this.topLayerY, KN);
        for (let HN = 0; HN < eN.length; HN += 3) {
          const [NN, nN, ON] = [eN[HN], eN[HN + 1], eN[HN + 2]];
          vn(this.api.getBlockId(NN, nN, ON)) || tN.add(NN, nN, ON, xn.g, xn.e)
        }
        this.meshes.show(tN.toArray()), this.burst(VN), this.showNext(), this.turn.retry(performance.now())
      }
      burst(NN) {
        const nN = performance.now(),
          eN = [];
        for (const [ON, VN, uN] of NN) {
          const NN = [ON, VN, uN];
          this.lastSeenFilled = NN, this.foreseen.delete(NN.join()) || eN.push(NN)
        }
        const tN = this.isHolding(nN);
        for (const ON of eN) {
          if (this.lastFilled = ON, tN && this.pressFilled) {
            this.turn.filled(ON, nN);
            continue
          }
          const NN = this.turn.arrived(ON, nN);
          if (null !== NN) {
            this.pressFilled = tN;
            for (const [nN, eN] of this.foreseen) eN <= NN && this.foreseen.delete(nN)
          }
        }
        this.juice.filled(NN)
      }
      showNext() {
        var NN;
        this.outline.show(null !== (NN = this.aimed) && void 0 !== NN ? NN : this.nextCell.oL(this.lastFilled))
      }
      afterRender(NN) {
        var nN;
        this.turn.look(NN);
        const eN = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === eN ? null : eN.position), this.outline.show(null !== (nN = this.aimed) && void 0 !== nN ? nN : this.nextCell.get())
      }
      isHolding(NN) {
        return null !== this.altMs && NN - this.altMs <= 500
      }
      attemptAltAction(NN) {
        const nN = performance.now();
        if (this.isHolding(nN) || (this.pressFilled = !1), this.altMs = nN, this.pressFilled) return "preventPlacement";
        const eN = this.findAimed(NN);
        if (null !== eN) return this.foreseen.set(eN.join(), nN), this.lastFilled = eN, this.aimed = null, this.showNext(), this.turn.filled(eN, nN), this.pressFilled = !0, "preventPlacement";
        {
          const eN = this.nextCell.get();
          null !== eN && this.turn.tapped(NN, eN, nN)
        }
      }
      holdPressOnEntity() {
        const NN = performance.now();
        this.pressFilled && this.isHolding(NN) && (this.altMs = NN)
      }
      findAimed(NN) {
        return function(NN, nN, eN, tN, ON, VN, uN) {
          const KN = NN.TVN(nN),
            HN = null === KN || null === NN.blockNameToBlockId(KN.name, !0) ? null : KN.name,
            FN = NN.getPositionView(nN),
            {
              origin: fN,
              direction: rN
            } = NN.getActionRay(),
            dN = ve(tN, {
              from: fN,
              dir: rN,
              reach: ae(NN, nN),
              solid: eN
            }, (nN => {
              const eN = [tN[nN], tN[nN + 1], tN[nN + 2]];
              return !pn(ON[tN[nN + 3]], NN.getBlockId(...eN)) && !uN.has(eN.join()) && NN.isBlockInLoadedChunk(...eN) && !xe(eN, FN)
            }), (NN => null === HN || HN === In(ON[tN[NN + 3]])), (NN => null !== VN && tN[NN] === VN[0] && tN[NN + 1] === VN[1] && tN[NN + 2] === VN[2]));
          return -1 === dN ? null : [tN[dN], tN[dN + 1], tN[dN + 2]]
        }(this.api, this.localPlayerId, NN, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(NN) {
        const {
          ghostCells: nN
        } = this, [eN, tN, ON] = Sn(this.palette[nN[NN + 3]]);
        return [nN[NN], nN[NN + 1], nN[NN + 2], eN, tN, ON]
      }
    }

    function ze(NN, nN) {
      return nN % 4 !== 3
    }
    class qe {
      constructor(NN) {
        this.api = NN, this.sent = !1
      }
      kr() {
        this.sent || KN.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Ae = eN(3723),
      Nt = eN(42787);

    function nt(NN, nN, eN) {
      const tN = [255 * NN, 255 * nN, 255 * eN],
        [ON, VN, uN] = tN.map((NN => NN + .4 * (255 - NN)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Nt.e,
        maxLifeTime: .55 / Nt.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Nt.e * Nt.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...tN, 1],
          maxColor: [ON, VN, uN, 1]
        }, {
          timeFraction: 1,
          minColor: [...tN, 0],
          maxColor: [ON, VN, uN, 0]
        }],
        blendMode: Ae.g.Standard
      }
    }
    const et = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Nt.e,
      maxLifeTime: .9 / Nt.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Nt.e * Nt.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Ae.g.OneOne
    };
    class tt {
      constructor(NN, nN) {
        this.api = NN, this.localPlayerId = nN, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(NN) {
        if (this.api.particlesEnabled())
          for (const [nN, eN, tN, ON, VN, uN] of NN.slice(0, 3)) {
            const NN = `${ON},${VN},${uN}`;
            let KN = this.chips.get(NN);
            void 0 === KN && (KN = this.api.createParticles(nt(ON, VN, uN), {
              pos: [nN + .5, eN + .5, tN + .5]
            }), this.chips.set(NN, KN));
            for (let nN = 0; nN < 8; nN++) this.setPoint(nN, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            KN.emitPoints([nN + .5, eN + .5, tN + .5], this.points, 8)
          }
      }
      layerDone(NN) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const nN = NN.length / 3;
        if (0 === nN || !this.api.particlesEnabled()) return;
        const eN = Math.min(nN, 48),
          [tN, ON, VN] = [NN[0] + .5, NN[1] + 1, NN[2] + .5];
        let uN = 0;
        for (let KN = 0; KN < eN; KN++) {
          const HN = 3 * Math.floor(KN * nN / eN);
          for (let nN = 0; nN < 2; nN++) this.setPoint(uN++, NN[HN] + Math.random() - tN, NN[HN + 1] + 1 - ON, NN[HN + 2] + Math.random() - VN, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(et, {
          pos: [tN, ON, VN]
        }), this.sparkles.emitPoints([tN, ON, VN], this.points, uN)
      }
      dispose() {
        var NN;
        for (const nN of this.chips.values()) nN.stop();
        this.chips.clear(), null === (NN = this.sparkles) || void 0 === NN || NN.stop(), this.sparkles = null
      }
      setPoint(NN, nN, eN, tN, ON) {
        const VN = 4 * NN;
        this.points[VN] = nN, this.points[VN + 1] = eN, this.points[VN + 2] = tN, this.points[VN + 3] = ON
      }
    }
    const Ot = "SpecialAction1",
      Vt = "KeyY",
      ut = "KeyX";

    function Kt(NN) {
      let {
        placement: nN
      } = NN;
      const eN = (0, HN.f)(Wn, nN.getView()),
        {
          t: tN
        } = (0, fN.D)(),
        {
          isTouchScreen: ON
        } = (0, KN.s)(["isTouchScreen"]),
        uN = (0, VN.useContext)(JN),
        rN = null !== eN,
        BN = rN && !eN.blocked && !eN.waiting;
      if ((0, XN.d)((NN => rN && !NN.repeat && !(0, YN.isTypingInInput)() && !(0, LN.s)() && !ON), (NN => {
          const eN = function(NN, nN, eN) {
            if (NN === ut) return nN.stop;
            if (NN === Vt) return eN ? nN.build : Ft;
            return FN.s[Ot].includes(NN) ? nN.rotate : null
          }(NN.code, nN, BN);
          null !== eN && (NN.stopPropagation(), eN())
        })), !rN) return null;
      let TN = ON ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return eN.blocked ? TN = "plotsGame:placementOffPlot" : eN.toClear > 0 ? TN = "plotsGame:placementClear" : "placeSpot" !== uN.hint && "placeBuild" !== uN.hint || (TN = null), (0, DN.jsx)(jN.g, {
        placement: "bottom",
        children: (0, DN.jsxs)("div", {
          ref: uN.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, DN.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: tN(GN(eN.id).displayName.translationKey)
          }), null !== TN && (0, DN.jsx)("div", {
            className: dN()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: eN.refusals > 0
            }),
            children: tN(TN)
          }, eN.refusals), (0, DN.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, DN.jsxs)(Le.f, {
              onClick: nN.rotate,
              children: [(0, DN.jsx)(Ht, {
                noaAction: Ot
              }), tN("plotsGame:placementRotate")]
            }), (0, DN.jsxs)(Le.T, {
              onClick: nN.stop,
              children: [(0, DN.jsx)(Ht, {
                keyCode: ut
              }), tN("general:cancel")]
            }), (0, DN.jsx)("span", {
              ref: uN.buildRef,
              className: dN()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === uN.hint && BN && ON
              }),
              children: (0, DN.jsxs)(Le.m, {
                disabled: !BN,
                onClick: nN.build,
                children: [(0, DN.jsx)(Ht, {
                  keyCode: Vt
                }), tN("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Ht(NN) {
      return (0, DN.jsx)(RN.b, {
        className: "PlotsPlacementKey",
        ...NN
      })
    }

    function Ft() {}
    var ft = eN(3953),
      rt = eN(37602),
      dt = eN(2502),
      Lt = eN(1492);
    const Bt = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function jt(NN) {
      let {
        hud: nN
      } = NN;
      const eN = (0, HN.f)(nn, nN.getPlot()),
        [tN, ON] = (0, VN.useState)(null),
        uN = (0, rt.q)(tN);
      if ("none" === eN[0]) return null;
      const [, KN, FN, fN, rN, LN] = eN;
      return (0, DN.jsx)("div", {
        className: dN()("PlotsPlotBannerContainer", {
          Below: uN
        }),
        children: (0, DN.jsx)(Tt, {
          plotX: KN,
          plotZ: FN,
          ownerName: fN,
          ownerId: rN,
          relation: LN,
          plaqueRef: ON
        }, `${KN},${FN}`)
      })
    }

    function Tt(NN) {
      var nN, eN;
      let {
        plotX: tN,
        plotZ: ON,
        ownerName: VN,
        ownerId: uN,
        relation: KN,
        plaqueRef: HN
      } = NN;
      const {
        t: FN
      } = (0, fN.D)(), rN = (0, dt.k)("hiddenPlayerNames"), LN = (0, dt.k)("players"), BN = null === uN ? null : null !== (nN = null === (eN = LN.byId[uN]) || void 0 === eN ? void 0 : eN.cosmetics) && void 0 !== nN ? nN : null, jN = FN("plotsGame:plotBannerCoords", {
        x: tN,
        z: ON
      }), hN = "own" === KN || null !== VN;
      return (0, DN.jsxs)("div", {
        ref: HN,
        className: dN()("PlotsPlotBanner", {
          Own: "own" === KN,
          Shared: "shared" === KN
        }),
        role: "status",
        children: [(0, DN.jsxs)("span", {
          className: dN()("PlotsPlotBannerSeal", {
            Face: null !== BN
          }),
          children: [null !== BN && (0, DN.jsx)(ft.e, {
            cosmetics: BN
          }), null === BN && (0, DN.jsx)(TN.d, {
            name: Bt[KN]
          })]
        }), (0, DN.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, DN.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === KN && FN("plotsGame:plotBannerYours"), "own" !== KN && null !== VN && FN("plotsGame:plotBannerOwner", {
              name: (0, Lt.f)(VN, rN)
            }), !hN && jN]
          }), hN && (0, DN.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [jN, "shared" === KN && (0, DN.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: FN("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const ht = function(NN, nN, eN, tN) {
      let {
        localPlayerId: ON
      } = tN;
      const KN = new On;
      let HN = null,
        FN = null,
        fN = null,
        rN = null,
        dN = null,
        LN = null;
      const BN = [];
      return {
        onCreate: NN => {
          HN = new tt(NN, ON);
          const nN = new Nn;
          FN = new We(NN, ON, HN, nN), fN = new qn(NN, ON), rN = new MN(NN, fN), dN = new de(NN, ON, FN.nextCell), LN = new qe(NN), BN.push((0, uN.R)((0, VN.createElement)(Fe, {
            hud: KN,
            guide: dN,
            tracker: nN,
            placement: fN
          }, (0, VN.createElement)(jt, {
            hud: KN
          }), (0, VN.createElement)(vN, {
            journal: rN
          }), (0, VN.createElement)(Oe, {
            placement: fN
          }), (0, VN.createElement)(Kt, {
            placement: fN
          })), {
            content: (0, VN.createElement)(pe, {
              journal: rN,
              hud: KN,
              guide: dN
            })
          }))
        },
        kr: () => {
          LN.kr(), FN.kr(), fN.kr(), rN.kr()
        },
        onPlayerAttemptAltAction: (NN, nN, eN, tN, ON, VN) => {
          if (null !== VN) return void FN.holdPressOnEntity();
          const uN = void 0 === nN ? null : [nN, eN, tN];
          return FN.attemptAltAction(uN)
        },
        onPlayerClickUp: () => {
          FN.endPress()
        },
        onAfterRender: (NN, nN) => {
          fN.afterRender(nN), FN.afterRender(nN), dN.afterRender(nN)
        },
        onClose: () => {
          for (const NN of BN) NN();
          HN.dispose(), FN.dispose(), fN.dispose(), HN = null, FN = null, fN = null, rN = null, dN = null, LN = null
        },
        onReceivedMessageFromServer: (NN, nN) => {
          if ("plotsPlot" === NN) KN.receivePlot(nN);
          else if ("plotsBlueprint" === NN) {
            const NN = nN;
            FN.vr(NN), fN.vr(NN)
          } else "plotsJournal" === NN ? rN.vr(nN) : "plotsJournalOpen" === NN ? rN.openFromServer(nN) : "plotsPreviewEnd" === NN ? fN.endFromServer() : "plotsGuide" === NN ? KN.receiveGuide(nN) : "plotsGuideDone" === NN && KN.receiveGuideDone()
        }
      }
    }
  },
  42731: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN
    });
    var tN = eN(42727);
    const ON = 5,
      VN = [0, 0, 0],
      uN = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function KN(NN, nN, eN, KN, HN, FN) {
      let [fN, rN, dN] = KN;
      const LN = (fN + .5 - eN[0]) ** 2 + (rN - eN[1]) ** 2 + (dN + .5 - eN[2]) ** 2;
      let BN = null;
      LN <= FN ** 2 && (VN[0] = fN + .5, VN[1] = rN + HN, VN[2] = dN + .5, BN = nN.projectWorldPosToViewport(VN));
      const jN = null !== BN && BN.x > -ON && BN.x < 100 + ON && BN.y > -ON && BN.y < 100 + ON;
      return (0, tN.g)(NN, !jN), jN ? (uN.x = BN.x, uN.y = BN.y, uN.distSq = LN, uN) : null
    }
  },
  42787: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      g: () => VN
    });
    const tN = 1 / .6,
      ON = {
        kind: "smokePuff"
      };
    class VN {
      constructor(NN, nN, eN) {
        this.style = NN, this.capacity = nN, this.half = eN, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(NN, nN, eN) {
        var tN;
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eN === this.lastFrame) return !1;
        if (this.lastFrame = eN, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const VN = null !== (tN = this.particles) && void 0 !== tN ? tN : this.make(NN, nN, eN);
        return VN && (VN.moveTo(nN, this.half), VN.emit(ON)), !0
      }
      make(NN, nN, eN) {
        if (eN - this.failedFrame < this.retryFrames && eN >= this.failedFrame) return null;
        const VN = NN.createParticles(function(NN, nN) {
          var eN;
          const [
            [VN, uN, KN],
            [HN, FN, fN]
          ] = NN.colours, [rN, dN] = "number" === typeof NN.alpha ? [NN.alpha, NN.alpha] : NN.alpha;
          return {
            texture: null !== (eN = NN.texture) && void 0 !== eN ? eN : NN.soft ? ON : "square_particle",
            capacity: nN,
            minLifeTime: NN.life[0] / tN,
            maxLifeTime: NN.life[1] / tN,
            minEmitPower: NN.power[0] * tN,
            maxEmitPower: NN.power[1] * tN,
            minSize: NN.size[0],
            maxSize: NN.size[1],
            emitRate: 0,
            gravity: [0, NN.lift * tN * tN, 0],
            dir1: [-NN.spread, 1, -NN.spread],
            dir2: [NN.spread, 1, NN.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [VN, uN, KN, rN],
              maxColor: [HN, FN, fN, dN]
            }, {
              timeFraction: 1,
              minColor: [VN, uN, KN, 0],
              maxColor: [HN, FN, fN, 0]
            }],
            blendMode: NN.blendMode
          }
        }(this.style, this.capacity), {
          pos: nN,
          half: this.half
        });
        return VN.isLive() ? (this.retryFrames = 0, this.particles = VN, VN) : (VN.dispose(), this.failedFrame = eN, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43992: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN,
      e: () => KN,
      g: () => HN
    });
    const tN = new Map,
      ON = [];

    function VN() {
      for (const NN of ON) NN()
    }

    function uN(NN) {
      var nN;
      return tN.set(NN, (null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : 0) + 1), VN(), () => {
        const nN = tN.get(NN) - 1;
        0 === nN ? tN.delete(NN) : tN.set(NN, nN), VN()
      }
    }

    function KN() {
      return [...tN.keys()]
    }

    function HN(NN) {
      ON.push(NN)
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
  },
  41065: (NN, nN, eN) => {
    eN.d(nN, {
      D: () => ZN,
      F: () => DN,
      G: () => pN,
      J: () => vN,
      M: () => MN,
      Q: () => IN,
      d: () => HN,
      g: () => sN,
      k: () => KN,
      l: () => CN,
      p: () => bN,
      r: () => JN,
      v: () => yN,
      z: () => oN
    });
    var tN = eN(40);
    const ON = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      VN = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      uN = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KN = VN.filter((NN => "docsButton" !== NN)),
      HN = uN.filter((NN => "aiHelperButton" !== NN)),
      FN = "codeEditorTutorials",
      fN = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      rN = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let dN = null,
      LN = null;
    const BN = new Set,
      jN = new Set;
    let TN = null;
    const hN = new Set,
      RN = new Set;

    function XN() {
      RN.forEach((NN => {
        NN()
      }))
    }

    function YN() {
      if (!dN) {
        const NN = tN.h.getItem(FN);
        dN = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof NN && null !== NN ? NN : {}
        }
      }
      return dN
    }

    function gN(NN) {
      const nN = YN();
      nN[NN] || (dN = {
        ...nN,
        [NN]: !0
      }, tN.h.setItem(FN, dN))
    }

    function JN(NN) {
      return "docsOverview" === NN ? VN : "aiHelperOverview" === NN ? uN : LN ? ON[LN] : []
    }

    function iN(NN) {
      return ("worldCodeButton" !== NN || !YN().worldCodeIntroShown) && !hN.has(NN)
    }

    function wN(NN) {
      var nN;
      return (null === (nN = TN) || void 0 === nN ? void 0 : nN.name) === NN ? TN.stepsDone : BN
    }

    function ZN(NN, nN) {
      if (! function(NN) {
          return TN ? TN.name === NN : "welcome" === NN
        }(NN) || !iN(nN) || wN(NN).has(nN)) return !1;
      if (TN) return !0;
      const eN = fN[nN];
      return eN ? !YN()[eN] || jN.has(nN) : !YN()[rN[NN]]
    }

    function bN(NN) {
      var nN;
      return null !== (nN = JN(NN).find((nN => ZN(NN, nN)))) && void 0 !== nN ? nN : null
    }

    function GN(NN) {
      var nN;
      gN(rN[NN]), (null === (nN = TN) || void 0 === nN ? void 0 : nN.name) === NN && (TN = null)
    }

    function sN(NN) {
      const nN = (TN ? [TN.name] : ["welcome", "docsOverview"]).find((nN => bN(nN) === NN));
      if (!nN) return;
      wN(nN).add(NN);
      const eN = fN[NN];
      eN && (gN(eN), TN || jN.add(NN)), null === bN(nN) && GN(nN), XN()
    }

    function cN(NN, nN) {
      const eN = JN(NN),
        tN = wN(NN);
      for (let ON = eN.indexOf(nN) - 1; ON >= 0; ON--)
        if (tN.has(eN[ON]) && iN(eN[ON])) return eN[ON];
      return null
    }

    function oN(NN, nN) {
      return null !== cN(NN, nN)
    }

    function yN(NN, nN) {
      const eN = cN(NN, nN);
      eN && (wN(NN).delete(eN), XN())
    }

    function CN(NN) {
      GN(NN), "welcome" === NN && JN("welcome").forEach((NN => {
        const nN = fN[NN];
        nN && gN(nN)
      })), XN()
    }

    function MN(NN) {
      TN = {
        name: NN,
        stepsDone: new Set
      }, XN()
    }

    function DN() {
      (TN || 0 !== BN.size || 0 !== jN.size) && (TN = null, BN.clear(), jN.clear(), XN())
    }

    function pN(NN, nN) {
      const eN = nN ? NN : LN === NN ? null : LN;
      eN !== LN && (LN = eN, XN())
    }

    function vN(NN, nN) {
      hN.has(NN) === nN && (nN ? hN.delete(NN) : hN.add(NN), XN())
    }

    function IN(NN) {
      return RN.add(NN), () => {
        RN.delete(NN)
      }
    }
  },
  42727: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    const tN = new WeakMap;

    function ON(NN) {
      let nN = tN.get(NN);
      return nN || (nN = {
        hidden: NN.hidden,
        x: NaN,
        y: NaN
      }, tN.set(NN, nN)), nN
    }

    function VN(NN, nN) {
      const eN = ON(NN);
      eN.hidden !== nN && (eN.hidden = nN, NN.hidden = nN)
    }

    function uN(NN, nN, eN) {
      const tN = ON(NN);
      tN.x === nN && tN.y === eN || (tN.x = nN, tN.y = eN, NN.style.translate = `${nN}vw ${eN}vh`)
    }
  },
  42648: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => gN,
      E: () => YN,
      G: () => dN,
      I: () => jN,
      K: () => hN,
      M: () => ON,
      b: () => fN,
      d: () => HN,
      e: () => XN,
      f: () => FN,
      j: () => KN,
      m: () => uN,
      q: () => VN,
      r: () => LN,
      v: () => JN,
      z: () => iN
    });
    var tN = eN(12228);

    function ON(NN) {
      return Math.floor(NN).toLocaleString("en-US")
    }
    const VN = 2e3,
      uN = .005,
      KN = .001,
      HN = 2,
      FN = "Fluid Tank",
      fN = "Coolant Mixer",
      rN = 144;

    function dN(NN) {
      const nN = NN.split("|")[0];
      return (0, tN.k)(nN) ? nN === tN.b ? "cryo" : "water" : null
    }
    const LN = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      BN = 63;

    function jN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eN = nN ? function(NN, nN, eN) {
        const tN = LN.findIndex((tN => {
          let [ON, VN, uN] = tN;
          return ON === NN && VN === nN && uN === eN
        }));
        return tN < 0 ? 0 : 1 << tN
      }(nN[0], nN[1], nN[2]) : 0;
      return "maker" === NN ? {
        kind: NN,
        faces: eN
      } : "user" === NN ? {
        kind: NN,
        faces: BN & ~eN
      } : {
        kind: NN,
        faces: BN
      }
    }

    function TN(NN) {
      return "pipe" === NN || "tank" === NN || "maker" === NN
    }

    function hN(NN, nN, eN) {
      return 0 !== (NN.faces & 1 << eN) && 0 !== (nN.faces & 1 << (1 ^ eN)) && (TN(NN.kind) || TN(nN.kind))
    }
    const RN = (NN, nN, eN, tN) => ({
        input: NN,
        inputAmount: tN,
        output: nN,
        outputAmount: eN
      }),
      XN = {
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
          recipes: [RN("Uranium Grit", "Uranium Pellet", 1, 12), RN("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [RN("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: rN,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function YN(NN, nN) {
      return 1e3 * (null !== nN && void 0 !== nN ? nN : 0) / NN.opMs
    }

    function gN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eN = YN(XN["Coolant Mixer"], rN) * nN;
      return NN <= 0 ? 0 : Math.ceil(NN / eN - 1e-9)
    }
    const JN = "baf2Water",
      iN = "baf2WaterRequest"
  },
  43979: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN,
      e: () => rN
    });
    var tN = eN(12141),
      ON = eN(12175),
      VN = eN(12191);
    const uN = [0, 0, 0, 1, 1, 1],
      KN = (0, ON.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      HN = (0, ON.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      FN = (0, ON.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      fN = [0, 1, 2, 3].map((NN => (0, ON.c)((0, ON.o)([
        [3, 2, 0, 5, 7, 3]
      ], NN))));

    function rN(NN) {
      const {
        GT: nN,
        model: eN,
        blockModel: ON,
        meta: rN
      } = tN.j[NN];
      return void 0 !== nN ? nN : "CentreCross" === eN ? KN : null !== ON && void 0 !== ON && ON.startsWith("torch") ? rN.halfblockPlacement === VN.d.side ? fN[rN.rot - 1] : rN.halfblockPlacement === VN.d.top ? FN : HN : uN
    }
  },
  42637: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => DN,
      g: () => pN
    });
    var tN = eN(12141),
      ON = eN(12181);
    const VN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var uN = eN(12198),
      KN = eN(42419),
      HN = eN(12191);
    const FN = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function fN(NN) {
      let [nN, eN] = NN;
      return [-eN, nN]
    }

    function rN(NN, nN) {
      return NN[0] === nN[0] && NN[1] === nN[1]
    }

    function dN(NN, nN) {
      return NN[0] * nN[0] + NN[1] * nN[1] === 0
    }
    const LN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var BN = eN(12222);

    function jN(NN, nN, eN, tN, ON) {
      return nN < BN.r || nN >= BN.r + BN.u || Math.floor(NN / BN.x) === Math.floor(tN / BN.x) && Math.floor(eN / BN.x) === Math.floor(ON / BN.x)
    }
    const TN = "Splitter",
      hN = "Sorting Gate",
      RN = new Set(BN.N),
      XN = new Set([...BN.N, "Belt Loader", "Fast Loader", hN]),
      YN = new Set(BN.w),
      gN = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function JN(NN) {
      var nN, eN;
      return null !== (nN = null === (eN = tN.j[NN]) || void 0 === eN ? void 0 : eN.meta.rootName) && void 0 !== nN ? nN : ""
    }

    function iN(NN) {
      return JN(NN) === BN.j && (0, BN.W)(tN.j[NN].name)
    }
    var wN = eN(12184),
      ZN = eN(12210);
    const bN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function GN(NN) {
      var nN, eN;
      const ON = null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.meta;
      return (null === ON || void 0 === ON ? void 0 : ON.rootName) !== ZN.k ? null : {
        rot: null !== (eN = ON.rot) && void 0 !== eN ? eN : 1,
        half: (0, ZN.e)(ON.rootName, ON.metaStr)
      }
    }

    function sN(NN, nN, eN, tN) {
      return GN(NN(nN, eN, tN))
    }

    function cN(NN, nN) {
      return null !== nN ? (0, ZN.d)(ZN.k, NN, nN) : 1 === NN ? ZN.k : `${ZN.k}|meta|rot${NN}`
    }

    function oN(NN, nN, eN, tN, ON) {
      let {
        rot: VN,
        half: uN
      } = ON;
      const [KN, HN] = (0, ZN.j)(VN, uN), FN = sN(NN, nN + KN, eN, tN + HN);
      return null !== FN && FN.rot === VN && FN.half === ZN.m[uN]
    }
    var yN = eN(12249);
    var CN = eN(42639);
    const MN = [new class {
      constructor() {
        this.reshapeOffsets = LN
      }
      handles(NN) {
        var nN;
        return "Stairs" === (null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.model)
      }
      affects(NN) {
        return this.handles(NN)
      }
      shape(NN, nN, eN, ON, VN) {
        const uN = this.stairsOf(VN),
          KN = this.cornerAt(NN, nN, eN, ON, uN),
          FN = uN.half === HN.d.top ? "top" : "bot";
        return (0, tN.m)(`${tN.j[VN].meta.rootName}|meta|rot${uN.rot}|${FN}${null===KN?"":`|${KN}`}`)
      }
      stairsOf(NN) {
        const {
          rot: nN,
          halfblockPlacement: eN
        } = tN.j[NN].meta;
        return {
          rot: nN,
          half: eN
        }
      }
      stairsAt(NN, nN, eN, tN) {
        const ON = NN(nN, eN, tN);
        return this.handles(ON) ? this.stairsOf(ON) : null
      }
      cornerAt(NN, nN, eN, tN, ON) {
        let {
          rot: VN,
          half: uN
        } = ON;
        const KN = FN[VN],
          HN = ON => {
            let [KN, HN] = ON;
            const FN = this.stairsAt(NN, nN + KN, eN, tN + HN);
            return null !== FN && FN.rot === VN && FN.half === uN
          },
          LN = this.stairsAt(NN, nN + KN[0], eN, tN + KN[1]);
        if (null !== LN && LN.half === uN) {
          const NN = FN[LN.rot];
          if (dN(KN, NN) && !HN([-NN[0], -NN[1]])) return rN(NN, fN(KN)) ? "outerLeft" : "outerRight"
        }
        const BN = this.stairsAt(NN, nN - KN[0], eN, tN - KN[1]);
        if (null !== BN && BN.half === uN) {
          const NN = FN[BN.rot];
          if (dN(KN, NN) && !HN(NN)) return rN(NN, fN(KN)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = VN, this.rootIds = new Set(ON.i.map((NN => (0, tN.m)(NN))))
      }
      handles(NN) {
        var nN;
        const eN = null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.meta;
        return void 0 !== eN && this.rootIds.has(eN.rootId)
      }
      affects(NN) {
        return this.handles(NN)
      }
      placedBy(NN) {
        return tN.j[NN].meta.rootName === ON.s ? null : ON.s
      }
      shape(NN, nN, eN, VN, uN) {
        const {
          rootId: KN,
          rootName: HN,
          rot: FN
        } = tN.j[uN].meta;
        let fN = 0;
        return ON.z[FN].forEach(((ON, uN) => {
          var HN;
          let [rN, dN, LN] = ON;
          const BN = null === (HN = tN.j[NN(nN + rN, eN + dN, VN + LN)]) || void 0 === HN ? void 0 : HN.meta;
          (null === BN || void 0 === BN ? void 0 : BN.rootId) === KN && BN.rot === FN && (fN |= 1 << uN)
        })), (0, tN.m)((0, ON.e)(HN, FN, fN))
      }
    }, ...uN.c.map((NN => new KN.c(NN))), new class {
      constructor() {
        this.reshapeOffsets = gN
      }
      handles(NN) {
        const nN = JN(NN);
        return RN.has(nN) || nN === BN.j
      }
      affects(NN) {
        const nN = JN(NN);
        return XN.has(nN) || YN.has(nN) || nN === TN || nN === BN.j || void 0 !== BN.e[nN]
      }
      shape(NN, nN, eN, ON, VN, uN) {
        const {
          rootName: KN,
          rot: HN
        } = tN.j[VN].meta;
        return KN === BN.j ? uN ? VN : function(NN, nN, eN, ON, VN) {
          const [uN, KN] = BN.i[VN - 1];
          for (let HN = 1; HN <= BN.J; HN++) {
            const [FN, fN] = [nN - uN * HN, ON - KN * HN], rN = NN(FN, eN, fN);
            if (JN(rN) === BN.j && tN.j[rN].meta.rot === VN && jN(nN, eN, ON, FN, fN)) return (0, tN.m)((0, BN.db)(VN, !iN(rN)))
          }
          return (0, tN.m)((0, BN.db)(VN, !1))
        }(NN, nN, eN, ON, HN) : (0, tN.m)((0, BN.R)(KN, HN, function(NN, nN, eN, ON, VN) {
          const [uN, KN] = BN.i[VN - 1], HN = (VN, uN) => function(NN, nN, eN) {
            var ON;
            const VN = null === (ON = tN.j[NN]) || void 0 === ON ? void 0 : ON.meta;
            if (!VN) return !1;
            const uN = VN.rootName,
              KN = XN.has(uN) || iN(NN);
            if (!KN && !YN.has(uN) && uN !== TN) return !1;
            const [HN, FN] = BN.i[VN.rot - 1];
            if (KN && HN === -nN && FN === -eN) return !0;
            if (YN.has(uN)) return HN === nN && FN === eN;
            const fN = tN.j[NN].name;
            return (uN === TN ? (0, BN.$)(fN, HN, FN) : uN === hN ? [(0, BN.U)(fN, HN, FN)] : []).some((NN => {
              let [tN, ON] = NN;
              return tN === -nN && ON === -eN
            }))
          }(NN(nN + VN, eN, ON + uN), VN, uN), FN = NN(nN - uN, eN, ON - KN), fN = JN(FN) === TN && tN.j[FN].meta.rot === VN, rN = 1 === BN.e[JN(NN(nN, eN - 1, ON))] || -1 === BN.e[JN(NN(nN, eN + 1, ON))];
          if (rN || fN || HN(-uN, -KN)) return null;
          const dN = HN(-KN, uN),
            LN = HN(KN, -uN);
          if (dN === LN) return null;
          return dN ? "turnLeft" : "turnRight"
        }(NN, nN, eN, ON, HN)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = bN, this.rootId = (0, tN.m)(ZN.k)
      }
      handles(NN) {
        var nN;
        return (null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.meta.rootId) === this.rootId
      }
      affects(NN) {
        return this.handles(NN)
      }
      shape(NN, nN, eN, ON, VN, uN, KN) {
        const HN = GN(VN);
        return uN ? (0, tN.m)(cN(HN.rot, this.reshapedHalf(NN, nN, eN, ON, HN))) : (0, tN.m)(cN(HN.rot, KN ? null : this.placedHalf(NN, nN, eN, ON, HN.rot)))
      }
      placedHalf(NN, nN, eN, tN, ON) {
        const [VN, uN] = wN.e[ON];
        for (const [KN, HN] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const FN = nN + HN * VN,
            fN = tN + HN * uN,
            rN = sN(NN, FN, eN, fN);
          if (null !== rN && rN.rot === ON && (null === rN.half || !oN(NN, FN, eN, fN, rN))) return KN
        }
        return null
      }
      reshapedHalf(NN, nN, eN, tN, ON) {
        if (null !== ON.half && oN(NN, nN, eN, tN, ON)) return ON.half;
        for (const VN of ["right", "left"]) {
          const [uN, KN] = (0, ZN.j)(ON.rot, VN), HN = sN(NN, nN + uN, eN, tN + KN);
          if (null !== HN && HN.rot === ON.rot && HN.half === ZN.m[VN]) return VN
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(NN) {
        var nN;
        const eN = null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.meta.rootId;
        return void 0 !== eN && !0 === tN.j[eN].connectedTexture
      }
      affects() {
        return !1
      }
      shape(NN, nN, eN, ON, VN, uN, KN) {
        if (uN) return VN;
        const {
          rootId: HN,
          rootName: FN
        } = tN.j[VN].meta;
        return KN ? (0, tN.m)((0, yN.h)(FN)) : HN
      }
    }, new CN.e];

    function DN(NN, nN, eN, tN, ON) {
      let VN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uN = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const KN of MN)
        if (KN.handles(ON)) return KN.shape(NN, nN, eN, tN, ON, VN, uN);
      return ON
    }

    function pN(NN) {
      for (const tN of MN) {
        var nN, eN;
        if (tN.handles(NN)) return null !== (nN = null === (eN = tN.placedBy) || void 0 === eN ? void 0 : eN.call(tN, NN)) && void 0 !== nN ? nN : null
      }
      return null
    }
  },
  42639: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ZN,
      h: () => YN,
      l: () => XN
    });
    var tN = eN(12141),
      ON = eN(12167),
      VN = eN(12228),
      uN = eN(42648),
      KN = eN(12222);
    const HN = (0, uN.I)("pipe"),
      FN = (0, uN.I)("tank"),
      fN = (0, uN.I)("port"),
      rN = "Reactor Port";

    function dN(NN, nN, eN) {
      const tN = new Set([VN.f, VN.b, rN, ...nN, ...eN, ...NN ? [uN.f] : []]);
      return {
        makers: new Set(nN),
        roots: tN
      }
    }
    const LN = {
        water: dN(!0, ["Condenser"], ["Centrifuge", "Synthesizer", uN.b]),
        cryo: dN(!1, [uN.b], [])
      },
      BN = new Set([...LN.water.roots, ...LN.cryo.roots]),
      jN = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      TN = ON.d.map((NN => jN[NN])),
      hN = TN.map((NN => {
        let [nN, eN, tN] = NN;
        return uN.r.findIndex((NN => {
          let [ON, VN, uN] = NN;
          return ON === nN && VN === eN && uN === tN
        }))
      }));

    function RN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const eN = tN.j[NN],
        ON = null === eN || void 0 === eN ? void 0 : eN.meta.rootName,
        dN = LN[nN];
      if (!ON || !dN.roots.has(ON)) return null;
      if ((0, VN.k)(ON)) return (0, uN.G)(eN.name) === nN ? HN : null;
      if (ON === uN.f) return FN;
      if (ON === rN) return eN.name.endsWith("|Water") ? fN : null;
      const [BN, jN] = KN.i[(eN.meta.rot || 1) - 1];
      return (0, uN.I)(dN.makers.has(ON) ? "maker" : "user", [-BN, 0, -jN])
    }

    function XN(NN, nN, eN, ON) {
      let VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KN
      } = LN[VN];
      return TN.some(((FN, fN) => {
        var rN, dN;
        let [LN, BN, jN] = FN;
        const TN = NN(nN + LN, eN + BN, ON + jN),
          XN = RN(TN, VN);
        return null !== XN && KN.has(null !== (rN = null === (dN = tN.j[TN]) || void 0 === dN ? void 0 : dN.meta.rootName) && void 0 !== rN ? rN : "") && !(0, uN.K)(HN, XN, hN[fN])
      }))
    }

    function YN(NN) {
      const nN = tN.j[NN];
      return nN ? (0, uN.G)(nN.name) : null
    }
    let gN = null;

    function JN(NN) {
      if (!gN) {
        gN = new Map;
        for (const NN of ["water", "cryo"])
          for (let nN = 0; nN < 64; nN++)
            for (const eN of [!1, !0]) gN.set((0, VN.n)(NN, nN, eN), {
              IL: NN,
              mask: nN,
              full: eN
            })
      }
      return gN.get(NN)
    }
    const iN = new Map(Array.from({
      length: VN.i + 1
    }, ((NN, nN) => [(0, VN.q)(nN), nN])));

    function wN(NN, nN, eN, ON, VN, uN) {
      return TN.some(((KN, HN) => {
        var FN, fN, rN;
        let [dN, LN, BN] = KN;
        if (0 === (uN >> HN & 1)) return !1;
        const jN = null !== (FN = null === (fN = tN.j[NN(nN + dN, eN + LN, ON + BN)]) || void 0 === fN ? void 0 : fN.name) && void 0 !== FN ? FN : "",
          TN = JN(jN);
        return TN ? TN.IL === VN && TN.full : (null !== (rN = function(NN) {
          var nN;
          return null !== (nN = iN.get(NN)) && void 0 !== nN ? nN : null
        }(jN)) && void 0 !== rN ? rN : 0) > 0
      }))
    }
    class ZN {
      constructor() {
        this.reshapeOffsets = TN
      }
      handles(NN) {
        return null !== YN(NN)
      }
      affects(NN) {
        var nN, eN;
        return BN.has(null !== (nN = null === (eN = tN.j[NN]) || void 0 === eN ? void 0 : eN.meta.rootName) && void 0 !== nN ? nN : "")
      }
      placedBy(NN) {
        var nN;
        return (null === (nN = tN.j[NN]) || void 0 === nN ? void 0 : nN.meta.rootName) === VN.b ? VN.f : null
      }
      shape(NN, nN, eN, ON, KN, FN) {
        var fN, rN, dN;
        const LN = null !== (fN = null === (rN = tN.j[KN]) || void 0 === rN ? void 0 : rN.name) && void 0 !== fN ? fN : "",
          BN = FN || LN !== VN.f ? null !== (dN = (0, uN.G)(LN)) && void 0 !== dN ? dN : "water" : function(NN, nN, eN, tN) {
            return TN.some(((ON, VN) => {
              let [KN, FN, fN] = ON;
              const rN = RN(NN(nN + KN, eN + FN, tN + fN), "cryo");
              return null !== rN && "port" !== rN.kind && (0, uN.K)(HN, rN, hN[VN])
            })) ? "cryo" : "water"
          }(NN, nN, eN, ON),
          jN = function(NN, nN, eN, tN) {
            let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              VN = 0;
            return TN.forEach(((KN, FN) => {
              let [fN, rN, dN] = KN;
              const LN = RN(NN(nN + fN, eN + rN, tN + dN), ON);
              LN && (0, uN.K)(HN, LN, hN[FN]) && (VN |= 1 << FN)
            })), VN
          }(NN, nN, eN, ON, BN),
          XN = FN ? function(NN) {
            var nN;
            return !0 === (null === (nN = JN(NN)) || void 0 === nN ? void 0 : nN.full)
          }(LN) : wN(NN, nN, eN, ON, BN, jN);
        return (0, tN.m)((0, VN.n)(BN, jN, XN))
      }
    }
  },
  41067: (NN, nN, eN) => {
    function tN(NN, nN) {
      return null === NN || null === nN ? NN === nN : NN[0] === nN[0] && NN[1] === nN[1] && NN[2] === nN[2]
    }

    function ON(NN) {
      return [NN[0] + .5, NN[1] + .5, NN[2] + .5]
    }
    eN.d(nN, {
      c: () => ON,
      e: () => tN
    })
  },
  42382: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      h: () => VN
    });
    const tN = ["Chest", "Loot Chest", "Moonstone Chest"],
      ON = [{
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

    function VN(NN) {
      return ON.find((nN => nN.exactMatch ? NN === nN.name : NN.includes(nN.name)))
    }
  },
  41098: (NN, nN, eN) => {
    function tN(NN) {
      return NN.includes("Leaf Bed")
    }

    function ON(NN) {
      return / Bed(?: Head)?(?:\||$)/.test(NN) && !tN(NN)
    }

    function VN(NN) {
      return NN.includes(" Strongbed")
    }

    function uN(NN) {
      return tN(NN) || ON(NN) || VN(NN)
    }
    eN.d(nN, {
      b: () => uN,
      c: () => tN,
      e: () => VN,
      i: () => ON
    })
  },
  41094: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    var tN = eN(41098),
      ON = eN(12141);
    const VN = [],
      uN = [],
      KN = [],
      HN = [];
    for (const fN of Object.keys(ON.q))(0, tN.c)(fN) ? VN.push(fN) : (0, tN.i)(fN) && uN.push(fN), (0, tN.e)(fN) && KN.push(fN), (fN.includes(" Bed Head") || fN.includes(" Strongbed Head")) && HN.push(fN);
    const FN = {
      leafBeds: VN,
      woolBeds: uN,
      strongBeds: KN,
      beds: [...VN, ...uN, ...KN],
      bedHeads: HN,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42822: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);