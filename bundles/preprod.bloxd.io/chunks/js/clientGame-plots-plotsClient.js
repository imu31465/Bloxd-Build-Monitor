export const id = 28;
export const ids = [28];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  40040: (II, RI, sI) => {
    sI.d(RI, {
      e: () => pI,
      g: () => SI,
      h: () => HI,
      j: () => JI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(73),
      eI = sI(95),
      gI = sI(1723),
      MI = sI(1829),
      OI = sI(1714),
      lI = sI(1557),
      AI = sI(1468),
      cI = sI(40043),
      zI = sI(1575);

    function JI(II) {
      const [RI, sI] = (0, TI.useState)((() => (0, cI.k)(II)));
      return (0, TI.useEffect)((() => (sI((0, cI.k)(II)), (0, cI.K)((() => {
        sI((0, cI.k)(II))
      })))), [II]), RI
    }

    function qI(II, RI) {
      "function" === typeof II ? II(RI) : II && (II.current = RI)
    }

    function XI(II) {
      let {
        tutorial: RI,
        step: sI,
        enabled: WI = !0
      } = II;
      const QI = JI(RI);
      return WI && QI === sI
    }

    function wI(II, RI) {
      const sI = (0, cI.n)(II),
        WI = sI.indexOf(RI);
      return !sI.slice(WI + 1).some((RI => (0, cI.u)(II, RI)))
    }

    function EI(II, RI, sI, WI) {
      let {
        tutorial: QI,
        step: TI,
        waitForClick: eI = !1,
        onPrevious: gI
      } = II;
      const MI = RI && (0, cI.s)(QI, TI),
        OI = RI && !wI(QI, TI),
        AI = eI ? WI : sI;
      let zI = null;
      MI ? zI = () => {
        null === gI || void 0 === gI || gI(), (0, cI.r)(QI, TI)
      } : OI && (zI = () => {
        (0, cI.i)(QI)
      }), (0, lI.s)("popup", null !== AI && void 0 !== AI ? AI : sI, zI, RI && null !== AI, null, MI ? void 0 : "controller:menusSkipTutorial")
    }

    function kI(II) {
      let {
        tutorial: RI,
        step: sI,
        text: WI,
        waitForClick: QI = !1,
        onPrevious: TI
      } = II;
      const {
        t: eI
      } = (0, AI.H)(), gI = wI(RI, sI);
      return (0, zI.jsxs)(zI.Fragment, {
        children: [(0, zI.jsx)("div", {
          className: "TutorialStepText",
          children: WI
        }), (0, zI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, cI.s)(RI, sI) && (0, zI.jsx)(MI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === TI || void 0 === TI || TI(), (0, cI.r)(RI, sI)
            },
            children: eI("tutorial:back")
          }), !QI && (0, zI.jsx)(MI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cI.e)(sI)
            },
            padDefaultFocus: !0,
            children: eI(gI ? "tutorial:done" : "tutorial:next")
          }), !gI && (0, zI.jsx)(MI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cI.i)(RI)
            },
            children: eI("tutorial:skip")
          })]
        })]
      })
    }
    const bI = 6;

    function xI(II) {
      let {
        rect: RI,
        margin: sI
      } = II;
      const WI = Math.max(0, RI.top - sI),
        QI = RI.bottom + sI,
        TI = Math.max(0, RI.left - sI),
        eI = RI.right + sI;
      return (0, zI.jsxs)(zI.Fragment, {
        children: [(0, zI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: WI
          }
        }), (0, zI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: QI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, zI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: WI,
            left: 0,
            width: TI,
            height: QI - WI
          }
        }), (0, zI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: WI,
            left: eI,
            right: 0,
            height: QI - WI
          }
        })]
      })
    }

    function SI(II) {
      let {
        target: RI,
        placement: sI,
        boxRef: WI,
        className: MI,
        spotlight: lI = !0,
        spotlightMargin: AI = bI,
        children: cI
      } = II;
      const {
        getArrowProps: JI,
        getTooltipProps: qI,
        setTooltipRef: XI,
        setTriggerRef: wI,
        update: EI
      } = (0, gI.e)({
        placement: sI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, AI]
      });
      (0, TI.useLayoutEffect)((() => {
        wI(RI)
      }), [RI, wI]);
      const kI = function(II, RI) {
        const [sI, WI] = (0, TI.useState)(null);
        return (0, TI.useEffect)((() => {
          if (!RI || !II) return void WI(null);
          let sI = 0,
            QI = null;
          const TI = () => {
            const RI = II.getBoundingClientRect();
            QI && RI.left === QI.left && RI.top === QI.top && RI.width === QI.width && RI.height === QI.height || (QI = RI, WI(RI)), sI = requestAnimationFrame(TI)
          };
          return TI(), () => {
            cancelAnimationFrame(sI)
          }
        }), [II, RI]), sI
      }(RI, lI);
      (0, TI.useEffect)((() => {
        null === EI || void 0 === EI || EI()
      }), [kI, EI]), (0, TI.useEffect)((() => {
        if (lI || !RI || !EI) return;
        const II = new ResizeObserver((() => {
          EI()
        }));
        return II.observe(RI), RI.parentElement && II.observe(RI.parentElement), () => {
          II.disconnect()
        }
      }), [RI, lI, EI]), (0, TI.useEffect)((() => {
        lI && (null === RI || void 0 === RI || RI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [RI, lI]);
      const SI = (0, TI.useCallback)((II => {
        XI(II), WI && (WI.current = II)
      }), [XI, WI]);
      return (0, eI.createPortal)((0, zI.jsxs)(zI.Fragment, {
        children: [kI && (0, zI.jsx)(xI, {
          rect: kI,
          margin: AI
        }), (0, zI.jsxs)("div", {
          ref: SI,
          ...qI({
            className: QI()("tooltip-container SmallTextLight TutorialStep", MI)
          }),
          children: [cI, (0, zI.jsx)("div", {
            ...JI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, OI.l)())
    }
    const HI = (0, TI.forwardRef)((function(II, RI) {
      let {
        placement: sI = "right",
        children: WI,
        ...QI
      } = II;
      const eI = XI(QI),
        gI = (0, TI.useRef)(null),
        MI = (0, TI.useRef)(null);
      EI(QI, eI, gI, MI);
      const [OI, lI] = (0, TI.useState)(null), AI = WI.ref, cI = (0, TI.useCallback)((II => {
        MI.current = II, lI(II), qI(RI, II), qI(AI, II)
      }), [RI, AI]);
      return (0, zI.jsxs)(zI.Fragment, {
        children: [(0, TI.cloneElement)(WI, {
          ref: cI
        }), eI && (0, zI.jsx)(SI, {
          target: OI,
          placement: sI,
          boxRef: gI,
          children: (0, zI.jsx)(kI, {
            ...QI
          })
        })]
      })
    }));

    function pI(II) {
      const RI = XI(II),
        sI = (0, TI.useRef)(null);
      return EI(II, RI, sI, null), RI ? (0, eI.createPortal)((0, zI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, zI.jsx)("div", {
          ref: sI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, zI.jsx)(kI, {
            ...II
          })
        })
      }), (0, OI.l)()) : null
    }
  },
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  10920: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(73);

    function QI(II, RI) {
      (0, WI.useEffect)((() => {
        var sI;
        null === (sI = II.current) || void 0 === sI || sI.toggleAttribute("inert", RI)
      }), [II, RI])
    }
  },
  41226: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI,
      g: () => WI,
      h: () => lI,
      l: () => QI,
      m: () => eI,
      p: () => gI,
      t: () => MI,
      u: () => OI,
      x: () => TI
    });
    const WI = 1.001,
      QI = .501,
      TI = .025,
      eI = .75,
      gI = .25,
      MI = 1 - (1 - eI) / (1 - gI);

    function OI(II) {
      return II * (1 - gI) / (1 - gI * II)
    }
    const lI = .08,
      AI = 4;

    function cI() {
      const II = QI,
        RI = TI,
        sI = II - RI / 2,
        WI = (2 * II - 2 * RI) / (2 * AI - 1),
        eI = [];
      for (const QI of [-sI, sI])
        for (const TI of [-sI, sI])
          for (let sI = 0; sI < AI; sI++) {
            const gI = -II + RI + WI * (2 * sI + .5);
            eI.push([WI, RI, RI, gI, QI, TI]), eI.push([RI, WI, RI, QI, gI, TI]), eI.push([RI, RI, WI, QI, TI, gI])
          }
      for (const QI of [-sI, sI])
        for (const II of [-sI, sI])
          for (const WI of [-sI, sI]) eI.push([RI, RI, RI, QI, II, WI]);
      return eI
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  41718: (II, RI, sI) => {
    sI.d(RI, {
      c: () => MI,
      g: () => eI,
      i: () => gI,
      m: () => OI,
      o: () => AI,
      q: () => cI,
      s: () => lI
    });
    const WI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      QI = [0, 1, 2, 0, 2, 3],
      TI = [4, 5];

    function eI(II, RI, sI, WI, QI) {
      for (let eI = 0; eI < 6; eI++) TI.includes(eI) === QI && zI(II, RI, sI, WI, eI)
    }

    function gI(II, RI, sI, WI) {
      for (let QI = 0; QI < 6; QI++) zI(II, RI, sI, WI, QI)
    }

    function MI(II, RI, sI, WI, QI) {
      for (let TI = 0; TI < 3; TI++) {
        const [eI, MI] = [(TI + 1) % 3, (TI + 2) % 3];
        for (const OI of [-1, 1])
          for (const lI of [-1, 1]) {
            const AI = [sI[0], sI[1], sI[2]];
            AI[eI] += OI * WI[eI] / 2, AI[MI] += lI * WI[MI] / 2;
            const cI = [QI, QI, QI];
            cI[TI] = WI[TI] + QI, gI(II, RI, AI, cI)
          }
      }
    }

    function OI(II, RI, sI, TI, eI) {
      for (let gI = 0; gI < 6; gI++)
        for (const MI of [0, 1]) {
          const [OI, lI, AI] = [MI + 2, MI + 1, (MI + 3) % 4], cI = II.length / 3;
          for (const [RI, QI] of [
              [MI, lI],
              [OI, lI],
              [OI, AI],
              [MI, AI]
            ])
            for (let MI = 0; MI < 3; MI++) {
              const OI = WI[3 * (4 * gI + RI) + MI],
                lI = WI[3 * (4 * gI + QI) + MI];
              II.push((OI + (lI - OI) * eI) * TI / 2 + sI[MI])
            }
          for (const II of QI) RI.push(cI + II)
        }
    }

    function lI(II, RI, sI) {
      const WI = [RI[0] - II[0], RI[1] - II[1], RI[2] - II[2]],
        QI = [(II[0] + RI[0]) / 2, (II[1] + RI[1]) / 2, (II[2] + RI[2]) / 2],
        TI = [];
      for (let eI = 0; eI < 3; eI++) {
        const gI = (eI + 1) % 3,
          MI = (eI + 2) % 3;
        for (const OI of [II[gI], RI[gI]])
          for (const lI of [II[MI], RI[MI]]) {
            const II = [0, 0, 0],
              RI = [sI, sI, sI];
            II[eI] = QI[eI], RI[eI] = WI[eI] + sI, II[gI] = OI, II[MI] = lI, TI.push([II, RI])
          }
      }
      return TI
    }

    function AI(II, RI, sI) {
      const WI = RI[0][0],
        QI = [],
        TI = [];
      for (const [eI, MI] of RI) gI(QI, TI, [eI[0] - WI[0], eI[1] - WI[1], eI[2] - WI[2]], MI);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function cI(II, RI, sI, WI) {
      const QI = [],
        TI = [];
      for (const [eI, MI, OI, lI, AI, cI] of RI) gI(QI, TI, [lI + .5, AI + .5, cI + .5], [eI, MI, OI]);
      return II.createGameMesh({
        positions: QI,
        indices: TI
      }, sI, WI)
    }

    function zI(II, RI, sI, TI, eI) {
      let [gI, MI, OI] = sI, [lI, AI, cI] = TI;
      const zI = II.length / 3;
      for (let QI = 4 * eI; QI < 4 * eI + 4; QI++) II.push(WI[3 * QI] * lI / 2 + gI, WI[3 * QI + 1] * AI / 2 + MI, WI[3 * QI + 2] * cI / 2 + OI);
      for (const WI of QI) RI.push(zI + WI)
    }
  },
  42867: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      e: () => MI,
      f: () => eI,
      g: () => OI,
      k: () => lI
    });
    var WI = sI(42869),
      QI = sI(41718);
    const TI = .35,
      eI = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gI = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      MI = [.95, .2, .15];
    class OI {
      constructor() {
        this.groups = []
      }
      add(II, RI, sI, QI, TI) {
        let eI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : WI.e;
        for (const WI of this.groups)
          if (cI(WI, QI, TI)) return WI.cells.push(II, RI, sI), void WI.boxes.push(eI);
        this.groups.push({
          rgb: QI,
          look: TI,
          cells: [II, RI, sI],
          boxes: [eI]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class lI {
      constructor(II) {
        this.api = II, this.shown = []
      }
      show(II) {
        const RI = [];
        for (const sI of II) {
          const II = this.shown.findIndex((II => {
            let {
              group: RI
            } = II;
            return cI(RI, sI.rgb, sI.look) && zI(RI, sI)
          })); - 1 === II ? RI.push(this.build(sI)) : (RI.push(this.shown[II]), this.shown.splice(II, 1))
        }
        this.dispose(), this.shown = RI
      }
      dispose() {
        for (const {
            meshes: II
          }
          of this.shown)
          for (const RI of II) this.api.disposeGameMesh(RI);
        this.shown = []
      }
      build(II) {
        const {
          rgb: RI,
          look: sI,
          boxes: WI
        } = II, eI = [RI[0] + (1 - RI[0]) * TI, RI[1] + (1 - RI[1]) * TI, RI[2] + (1 - RI[2]) * TI], gI = [this.buildMesh(II.cells, RI, sI.alpha, ((II, RI, QI, TI) => {
          AI(II, RI, QI, WI[TI], sI.size, !1)
        })), this.buildMesh(II.cells, eI, sI.alpha, ((II, RI, QI, TI) => {
          AI(II, RI, QI, WI[TI], sI.size, !0)
        }))];
        return sI.crossed && gI.push(this.buildMesh(II.cells, RI, .9, ((II, RI, WI) => {
          (0, QI.m)(II, RI, WI, sI.size + .01, .12)
        }))), {
          group: II,
          meshes: gI
        }
      }
      buildMesh(II, RI, sI, WI) {
        const QI = [II[0], II[1], II[2]],
          TI = [],
          eI = [];
        for (let gI = 0; gI < II.length; gI += 3) WI(TI, eI, [II[gI] - QI[0] + .5, II[gI + 1] - QI[1] + .5, II[gI + 2] - QI[2] + .5], gI / 3);
        return this.api.createGameMesh({
          positions: TI,
          indices: eI
        }, {
          rgb: [RI[0], RI[1], RI[2]],
          alpha: sI
        }, QI)
      }
    }

    function AI(II, RI, sI, WI, TI, eI) {
      for (let gI = 0; gI < WI.length; gI += 6) {
        const MI = [0, 0, 0],
          OI = [0, 0, 0];
        for (let II = 0; II < 3; II++) MI[II] = sI[II] + ((WI[gI + II] + WI[gI + II + 3]) / 2 - .5) * TI, OI[II] = (WI[gI + II + 3] - WI[gI + II]) * TI;
        (0, QI.g)(II, RI, MI, OI, eI)
      }
    }

    function cI(II, RI, sI) {
      return II.rgb[0] === RI[0] && II.rgb[1] === RI[1] && II.rgb[2] === RI[2] && II.look === sI
    }

    function zI(II, RI) {
      if (II.cells.length !== RI.cells.length) return !1;
      for (let sI = 0; sI < II.cells.length; sI++)
        if (II.cells[sI] !== RI.cells[sI]) return !1;
      return II.boxes.every(((II, sI) => II === RI.boxes[sI]))
    }
  },
  42873: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => XW
    });
    const WI = [0, 90, 180, 270],
      QI = "plotsBlueprintRequest";
    var TI = sI(73),
      eI = sI(3878),
      gI = sI(30),
      MI = sI(1825),
      OI = sI(2421),
      lI = sI(1468),
      AI = sI(1368),
      cI = sI.n(AI),
      zI = sI(2068),
      JI = sI(42879),
      qI = sI(39761),
      XI = sI(1747),
      wI = sI(2579),
      EI = sI(2412),
      kI = sI(5352),
      bI = sI(2200);

    function xI() {}
    const SI = (0, TI.createContext)({
      hint: null,
      journalRef: xI,
      placementCardRef: xI,
      buildRef: xI
    });
    var HI = sI(35);
    const pI = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      vI = {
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
      KI = ["small", "medium", "large"].flatMap((II => pI.flat().filter((RI => vI[RI].tier === II))));

    function rI(II) {
      return vI[II]
    }
    const dI = new Map(pI.flatMap((II => II.slice(1).map(((RI, sI) => [RI, II[sI]])))));

    function jI(II) {
      var RI;
      return null !== (RI = dI.get(II)) && void 0 !== RI ? RI : null
    }
    const nI = {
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

    function ZI(II, RI) {
      const sI = new Set(II),
        WI = function(II) {
          const RI = new Set(II);
          return new Set(KI.filter((II => {
            const sI = jI(II);
            return null === sI || RI.has(sI)
          })))
        }(sI);
      return KI.map((II => {
        const QI = II === RI;
        if (sI.has(II)) return {
          id: II,
          active: QI,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const TI = nI[II],
          eI = void 0 === TI || TI.firstBuild && sI.size > 0 ? null : TI.key;
        return WI.has(II) ? {
          id: II,
          active: QI,
          note: eI,
          state: "open",
          unlockedBy: null
        } : {
          id: II,
          active: QI,
          note: eI,
          state: "locked",
          unlockedBy: jI(II)
        }
      }))
    }
    const LI = "plotsJournalChanged";
    class CI {
      constructor(II, RI) {
        this.api = II, this.placement = RI, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.cA(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = II => {
          this.placement.start(II), (0, eI.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(QI, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      rA(II) {
        let [, RI, sI] = II;
        this.pages = ZI(RI, sI), HI.m.QA(LI, this.pages, !0)
      }
      openFromServer(II) {
        let [, RI] = II;
        this.openRequested = RI, this.nA()
      }
      nA() {
        const II = this.openRequested;
        null === II || gI.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, zI.k)() || (0, bI.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = II, (0, eI.B)()))
      }
      cA(II) {
        this.reported.has(II) || (this.reported.add(II), this.api.sendMessageToServer(QI, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: II
        }))
      }
    }
    var FI = sI(1575);
    const iI = "KeyJ";

    function mI(II) {
      let {
        journal: RI
      } = II;
      const sI = (0, MI.i)(LI, RI.getPages()),
        {
          isTouchScreen: WI
        } = (0, gI.n)(["isTouchScreen"]),
        {
          t: QI
        } = (0, lI.H)(),
        OI = (0, TI.useContext)(SI),
        AI = null !== sI;
      return (0, TI.useEffect)((() => AI ? (0, JI.e)(iI) : void 0), [AI]), (0, kI.c)((II => AI && II.code === iI && !II.repeat && !(0, bI.isTypingInInput)()), (II => {
        (0, zI.J)(II, !0, eI.B)
      })), null === sI ? null : (0, FI.jsx)(qI.d, {
        placement: "topRight",
        children: (0, FI.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, FI.jsxs)("button", {
            ref: OI.journalRef,
            type: "button",
            className: cI()("PlotsJournalButton SmallTextBold", {
              Touch: WI
            }),
            onClick: eI.B,
            children: [(0, FI.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, FI.jsx)(wI.d, {
                itemName: "Book",
                amount: 0
              })
            }), QI("plotsGame:journalButton"), !WI && (0, FI.jsx)(EI.e, {
              className: "PlotsJournalButtonKey",
              keyCode: iI
            }), "openJournal" === OI.hint && (0, FI.jsx)(XI.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var VI = sI(11309);
    const DI = [0, 90, 180, 270],
      BI = /^(meta\|rot\d)\|([lrud]+)$/,
      tI = "nesw",
      fI = /^meta\|([nesw]*)\|?(Stacked)?$/,
      YI = function(II) {
        const RI = new WeakMap;
        return (sI, WI) => {
          let QI = RI.get(sI);
          return void 0 === QI && (QI = II(sI, WI), RI.set(sI, QI)), QI
        }
      }((II => new UI(II)));
    class UI {
      constructor(II) {
        this.blockMetadata = II, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const RI = new Set(Object.keys(II).map((RI => II[RI].id)));
        RI.add(0), this.maxBlockId = Math.max(...RI)
      }
      static
      for (II) {
        return YI(II)
      }
      getBlockIdMapping(II, RI) {
        const sI = this.getBlockIdMappingKey(II, RI);
        let WI = this.blockIdMappings.get(sI);
        return void 0 === WI && DI.includes(II) && (WI = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, II, RI), this.blockIdMappings.set(sI, WI)), WI
      }
      turnBlockId(II, RI, sI) {
        return this.mapBlockId(this.blockMetadata[II], RI, this.getRotationMapping(RI, sI), sI)
      }
      getBlockIdMappingKey(II, RI) {
        return `r${II}|m${Number(RI)}`
      }
      createBlockIdMapping(II, RI, sI, WI) {
        const QI = new Uint16Array(RI + 1),
          TI = this.getRotationMapping(sI, WI);
        for (const eI in II) {
          const RI = II[eI];
          QI[RI.id] = this.mapBlockId(RI, sI, TI, WI)
        }
        return QI
      }
      getRotationMapping(II, RI) {
        const sI = Math.round(II / 90),
          WI = new Uint8Array(4);
        for (let QI = 0; QI < 4; QI++) WI[QI] = (4 + QI - sI) % 4;
        if (RI) {
          let II = WI[0];
          WI[0] = WI[1], WI[1] = II, II = WI[2], WI[2] = WI[3], WI[3] = II
        }
        return WI
      }
      mapBlockId(II, RI, sI, WI) {
        var QI;
        const {
          blockMetadata: TI
        } = this, eI = Math.round(RI / 90), {
          id: gI,
          meta: MI
        } = II, {
          rot: OI,
          rootName: lI,
          metaStr: AI
        } = MI;
        let cI;
        const [, zI, JI] = null !== (QI = fI.exec(AI)) && void 0 !== QI ? QI : [];
        if (void 0 !== zI) {
          var qI, XI;
          cI = null !== (qI = null === (XI = TI[`${lI}|meta|${[tI.split("").filter(((II,RI)=>zI.split("").some((II=>{const sI=tI.indexOf(II);return((WI?3-sI:sI)+eI)%4===RI})))).join(""),JI].filter(Boolean).join("|")}`]) || void 0 === XI ? void 0 : XI.id) && void 0 !== qI ? qI : gI
        } else if (null === OI) cI = gI;
        else {
          var wI, EI;
          const II = sI[OI - 1] + 1;
          let RI = AI.replace(`rot${OI}`, `rot${II}`);
          WI && MI.stairsCorner && (RI = RI.replace(/(Left|Right)$/, (II => "Left" === II ? "Right" : "Left"))), WI && "Chest" === lI && (RI = RI.replace(/\|(left|right)$/, ((II, RI) => "left" === RI ? "|right" : "|left")));
          const QI = BI.exec(RI);
          if (WI && null !== QI) {
            const II = "lrud".split("").filter((II => QI[2].includes("l" === II ? "r" : "r" === II ? "l" : II)));
            RI = `${QI[1]}|${II.join("")}`
          }
          const eI = `${lI}|${RI}`;
          if (cI = null !== (wI = null === (EI = TI[eI]) || void 0 === EI ? void 0 : EI.id) && void 0 !== wI ? wI : null, null === cI) {
            const II = TI[lI];
            cI = II.rootMetaDesc === eI ? II.id : gI
          }
        }
        return cI
      }
    }

    function GI(II, RI, sI) {
      let {
        xRotationMappedOrigin: WI,
        shouldSwapXZ: QI
      } = sI;
      const TI = QI ? RI : II;
      return null === WI ? TI : WI - TI
    }

    function uI(II, RI, sI) {
      let {
        zRotationMappedOrigin: WI,
        shouldSwapXZ: QI
      } = sI;
      const TI = QI ? II : RI;
      return null === WI ? TI : WI - TI
    }
    const NI = {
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
      aI = new Map;

    function oI(II, RI) {
      const sI = `${II}|${RI}`;
      let WI = aI.get(sI);
      if (void 0 === WI) {
        const {
          size: QI,
          palette: TI,
          layers: eI
        } = NI[II], gI = 90 === RI || 270 === RI, [MI, OI] = gI ? [QI[2], QI[0]] : [QI[0], QI[2]], lI = function(II, RI, sI) {
          let WI = null,
            QI = null,
            TI = !1;
          switch (II) {
            case 0:
              break;
            case 90:
              WI = RI - 1, TI = !0;
              break;
            case 180:
              WI = RI - 1, QI = sI - 1;
              break;
            case 270:
              QI = sI - 1, TI = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${II}`)
          }
          return {
            xRotationMappedOrigin: WI,
            zRotationMappedOrigin: QI,
            shouldSwapXZ: TI
          }
        }(RI, MI, OI), AI = UI.for(VI.l), cI = TI.map((II => (0, VI.i)(AI.turnBlockId((0, VI.p)(II), RI, !1)))), zI = [];
        eI.forEach(((II, RI) => {
          II.split(" ").forEach(((II, sI) => {
            for (let WI = 0; WI < II.length; WI++)
              if ("." !== II[WI]) {
                const QI = [GI(WI, sI, lI), RI, uI(WI, sI, lI)];
                zI.push({
                  offset: QI,
                  block: cI[II.charCodeAt(WI) - "a".charCodeAt(0)]
                })
              }
          }))
        })), WI = {
          size: [MI, QI[1], OI],
          cells: zI
        }, aI.set(sI, WI)
      }
      return WI
    }
    const PI = "plotsBuildProgressChanged",
      yI = new Map;

    function hI(II, RI, sI) {
      let WI = 0,
        QI = 0;
      return function(II) {
        let RI = yI.get(II);
        if (void 0 === RI) {
          const WI = [];
          for (const {
              offset: RI
            }
            of oI(II, 0).cells) {
            var sI;
            WI[RI[1]] = (null !== (sI = WI[RI[1]]) && void 0 !== sI ? sI : 0) + 1
          }
          RI = WI, yI.set(II, RI)
        }
        return RI
      }(II).forEach(((II, sI) => {
        WI += II, sI > RI && (QI += II)
      })), {
        id: II,
        filled: WI - QI - sI,
        total: WI
      }
    }
    class IR {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(II) {
        this.shown = II, this.topOpen = 0, null === II && this.QA(null)
      }
      update(II, RI, sI) {
        const WI = this.shown;
        null !== WI && (II >= RI && (this.topOpen = sI), this.QA(hI(WI.id, RI - WI.y, II >= RI ? sI : this.topOpen + sI)))
      }
      QA(II) {
        const RI = this.progress;
        (null === II || void 0 === II ? void 0 : II.id) === (null === RI || void 0 === RI ? void 0 : RI.id) && (null === II || void 0 === II ? void 0 : II.filled) === (null === RI || void 0 === RI ? void 0 : RI.filled) && (null === II || void 0 === II ? void 0 : II.total) === (null === RI || void 0 === RI ? void 0 : RI.total) || (this.progress = II, HI.m.QA(PI, II, !0))
      }
    }
    const RR = "plotsPlotChanged",
      sR = "plotsGuideChanged",
      WR = "plotsGuideDone";
    class QR {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(II) {
        this.plot = II, HI.m.QA(RR, II, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(II) {
        this.guide = II, HI.m.QA(sR, II, !0)
      }
      receiveGuideDone() {
        HI.m.QA(WR, void 0, !0)
      }
    }
    var TR = sI(1557),
      eR = sI(41757),
      gR = sI(40040),
      MR = sI(1867);

    function OR(II) {
      let {
        onSkip: RI,
        className: sI
      } = II;
      const {
        t: WI
      } = (0, lI.H)();
      return (0, FI.jsx)("button", {
        type: "button",
        className: cI()("PlotsGuideSkipButton", sI),
        ...(0, MR.c)(RI, "pointerup"),
        children: WI("tutorial:skip")
      })
    }

    function lR(II) {
      let {
        target: RI,
        placement: sI,
        spotlight: WI = null,
        children: QI
      } = II;
      const {
        t: eI
      } = (0, lI.H)(), gI = (0, TI.useRef)(RI);
      return gI.current = RI, (0, TR.s)("popup", gI, null === WI ? null : WI.onSkip, null !== WI, null, "controller:menusSkipTutorial"), (0, FI.jsxs)(gR.g, {
        target: RI,
        placement: sI,
        className: cI()("PlotsGuideBubble", {
          Passive: null === WI
        }),
        spotlight: null !== WI,
        spotlightMargin: 30,
        children: [(0, FI.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, FI.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: eR,
            alt: "",
            draggable: !1
          }), (0, FI.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: eI("plotsGame:maverickName")
          }), null !== WI && (0, FI.jsx)(OR, {
            onSkip: WI.onSkip
          })]
        }), (0, FI.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: QI
        })]
      })
    }

    function AR(II) {
      let {
        className: RI,
        icon: sI,
        title: WI,
        children: QI
      } = II;
      return (0, FI.jsxs)("div", {
        className: cI()("PlotsCard", RI),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, FI.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, FI.jsx)(XI.b, {
            name: sI
          })
        }), (0, FI.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, FI.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: WI
          }), QI]
        })]
      })
    }

    function cR(II) {
      let {
        progress: RI,
        goal: sI
      } = II;
      const WI = Math.min(RI, sI);
      return (0, FI.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, FI.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": sI,
          "aria-valuenow": WI,
          children: (0, FI.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${WI/sI})`
            }
          })
        }), (0, FI.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [WI, "/", sI]
        })]
      })
    }

    function zR(II) {
      let {
        progress: RI,
        guide: sI
      } = II;
      const {
        t: WI
      } = (0, lI.H)(), {
        isTouchScreen: QI
      } = (0, gI.n)(["isTouchScreen"]), TI = RI.filled < 5;
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(TI || RI.total - RI.filled <= 5) && (0, FI.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, FI.jsx)("div", {
            ref: sI.bindHand,
            className: "PlotsGuideHand",
            children: (0, FI.jsx)(XI.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, FI.jsx)(qI.d, {
          placement: "bottom",
          children: (0, FI.jsxs)(AR, {
            icon: "hammer",
            title: WI(rI(RI.id).displayName.translationKey),
            children: [TI && (0, FI.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: QI ? WI("plotsGame:guideBuildTouch") : JR(WI)
            }), (0, FI.jsx)(cR, {
              progress: RI.filled,
              goal: RI.total
            })]
          })
        })]
      })
    }

    function JR(II) {
      const RI = OI.w["alt-fire"][0];
      return "Mouse3" === RI ? II("plotsGame:guideBuildRightClick") : II("plotsGame:guideBuildKeys", {
        key: (0, OI.n)(RI)
      })
    }

    function qR() {
      return (0, FI.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, FI.jsx)(XI.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var XR = sI(1587),
      wR = sI(4157),
      ER = sI(41668),
      kR = sI(41599),
      bR = sI(41357),
      xR = sI(40075),
      SR = sI(11343),
      HR = sI(11357),
      pR = sI(421),
      vR = sI(40977);
    const KR = new Map([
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
      rR = [...xR.d.blockRemoveActionRoots, ...bR.d, ...SR.k, "Board", "Code Block", "Custom Lobby Block"],
      dR = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let jR = null;

    function nR() {
      return jR ??= function() {
        const II = ZR(),
          RI = Math.max(...II.map((II => VI.l[II].id))) + 1,
          sI = new Int32Array(RI),
          WI = new Int32Array(RI),
          QI = new Uint8Array(RI).fill(1),
          TI = new Uint8Array(RI),
          eI = new Uint8Array(RI),
          gI = new Array(RI).fill("Air"),
          MI = new Map,
          OI = II => {
            let RI = MI.get(II);
            return void 0 === RI && (RI = MI.size + 1, MI.set(II, RI)), RI
          },
          lI = new Set(rR);
        for (const cI of II) {
          var AI;
          const {
            id: II,
            meta: RI,
            altActionable: MI,
            canBePlacedOver: zI
          } = VI.l[cI];
          sI[II] = OI(LR(cI));
          const JI = RI.stairsCorner;
          if (null === JI) WI[II] = sI[II];
          else {
            const sI = JI.endsWith("Right");
            WI[II] = OI(`${RI.rootName}|rot${sI?RI.rot%4+1:RI.rot}|${RI.halfblockPlacement}|${JI.replace("Right","Left")}`)
          }
          QI[II] = zI ? 1 : 0, TI[II] = MI || null !== RI.open || cI in vR.e || lI.has(RI.rootName) || void 0 !== (0, bR.h)(RI.rootName) ? 1 : 0;
          const {
            rootName: qI
          } = RI;
          eI[II] = null !== RI.open || bR.d.includes(qI) || qI.includes("Bookshelf") || qI.includes("Mailbox") ? 1 : 0, gI[II] = null !== (AI = (0, kR.g)(II)) && void 0 !== AI ? AI : qI
        }
        return {
          kinds: sI,
          shapes: WI,
          empty: QI,
          inUse: TI,
          ownAltActionMessage: eI,
          placingItems: gI
        }
      }(), jR
    }

    function ZR() {
      return Object.keys(VI.l).filter((II => VI.l[II].name === II))
    }

    function LR(II) {
      var RI;
      const sI = VI.l[II],
        {
          rootName: WI,
          rot: QI
        } = sI.meta,
        [, ...TI] = (null !== (RI = sI.rootMetaDesc) && void 0 !== RI ? RI : II).split("|"),
        eI = TI.filter((II => !("meta" === II || dR.test(II) || (0, HR.E)(sI) && /^[nesw]+$/.test(II) || SR.k.includes(WI) && /^[lrud]+$/.test(II) || pR.J.includes(WI) && /^(left|right)$/.test(II))));
      return [WI, ...eI].map((II => "fenceGate" === sI.model && II === `rot${QI}` ? "rot" + ((QI - 1) % 2 + 1) : II)).join("|")
    }

    function CR(II, RI) {
      const {
        kinds: sI,
        shapes: WI
      } = nR();
      return sI[II] === sI[RI] || WI[II] === WI[RI]
    }

    function FR(II) {
      return 1 === nR().empty[II]
    }

    function iR(II) {
      return nR().placingItems[II]
    }

    function mR(II) {
      return KR.get(VI.l[II].meta.rootName)
    }
    var VR = sI(42869),
      DR = sI(237);
    class BR {
      constructor(II) {
        this.api = II, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(II) {
        const RI = DR.i.kA;
        this.chunks = [];
        for (let sI = 0; sI < II.length; sI += 3) {
          const WI = Math.floor(II[sI] / RI),
            QI = Math.floor(II[sI + 1] / RI),
            TI = Math.floor(II[sI + 2] / RI);
          this.watches(WI, QI, TI) || this.chunks.push(WI, QI, TI)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const II = performance.now();
        if (II - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = II;
        let RI = !1;
        for (let sI = 0; sI < this.chunks.length; sI += 3) {
          const II = this.api.getChunkVersion(this.chunks[sI], this.chunks[sI + 1], this.chunks[sI + 2]);
          this.versions[sI / 3] !== II && (this.versions[sI / 3] = II, RI = !0)
        }
        return RI
      }
      watches(II, RI, sI) {
        for (let WI = 0; WI < this.chunks.length; WI += 3)
          if (this.chunks[WI] === II && this.chunks[WI + 1] === RI && this.chunks[WI + 2] === sI) return !0;
        return !1
      }
    }
    var tR = sI(42867);

    function fR(II, RI, sI, WI, QI) {
      if (!II.isBlockInLoadedChunk(RI, WI - 6, sI) || !II.isBlockInLoadedChunk(RI, WI + 6 + QI, sI) || !II.canModifyBlockAt(RI, WI, sI)) return NaN;
      let TI = WI - 1;
      if (0 !== II.getBlockId(RI, TI, sI)) {
        for (; TI < WI + 6 && 0 !== II.getBlockId(RI, TI + 1, sI);) TI++;
        return TI
      }
      for (; TI > WI - 6;)
        if (TI--, 0 !== II.getBlockId(RI, TI, sI)) return TI;
      return NaN
    }

    function YR(II, RI, sI, WI, QI) {
      let TI = 0;
      for (let eI = WI + 1; eI <= WI + QI; eI++) 0 !== II.getBlockId(RI, eI, sI) && TI++;
      return TI
    }

    function UR(II) {
      const RI = new Map;
      for (const eI of II) {
        var sI;
        if (Number.isNaN(eI)) return null;
        RI.set(eI, (null !== (sI = RI.get(eI)) && void 0 !== sI ? sI : 0) + 1)
      }
      let WI = NaN,
        QI = 0;
      for (const [eI, gI] of RI)(gI > QI || gI === QI && eI < WI) && (WI = eI, QI = gI);
      let TI = 0;
      for (const eI of II) TI += Math.abs(eI - WI);
      return TI
    }

    function GR(II, RI, sI, WI) {
      const {
        eye: QI,
        forward: TI,
        tanHalfFovX: eI,
        tanHalfFovY: gI
      } = II, [MI, OI] = function(II) {
        let [RI, sI, WI] = II;
        const QI = Math.hypot(RI, WI),
          [TI, eI] = [WI / QI, -RI / QI];
        return [
          [TI, 0, eI],
          [sI * eI, WI * TI - RI * eI, -sI * TI]
        ]
      }(TI), [lI, AI] = [RI * eI, sI * gI], cI = TI[0] + lI * MI[0] + AI * OI[0], zI = TI[1] + AI * OI[1], JI = TI[2] + lI * MI[2] + AI * OI[2], qI = (WI - QI[1]) / zI;
      return qI > 0 && qI < 1 / 0 ? [QI[0] + qI * cI, QI[2] + qI * JI] : null
    }
    const uR = "plotsBlueprintPlacementChanged",
      NR = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class aR {
      constructor(II, RI) {
        this.api = II, this.localPlayerId = RI, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = II => {
          var RI, sI, WI, TI;
          const eI = null !== (RI = null === (sI = this.placing) || void 0 === sI ? void 0 : sI.rotation) && void 0 !== RI ? RI : 0,
            {
              size: gI
            } = oI(II, eI),
            MI = this.api.Fk(this.localPlayerId),
            [OI, lI] = null !== (WI = null !== (TI = function(II, RI, sI, WI) {
              const [QI, TI, eI] = RI, [gI, MI, OI] = [Math.floor(sI[0]), Math.floor(sI[1]), Math.floor(sI[2])], lI = 6 + Math.max(QI, eI) / 2, [AI, cI] = [Math.ceil(lI + QI / 2), Math.ceil(lI + eI / 2)], [zI, JI] = [gI - AI, OI - cI], [qI, XI] = [2 * AI + 1, 2 * cI + 1], wI = new Float64Array(qI * XI), EI = new Uint16Array(qI * XI);
              for (let HI = 0; HI < qI; HI++)
                for (let RI = 0; RI < XI; RI++) {
                  const sI = fR(II, zI + HI, JI + RI, MI, TI);
                  wI[HI * XI + RI] = sI, Number.isNaN(sI) || (EI[HI * XI + RI] = YR(II, zI + HI, JI + RI, sI, TI))
                }
              const kI = Math.hypot(WI[0], WI[2]),
                bI = [];
              let xI = null,
                SI = 1 / 0;
              for (let HI = 0; HI + QI <= qI; HI++)
                for (let II = 0; II + eI <= XI; II++) {
                  const [RI, TI] = [zI + HI, JI + II], [MI, AI] = [RI + QI / 2 - sI[0], TI + eI / 2 - sI[2]], cI = Math.hypot(MI, AI);
                  if (cI > lI || gI >= RI - 2 && gI < RI + QI + 2 && OI >= TI - 2 && OI < TI + eI + 2) continue;
                  bI.length = 0;
                  let qI = 0;
                  for (let sI = 0; sI < QI; sI++)
                    for (let RI = 0; RI < eI; RI++) bI.push(wI[(HI + sI) * XI + II + RI]), qI += EI[(HI + sI) * XI + II + RI];
                  const pI = UR(bI);
                  if (null === pI) continue;
                  const vI = cI + 3 * (pI + qI) + (1 - (0 === kI ? 1 : (MI * WI[0] + AI * WI[2]) / (cI * kI))) / 2 * 6;
                  vI < SI && (SI = vI, xI = [RI, TI])
                }
              return xI
            }(this.api, gI, MI, this.camera.forward)) && void 0 !== TI ? TI : this.cornerOnTarget(gI)) && void 0 !== WI ? WI : [Math.floor(MI[0]) + 2, Math.floor(MI[2])];
          this.placing = {
            id: II,
            rotation: eI,
            corner: [OI, this.playerLevel(), lI],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(QI, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: II,
            rotation: RI,
            corner: sI
          } = this.placing, QI = WI[(WI.indexOf(RI) + 1) % WI.length], [TI, , eI] = oI(II, RI).size, [gI, , MI] = oI(II, QI).size;
          this.moveTo(sI[0] + Math.floor(TI / 2) - Math.floor(gI / 2), sI[2] + Math.floor(eI / 2) - Math.floor(MI / 2), QI)
        }, this.hoverAt = (II, RI) => {
          this.placing.hover = [II, RI], this.moveCentreTo(this.camera, II, RI)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (II, RI) => {
          const sI = this.placing,
            {
              eye: WI,
              forward: QI,
              tanHalfFovX: TI,
              tanHalfFovY: eI
            } = this.camera,
            gI = {
              eye: [WI[0], WI[1], WI[2]],
              forward: [QI[0], QI[1], QI[2]],
              tanHalfFovX: TI,
              tanHalfFovY: eI
            },
            MI = sI.corner[1],
            OI = GR(gI, II, RI, MI);
          sI.hover = null, sI.drag = OI && {
            view: gI,
            ground: OI,
            corner: [sI.corner[0], sI.corner[2]],
            level: MI
          }
        }, this.dragTo = (II, RI) => {
          const sI = this.placing.drag,
            WI = sI && GR(sI.view, II, RI, sI.level);
          null !== sI && null !== WI && this.moveTo(sI.corner[0] + Math.round(WI[0] - sI.ground[0]), sI.corner[1] + Math.round(WI[1] - sI.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const II = this.view;
          II.waiting || (II.blocked ? this.QA({
            ...II,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const II = this.placing,
            {
              id: RI,
              rotation: sI,
              corner: WI
            } = II;
          this.api.sendMessageToServer(QI, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: RI,
            plotsCornerX: WI[0],
            plotsCornerY: WI[1],
            plotsCornerZ: WI[2],
            plotsRotation: sI
          }), II.sent = {
            atMs: performance.now(),
            corner: [...WI],
            rotation: sI,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(QI, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new BR(II), this.meshes = new tR.k(II)
      }
      getView() {
        return this.view
      }
      nA() {
        const II = this.placing;
        null !== II && (null !== II.sent && !II.sent.timedOut && performance.now() - II.sent.atMs > ER.b ? (II.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(II) || this.chunkWatch.changed() || this.view.settled !== oR(II, this.view.blocked)) && this.update())
      }
      afterRender(II) {
        ! function(II, RI) {
          for (let sI = 0; sI < 3; sI++) RI.eye[sI] = II.cameraPosition[sI], RI.forward[sI] = II.cameraDirection[sI];
          RI.tanHalfFovX = II.tanHalfFovX, RI.tanHalfFovY = II.tanHalfFovY
        }(II, this.camera);
        const RI = this.placing;
        null !== RI && null !== RI.hover && this.moveCentreTo(this.camera, RI.hover[0], RI.hover[1])
      }
      rA(II) {
        const RI = this.placing;
        if (null === RI || null === RI.sent || "active" !== II[0]) return;
        const {
          sent: sI
        } = RI, [, WI, QI, TI, eI, gI, MI] = II;
        QI && WI === RI.id && MI === sI.rotation && TI === sI.corner[0] && eI === sI.corner[1] && gI === sI.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(II) {
        let [RI, , sI] = II;
        const WI = this.api.getTargetedBlock();
        if (null === WI) return null;
        const [QI, , TI] = WI.position;
        return [QI - Math.floor(RI / 2), TI - Math.floor(sI / 2)]
      }
      playerLevel() {
        var II;
        const [RI, sI, WI] = this.api.Fk(this.localPlayerId);
        if (null !== (II = this.api.getLocalPlayerMovement()) && void 0 !== II && II.onGround) return Math.ceil(sI - .01);
        const [QI, TI, eI] = [Math.floor(RI), Math.floor(sI), Math.floor(WI)];
        for (let gI = TI; gI >= TI - 2; gI--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(QI, gI, eI))) return gI + 1;
        return TI
      }
      followPlayerLevel(II) {
        if (PR(II)) return !1;
        const RI = this.playerLevel();
        return RI !== II.corner[1] && (II.corner[1] = RI, !0)
      }
      moveCentreTo(II, RI, sI) {
        const WI = this.placing,
          QI = GR(II, RI, sI, WI.corner[1]);
        if (null !== QI) {
          const [II, , RI] = oI(WI.id, WI.rotation).size;
          this.moveTo(Math.round(QI[0] - II / 2), Math.round(QI[1] - RI / 2))
        }
      }
      moveTo(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const WI = this.placing;
        if (PR(WI)) return;
        const [QI, TI, eI] = WI.corner;
        if (this.centreOnPlot(QI, eI) && !this.centreOnPlot(II, RI, sI))
          if (this.centreOnPlot(II, eI, sI)) RI = eI;
          else {
            if (!this.centreOnPlot(QI, RI, sI)) return;
            II = QI
          } II === QI && RI === eI && sI === WI.rotation || (WI.rotation = sI, WI.corner = [II, TI, RI], WI.moved = !0, WI.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: WI,
          corner: QI
        } = this.placing, [TI, , eI] = oI(WI, sI).size;
        return this.api.canModifyBlockAt(II + Math.floor(TI / 2), QI[1], RI + Math.floor(eI / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.QA(null)
      }
      update() {
        const {
          id: II,
          rotation: RI,
          corner: sI,
          refusals: WI
        } = this.placing, QI = new tR.g, TI = [];
        let eI = !1,
          gI = 0;
        for (const {
            offset: AI,
            block: cI
          }
          of oI(II, RI).cells) {
          const [II, RI, WI] = [sI[0] + AI[0], sI[1] + AI[1], sI[2] + AI[2]];
          TI.push(II, RI, WI);
          const MI = !this.api.canModifyBlockAt(II, RI, WI),
            OI = this.api.getBlockId(II, RI, WI),
            lI = !FR(OI) && !CR(this.api.blockNameToBlockId(cI), OI);
          eI ||= MI, gI += lI ? 1 : 0, MI || lI ? QI.add(II, RI, WI, tR.e, tR.c) : QI.add(II, RI, WI, mR(cI), NR, (0, VR.h)(cI))
        }
        this.chunkWatch.watch(TI), this.meshes.show(QI.toArray());
        const MI = this.view,
          OI = PR(this.placing),
          lI = oR(this.placing, eI);
        (null === MI || void 0 === MI ? void 0 : MI.id) === II && MI.blocked === eI && MI.toClear === gI && MI.waiting === OI && MI.refusals === WI && MI.settled === lI || this.QA({
          id: II,
          blocked: eI,
          toClear: gI,
          waiting: OI,
          refusals: WI,
          settled: lI
        })
      }
      QA(II) {
        this.view = II, HI.m.QA(uR, II, !0)
      }
    }

    function oR(II, RI) {
      let {
        moved: sI,
        stillSinceMs: WI
      } = II;
      return !RI && performance.now() - WI >= (sI ? 1500 : 6e3)
    }

    function PR(II) {
      let {
        sent: RI
      } = II;
      return null !== RI && !RI.timedOut
    }
    var yR = sI(6036);
    class hR {
      constructor(II) {
        this.placement = II, this.press = null
      }
      down(II) {
        if (null !== this.press) return !1;
        const {
          id: RI,
          mouse: sI,
          x: WI,
          y: QI,
          atMs: TI
        } = II;
        return this.press = {
          id: RI,
          mouse: sI,
          x: WI,
          y: QI,
          atMs: TI,
          moved: !1
        }, sI || this.placement.beginDrag(II.ndcX, II.ndcY), !0
      }
      move(II) {
        const RI = this.press;
        null !== RI && RI.id === II.id && (RI.moved ||= Math.hypot(II.x - RI.x, II.y - RI.y) > 8), II.mouse ? this.placement.hoverAt(II.ndcX, II.ndcY) : (null === RI || void 0 === RI ? void 0 : RI.id) === II.id && this.placement.dragTo(II.ndcX, II.ndcY)
      }
      up(II) {
        const RI = this.press;
        (null === RI || void 0 === RI ? void 0 : RI.id) === II.id && (this.move(II), this.end(), !RI.moved && (RI.mouse || II.atMs - RI.atMs <= 250) && this.placement.tap())
      }
      cancel(II) {
        var RI;
        (null === (RI = this.press) || void 0 === RI ? void 0 : RI.id) === II && this.end()
      }
      leave(II) {
        let {
          id: RI,
          mouse: sI
        } = II;
        sI && this.placement.endHover(), this.cancel(RI)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Is = "PlotsPlacementLayer";

    function Rs(II) {
      let {
        placement: RI
      } = II;
      return null === (0, MI.i)(uR, RI.getView()) ? null : (0, FI.jsx)(ss, {
        placement: RI
      })
    }

    function ss(II) {
      let {
        placement: RI
      } = II;
      (0, yR.d)(!0, !0, Is);
      const sI = (0, TI.useMemo)((() => new hR(RI)), [RI]);
      return (0, FI.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: II => {
          "mouse" === II.pointerType && 0 !== II.button || !sI.down(Ws(II)) || II.currentTarget.setPointerCapture(II.pointerId)
        },
        onPointerMove: II => {
          sI.move(Ws(II))
        },
        onPointerUp: II => {
          sI.up(Ws(II))
        },
        onPointerCancel: II => {
          sI.cancel(II.pointerId)
        },
        onLostPointerCapture: II => {
          sI.cancel(II.pointerId)
        },
        onPointerLeave: II => {
          sI.leave(Ws(II))
        },
        "aria-hidden": !0
      })
    }

    function Ws(II) {
      const {
        left: RI,
        top: sI,
        width: WI,
        height: QI
      } = II.currentTarget.getBoundingClientRect();
      return {
        id: II.pointerId,
        mouse: "mouse" === II.pointerType,
        x: II.clientX,
        y: II.clientY,
        ndcX: (II.clientX - RI) / WI * 2 - 1,
        ndcY: 1 - (II.clientY - sI) / QI * 2,
        atMs: II.timeStamp
      }
    }

    function Qs() {
      return (0, XR.o)().some((II => II !== XR.b && II !== Is))
    }
    const Ts = 2500;

    function es(II) {
      let {
        hud: RI,
        guide: sI,
        tracker: WI,
        placement: QI,
        children: eI
      } = II;
      const {
        t: AI
      } = (0, lI.H)(), {
        isTouchScreen: cI
      } = (0, gI.n)(["isTouchScreen"]), zI = (0, MI.i)(sR, RI.getGuide()), JI = (0, MI.i)(RR, RI.getPlot()), qI = (0, MI.i)(PI, WI.get()), XI = function(II) {
        const {
          openInGameMenuName: RI,
          openEverythingMenuName: sI,
          loadingOverlayVisible: WI
        } = (0, gI.n)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), QI = (0, wR.e)(), [eI, OI] = (0, TI.useState)(Qs);
        (0, TI.useEffect)((() => {
          const II = () => {
            OI(Qs())
          };
          II();
          const RI = (0, XR.k)(II),
            sI = (0, XR.j)(II);
          return () => {
            RI(), sI()
          }
        }), []);
        const lI = (0, MI.i)(uR, II.getView()),
          AI = "clientGame" === RI;
        return {
          hudHidden: QI || WI,
          journalOpen: AI,
          covered: eI || null !== sI || null !== RI && !AI,
          placing: null === lI ? null : lI.settled ? "placeBuild" : "placeSpot"
        }
      }(QI), wI = function(II, RI, sI) {
        return "none" === II[0] || sI.hudHidden || sI.journalOpen || sI.covered ? null : null !== sI.placing ? sI.placing : null !== RI ? "build" : "choose" === II[1] ? "openJournal" : null
      }(zI, null === qI ? null : qI.id, XI), EI = function() {
        const [II, RI] = (0, TI.useState)(null), [sI, WI] = (0, TI.useState)(!1);
        return (0, MI.g)(WR, (() => {
          RI(performance.now())
        })), (0, TI.useEffect)((() => {
          if (null === II) return;
          const RI = window.setTimeout((() => {
              WI(!0)
            }), Ts),
            sI = window.setTimeout((() => {
              WI(!1)
            }), 7500);
          return () => {
            window.clearTimeout(RI), window.clearTimeout(sI)
          }
        }), [II]), sI
      }() && !XI.hudHidden && !XI.covered && !XI.journalOpen && null === XI.placing, [kI, bI] = (0, TI.useState)(!1);
      (0, TI.useEffect)((() => {
        XI.journalOpen && bI(!0)
      }), [XI.journalOpen]);
      const [xI, HI] = (0, TI.useState)(null), [pI, vI] = (0, TI.useState)(null), [KI, rI] = (0, TI.useState)(null), dI = (0, TI.useMemo)((() => ({
        hint: wI,
        journalRef: HI,
        placementCardRef: vI,
        buildRef: rI
      })), [wI]), jI = "plot" === JI[0] && "own" === JI[5], nI = cI && !kI && jI ? {
        onSkip: sI.skip
      } : null;
      return (0, FI.jsxs)(SI.Provider, {
        value: dI,
        children: [eI, "openJournal" === wI && null !== xI && (0, FI.jsx)(lR, {
          target: xI,
          placement: "left",
          spotlight: nI,
          children: cI ? AI("plotsGame:guideOpenJournal") : AI("plotsGame:guideOpenJournalKeys", {
            key: (0, OI.n)(iI)
          })
        }), "placeSpot" === wI && null !== pI && (0, FI.jsxs)(FI.Fragment, {
          children: [cI && (0, FI.jsx)(qR, {}), (0, FI.jsx)(lR, {
            target: pI,
            placement: "top",
            children: AI(cI ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === wI && null !== KI && null !== pI && (0, FI.jsx)(lR, {
          target: cI ? KI : pI,
          placement: "top",
          children: AI(cI ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === wI && null !== qI && (0, FI.jsx)(zR, {
          progress: qI,
          guide: sI
        }), EI && null !== xI && (0, FI.jsx)(lR, {
          target: xI,
          placement: "left",
          children: AI("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var gs = sI(41687),
      Ms = sI(41696);
    class Os {
      constructor(II, RI, sI) {
        this.api = II, this.localPlayerId = RI, this.nextCell = sI, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = II => {
          this.hand = II
        }
      }
      afterRender(II) {
        const RI = this.hand;
        if (null === RI) return;
        const sI = this.nextCell.get();
        if (null === sI) return void(0, gs.d)(RI, !0);
        const WI = (0, Ms.d)(RI, II, this.api.getPositionView(this.localPlayerId), sI, 1, 40);
        null !== WI && (0, gs.c)(RI, Math.round(100 * WI.x) / 100, Math.round(100 * WI.y) / 100)
      }
    }
    var ls = sI(1829),
      As = sI(6030),
      cs = sI(944);
    const zs = {
        farm_hut: sI.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: sI.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: sI.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: sI.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: sI.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: sI.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: sI.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: sI.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: sI.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: sI.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: sI.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: sI.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      qs = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Xs = ["market_stand", "rusticHome_tent", "farm_hut"].map((II => ({
        id: II,
        blocks: oI(II, 0).cells.length
      }))).sort(((II, RI) => II.blocks - RI.blocks)).map(((II, RI) => ({
        ...II,
        effortKey: qs[RI]
      })));

    function ws(II) {
      let {
        onBuild: RI
      } = II;
      const {
        t: sI
      } = (0, lI.H)();
      return (0, FI.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, FI.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, FI.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: sI("plotsGame:guidePickTitle")
          }), (0, FI.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, FI.jsx)("img", {
              src: eR,
              alt: "",
              draggable: !1
            }), sI("plotsGame:guidePickNote")]
          }), (0, FI.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Xs.map((II => {
              let {
                id: WI,
                blocks: QI,
                effortKey: TI
              } = II;
              return (0, FI.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, FI.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    RI(WI)
                  },
                  children: (0, FI.jsx)("img", {
                    src: zs[WI],
                    alt: "",
                    draggable: !1
                  })
                }), (0, FI.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, FI.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, FI.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: sI(rI(WI).displayName.translationKey)
                    }), (0, FI.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: sI(TI)
                    }), (0, FI.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: sI("plotsGame:journalBlocks", {
                        blocks: String(QI)
                      })
                    })]
                  }), (0, FI.jsx)(ls.s, {
                    onClick: () => {
                      RI(WI)
                    },
                    children: sI("plotsGame:placementBuild")
                  })]
                })]
              }, WI)
            }))
          })]
        })
      })
    }

    function Es(II) {
      let {
        direction: RI,
        disabled: sI,
        onTurn: WI
      } = II;
      const {
        t: QI
      } = (0, lI.H)();
      return (0, FI.jsx)("div", {
        className: cI()("PlotsJournalArrow", RI),
        children: (0, FI.jsx)(ls.g, {
          disabled: sI,
          ariaLabel: QI("Forward" === RI ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            WI(RI)
          },
          children: (0, FI.jsx)(XI.b, {
            name: "angle-up"
          })
        })
      })
    }
    var ks = sI(10920);
    const bs = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function xs(II) {
      let {
        page: RI,
        building: sI,
        onBuild: WI,
        onPutAway: QI
      } = II;
      const {
        t: TI
      } = (0, lI.H)(), {
        displayName: eI,
        tier: gI
      } = rI(RI.id), MI = oI(RI.id, 0).cells.length, OI = "locked" === RI.state, AI = sI ? ls.g : ls.s;
      return (0, FI.jsxs)("article", {
        className: cI()("PlotsJournalPage", {
          Locked: OI
        }),
        children: [(0, FI.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: TI(eI.translationKey)
        }), (0, FI.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [TI(bs[gI]), " \xb7 ", TI("plotsGame:journalBlocks", {
            blocks: String(MI)
          })]
        }), (0, FI.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [KI.map((II => (0, FI.jsx)("img", {
            className: cI()({
              Shown: II === RI.id
            }),
            src: zs[II],
            alt: "",
            draggable: !1
          }, II))), "completed" === RI.state && (0, FI.jsx)("span", {
            className: "PlotsJournalStamp",
            children: TI("plotsGame:journalBuilt")
          }), OI && (0, FI.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, FI.jsx)(XI.b, {
              name: "lock"
            })
          })]
        }), null !== RI.note && (0, FI.jsx)("p", {
          className: "PlotsJournalNote",
          children: TI(RI.note)
        }), (0, FI.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === RI.state && (0, FI.jsx)("p", {
            className: "PlotsJournalHint",
            children: TI("plotsGame:journalLocked", {
              name: TI(rI(RI.unlockedBy).displayName.translationKey)
            })
          }), RI.active && (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: TI("plotsGame:journalBuilding")
            }), (0, FI.jsx)(ls.k, {
              onClick: QI,
              children: TI("plotsGame:journalPutAway")
            })]
          }), !OI && !RI.active && (0, FI.jsx)(AI, {
            onClick: () => {
              WI(RI.id)
            },
            children: TI("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Ss(II) {
      let {
        className: RI,
        page: sI,
        hidden: WI,
        building: QI,
        journal: eI
      } = II;
      const gI = (0, TI.useRef)(null);
      return (0, ks.e)(gI, WI), (0, FI.jsxs)("div", {
        ref: gI,
        className: cI()("PlotsJournalSide", RI),
        children: [void 0 !== sI && (0, FI.jsx)(xs, {
          page: sI,
          building: QI,
          onBuild: eI.build,
          onPutAway: eI.putAway
        }), void 0 === sI && (0, FI.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Hs = sI(2399);

    function ps(II) {
      return Math.cos((0, Hs.l)(II))
    }

    function vs(II) {
      return (0, Hs.x)(Math.acos(pR.b.clamp(II, -1, 1)))
    }

    function Ks(II, RI, sI, WI, QI) {
      const TI = Math.abs(RI - II),
        eI = (0, Hs.x)(QI / (sI * Math.abs(Math.sin((0, Hs.l)(II))))),
        gI = 450 * Math.min(1, TI / WI),
        MI = eI > 0 ? 3 * TI / eI : 1 / 0;
      return Math.round(Math.max(120, Math.min(gI, MI)))
    }
    class rs {
      constructor() {
        this.samples = []
      }
      add(II, RI) {
        for (this.samples.push({
            x: II,
            at: RI
          }); RI - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const II = this.samples[0],
          RI = this.samples[this.samples.length - 1];
        return RI.at > II.at ? (RI.x - II.x) / (RI.at - II.at) : 0
      }
    }
    var ds = sI(5038);

    function ns(II) {
      return vs(new DOMMatrixReadOnly(getComputedStyle(II).transform).m11)
    }

    function Zs(II, RI) {
      II.style.transform = `rotateY(${-RI}deg)`, II.classList.add("Turning")
    }

    function Ls(II, RI, sI) {
      const [WI, QI] = (0, TI.useState)(sI), eI = (0, TI.useRef)(null), gI = (0, TI.useRef)(null), MI = (0, TI.useRef)({
        Forward: null,
        Back: null
      }), OI = RI ? 2 : 1, lI = RI ? 180 : 90, AI = WI - WI % OI, cI = AI > 0, zI = AI + OI < II, JI = (0, TI.useCallback)((() => {
        const II = gI.current;
        return null === II ? AI : (gI.current = null, II.animation.cancel(), (RI = MI.current[II.direction]).style.transform = "", RI.classList.remove("Turning"), null === II.next ? AI : (QI(II.next), II.next));
        var RI
      }), [AI]), qI = (0, TI.useCallback)(((II, RI, sI, WI) => {
        const QI = MI.current[II],
          TI = ns(QI),
          eI = RI === ("Forward" === II) ? lI : 0;
        Zs(QI, eI);
        const AI = QI.animate([{
          transform: `rotateY(${-TI}deg)`
        }, {
          transform: `rotateY(${-eI}deg)`
        }], {
          duration: (0, ds.e)() ? 0 : Ks(TI, eI, QI.offsetWidth, lI, eI > TI ? -sI : sI),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        gI.current = {
          direction: II,
          animation: AI,
          next: RI ? WI + ("Forward" === II ? OI : -OI) : null
        }, AI.onfinish = () => {
          var II;
          (null === (II = gI.current) || void 0 === II ? void 0 : II.animation) === AI && JI()
        }
      }), [OI, lI, JI]), XI = (0, TI.useCallback)((RI => {
        if (null !== eI.current) return;
        const sI = JI();
        ("Forward" === RI ? sI + OI < II : sI > 0) && qI(RI, !0, 0, sI)
      }), [JI, qI, OI, II]);
      (0, TI.useEffect)((() => () => {
        var II;
        null === (II = gI.current) || void 0 === II || II.animation.cancel()
      }), []), (0, TI.useEffect)((() => {
        const II = II => {
          var RI;
          II.pointerId !== (null === (RI = eI.current) || void 0 === RI ? void 0 : RI.pointerId) || eI.current.following || (eI.current = null)
        };
        return window.addEventListener("pointerup", II), () => {
          window.removeEventListener("pointerup", II)
        }
      }), []);
      const wI = (II, RI, sI) => {
          const WI = function(II, RI, sI, WI) {
            return (II < 0 ? sI : WI) ? pR.b.clampAbs(II, RI) : Math.sign(II) * RI * (1 - 1 / (.55 * Math.abs(II) / RI + 1))
          }(II.base + sI, OI * II.width, zI, cI);
          return "Forward" === RI ? Math.min(WI, 0) : Math.max(WI, 0)
        },
        EI = (II, RI) => {
          const sI = eI.current;
          if (eI.current = null, null === sI.direction) return;
          sI.speed.add(II, RI);
          const WI = sI.speed.get(),
            QI = wI(sI, sI.direction, II - sI.x);
          qI(sI.direction, null !== function(II, RI, sI, WI, QI) {
            if (Math.abs(RI) >= .3 ? Math.sign(RI) !== Math.sign(II) : Math.abs(II) < .5 * sI) return null;
            const TI = II < 0 ? "Forward" : "Back";
            return ("Forward" === TI ? WI : QI) ? TI : null
          }(QI, WI, OI * sI.width, zI, cI), WI, AI)
        },
        kI = {
          onPointerDown: II => {
            var RI;
            if (!II.isPrimary || 0 !== II.button || null !== gI.current && null !== II.target.closest("button")) return;
            const sI = new rs;
            sI.add(II.clientX, II.timeStamp);
            const WI = MI.current.Forward.offsetWidth,
              QI = gI.current;
            gI.current = null;
            let TI = 0;
            if (null !== QI) {
              const RI = MI.current[QI.direction],
                sI = ns(RI);
              QI.animation.cancel(), Zs(RI, sI), TI = function(II, RI, sI, WI) {
                return (II < 0 ? sI : WI) ? II : Math.sign(II) * RI * (1 / (1 - Math.min(Math.abs(II) / RI, .99)) - 1) / .55
              }(function(II, RI, sI, WI) {
                return sI * (ps(RI) - ps("Forward" === II ? 0 : WI))
              }(QI.direction, sI, WI, lI), OI * WI, zI, cI), II.currentTarget.setPointerCapture(II.pointerId)
            }
            eI.current = {
              pointerId: II.pointerId,
              x: II.clientX,
              y: II.clientY,
              base: TI,
              width: WI,
              following: null !== QI,
              direction: null !== (RI = null === QI || void 0 === QI ? void 0 : QI.direction) && void 0 !== RI ? RI : null,
              speed: sI
            }
          },
          onPointerMove: II => {
            const RI = eI.current;
            if (null === RI || II.pointerId !== RI.pointerId) return;
            if (0 === II.buttons) return void EI(II.clientX, II.timeStamp);
            const sI = II.clientX - RI.x;
            !RI.following && function(II, RI) {
              return Math.abs(II) > 8 && Math.abs(II) > Math.abs(RI)
            }(sI, II.clientY - RI.y) && (RI.following = !0, RI.direction = sI < 0 ? "Forward" : "Back", II.currentTarget.setPointerCapture(II.pointerId)), null !== RI.direction && (RI.speed.add(II.clientX, II.timeStamp), Zs(MI.current[RI.direction], function(II, RI, sI, WI) {
              const QI = sI * ps("Forward" === II ? 0 : WI) + RI;
              return pR.b.clamp(vs(QI / sI), 0, WI)
            }(RI.direction, wI(RI, RI.direction, sI), RI.width, lI)))
          },
          onPointerUp: II => {
            var RI;
            II.pointerId === (null === (RI = eI.current) || void 0 === RI ? void 0 : RI.pointerId) && EI(II.clientX, II.timeStamp)
          },
          onPointerCancel: II => {
            const RI = eI.current;
            II.pointerId === (null === RI || void 0 === RI ? void 0 : RI.pointerId) && (eI.current = null, null !== RI.direction && qI(RI.direction, !1, 0, AI))
          }
        };
      return {
        first: AI,
        step: OI,
        canGoBack: cI,
        canGoForward: zI,
        turnPage: XI,
        leaves: MI,
        pagesHandlers: kI
      }
    }

    function Cs(II, RI) {
      return II > RI && II >= 600
    }

    function Fs(II) {
      let {
        journal: RI,
        hud: sI,
        guide: WI
      } = II;
      const {
        t: QI
      } = (0, lI.H)(), gI = (0, MI.i)(LI, RI.getPages()), OI = (0, MI.i)(sR, sI.getGuide()), AI = gI.find((II => II.active)), zI = (JI = OI, qI = void 0 === AI ? null : AI.id, "active" === JI[0] && null === qI);
      var JI, qI;
      const XI = (0, cs.m)(Cs),
        {
          first: wI,
          step: EI,
          canGoBack: xI,
          canGoForward: SI,
          turnPage: HI,
          leaves: pI,
          pagesHandlers: vI
        } = Ls(gI.length, XI, (() => function(II) {
          const RI = II.findIndex((II => II.active));
          return -1 !== RI ? RI : Math.max(0, II.findIndex((II => "open" === II.state)))
        }(gI)));
      (0, TI.useEffect)((() => {
        RI.onOpened()
      }), [RI]), (0, kI.c)((II => !zI && ("ArrowLeft" === II.code || "ArrowRight" === II.code) && !(0, bI.isTypingInInput)()), (II => {
        II.stopPropagation(), HI("ArrowLeft" === II.code ? "Back" : "Forward")
      }));
      const KI = void 0 !== AI,
        rI = (II, sI, WI) => (0, FI.jsx)(Ss, {
          className: II,
          page: sI >= 0 && sI < gI.length ? gI[sI] : void 0,
          hidden: WI,
          building: KI,
          journal: RI
        });
      return (0, FI.jsx)(As.c, {
        close: eI.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, FI.jsxs)("section", {
          className: cI()("PlotsJournal", {
            Spread: XI
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": QI("plotsGame:journalTitle"),
          children: [(0, FI.jsx)(ls.o, {
            className: "PlotsJournalClose",
            onClick: eI.p
          }), "active" === OI[0] && (0, FI.jsx)(OR, {
            className: "PlotsJournalGuideSkip",
            onSkip: WI.skip
          }), zI && (0, FI.jsx)(ws, {
            onBuild: RI.build
          }), !zI && (0, FI.jsx)(Es, {
            direction: "Back",
            disabled: !xI,
            onTurn: HI
          }), (0, FI.jsx)("div", {
            hidden: zI,
            className: "PlotsJournalBookPages",
            ...vI,
            children: (0, FI.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [XI && rI("Left", wI - 2, !0), rI("Right", wI + 2 * EI - 1, !0), (0, FI.jsxs)("div", {
                ref: II => {
                  pI.current.Back = II
                },
                className: "PlotsJournalLeaf Back",
                children: [rI("Recto", wI - 1, !0), XI && rI("Verso", wI, !1)]
              }), (0, FI.jsxs)("div", {
                ref: II => {
                  pI.current.Forward = II
                },
                className: "PlotsJournalLeaf Forward",
                children: [rI("Recto", wI + EI - 1, !1), XI && rI("Verso", wI + EI, !0)]
              })]
            })
          }), !zI && (0, FI.jsx)(Es, {
            direction: "Forward",
            disabled: !SI,
            onTurn: HI
          })]
        })
      })
    }

    function is(II, RI, sI, WI, QI) {
      const TI = Math.hypot(...RI.dir);
      if (!Number.isFinite(TI) || 0 === TI) return -1;
      const {
        from: eI,
        reach: gI,
        solid: MI
      } = RI, OI = [RI.dir[0] / TI, RI.dir[1] / TI, RI.dir[2] / TI], lI = null === MI ? gI : Math.min(gI, function(II, RI, sI) {
        const WI = ms(II, RI, sI);
        if (WI !== 1 / 0) return WI;
        return (sI[0] + .5 - II[0]) * RI[0] + (sI[1] + .5 - II[1]) * RI[1] + (sI[2] + .5 - II[2]) * RI[2]
      }(eI, OI, MI) + .75);
      let AI = -1,
        cI = 1 / 0,
        zI = 1 / 0;
      for (let JI = 0; JI < II.length; JI += 4) {
        const RI = [II[JI], II[JI + 1], II[JI + 2]],
          TI = QI(JI) ? gI : lI;
        let MI = -1,
          qI = ms(eI, OI, RI);
        if (qI > TI) {
          const II = [RI[0] + .5 - eI[0], RI[1] + .5 - eI[1], RI[2] + .5 - eI[2]];
          if (qI = II[0] * OI[0] + II[1] * OI[1] + II[2] * OI[2], qI <= 0 || qI > TI) continue;
          if (MI = Math.hypot(II[0] - qI * OI[0], II[1] - qI * OI[1], II[2] - qI * OI[2]), MI > .7 || !WI(JI)) continue
        }(MI < cI || MI === cI && qI < zI) && sI(JI) && (AI = JI, cI = MI, zI = qI)
      }
      return AI
    }

    function ms(II, RI, sI) {
      let WI = 0,
        QI = 1 / 0;
      for (let TI = 0; TI < 3; TI++) {
        const eI = sI[TI] - II[TI];
        if (0 === RI[TI]) {
          if (eI > 0 || eI + 1 < 0) return 1 / 0;
          continue
        }
        const gI = eI / RI[TI],
          MI = (eI + 1) / RI[TI];
        WI = Math.max(WI, Math.min(gI, MI)), QI = Math.min(QI, Math.max(gI, MI))
      }
      return WI <= QI ? WI : 1 / 0
    }
    var Vs = sI(40052),
      Ds = sI(41226),
      Bs = sI(41718);
    const ts = [1, 1, 1];
    class fs {
      constructor(II) {
        this.api = II, this.meshes = null, this.shown = null
      }
      show(II) {
        if (!(0, Vs.f)(II, this.shown))
          if (this.shown = null === II ? null : [II[0], II[1], II[2]], null !== this.meshes)
            for (const RI of this.meshes) this.api.setGameMesh(RI, null === II ? {
              visible: !1
            } : {
              anchor: II,
              visible: !0
            });
          else if (null !== II) {
          const RI = [Ds.g, Ds.g, Ds.g, 0, 0, 0];
          this.meshes = [this.build([RI], Ds.h, II), this.build((0, Ds.e)(), Ds.m, II)]
        }
      }
      dispose() {
        for (const RI of null !== (II = this.meshes) && void 0 !== II ? II : []) {
          var II;
          this.api.disposeGameMesh(RI)
        }
        this.meshes = null, this.shown = null
      }
      build(II, RI, sI) {
        return (0, Bs.q)(this.api, II, {
          rgb: ts,
          alpha: RI,
          onTop: !0
        }, sI)
      }
    }

    function Ys(II, RI) {
      const sI = DR.i.ew / 2;
      return II[0] < RI[0] + sI && II[0] + 1 > RI[0] - sI && II[1] < RI[1] + DR.i.gw && II[1] + 1 > RI[1] && II[2] < RI[2] + sI && II[2] + 1 > RI[2] - sI
    }

    function Us(II, RI) {
      return II.getClientOption(RI, "blockReach") + 1
    }
    class Gs {
      constructor(II, RI, sI) {
        this.api = II, this.localPlayerId = RI, this.foreseen = sI, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(II) {
        this.cells = II
      }
      playerMoved() {
        return us(this.api.getPositionView(this.localPlayerId)).some(((II, RI) => II !== this.playerCells[RI]))
      }
      qz(II) {
        const RI = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...us(RI)), this.next = this.pickFrom(null === II ? [RI[0], RI[1] + 1, RI[2]] : (0, Vs.e)(II), (() => !1)), this.next
      }
      pickFrom(II, RI) {
        const sI = this.api.getPositionView(this.localPlayerId),
          WI = [sI[0], sI[1] + DR.i.gw * DR.i.playerEyeToHeightRatio, sI[2]],
          QI = Us(this.api, this.localPlayerId),
          {
            cells: TI
          } = this,
          eI = II => [TI[II], TI[II + 1], TI[II + 2]],
          gI = function(II, RI, sI, WI, QI, TI) {
            let eI = -1,
              gI = -1,
              MI = 1 / 0;
            for (let OI = 0; OI < II.length; OI += RI) {
              const RI = (TI(OI) ? 2 : 0) + (WI(OI) ? 1 : 0);
              if (RI < gI || QI(OI)) continue;
              const lI = (II[OI] + .5 - sI[0]) ** 2 + (II[OI + 1] + .5 - sI[1]) ** 2 + (II[OI + 2] + .5 - sI[2]) ** 2;
              (RI > gI || lI < MI) && (eI = OI, gI = RI, MI = lI)
            }
            return eI
          }(TI, 4, II, (II => 1 === TI[II + 3]), (II => {
            const WI = eI(II);
            return Ys(WI, sI) || this.foreseen.has(WI.join()) || RI(WI)
          }), (II => function(II, RI, sI) {
            return (RI[0] + .5 - II[0]) ** 2 + (RI[1] + .5 - II[1]) ** 2 + (RI[2] + .5 - II[2]) ** 2 <= sI ** 2
          }(WI, eI(II), QI)));
        return -1 === gI ? null : eI(gI)
      }
    }

    function us(II) {
      let [RI, sI, WI] = II;
      const QI = DR.i.ew / 2;
      return [Math.floor(RI), Math.floor(sI), Math.floor(WI), Math.floor(RI - QI), Math.floor(RI + QI), Math.floor(sI + DR.i.gw), Math.floor(WI - QI), Math.floor(WI + QI)]
    }
    class Ns {
      constructor(II, RI, sI) {
        this.api = II, this.localPlayerId = RI, this.pickNext = sI, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(II) {
        const [RI, , sI] = II.cameraDirection, WI = Math.hypot(RI, sI);
        WI > .001 && (this.heading = [RI / WI, sI / WI])
      }
      tapped(II, RI, sI) {
        const WI = Us(this.api, this.localPlayerId),
          {
            origin: QI,
            direction: TI
          } = this.api.getActionRay(),
          eI = [...QI],
          gI = [
            [eI, [eI[0] + TI[0] * WI, eI[1] + TI[1] * WI, eI[2] + TI[2] * WI]]
          ];
        null !== II && gI.push([eI, (0, Vs.e)(II)]), this.tap = {
          lines: gI,
          next: RI,
          ms: sI
        }
      }
      filled(II, RI) {
        this.tap = null, this.turnFrom(II, RI), this.retry(RI)
      }
      arrived(II, RI) {
        const {
          tap: sI
        } = this;
        if (null === sI || RI - sI.ms > 1500) return null;
        const WI = (0, Vs.e)(II);
        return (0, Vs.f)(sI.next, II) || sI.lines.some((II => {
          let [RI, sI] = II;
          return function(II, RI, sI) {
            const WI = [sI[0] - RI[0], sI[1] - RI[1], sI[2] - RI[2]],
              QI = [II[0] - RI[0], II[1] - RI[1], II[2] - RI[2]],
              TI = WI[0] ** 2 + WI[1] ** 2 + WI[2] ** 2,
              eI = 0 === TI ? 0 : Math.min(1, Math.max(0, (QI[0] * WI[0] + QI[1] * WI[1] + QI[2] * WI[2]) / TI));
            return Math.hypot(QI[0] - WI[0] * eI, QI[1] - WI[1] * eI, QI[2] - WI[2] * eI)
          }(WI, RI, sI) <= .9
        })) ? (this.tap = null, this.turnFrom(II, RI), sI.ms) : null
      }
      turnFrom(II, RI) {
        this.pending = {
          from: II,
          ms: RI,
          turnMs: Math.max(50, Math.min(250, RI - this.lastFillMs))
        }, this.lastFillMs = RI
      }
      retry(II) {
        const {
          pending: RI
        } = this;
        if (null === RI) return;
        if (II - RI.ms > 1500) return void(this.pending = null);
        const sI = this.pickNext((0, Vs.e)(RI.from), (II => (0, Vs.f)(II, RI.from)));
        if (null === sI) return;
        this.pending = null;
        const {
          turning: WI
        } = this;
        if (null !== WI && II < WI.endMs && (0, Vs.f)(WI.to, sI)) return;
        const QI = this.api.getActionRay().origin,
          TI = [sI[0] + .5 - QI[0], sI[1] + .5 - QI[1], sI[2] + .5 - QI[2]],
          eI = Math.hypot(TI[0], TI[2]);
        if (eI < .3) {
          const II = Math.max(eI, .001);
          TI[0] = this.heading[0] * II, TI[2] = this.heading[1] * II
        }
        this.api.turnCamera(TI, RI.turnMs), this.turning = {
          to: sI,
          endMs: II + RI.turnMs
        }
      }
    }
    class as {
      constructor(II, RI, sI, WI) {
        this.api = II, this.localPlayerId = RI, this.juice = sI, this.tracker = WI, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new BR(II), this.meshes = new tR.k(II), this.outline = new fs(II), this.nextCell = new Gs(II, RI, this.foreseen), this.turn = new Ns(II, RI, ((II, RI) => this.nextCell.pickFrom(II, RI)))
      }
      rA(II) {
        const RI = "active" === II[0] ? `${II[1]}|${II[3]}|${II[4]}|${II[5]}|${II[6]}` : "";
        if ("active" !== II[0]) "built" === II[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , sI, WI, QI, TI] = II;
          RI !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = sI) : sI === this.layerY ? this.burstUnlisted(WI) : sI > this.layerY && this.finishLayer(sI), this.layerY = sI, this.layerCells.has(sI) || this.layerCells.set(sI, WI.filter(os)), this.ghostCells = WI, this.palette = QI, this.occupiedCells = TI
        }
        RI !== this.blueprint && (this.tracker.show("active" === II[0] && II[2] ? {
          id: II[1],
          y: II[4]
        } : null), this.blueprint = RI, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((II => this.api.blockNameToBlockId(II))), this.chunkWatch.watch([...this.ghostCells.filter(os), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(II) {
        this.burstUnlisted([]), II > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = II)
      }
      nA() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const II = performance.now();
        let RI = !1;
        for (const [WI, QI] of this.foreseen) {
          var sI;
          if (II - QI > 1e3) this.foreseen.delete(WI), RI = !0, (null === (sI = this.lastFilled) || void 0 === sI ? void 0 : sI.join()) === WI && (this.lastFilled = this.lastSeenFilled)
        }(RI || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(II) {
        const RI = new Set;
        for (let QI = 0; QI < II.length; QI += 4) RI.add(`${II[QI]},${II[QI+1]},${II[QI+2]}`);
        const sI = [],
          {
            ghostCells: WI
          } = this;
        for (let QI = 0; QI < WI.length; QI += 4) {
          const II = `${WI[QI]},${WI[QI+1]},${WI[QI+2]}`;
          !RI.has(II) && this.open.delete(II) && sI.push(this.filledCell(QI))
        }
        this.burst(sI)
      }
      refresh() {
        const {
          ghostCells: II,
          palette: RI,
          occupiedCells: sI
        } = this, WI = new tR.g, QI = new Set, TI = [], eI = [];
        let gI = 0;
        for (let MI = 0; MI < II.length; MI += 4) {
          const [sI, OI, lI, AI] = [II[MI], II[MI + 1], II[MI + 2], II[MI + 3]], cI = this.api.getBlockId(sI, OI, lI), zI = `${sI},${OI},${lI}`, JI = CR(this.blockIds[AI], cI);
          !JI && FR(cI) ? WI.add(sI, OI, lI, mR(RI[AI]), tR.f, (0, VR.h)(RI[AI])) : JI ? this.open.has(zI) && TI.push(this.filledCell(MI)) : WI.add(sI, OI, lI, tR.e, tR.c), JI || gI++, !JI && this.api.isBlockInLoadedChunk(sI, OI, lI) && (QI.add(zI), eI.push(sI, OI, lI, FR(cI) ? 0 : 1))
        }
        this.open = QI, this.nextCell.setCells(eI), this.tracker.update(this.layerY, this.topLayerY, gI);
        for (let MI = 0; MI < sI.length; MI += 3) {
          const [II, RI, QI] = [sI[MI], sI[MI + 1], sI[MI + 2]];
          FR(this.api.getBlockId(II, RI, QI)) || WI.add(II, RI, QI, tR.e, tR.c)
        }
        this.meshes.show(WI.toArray()), this.burst(TI), this.showNext(), this.turn.retry(performance.now())
      }
      burst(II) {
        const RI = performance.now(),
          sI = [];
        for (const [QI, TI, eI] of II) {
          const II = [QI, TI, eI];
          this.lastSeenFilled = II, this.foreseen.delete(II.join()) || sI.push(II)
        }
        const WI = this.isHolding(RI);
        for (const QI of sI) {
          if (this.lastFilled = QI, WI && this.pressFilled) {
            this.turn.filled(QI, RI);
            continue
          }
          const II = this.turn.arrived(QI, RI);
          if (null !== II) {
            this.pressFilled = WI;
            for (const [RI, sI] of this.foreseen) sI <= II && this.foreseen.delete(RI)
          }
        }
        this.juice.filled(II)
      }
      showNext() {
        var II;
        this.outline.show(null !== (II = this.aimed) && void 0 !== II ? II : this.nextCell.qz(this.lastFilled))
      }
      afterRender(II) {
        var RI;
        this.turn.look(II);
        const sI = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === sI ? null : sI.position), this.outline.show(null !== (RI = this.aimed) && void 0 !== RI ? RI : this.nextCell.get())
      }
      isHolding(II) {
        return null !== this.altMs && II - this.altMs <= 500
      }
      attemptAltAction(II) {
        const RI = performance.now();
        if (this.isHolding(RI) || (this.pressFilled = !1), this.altMs = RI, this.pressFilled) return "preventPlacement";
        const sI = this.findAimed(II);
        if (null !== sI) return this.foreseen.set(sI.join(), RI), this.lastFilled = sI, this.aimed = null, this.showNext(), this.turn.filled(sI, RI), this.pressFilled = !0, "preventPlacement";
        {
          const sI = this.nextCell.get();
          null !== sI && this.turn.tapped(II, sI, RI)
        }
      }
      holdPressOnEntity() {
        const II = performance.now();
        this.pressFilled && this.isHolding(II) && (this.altMs = II)
      }
      findAimed(II) {
        return function(II, RI, sI, WI, QI, TI, eI) {
          const gI = II.VQI(RI),
            MI = null === gI || null === II.blockNameToBlockId(gI.name, !0) ? null : gI.name,
            OI = II.getPositionView(RI),
            {
              origin: lI,
              direction: AI
            } = II.getActionRay(),
            cI = is(WI, {
              from: lI,
              dir: AI,
              reach: Us(II, RI),
              solid: sI
            }, (RI => {
              const sI = [WI[RI], WI[RI + 1], WI[RI + 2]];
              return !CR(QI[WI[RI + 3]], II.getBlockId(...sI)) && !eI.has(sI.join()) && II.isBlockInLoadedChunk(...sI) && !Ys(sI, OI)
            }), (II => null === MI || MI === iR(QI[WI[II + 3]])), (II => null !== TI && WI[II] === TI[0] && WI[II + 1] === TI[1] && WI[II + 2] === TI[2]));
          return -1 === cI ? null : [WI[cI], WI[cI + 1], WI[cI + 2]]
        }(this.api, this.localPlayerId, II, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(II) {
        const {
          ghostCells: RI
        } = this, [sI, WI, QI] = mR(this.palette[RI[II + 3]]);
        return [RI[II], RI[II + 1], RI[II + 2], sI, WI, QI]
      }
    }

    function os(II, RI) {
      return RI % 4 !== 3
    }
    class Ps {
      constructor(II) {
        this.api = II, this.sent = !1
      }
      nA() {
        this.sent || gI.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var ys = sI(3432),
      hs = sI(42371);

    function IW(II, RI, sI) {
      const WI = [255 * II, 255 * RI, 255 * sI],
        [QI, TI, eI] = WI.map((II => II + .4 * (255 - II)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / hs.c,
        maxLifeTime: .55 / hs.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * hs.c * hs.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...WI, 1],
          maxColor: [QI, TI, eI, 1]
        }, {
          timeFraction: 1,
          minColor: [...WI, 0],
          maxColor: [QI, TI, eI, 0]
        }],
        blendMode: ys.i.Standard
      }
    }
    const RW = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / hs.c,
      maxLifeTime: .9 / hs.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * hs.c * hs.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: ys.i.OneOne
    };
    class sW {
      constructor(II, RI) {
        this.api = II, this.localPlayerId = RI, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(II) {
        if (this.api.particlesEnabled())
          for (const [RI, sI, WI, QI, TI, eI] of II.slice(0, 3)) {
            const II = `${QI},${TI},${eI}`;
            let gI = this.chips.get(II);
            void 0 === gI && (gI = this.api.createParticles(IW(QI, TI, eI), {
              pos: [RI + .5, sI + .5, WI + .5]
            }), this.chips.set(II, gI));
            for (let RI = 0; RI < 8; RI++) this.setPoint(RI, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            gI.emitPoints([RI + .5, sI + .5, WI + .5], this.points, 8)
          }
      }
      layerDone(II) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const RI = II.length / 3;
        if (0 === RI || !this.api.particlesEnabled()) return;
        const sI = Math.min(RI, 48),
          [WI, QI, TI] = [II[0] + .5, II[1] + 1, II[2] + .5];
        let eI = 0;
        for (let gI = 0; gI < sI; gI++) {
          const MI = 3 * Math.floor(gI * RI / sI);
          for (let RI = 0; RI < 2; RI++) this.setPoint(eI++, II[MI] + Math.random() - WI, II[MI + 1] + 1 - QI, II[MI + 2] + Math.random() - TI, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(RW, {
          pos: [WI, QI, TI]
        }), this.sparkles.emitPoints([WI, QI, TI], this.points, eI)
      }
      dispose() {
        var II;
        for (const RI of this.chips.values()) RI.stop();
        this.chips.clear(), null === (II = this.sparkles) || void 0 === II || II.stop(), this.sparkles = null
      }
      setPoint(II, RI, sI, WI, QI) {
        const TI = 4 * II;
        this.points[TI] = RI, this.points[TI + 1] = sI, this.points[TI + 2] = WI, this.points[TI + 3] = QI
      }
    }
    const WW = "SpecialAction1",
      QW = "KeyY",
      TW = "KeyX";

    function eW(II) {
      let {
        placement: RI
      } = II;
      const sI = (0, MI.i)(uR, RI.getView()),
        {
          t: WI
        } = (0, lI.H)(),
        {
          isTouchScreen: QI
        } = (0, gI.n)(["isTouchScreen"]),
        eI = (0, TI.useContext)(SI),
        AI = null !== sI,
        JI = AI && !sI.blocked && !sI.waiting;
      if ((0, kI.c)((II => AI && !II.repeat && !(0, bI.isTypingInInput)() && !(0, zI.k)() && !QI), (II => {
          const sI = function(II, RI, sI) {
            if (II === TW) return RI.stop;
            if (II === QW) return sI ? RI.build : MW;
            return OI.w[WW].includes(II) ? RI.rotate : null
          }(II.code, RI, JI);
          null !== sI && (II.stopPropagation(), sI())
        })), !AI) return null;
      let XI = QI ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return sI.blocked ? XI = "plotsGame:placementOffPlot" : sI.toClear > 0 ? XI = "plotsGame:placementClear" : "placeSpot" !== eI.hint && "placeBuild" !== eI.hint || (XI = null), (0, FI.jsx)(qI.d, {
        placement: "bottom",
        children: (0, FI.jsxs)("div", {
          ref: eI.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, FI.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: WI(rI(sI.id).displayName.translationKey)
          }), null !== XI && (0, FI.jsx)("div", {
            className: cI()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: sI.refusals > 0
            }),
            children: WI(XI)
          }, sI.refusals), (0, FI.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, FI.jsxs)(ls.g, {
              onClick: RI.rotate,
              children: [(0, FI.jsx)(gW, {
                noaAction: WW
              }), WI("plotsGame:placementRotate")]
            }), (0, FI.jsxs)(ls.R, {
              onClick: RI.stop,
              children: [(0, FI.jsx)(gW, {
                keyCode: TW
              }), WI("general:cancel")]
            }), (0, FI.jsx)("span", {
              ref: eI.buildRef,
              className: cI()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === eI.hint && JI && QI
              }),
              children: (0, FI.jsxs)(ls.s, {
                disabled: !JI,
                onClick: RI.build,
                children: [(0, FI.jsx)(gW, {
                  keyCode: QW
                }), WI("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function gW(II) {
      return (0, FI.jsx)(EI.e, {
        className: "PlotsPlacementKey",
        ...II
      })
    }

    function MW() {}
    var OW = sI(3742),
      lW = sI(36787),
      AW = sI(2488),
      cW = sI(1535);
    const zW = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function JW(II) {
      let {
        hud: RI
      } = II;
      const sI = (0, MI.i)(RR, RI.getPlot()),
        [WI, QI] = (0, TI.useState)(null),
        eI = (0, lW.j)(WI);
      if ("none" === sI[0]) return null;
      const [, gI, OI, lI, AI, zI] = sI;
      return (0, FI.jsx)("div", {
        className: cI()("PlotsPlotBannerContainer", {
          Below: eI
        }),
        children: (0, FI.jsx)(qW, {
          plotX: gI,
          plotZ: OI,
          ownerName: lI,
          ownerId: AI,
          relation: zI,
          plaqueRef: QI
        }, `${gI},${OI}`)
      })
    }

    function qW(II) {
      var RI, sI;
      let {
        plotX: WI,
        plotZ: QI,
        ownerName: TI,
        ownerId: eI,
        relation: gI,
        plaqueRef: MI
      } = II;
      const {
        t: OI
      } = (0, lI.H)(), AI = (0, AW.g)("hiddenPlayerNames"), zI = (0, AW.g)("players"), JI = null === eI ? null : null !== (RI = null === (sI = zI.byId[eI]) || void 0 === sI ? void 0 : sI.cosmetics) && void 0 !== RI ? RI : null, qI = OI("plotsGame:plotBannerCoords", {
        x: WI,
        z: QI
      }), wI = "own" === gI || null !== TI;
      return (0, FI.jsxs)("div", {
        ref: MI,
        className: cI()("PlotsPlotBanner", {
          Own: "own" === gI,
          Shared: "shared" === gI
        }),
        role: "status",
        children: [(0, FI.jsxs)("span", {
          className: cI()("PlotsPlotBannerSeal", {
            Face: null !== JI
          }),
          children: [null !== JI && (0, FI.jsx)(OW.d, {
            cosmetics: JI
          }), null === JI && (0, FI.jsx)(XI.b, {
            name: zW[gI]
          })]
        }), (0, FI.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, FI.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === gI && OI("plotsGame:plotBannerYours"), "own" !== gI && null !== TI && OI("plotsGame:plotBannerOwner", {
              name: (0, cW.e)(TI, AI)
            }), !wI && qI]
          }), wI && (0, FI.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [qI, "shared" === gI && (0, FI.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: OI("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const XW = function(II, RI, sI, WI) {
      let {
        localPlayerId: QI
      } = WI;
      const gI = new QR;
      let MI = null,
        OI = null,
        lI = null,
        AI = null,
        cI = null,
        zI = null;
      const JI = [];
      return {
        onCreate: II => {
          MI = new sW(II, QI);
          const RI = new IR;
          OI = new as(II, QI, MI, RI), lI = new aR(II, QI), AI = new CI(II, lI), cI = new Os(II, QI, OI.nextCell), zI = new Ps(II), JI.push((0, eI.N)((0, TI.createElement)(es, {
            hud: gI,
            guide: cI,
            tracker: RI,
            placement: lI
          }, (0, TI.createElement)(JW, {
            hud: gI
          }), (0, TI.createElement)(mI, {
            journal: AI
          }), (0, TI.createElement)(Rs, {
            placement: lI
          }), (0, TI.createElement)(eW, {
            placement: lI
          })), {
            content: (0, TI.createElement)(Fs, {
              journal: AI,
              hud: gI,
              guide: cI
            })
          }))
        },
        nA: () => {
          zI.nA(), OI.nA(), lI.nA(), AI.nA()
        },
        onPlayerAttemptAltAction: (II, RI, sI, WI, QI, TI) => {
          if (null !== TI) return void OI.holdPressOnEntity();
          const eI = void 0 === RI ? null : [RI, sI, WI];
          return OI.attemptAltAction(eI)
        },
        onPlayerClickUp: () => {
          OI.endPress()
        },
        onAfterRender: (II, RI) => {
          lI.afterRender(RI), OI.afterRender(RI), cI.afterRender(RI)
        },
        onClose: () => {
          for (const II of JI) II();
          MI.dispose(), OI.dispose(), lI.dispose(), MI = null, OI = null, lI = null, AI = null, cI = null, zI = null
        },
        onReceivedMessageFromServer: (II, RI) => {
          if ("plotsPlot" === II) gI.receivePlot(RI);
          else if ("plotsBlueprint" === II) {
            const II = RI;
            OI.rA(II), lI.rA(II)
          } else "plotsJournal" === II ? AI.rA(RI) : "plotsJournalOpen" === II ? AI.openFromServer(RI) : "plotsPreviewEnd" === II ? lI.endFromServer() : "plotsGuide" === II ? gI.receiveGuide(RI) : "plotsGuideDone" === II && gI.receiveGuideDone()
        }
      }
    }
  },
  41696: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    var WI = sI(41687);
    const QI = 5,
      TI = [0, 0, 0],
      eI = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function gI(II, RI, sI, gI, MI, OI) {
      let [lI, AI, cI] = gI;
      const zI = (lI + .5 - sI[0]) ** 2 + (AI - sI[1]) ** 2 + (cI + .5 - sI[2]) ** 2;
      let JI = null;
      zI <= OI ** 2 && (TI[0] = lI + .5, TI[1] = AI + MI, TI[2] = cI + .5, JI = RI.projectWorldPosToViewport(TI));
      const qI = null !== JI && JI.x > -QI && JI.x < 100 + QI && JI.y > -QI && JI.y < 100 + QI;
      return (0, WI.d)(II, !qI), qI ? (eI.x = JI.x, eI.y = JI.y, eI.distSq = zI, eI) : null
    }
  },
  42371: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI,
      d: () => TI
    });
    const WI = 1 / .6,
      QI = {
        kind: "smokePuff"
      };
    class TI {
      constructor(II, RI, sI) {
        this.style = II, this.capacity = RI, this.half = sI, this.particles = null, this.lastFrame = -1
      }
      emit(II, RI, sI) {
        let TI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return sI !== this.lastFrame && (this.lastFrame = sI, this.particles || (this.particles = II.createParticles(function(II, RI) {
          const [
            [sI, TI, eI],
            [gI, MI, OI]
          ] = II.colours;
          return {
            texture: II.soft ? QI : "square_particle",
            capacity: RI,
            minLifeTime: II.life[0] / WI,
            maxLifeTime: II.life[1] / WI,
            minEmitPower: II.power[0] * WI,
            maxEmitPower: II.power[1] * WI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * WI * WI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sI, TI, eI, II.alpha],
              maxColor: [gI, MI, OI, II.alpha]
            }, {
              timeFraction: 1,
              minColor: [sI, TI, eI, 0],
              maxColor: [gI, MI, OI, 0]
            }],
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: RI,
          half: this.half
        })), this.particles.moveTo(RI, this.half), this.particles.emit(TI), !0)
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null
      }
    }
  },
  42879: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => gI,
      j: () => MI
    });
    const WI = new Map,
      QI = [];

    function TI() {
      for (const II of QI) II()
    }

    function eI(II) {
      var RI;
      return WI.set(II, (null !== (RI = WI.get(II)) && void 0 !== RI ? RI : 0) + 1), TI(), () => {
        const RI = WI.get(II) - 1;
        0 === RI ? WI.delete(II) : WI.set(II, RI), TI()
      }
    }

    function gI() {
      return [...WI.keys()]
    }

    function MI(II) {
      QI.push(II)
    }
  },
  40043: (II, RI, sI) => {
    sI.d(RI, {
      A: () => iI,
      D: () => mI,
      H: () => CI,
      K: () => VI,
      c: () => MI,
      e: () => dI,
      h: () => gI,
      i: () => LI,
      k: () => KI,
      n: () => SI,
      r: () => ZI,
      s: () => nI,
      u: () => vI,
      y: () => FI
    });
    var WI = sI(43);
    const QI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      TI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      eI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gI = TI.filter((II => "docsButton" !== II)),
      MI = eI.filter((II => "aiHelperButton" !== II)),
      OI = "codeEditorTutorials",
      lI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      AI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let cI = null,
      zI = null;
    const JI = new Set,
      qI = new Set;
    let XI = null;
    const wI = new Set,
      EI = new Set;

    function kI() {
      EI.forEach((II => {
        II()
      }))
    }

    function bI() {
      if (!cI) {
        const II = WI.j.getItem(OI);
        cI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return cI
    }

    function xI(II) {
      const RI = bI();
      RI[II] || (cI = {
        ...RI,
        [II]: !0
      }, WI.j.setItem(OI, cI))
    }

    function SI(II) {
      return "docsOverview" === II ? TI : "aiHelperOverview" === II ? eI : zI ? QI[zI] : []
    }

    function HI(II) {
      return ("worldCodeButton" !== II || !bI().worldCodeIntroShown) && !wI.has(II)
    }

    function pI(II) {
      var RI;
      return (null === (RI = XI) || void 0 === RI ? void 0 : RI.name) === II ? XI.stepsDone : JI
    }

    function vI(II, RI) {
      if (! function(II) {
          return XI ? XI.name === II : "welcome" === II
        }(II) || !HI(RI) || pI(II).has(RI)) return !1;
      if (XI) return !0;
      const sI = lI[RI];
      return sI ? !bI()[sI] || qI.has(RI) : !bI()[AI[II]]
    }

    function KI(II) {
      var RI;
      return null !== (RI = SI(II).find((RI => vI(II, RI)))) && void 0 !== RI ? RI : null
    }

    function rI(II) {
      var RI;
      xI(AI[II]), (null === (RI = XI) || void 0 === RI ? void 0 : RI.name) === II && (XI = null)
    }

    function dI(II) {
      const RI = (XI ? [XI.name] : ["welcome", "docsOverview"]).find((RI => KI(RI) === II));
      if (!RI) return;
      pI(RI).add(II);
      const sI = lI[II];
      sI && (xI(sI), XI || qI.add(II)), null === KI(RI) && rI(RI), kI()
    }

    function jI(II, RI) {
      const sI = SI(II),
        WI = pI(II);
      for (let QI = sI.indexOf(RI) - 1; QI >= 0; QI--)
        if (WI.has(sI[QI]) && HI(sI[QI])) return sI[QI];
      return null
    }

    function nI(II, RI) {
      return null !== jI(II, RI)
    }

    function ZI(II, RI) {
      const sI = jI(II, RI);
      sI && (pI(II).delete(sI), kI())
    }

    function LI(II) {
      rI(II), "welcome" === II && SI("welcome").forEach((II => {
        const RI = lI[II];
        RI && xI(RI)
      })), kI()
    }

    function CI(II) {
      XI = {
        name: II,
        stepsDone: new Set
      }, kI()
    }

    function FI() {
      (XI || 0 !== JI.size || 0 !== qI.size) && (XI = null, JI.clear(), qI.clear(), kI())
    }

    function iI(II, RI) {
      const sI = RI ? II : zI === II ? null : zI;
      sI !== zI && (zI = sI, kI())
    }

    function mI(II, RI) {
      wI.has(II) === RI && (RI ? wI.delete(II) : wI.add(II), kI())
    }

    function VI(II) {
      return EI.add(II), () => {
        EI.delete(II)
      }
    }
  },
  41687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    const WI = new WeakMap;

    function QI(II) {
      let RI = WI.get(II);
      return RI || (RI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, WI.set(II, RI)), RI
    }

    function TI(II, RI) {
      const sI = QI(II);
      sI.hidden !== RI && (sI.hidden = RI, II.hidden = RI)
    }

    function eI(II, RI, sI) {
      const WI = QI(II);
      WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
    }
  },
  41612: (II, RI, sI) => {
    sI.d(RI, {
      A: () => SI,
      D: () => HI,
      G: () => xI,
      K: () => bI,
      O: () => cI,
      R: () => qI,
      T: () => wI,
      X: () => QI,
      e: () => lI,
      f: () => MI,
      j: () => kI,
      m: () => OI,
      q: () => gI,
      r: () => eI,
      u: () => TI,
      w: () => zI
    });
    var WI = sI(11381);

    function QI(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    const TI = 2e3,
      eI = .005,
      gI = .001,
      MI = 2,
      OI = "Fluid Tank",
      lI = "Coolant Mixer",
      AI = 144;

    function cI(II) {
      const RI = II.split("|")[0];
      return (0, WI.j)(RI) ? RI === WI.c ? "cryo" : "water" : null
    }
    const zI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      JI = 63;

    function qI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sI = RI ? function(II, RI, sI) {
        const WI = zI.findIndex((WI => {
          let [QI, TI, eI] = WI;
          return QI === II && TI === RI && eI === sI
        }));
        return WI < 0 ? 0 : 1 << WI
      }(RI[0], RI[1], RI[2]) : 0;
      return "maker" === II ? {
        kind: II,
        faces: sI
      } : "user" === II ? {
        kind: II,
        faces: JI & ~sI
      } : {
        kind: II,
        faces: JI
      }
    }

    function XI(II) {
      return "pipe" === II || "tank" === II || "maker" === II
    }

    function wI(II, RI, sI) {
      return 0 !== (II.faces & 1 << sI) && 0 !== (RI.faces & 1 << (1 ^ sI)) && (XI(II.kind) || XI(RI.kind))
    }
    const EI = (II, RI, sI, WI) => ({
        input: II,
        inputAmount: WI,
        output: RI,
        outputAmount: sI
      }),
      kI = {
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
          recipes: [EI("Uranium Grit", "Uranium Pellet", 1, 12), EI("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [EI("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: AI,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function bI(II, RI) {
      return 1e3 * (null !== RI && void 0 !== RI ? RI : 0) / II.opMs
    }

    function xI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const sI = bI(kI["Coolant Mixer"], AI) * RI;
      return II <= 0 ? 0 : Math.ceil(II / sI - 1e-9)
    }
    const SI = "baf2Water",
      HI = "baf2WaterRequest"
  },
  42869: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      h: () => AI
    });
    var WI = sI(11309),
      QI = sI(11336),
      TI = sI(11354);
    const eI = [0, 0, 0, 1, 1, 1],
      gI = (0, QI.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      MI = (0, QI.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      OI = (0, QI.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      lI = [0, 1, 2, 3].map((II => (0, QI.d)((0, QI.n)([
        [3, 2, 0, 5, 7, 3]
      ], II))));

    function AI(II) {
      const {
        cX: RI,
        model: sI,
        blockModel: QI,
        meta: AI
      } = WI.l[II];
      return void 0 !== RI ? RI : "CentreCross" === sI ? gI : null !== QI && void 0 !== QI && QI.startsWith("torch") ? AI.halfblockPlacement === TI.d.side ? lI[AI.rot - 1] : AI.halfblockPlacement === TI.d.top ? OI : MI : eI
    }
  },
  41599: (II, RI, sI) => {
    sI.d(RI, {
      c: () => CI,
      g: () => FI
    });
    var WI = sI(11309),
      QI = sI(11343);
    const TI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var eI = sI(11357),
      gI = sI(41405),
      MI = sI(11354);
    const OI = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function lI(II) {
      let [RI, sI] = II;
      return [-sI, RI]
    }

    function AI(II, RI) {
      return II[0] === RI[0] && II[1] === RI[1]
    }

    function cI(II, RI) {
      return II[0] * RI[0] + II[1] * RI[1] === 0
    }
    const zI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var JI = sI(11374);

    function qI(II, RI, sI, WI, QI) {
      return RI < JI.o || RI >= JI.o + JI.s || Math.floor(II / JI.x) === Math.floor(WI / JI.x) && Math.floor(sI / JI.x) === Math.floor(QI / JI.x)
    }
    const XI = "Splitter",
      wI = "Sorting Gate",
      EI = new Set(JI.O),
      kI = new Set([...JI.O, "Belt Loader", "Fast Loader", wI]),
      bI = new Set(JI.t),
      xI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function SI(II) {
      var RI, sI;
      return null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.meta.rootName) && void 0 !== RI ? RI : ""
    }

    function HI(II) {
      return SI(II) === JI.i && (0, JI.Y)(WI.l[II].name)
    }
    var pI = sI(11345),
      vI = sI(11362);
    const KI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function rI(II) {
      var RI, sI;
      const QI = null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta;
      return (null === QI || void 0 === QI ? void 0 : QI.rootName) !== vI.s ? null : {
        rot: null !== (sI = QI.rot) && void 0 !== sI ? sI : 1,
        half: (0, vI.g)(QI.rootName, QI.metaStr)
      }
    }

    function dI(II, RI, sI, WI) {
      return rI(II(RI, sI, WI))
    }

    function jI(II, RI) {
      return null !== RI ? (0, vI.e)(vI.s, II, RI) : 1 === II ? vI.s : `${vI.s}|meta|rot${II}`
    }

    function nI(II, RI, sI, WI, QI) {
      let {
        rot: TI,
        half: eI
      } = QI;
      const [gI, MI] = (0, vI.o)(TI, eI), OI = dI(II, RI + gI, sI, WI + MI);
      return null !== OI && OI.rot === TI && OI.half === vI.u[eI]
    }
    var ZI = sI(41606);
    const LI = [new class {
      constructor() {
        this.reshapeOffsets = zI
      }
      handles(II) {
        var RI;
        return "Stairs" === (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.model)
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, RI, sI, QI, TI) {
        const eI = this.stairsOf(TI),
          gI = this.cornerAt(II, RI, sI, QI, eI),
          OI = eI.half === MI.d.top ? "top" : "bot";
        return (0, WI.p)(`${WI.l[TI].meta.rootName}|meta|rot${eI.rot}|${OI}${null===gI?"":`|${gI}`}`)
      }
      stairsOf(II) {
        const {
          rot: RI,
          halfblockPlacement: sI
        } = WI.l[II].meta;
        return {
          rot: RI,
          half: sI
        }
      }
      stairsAt(II, RI, sI, WI) {
        const QI = II(RI, sI, WI);
        return this.handles(QI) ? this.stairsOf(QI) : null
      }
      cornerAt(II, RI, sI, WI, QI) {
        let {
          rot: TI,
          half: eI
        } = QI;
        const gI = OI[TI],
          MI = QI => {
            let [gI, MI] = QI;
            const OI = this.stairsAt(II, RI + gI, sI, WI + MI);
            return null !== OI && OI.rot === TI && OI.half === eI
          },
          zI = this.stairsAt(II, RI + gI[0], sI, WI + gI[1]);
        if (null !== zI && zI.half === eI) {
          const II = OI[zI.rot];
          if (cI(gI, II) && !MI([-II[0], -II[1]])) return AI(II, lI(gI)) ? "outerLeft" : "outerRight"
        }
        const JI = this.stairsAt(II, RI - gI[0], sI, WI - gI[1]);
        if (null !== JI && JI.half === eI) {
          const II = OI[JI.rot];
          if (cI(gI, II) && !MI(II)) return AI(II, lI(gI)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = TI, this.rootIds = new Set(QI.k.map((II => (0, WI.p)(II))))
      }
      handles(II) {
        var RI;
        const sI = null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta;
        return void 0 !== sI && this.rootIds.has(sI.rootId)
      }
      affects(II) {
        return this.handles(II)
      }
      placedBy(II) {
        return WI.l[II].meta.rootName === QI.q ? null : QI.q
      }
      shape(II, RI, sI, TI, eI) {
        const {
          rootId: gI,
          rootName: MI,
          rot: OI
        } = WI.l[eI].meta;
        let lI = 0;
        return QI.z[OI].forEach(((QI, eI) => {
          var MI;
          let [AI, cI, zI] = QI;
          const JI = null === (MI = WI.l[II(RI + AI, sI + cI, TI + zI)]) || void 0 === MI ? void 0 : MI.meta;
          (null === JI || void 0 === JI ? void 0 : JI.rootId) === gI && JI.rot === OI && (lI |= 1 << eI)
        })), (0, WI.p)((0, QI.h)(MI, OI, lI))
      }
    }, ...eI.d.map((II => new gI.c(II))), new class {
      constructor() {
        this.reshapeOffsets = xI
      }
      handles(II) {
        const RI = SI(II);
        return EI.has(RI) || RI === JI.i
      }
      affects(II) {
        const RI = SI(II);
        return kI.has(RI) || bI.has(RI) || RI === XI || RI === JI.i || void 0 !== JI.e[RI]
      }
      shape(II, RI, sI, QI, TI, eI) {
        const {
          rootName: gI,
          rot: MI
        } = WI.l[TI].meta;
        return gI === JI.i ? eI ? TI : function(II, RI, sI, QI, TI) {
          const [eI, gI] = JI.f[TI - 1];
          for (let MI = 1; MI <= JI.L; MI++) {
            const [OI, lI] = [RI - eI * MI, QI - gI * MI], AI = II(OI, sI, lI);
            if (SI(AI) === JI.i && WI.l[AI].meta.rot === TI && qI(RI, sI, QI, OI, lI)) return (0, WI.p)((0, JI.eb)(TI, !HI(AI)))
          }
          return (0, WI.p)((0, JI.eb)(TI, !1))
        }(II, RI, sI, QI, MI) : (0, WI.p)((0, JI.Q)(gI, MI, function(II, RI, sI, QI, TI) {
          const [eI, gI] = JI.f[TI - 1], MI = (TI, eI) => function(II, RI, sI) {
            var QI;
            const TI = null === (QI = WI.l[II]) || void 0 === QI ? void 0 : QI.meta;
            if (!TI) return !1;
            const eI = TI.rootName,
              gI = kI.has(eI) || HI(II);
            if (!gI && !bI.has(eI) && eI !== XI) return !1;
            const [MI, OI] = JI.f[TI.rot - 1];
            if (gI && MI === -RI && OI === -sI) return !0;
            if (bI.has(eI)) return MI === RI && OI === sI;
            const lI = WI.l[II].name;
            return (eI === XI ? (0, JI.bb)(lI, MI, OI) : eI === wI ? [(0, JI.T)(lI, MI, OI)] : []).some((II => {
              let [WI, QI] = II;
              return WI === -RI && QI === -sI
            }))
          }(II(RI + TI, sI, QI + eI), TI, eI), OI = II(RI - eI, sI, QI - gI), lI = SI(OI) === XI && WI.l[OI].meta.rot === TI, AI = 1 === JI.e[SI(II(RI, sI - 1, QI))] || -1 === JI.e[SI(II(RI, sI + 1, QI))];
          if (AI || lI || MI(-eI, -gI)) return null;
          const cI = MI(-gI, eI),
            zI = MI(gI, -eI);
          if (cI === zI) return null;
          return cI ? "turnLeft" : "turnRight"
        }(II, RI, sI, QI, MI)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = KI, this.rootId = (0, WI.p)(vI.s)
      }
      handles(II) {
        var RI;
        return (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta.rootId) === this.rootId
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, RI, sI, QI, TI, eI, gI) {
        const MI = rI(TI);
        return eI ? (0, WI.p)(jI(MI.rot, this.reshapedHalf(II, RI, sI, QI, MI))) : (0, WI.p)(jI(MI.rot, gI ? null : this.placedHalf(II, RI, sI, QI, MI.rot)))
      }
      placedHalf(II, RI, sI, WI, QI) {
        const [TI, eI] = pI.e[QI];
        for (const [gI, MI] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const OI = RI + MI * TI,
            lI = WI + MI * eI,
            AI = dI(II, OI, sI, lI);
          if (null !== AI && AI.rot === QI && (null === AI.half || !nI(II, OI, sI, lI, AI))) return gI
        }
        return null
      }
      reshapedHalf(II, RI, sI, WI, QI) {
        if (null !== QI.half && nI(II, RI, sI, WI, QI)) return QI.half;
        for (const TI of ["right", "left"]) {
          const [eI, gI] = (0, vI.o)(QI.rot, TI), MI = dI(II, RI + eI, sI, WI + gI);
          if (null !== MI && MI.rot === QI.rot && MI.half === vI.u[TI]) return TI
        }
        return null
      }
    }, new ZI.b];

    function CI(II, RI, sI, WI, QI) {
      let TI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        eI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const gI of LI)
        if (gI.handles(QI)) return gI.shape(II, RI, sI, WI, QI, TI, eI);
      return QI
    }

    function FI(II) {
      for (const WI of LI) {
        var RI, sI;
        if (WI.handles(II)) return null !== (RI = null === (sI = WI.placedBy) || void 0 === sI ? void 0 : sI.call(WI, II)) && void 0 !== RI ? RI : null
      }
      return null
    }
  },
  41606: (II, RI, sI) => {
    sI.d(RI, {
      b: () => vI,
      f: () => bI,
      h: () => kI
    });
    var WI = sI(11309),
      QI = sI(11334),
      TI = sI(11381),
      eI = sI(41612),
      gI = sI(11374);
    const MI = (0, eI.R)("pipe"),
      OI = (0, eI.R)("tank"),
      lI = (0, eI.R)("port"),
      AI = "Reactor Port";

    function cI(II, RI, sI) {
      const WI = new Set([TI.g, TI.c, AI, ...RI, ...sI, ...II ? [eI.m] : []]);
      return {
        makers: new Set(RI),
        roots: WI
      }
    }
    const zI = {
        water: cI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", eI.e]),
        cryo: cI(!1, [eI.e], [])
      },
      JI = new Set([...zI.water.roots, ...zI.cryo.roots]),
      qI = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      XI = QI.d.map((II => qI[II])),
      wI = XI.map((II => {
        let [RI, sI, WI] = II;
        return eI.w.findIndex((II => {
          let [QI, TI, eI] = II;
          return QI === RI && TI === sI && eI === WI
        }))
      }));

    function EI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const sI = WI.l[II],
        QI = null === sI || void 0 === sI ? void 0 : sI.meta.rootName,
        cI = zI[RI];
      if (!QI || !cI.roots.has(QI)) return null;
      if ((0, TI.j)(QI)) return (0, eI.O)(sI.name) === RI ? MI : null;
      if (QI === eI.m) return OI;
      if (QI === AI) return sI.name.endsWith("|Water") ? lI : null;
      const [JI, qI] = gI.f[(sI.meta.rot || 1) - 1];
      return (0, eI.R)(cI.makers.has(QI) ? "maker" : "user", [-JI, 0, -qI])
    }

    function kI(II, RI, sI, QI) {
      let TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gI
      } = zI[TI];
      return XI.some(((OI, lI) => {
        var AI, cI;
        let [zI, JI, qI] = OI;
        const XI = II(RI + zI, sI + JI, QI + qI),
          kI = EI(XI, TI);
        return null !== kI && gI.has(null !== (AI = null === (cI = WI.l[XI]) || void 0 === cI ? void 0 : cI.meta.rootName) && void 0 !== AI ? AI : "") && !(0, eI.T)(MI, kI, wI[lI])
      }))
    }

    function bI(II) {
      const RI = WI.l[II];
      return RI ? (0, eI.O)(RI.name) : null
    }
    let xI = null;

    function SI(II) {
      if (!xI) {
        xI = new Map;
        for (const II of ["water", "cryo"])
          for (let RI = 0; RI < 64; RI++)
            for (const sI of [!1, !0]) xI.set((0, TI.n)(II, RI, sI), {
              Sz: II,
              mask: RI,
              full: sI
            })
      }
      return xI.get(II)
    }
    const HI = new Map(Array.from({
      length: TI.i + 1
    }, ((II, RI) => [(0, TI.q)(RI), RI])));

    function pI(II, RI, sI, QI, TI, eI) {
      return XI.some(((gI, MI) => {
        var OI, lI, AI;
        let [cI, zI, JI] = gI;
        if (0 === (eI >> MI & 1)) return !1;
        const qI = null !== (OI = null === (lI = WI.l[II(RI + cI, sI + zI, QI + JI)]) || void 0 === lI ? void 0 : lI.name) && void 0 !== OI ? OI : "",
          XI = SI(qI);
        return XI ? XI.Sz === TI && XI.full : (null !== (AI = function(II) {
          var RI;
          return null !== (RI = HI.get(II)) && void 0 !== RI ? RI : null
        }(qI)) && void 0 !== AI ? AI : 0) > 0
      }))
    }
    class vI {
      constructor() {
        this.reshapeOffsets = XI
      }
      handles(II) {
        return null !== bI(II)
      }
      affects(II) {
        var RI, sI;
        return JI.has(null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.meta.rootName) && void 0 !== RI ? RI : "")
      }
      placedBy(II) {
        var RI;
        return (null === (RI = WI.l[II]) || void 0 === RI ? void 0 : RI.meta.rootName) === TI.c ? TI.g : null
      }
      shape(II, RI, sI, QI, gI, OI) {
        var lI, AI, cI;
        const zI = null !== (lI = null === (AI = WI.l[gI]) || void 0 === AI ? void 0 : AI.name) && void 0 !== lI ? lI : "",
          JI = OI || zI !== TI.g ? null !== (cI = (0, eI.O)(zI)) && void 0 !== cI ? cI : "water" : function(II, RI, sI, WI) {
            return XI.some(((QI, TI) => {
              let [gI, OI, lI] = QI;
              const AI = EI(II(RI + gI, sI + OI, WI + lI), "cryo");
              return null !== AI && "port" !== AI.kind && (0, eI.T)(MI, AI, wI[TI])
            })) ? "cryo" : "water"
          }(II, RI, sI, QI),
          qI = function(II, RI, sI, WI) {
            let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              TI = 0;
            return XI.forEach(((gI, OI) => {
              let [lI, AI, cI] = gI;
              const zI = EI(II(RI + lI, sI + AI, WI + cI), QI);
              zI && (0, eI.T)(MI, zI, wI[OI]) && (TI |= 1 << OI)
            })), TI
          }(II, RI, sI, QI, JI),
          kI = OI ? function(II) {
            var RI;
            return !0 === (null === (RI = SI(II)) || void 0 === RI ? void 0 : RI.full)
          }(zI) : pI(II, RI, sI, QI, JI, qI);
        return (0, WI.p)((0, TI.n)(JI, qI, kI))
      }
    }
  },
  40052: (II, RI, sI) => {
    function WI(II, RI) {
      return null === II || null === RI ? II === RI : II[0] === RI[0] && II[1] === RI[1] && II[2] === RI[2]
    }

    function QI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    sI.d(RI, {
      e: () => QI,
      f: () => WI
    })
  },
  41357: (II, RI, sI) => {
    sI.d(RI, {
      d: () => WI,
      h: () => TI
    });
    const WI = ["Chest", "Loot Chest", "Moonstone Chest"],
      QI = [{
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

    function TI(II) {
      return QI.find((RI => RI.exactMatch ? II === RI.name : II.includes(RI.name)))
    }
  },
  40078: (II, RI, sI) => {
    function WI(II) {
      return II.includes("Leaf Bed")
    }

    function QI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !WI(II)
    }

    function TI(II) {
      return II.includes(" Strongbed")
    }

    function eI(II) {
      return WI(II) || QI(II) || TI(II)
    }
    sI.d(RI, {
      d: () => eI,
      g: () => WI,
      j: () => TI,
      m: () => QI
    })
  },
  40075: (II, RI, sI) => {
    sI.d(RI, {
      d: () => OI
    });
    var WI = sI(40078),
      QI = sI(11309);
    const TI = [],
      eI = [],
      gI = [],
      MI = [];
    for (const lI of Object.keys(QI.t))(0, WI.g)(lI) ? TI.push(lI) : (0, WI.m)(lI) && eI.push(lI), (0, WI.j)(lI) && gI.push(lI), (lI.includes(" Bed Head") || lI.includes(" Strongbed Head")) && MI.push(lI);
    const OI = {
      leafBeds: TI,
      woolBeds: eI,
      strongBeds: gI,
      beds: [...TI, ...eI, ...gI],
      bedHeads: MI,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41757: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);