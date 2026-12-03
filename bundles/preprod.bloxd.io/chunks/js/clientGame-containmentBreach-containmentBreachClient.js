export const id = 17;
export const ids = [17];
export const modules = {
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
  41883: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      constructor(UU, uU, FU) {
        this.ao = UU, this.beforeOpen = uU, this.afterClose = FU, this.open = !1, this.Rx = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Rx && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(UU) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(UU)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Rx = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Rx || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
      }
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
  41909: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);