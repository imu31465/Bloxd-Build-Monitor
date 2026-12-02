export const id = 17;
export const ids = [17];
export const modules = {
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
  41478: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU
    });
    class qU {
      constructor(UU, oU, yU) {
        this.MT = UU, this.beforeOpen = oU, this.afterClose = yU, this.open = !1, this.Np = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Np && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.Np = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Np || (this.snapshot = this.buildSnapshot(), this.MT(this.snapshot))
      }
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
  41506: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);