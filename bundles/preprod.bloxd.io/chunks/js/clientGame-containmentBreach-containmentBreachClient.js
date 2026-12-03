export const id = 17;
export const ids = [17];
export const modules = {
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
  41740: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    class WI {
      constructor(II, RI, sI) {
        this.QA = II, this.beforeOpen = RI, this.afterClose = sI, this.open = !1, this.pJ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.pJ && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(II) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(II)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.pJ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.pJ || (this.snapshot = this.buildSnapshot(), this.QA(this.snapshot))
      }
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
  41764: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);