export const id = 17;
export const ids = [17];
export const modules = {
  39891: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => MF,
      e: () => pF,
      g: () => fF,
      i: () => YF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(103),
      iF = IF(1602),
      bF = IF(1714),
      oF = IF(1600),
      rF = IF(1473),
      GF = IF(1393),
      kF = IF(39894),
      QF = IF(1490);

    function YF(FF) {
      const [cF, IF] = (0, AF.useState)((() => (0, kF.m)(FF)));
      return (0, AF.useEffect)((() => (IF((0, kF.m)(FF)), (0, kF.L)((() => {
        IF((0, kF.m)(FF))
      })))), [FF]), cF
    }

    function zF(FF, cF) {
      "function" === typeof FF ? FF(cF) : FF && (FF.current = cF)
    }

    function BF(FF) {
      let {
        tutorial: cF,
        step: IF,
        enabled: KF = !0
      } = FF;
      const sF = YF(cF);
      return KF && sF === IF
    }

    function JF(FF, cF) {
      const IF = (0, kF.p)(FF),
        KF = IF.indexOf(cF);
      return !IF.slice(KF + 1).some((cF => (0, kF.x)(FF, cF)))
    }

    function SF(FF, cF, IF, KF) {
      let {
        tutorial: sF,
        step: AF,
        waitForClick: uF = !1,
        onPrevious: iF
      } = FF;
      const bF = cF && (0, kF.u)(sF, AF),
        oF = cF && !JF(sF, AF),
        GF = uF ? KF : IF;
      let QF = null;
      bF ? QF = () => {
        null === iF || void 0 === iF || iF(), (0, kF.t)(sF, AF)
      } : oF && (QF = () => {
        (0, kF.k)(sF)
      }), (0, rF.u)("popup", null !== GF && void 0 !== GF ? GF : IF, QF, cF && null !== GF, null, bF ? void 0 : "controller:menusSkipTutorial")
    }

    function VF(FF) {
      let {
        tutorial: cF,
        step: IF,
        text: KF,
        waitForClick: sF = !1,
        onPrevious: AF
      } = FF;
      const {
        t: uF
      } = (0, GF.F)(), iF = JF(cF, IF);
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)("div", {
          className: "TutorialStepText",
          children: KF
        }), (0, QF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, kF.u)(cF, IF) && (0, QF.jsx)(bF.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === AF || void 0 === AF || AF(), (0, kF.t)(cF, IF)
            },
            children: uF("tutorial:back")
          }), !sF && (0, QF.jsx)(bF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kF.d)(IF)
            },
            padDefaultFocus: !0,
            children: uF(iF ? "tutorial:done" : "tutorial:next")
          }), !iF && (0, QF.jsx)(bF.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kF.k)(cF)
            },
            children: uF("tutorial:skip")
          })]
        })]
      })
    }
    const tF = 6;

    function RF(FF) {
      let {
        rect: cF,
        margin: IF
      } = FF;
      const KF = Math.max(0, cF.top - IF),
        sF = cF.bottom + IF,
        AF = Math.max(0, cF.left - IF),
        uF = cF.right + IF;
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: KF
          }
        }), (0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: KF,
            left: 0,
            width: AF,
            height: sF - KF
          }
        }), (0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: KF,
            left: uF,
            right: 0,
            height: sF - KF
          }
        })]
      })
    }

    function pF(FF) {
      let {
        target: cF,
        placement: IF,
        boxRef: KF,
        className: bF,
        spotlight: rF = !0,
        spotlightMargin: GF = tF,
        children: kF
      } = FF;
      const {
        getArrowProps: YF,
        getTooltipProps: zF,
        setTooltipRef: BF,
        setTriggerRef: JF,
        update: SF
      } = (0, iF.d)({
        placement: IF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, GF]
      });
      (0, AF.useLayoutEffect)((() => {
        JF(cF)
      }), [cF, JF]);
      const VF = function(FF, cF) {
        const [IF, KF] = (0, AF.useState)(null);
        return (0, AF.useEffect)((() => {
          if (!cF || !FF) return void KF(null);
          let IF = 0,
            sF = null;
          const AF = () => {
            const cF = FF.getBoundingClientRect();
            sF && cF.left === sF.left && cF.top === sF.top && cF.width === sF.width && cF.height === sF.height || (sF = cF, KF(cF)), IF = requestAnimationFrame(AF)
          };
          return AF(), () => {
            cancelAnimationFrame(IF)
          }
        }), [FF, cF]), IF
      }(cF, rF);
      (0, AF.useEffect)((() => {
        null === SF || void 0 === SF || SF()
      }), [VF, SF]), (0, AF.useEffect)((() => {
        if (rF || !cF || !SF) return;
        const FF = new ResizeObserver((() => {
          SF()
        }));
        return FF.observe(cF), cF.parentElement && FF.observe(cF.parentElement), () => {
          FF.disconnect()
        }
      }), [cF, rF, SF]), (0, AF.useEffect)((() => {
        rF && (null === cF || void 0 === cF || cF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [cF, rF]);
      const pF = (0, AF.useCallback)((FF => {
        BF(FF), KF && (KF.current = FF)
      }), [BF, KF]);
      return (0, uF.createPortal)((0, QF.jsxs)(QF.Fragment, {
        children: [VF && (0, QF.jsx)(RF, {
          rect: VF,
          margin: GF
        }), (0, QF.jsxs)("div", {
          ref: pF,
          ...zF({
            className: sF()("tooltip-container SmallTextLight TutorialStep", bF)
          }),
          children: [kF, (0, QF.jsx)("div", {
            ...YF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, oF.k)())
    }
    const fF = (0, AF.forwardRef)((function(FF, cF) {
      let {
        placement: IF = "right",
        children: KF,
        ...sF
      } = FF;
      const uF = BF(sF),
        iF = (0, AF.useRef)(null),
        bF = (0, AF.useRef)(null);
      SF(sF, uF, iF, bF);
      const [oF, rF] = (0, AF.useState)(null), GF = KF.ref, kF = (0, AF.useCallback)((FF => {
        bF.current = FF, rF(FF), zF(cF, FF), zF(GF, FF)
      }), [cF, GF]);
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, AF.cloneElement)(KF, {
          ref: kF
        }), uF && (0, QF.jsx)(pF, {
          target: oF,
          placement: IF,
          boxRef: iF,
          children: (0, QF.jsx)(VF, {
            ...sF
          })
        })]
      })
    }));

    function MF(FF) {
      const cF = BF(FF),
        IF = (0, AF.useRef)(null);
      return SF(FF, cF, IF, null), cF ? (0, uF.createPortal)((0, QF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, QF.jsx)("div", {
          ref: IF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, QF.jsx)(VF, {
            ...FF
          })
        })
      }), (0, oF.k)()) : null
    }
  },
  41556: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF, IF) {
        this.YG = FF, this.beforeOpen = cF, this.afterClose = IF, this.open = !1, this.lY = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.lY && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(FF) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(FF)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.lY = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.lY || (this.snapshot = this.buildSnapshot(), this.YG(this.snapshot))
      }
    }
  },
  39894: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => XF,
      F: () => yF,
      I: () => TF,
      L: () => lF,
      c: () => bF,
      d: () => CF,
      h: () => iF,
      k: () => PF,
      m: () => DF,
      p: () => pF,
      t: () => qF,
      u: () => aF,
      x: () => eF,
      y: () => dF
    });
    var KF = IF(49);
    const sF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      AF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      uF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      iF = AF.filter((FF => "docsButton" !== FF)),
      bF = uF.filter((FF => "aiHelperButton" !== FF)),
      oF = "codeEditorTutorials",
      rF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      GF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let kF = null,
      QF = null;
    const YF = new Set,
      zF = new Set;
    let BF = null;
    const JF = new Set,
      SF = new Set;

    function VF() {
      SF.forEach((FF => {
        FF()
      }))
    }

    function tF() {
      if (!kF) {
        const FF = KF.g.getItem(oF);
        kF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return kF
    }

    function RF(FF) {
      const cF = tF();
      cF[FF] || (kF = {
        ...cF,
        [FF]: !0
      }, KF.g.setItem(oF, kF))
    }

    function pF(FF) {
      return "docsOverview" === FF ? AF : "aiHelperOverview" === FF ? uF : QF ? sF[QF] : []
    }

    function fF(FF) {
      return ("worldCodeButton" !== FF || !tF().worldCodeIntroShown) && !JF.has(FF)
    }

    function MF(FF) {
      var cF;
      return (null === (cF = BF) || void 0 === cF ? void 0 : cF.name) === FF ? BF.stepsDone : YF
    }

    function eF(FF, cF) {
      if (! function(FF) {
          return BF ? BF.name === FF : "welcome" === FF
        }(FF) || !fF(cF) || MF(FF).has(cF)) return !1;
      if (BF) return !0;
      const IF = rF[cF];
      return IF ? !tF()[IF] || zF.has(cF) : !tF()[GF[FF]]
    }

    function DF(FF) {
      var cF;
      return null !== (cF = pF(FF).find((cF => eF(FF, cF)))) && void 0 !== cF ? cF : null
    }

    function LF(FF) {
      var cF;
      RF(GF[FF]), (null === (cF = BF) || void 0 === cF ? void 0 : cF.name) === FF && (BF = null)
    }

    function CF(FF) {
      const cF = (BF ? [BF.name] : ["welcome", "docsOverview"]).find((cF => DF(cF) === FF));
      if (!cF) return;
      MF(cF).add(FF);
      const IF = rF[FF];
      IF && (RF(IF), BF || zF.add(FF)), null === DF(cF) && LF(cF), VF()
    }

    function xF(FF, cF) {
      const IF = pF(FF),
        KF = MF(FF);
      for (let sF = IF.indexOf(cF) - 1; sF >= 0; sF--)
        if (KF.has(IF[sF]) && fF(IF[sF])) return IF[sF];
      return null
    }

    function aF(FF, cF) {
      return null !== xF(FF, cF)
    }

    function qF(FF, cF) {
      const IF = xF(FF, cF);
      IF && (MF(FF).delete(IF), VF())
    }

    function PF(FF) {
      LF(FF), "welcome" === FF && pF("welcome").forEach((FF => {
        const cF = rF[FF];
        cF && RF(cF)
      })), VF()
    }

    function TF(FF) {
      BF = {
        name: FF,
        stepsDone: new Set
      }, VF()
    }

    function dF() {
      (BF || 0 !== YF.size || 0 !== zF.size) && (BF = null, YF.clear(), zF.clear(), VF())
    }

    function XF(FF, cF) {
      const IF = cF ? FF : QF === FF ? null : QF;
      IF !== QF && (QF = IF, VF())
    }

    function yF(FF, cF) {
      JF.has(FF) === cF && (cF ? JF.delete(FF) : JF.add(FF), VF())
    }

    function lF(FF) {
      return SF.add(FF), () => {
        SF.delete(FF)
      }
    }
  },
  41576: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);