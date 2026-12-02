export const id = 16;
export const ids = [16];
export const modules = {
  39783: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => EV,
      d: () => CV,
      h: () => lV,
      l: () => LV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(87),
      SV = PV(1651),
      gV = PV(1736),
      jV = PV(1646),
      ZV = PV(1439),
      cV = PV(1338),
      bV = PV(39791),
      kV = PV(1452);

    function LV(VV) {
      const [XV, PV] = (0, fV.useState)((() => (0, bV.q)(VV)));
      return (0, fV.useEffect)((() => (PV((0, bV.q)(VV)), (0, bV.P)((() => {
        PV((0, bV.q)(VV))
      })))), [VV]), XV
    }

    function TV(VV, XV) {
      "function" === typeof VV ? VV(XV) : VV && (VV.current = XV)
    }

    function wV(VV) {
      let {
        tutorial: XV,
        step: PV,
        enabled: tV = !0
      } = VV;
      const pV = LV(XV);
      return tV && pV === PV
    }

    function nV(VV, XV) {
      const PV = (0, bV.s)(VV),
        tV = PV.indexOf(XV);
      return !PV.slice(tV + 1).some((XV => (0, bV.A)(VV, XV)))
    }

    function eV(VV, XV, PV, tV) {
      let {
        tutorial: pV,
        step: fV,
        waitForClick: IV = !1,
        onPrevious: SV
      } = VV;
      const gV = XV && (0, bV.x)(pV, fV),
        jV = XV && !nV(pV, fV),
        cV = IV ? tV : PV;
      let kV = null;
      gV ? kV = () => {
        null === SV || void 0 === SV || SV(), (0, bV.u)(pV, fV)
      } : jV && (kV = () => {
        (0, bV.m)(pV)
      }), (0, ZV.l)("popup", null !== cV && void 0 !== cV ? cV : PV, kV, XV && null !== cV, null, gV ? void 0 : "controller:menusSkipTutorial")
    }

    function sV(VV) {
      let {
        tutorial: XV,
        step: PV,
        text: tV,
        waitForClick: pV = !1,
        onPrevious: fV
      } = VV;
      const {
        t: IV
      } = (0, cV.F)(), SV = nV(XV, PV);
      return (0, kV.jsxs)(kV.Fragment, {
        children: [(0, kV.jsx)("div", {
          className: "TutorialStepText",
          children: tV
        }), (0, kV.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bV.x)(XV, PV) && (0, kV.jsx)(gV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === fV || void 0 === fV || fV(), (0, bV.u)(XV, PV)
            },
            children: IV("tutorial:back")
          }), !pV && (0, kV.jsx)(gV.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bV.f)(PV)
            },
            padDefaultFocus: !0,
            children: IV(SV ? "tutorial:done" : "tutorial:next")
          }), !SV && (0, kV.jsx)(gV.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bV.m)(XV)
            },
            children: IV("tutorial:skip")
          })]
        })]
      })
    }
    const YV = 6;

    function UV(VV) {
      let {
        rect: XV,
        margin: PV
      } = VV;
      const tV = Math.max(0, XV.top - PV),
        pV = XV.bottom + PV,
        fV = Math.max(0, XV.left - PV),
        IV = XV.right + PV;
      return (0, kV.jsxs)(kV.Fragment, {
        children: [(0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: tV
          }
        }), (0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pV,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tV,
            left: 0,
            width: fV,
            height: pV - tV
          }
        }), (0, kV.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: tV,
            left: IV,
            right: 0,
            height: pV - tV
          }
        })]
      })
    }

    function CV(VV) {
      let {
        target: XV,
        placement: PV,
        boxRef: tV,
        className: gV,
        spotlight: ZV = !0,
        spotlightMargin: cV = YV,
        children: bV
      } = VV;
      const {
        getArrowProps: LV,
        getTooltipProps: TV,
        setTooltipRef: wV,
        setTriggerRef: nV,
        update: eV
      } = (0, SV.b)({
        placement: PV,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, cV]
      });
      (0, fV.useLayoutEffect)((() => {
        nV(XV)
      }), [XV, nV]);
      const sV = function(VV, XV) {
        const [PV, tV] = (0, fV.useState)(null);
        return (0, fV.useEffect)((() => {
          if (!XV || !VV) return void tV(null);
          let PV = 0,
            pV = null;
          const fV = () => {
            const XV = VV.getBoundingClientRect();
            pV && XV.left === pV.left && XV.top === pV.top && XV.width === pV.width && XV.height === pV.height || (pV = XV, tV(XV)), PV = requestAnimationFrame(fV)
          };
          return fV(), () => {
            cancelAnimationFrame(PV)
          }
        }), [VV, XV]), PV
      }(XV, ZV);
      (0, fV.useEffect)((() => {
        null === eV || void 0 === eV || eV()
      }), [sV, eV]), (0, fV.useEffect)((() => {
        if (ZV || !XV || !eV) return;
        const VV = new ResizeObserver((() => {
          eV()
        }));
        return VV.observe(XV), XV.parentElement && VV.observe(XV.parentElement), () => {
          VV.disconnect()
        }
      }), [XV, ZV, eV]), (0, fV.useEffect)((() => {
        ZV && (null === XV || void 0 === XV || XV.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [XV, ZV]);
      const CV = (0, fV.useCallback)((VV => {
        wV(VV), tV && (tV.current = VV)
      }), [wV, tV]);
      return (0, IV.createPortal)((0, kV.jsxs)(kV.Fragment, {
        children: [sV && (0, kV.jsx)(UV, {
          rect: sV,
          margin: cV
        }), (0, kV.jsxs)("div", {
          ref: CV,
          ...TV({
            className: pV()("tooltip-container SmallTextLight TutorialStep", gV)
          }),
          children: [bV, (0, kV.jsx)("div", {
            ...LV({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, jV.k)())
    }
    const lV = (0, fV.forwardRef)((function(VV, XV) {
      let {
        placement: PV = "right",
        children: tV,
        ...pV
      } = VV;
      const IV = wV(pV),
        SV = (0, fV.useRef)(null),
        gV = (0, fV.useRef)(null);
      eV(pV, IV, SV, gV);
      const [jV, ZV] = (0, fV.useState)(null), cV = tV.ref, bV = (0, fV.useCallback)((VV => {
        gV.current = VV, ZV(VV), TV(XV, VV), TV(cV, VV)
      }), [XV, cV]);
      return (0, kV.jsxs)(kV.Fragment, {
        children: [(0, fV.cloneElement)(tV, {
          ref: bV
        }), IV && (0, kV.jsx)(CV, {
          target: jV,
          placement: PV,
          boxRef: SV,
          children: (0, kV.jsx)(sV, {
            ...pV
          })
        })]
      })
    }));

    function EV(VV) {
      const XV = wV(VV),
        PV = (0, fV.useRef)(null);
      return eV(VV, XV, PV, null), XV ? (0, IV.createPortal)((0, kV.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, kV.jsx)("div", {
          ref: PV,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, kV.jsx)(sV, {
            ...VV
          })
        })
      }), (0, jV.k)()) : null
    }
  },
  41482: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor(VV, XV, PV) {
        this.mZ = VV, this.beforeOpen = XV, this.afterClose = PV, this.open = !1, this.KL = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.KL && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(VV) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(VV)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.KL = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.KL || (this.snapshot = this.buildSnapshot(), this.mZ(this.snapshot))
      }
    }
  },
  39791: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => OV,
      D: () => uV,
      H: () => vV,
      J: () => DV,
      M: () => zV,
      P: () => BV,
      d: () => gV,
      f: () => rV,
      i: () => SV,
      m: () => iV,
      q: () => FV,
      s: () => CV,
      u: () => aV,
      x: () => dV
    });
    var tV = PV(42);
    const pV = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      fV = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      IV = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      SV = fV.filter((VV => "docsButton" !== VV)),
      gV = IV.filter((VV => "aiHelperButton" !== VV)),
      jV = "codeEditorTutorials",
      ZV = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      cV = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bV = null,
      kV = null;
    const LV = new Set,
      TV = new Set;
    let wV = null;
    const nV = new Set,
      eV = new Set;

    function sV() {
      eV.forEach((VV => {
        VV()
      }))
    }

    function YV() {
      if (!bV) {
        const VV = tV.l.getItem(jV);
        bV = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof VV && null !== VV ? VV : {}
        }
      }
      return bV
    }

    function UV(VV) {
      const XV = YV();
      XV[VV] || (bV = {
        ...XV,
        [VV]: !0
      }, tV.l.setItem(jV, bV))
    }

    function CV(VV) {
      return "docsOverview" === VV ? fV : "aiHelperOverview" === VV ? IV : kV ? pV[kV] : []
    }

    function lV(VV) {
      return ("worldCodeButton" !== VV || !YV().worldCodeIntroShown) && !nV.has(VV)
    }

    function EV(VV) {
      var XV;
      return (null === (XV = wV) || void 0 === XV ? void 0 : XV.name) === VV ? wV.stepsDone : LV
    }

    function OV(VV, XV) {
      if (! function(VV) {
          return wV ? wV.name === VV : "welcome" === VV
        }(VV) || !lV(XV) || EV(VV).has(XV)) return !1;
      if (wV) return !0;
      const PV = ZV[XV];
      return PV ? !YV()[PV] || TV.has(XV) : !YV()[cV[VV]]
    }

    function FV(VV) {
      var XV;
      return null !== (XV = CV(VV).find((XV => OV(VV, XV)))) && void 0 !== XV ? XV : null
    }

    function KV(VV) {
      var XV;
      UV(cV[VV]), (null === (XV = wV) || void 0 === XV ? void 0 : XV.name) === VV && (wV = null)
    }

    function rV(VV) {
      const XV = (wV ? [wV.name] : ["welcome", "docsOverview"]).find((XV => FV(XV) === VV));
      if (!XV) return;
      EV(XV).add(VV);
      const PV = ZV[VV];
      PV && (UV(PV), wV || TV.add(VV)), null === FV(XV) && KV(XV), sV()
    }

    function WV(VV, XV) {
      const PV = CV(VV),
        tV = EV(VV);
      for (let pV = PV.indexOf(XV) - 1; pV >= 0; pV--)
        if (tV.has(PV[pV]) && lV(PV[pV])) return PV[pV];
      return null
    }

    function dV(VV, XV) {
      return null !== WV(VV, XV)
    }

    function aV(VV, XV) {
      const PV = WV(VV, XV);
      PV && (EV(VV).delete(PV), sV())
    }

    function iV(VV) {
      KV(VV), "welcome" === VV && CV("welcome").forEach((VV => {
        const XV = ZV[VV];
        XV && UV(XV)
      })), sV()
    }

    function zV(VV) {
      wV = {
        name: VV,
        stepsDone: new Set
      }, sV()
    }

    function uV() {
      (wV || 0 !== LV.size || 0 !== TV.size) && (wV = null, LV.clear(), TV.clear(), sV())
    }

    function vV(VV, XV) {
      const PV = XV ? VV : kV === VV ? null : kV;
      PV !== kV && (kV = PV, sV())
    }

    function DV(VV, XV) {
      nV.has(VV) === XV && (XV ? nV.delete(VV) : nV.add(VV), sV())
    }

    function BV(VV) {
      return eV.add(VV), () => {
        eV.delete(VV)
      }
    }
  },
  41511: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);