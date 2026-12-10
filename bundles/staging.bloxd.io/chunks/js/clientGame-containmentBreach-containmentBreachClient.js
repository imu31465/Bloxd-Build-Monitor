export const id = 17;
export const ids = [17];
export const modules = {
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
  42771: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {
      constructor(NN, nN, eN) {
        this.dr = NN, this.beforeOpen = nN, this.afterClose = eN, this.open = !1, this.SB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.SB && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(NN) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(NN)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.SB = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.SB || (this.snapshot = this.buildSnapshot(), this.dr(this.snapshot))
      }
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
  42827: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);