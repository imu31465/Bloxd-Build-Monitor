export const id = 16;
export const ids = [16];
export const modules = {
  39224: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => YF,
      i: () => bF,
      l: () => OF,
      o: () => lF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(68),
      tF = pF(1589),
      KF = pF(1665),
      zF = pF(1587),
      CF = pF(1416),
      qF = pF(1314),
      gF = pF(39233),
      iF = pF(1429);

    function lF(FF) {
      const [jF, pF] = (0, vF.useState)((() => (0, gF.m)(FF)));
      return (0, vF.useEffect)((() => (pF((0, gF.m)(FF)), (0, gF.L)((() => {
        pF((0, gF.m)(FF))
      })))), [FF]), jF
    }

    function sF(FF, jF) {
      "function" === typeof FF ? FF(jF) : FF && (FF.current = jF)
    }

    function ZF(FF) {
      let {
        tutorial: jF,
        step: pF,
        enabled: HF = !0
      } = FF;
      const oF = lF(jF);
      return HF && oF === pF
    }

    function yF(FF, jF) {
      const pF = (0, gF.p)(FF),
        HF = pF.indexOf(jF);
      return !pF.slice(HF + 1).some((jF => (0, gF.z)(FF, jF)))
    }

    function JF(FF, jF, pF, HF) {
      let {
        tutorial: oF,
        step: vF,
        waitForClick: WF = !1,
        onPrevious: tF
      } = FF;
      const KF = jF && (0, gF.v)(oF, vF),
        zF = jF && !yF(oF, vF),
        qF = WF ? HF : pF;
      let iF = null;
      KF ? iF = () => {
        null === tF || void 0 === tF || tF(), (0, gF.t)(oF, vF)
      } : zF && (iF = () => {
        (0, gF.j)(oF)
      }), (0, CF.r)("popup", null !== qF && void 0 !== qF ? qF : pF, iF, jF && null !== qF, null, KF ? void 0 : "controller:menusSkipTutorial")
    }

    function RF(FF) {
      let {
        tutorial: jF,
        step: pF,
        text: HF,
        waitForClick: oF = !1,
        onPrevious: vF
      } = FF;
      const {
        t: WF
      } = (0, qF.C)(), tF = yF(jF, pF);
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, iF.jsx)("div", {
          className: "TutorialStepText",
          children: HF
        }), (0, iF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, gF.v)(jF, pF) && (0, iF.jsx)(KF.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vF || void 0 === vF || vF(), (0, gF.t)(jF, pF)
            },
            children: WF("tutorial:back")
          }), !oF && (0, iF.jsx)(KF.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gF.e)(pF)
            },
            padDefaultFocus: !0,
            children: WF(tF ? "tutorial:done" : "tutorial:next")
          }), !tF && (0, iF.jsx)(KF.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gF.j)(jF)
            },
            children: WF("tutorial:skip")
          })]
        })]
      })
    }
    const DF = 6;

    function hF(FF) {
      let {
        rect: jF,
        margin: pF
      } = FF;
      const HF = Math.max(0, jF.top - pF),
        oF = jF.bottom + pF,
        vF = Math.max(0, jF.left - pF),
        WF = jF.right + pF;
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: HF
          }
        }), (0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: oF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HF,
            left: 0,
            width: vF,
            height: oF - HF
          }
        }), (0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HF,
            left: WF,
            right: 0,
            height: oF - HF
          }
        })]
      })
    }

    function bF(FF) {
      let {
        target: jF,
        placement: pF,
        boxRef: HF,
        className: KF,
        spotlight: CF = !0,
        spotlightMargin: qF = DF,
        children: gF
      } = FF;
      const {
        getArrowProps: lF,
        getTooltipProps: sF,
        setTooltipRef: ZF,
        setTriggerRef: yF,
        update: JF
      } = (0, tF.b)({
        placement: pF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, qF]
      });
      (0, vF.useLayoutEffect)((() => {
        yF(jF)
      }), [jF, yF]);
      const RF = function(FF, jF) {
        const [pF, HF] = (0, vF.useState)(null);
        return (0, vF.useEffect)((() => {
          if (!jF || !FF) return void HF(null);
          let pF = 0,
            oF = null;
          const vF = () => {
            const jF = FF.getBoundingClientRect();
            oF && jF.left === oF.left && jF.top === oF.top && jF.width === oF.width && jF.height === oF.height || (oF = jF, HF(jF)), pF = requestAnimationFrame(vF)
          };
          return vF(), () => {
            cancelAnimationFrame(pF)
          }
        }), [FF, jF]), pF
      }(jF, CF);
      (0, vF.useEffect)((() => {
        null === JF || void 0 === JF || JF()
      }), [RF, JF]), (0, vF.useEffect)((() => {
        if (CF || !jF || !JF) return;
        const FF = new ResizeObserver((() => {
          JF()
        }));
        return FF.observe(jF), jF.parentElement && FF.observe(jF.parentElement), () => {
          FF.disconnect()
        }
      }), [jF, CF, JF]), (0, vF.useEffect)((() => {
        CF && (null === jF || void 0 === jF || jF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jF, CF]);
      const bF = (0, vF.useCallback)((FF => {
        ZF(FF), HF && (HF.current = FF)
      }), [ZF, HF]);
      return (0, WF.createPortal)((0, iF.jsxs)(iF.Fragment, {
        children: [RF && (0, iF.jsx)(hF, {
          rect: RF,
          margin: qF
        }), (0, iF.jsxs)("div", {
          ref: bF,
          ...sF({
            className: oF()("tooltip-container SmallTextLight TutorialStep", KF)
          }),
          children: [gF, (0, iF.jsx)("div", {
            ...lF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, zF.k)())
    }
    const OF = (0, vF.forwardRef)((function(FF, jF) {
      let {
        placement: pF = "right",
        children: HF,
        ...oF
      } = FF;
      const WF = ZF(oF),
        tF = (0, vF.useRef)(null),
        KF = (0, vF.useRef)(null);
      JF(oF, WF, tF, KF);
      const [zF, CF] = (0, vF.useState)(null), qF = HF.ref, gF = (0, vF.useCallback)((FF => {
        KF.current = FF, CF(FF), sF(jF, FF), sF(qF, FF)
      }), [jF, qF]);
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, vF.cloneElement)(HF, {
          ref: gF
        }), WF && (0, iF.jsx)(bF, {
          target: zF,
          placement: pF,
          boxRef: tF,
          children: (0, iF.jsx)(RF, {
            ...oF
          })
        })]
      })
    }));

    function YF(FF) {
      const jF = ZF(FF),
        pF = (0, vF.useRef)(null);
      return JF(FF, jF, pF, null), jF ? (0, WF.createPortal)((0, iF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, iF.jsx)("div", {
          ref: pF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, iF.jsx)(RF, {
            ...FF
          })
        })
      }), (0, zF.k)()) : null
    }
  },
  40921: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    const HF = 4,
      oF = 12e3,
      vF = 1e3;
    class WF {
      constructor() {
        let {
          limit: FF = HF,
          windowMs: jF = oF,
          spacingMs: pF = vF,
          now: WF = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = FF, this.windowMs = jF, this.spacingMs = pF, this.now = WF
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const FF of this.priority) FF.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const FF = this.now();
        this.sent.push(FF), this.lastSentAt = FF, this.schedule(), this.notify()
      }
      addPriority(FF) {
        return this.priority.add(FF), () => {
          this.priority.delete(FF)
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const FF of this.priority)
          if (FF.waiting()) return !0;
        return !1
      }
      prune() {
        const FF = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= FF;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const FF = this.now(),
          jF = this.lastSentAt + this.spacingMs,
          pF = Math.min(jF > FF ? jF : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        pF !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, pF - FF)))
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40885: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      constructor(FF, jF, pF) {
        this.Hq = FF, this.beforeOpen = jF, this.afterClose = pF, this.open = !1, this.xl = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.xl && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.xl = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.xl || (this.snapshot = this.buildSnapshot(), this.Hq(this.snapshot))
      }
    }
  },
  39233: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => aF,
      E: () => VF,
      G: () => EF,
      I: () => fF,
      L: () => dF,
      d: () => KF,
      e: () => IF,
      g: () => tF,
      j: () => xF,
      m: () => QF,
      p: () => bF,
      t: () => LF,
      v: () => TF,
      z: () => XF
    });
    var HF = pF(29);
    const oF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      WF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      tF = vF.filter((FF => "docsButton" !== FF)),
      KF = WF.filter((FF => "aiHelperButton" !== FF)),
      zF = "codeEditorTutorials",
      CF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      qF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let gF = null,
      iF = null;
    const lF = new Set,
      sF = new Set;
    let ZF = null;
    const yF = new Set,
      JF = new Set;

    function RF() {
      JF.forEach((FF => {
        FF()
      }))
    }

    function DF() {
      if (!gF) {
        const FF = HF.j.getItem(zF);
        gF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return gF
    }

    function hF(FF) {
      const jF = DF();
      jF[FF] || (gF = {
        ...jF,
        [FF]: !0
      }, HF.j.setItem(zF, gF))
    }

    function bF(FF) {
      return "docsOverview" === FF ? vF : "aiHelperOverview" === FF ? WF : iF ? oF[iF] : []
    }

    function OF(FF) {
      return ("worldCodeButton" !== FF || !DF().worldCodeIntroShown) && !yF.has(FF)
    }

    function YF(FF) {
      var jF;
      return (null === (jF = ZF) || void 0 === jF ? void 0 : jF.name) === FF ? ZF.stepsDone : lF
    }

    function XF(FF, jF) {
      if (! function(FF) {
          return ZF ? ZF.name === FF : "welcome" === FF
        }(FF) || !OF(jF) || YF(FF).has(jF)) return !1;
      if (ZF) return !0;
      const pF = CF[jF];
      return pF ? !DF()[pF] || sF.has(jF) : !DF()[qF[FF]]
    }

    function QF(FF) {
      var jF;
      return null !== (jF = bF(FF).find((jF => XF(FF, jF)))) && void 0 !== jF ? jF : null
    }

    function mF(FF) {
      var jF;
      hF(qF[FF]), (null === (jF = ZF) || void 0 === jF ? void 0 : jF.name) === FF && (ZF = null)
    }

    function IF(FF) {
      const jF = (ZF ? [ZF.name] : ["welcome", "docsOverview"]).find((jF => QF(jF) === FF));
      if (!jF) return;
      YF(jF).add(FF);
      const pF = CF[FF];
      pF && (hF(pF), ZF || sF.add(FF)), null === QF(jF) && mF(jF), RF()
    }

    function MF(FF, jF) {
      const pF = bF(FF),
        HF = YF(FF);
      for (let oF = pF.indexOf(jF) - 1; oF >= 0; oF--)
        if (HF.has(pF[oF]) && OF(pF[oF])) return pF[oF];
      return null
    }

    function TF(FF, jF) {
      return null !== MF(FF, jF)
    }

    function LF(FF, jF) {
      const pF = MF(FF, jF);
      pF && (YF(FF).delete(pF), RF())
    }

    function xF(FF) {
      mF(FF), "welcome" === FF && bF("welcome").forEach((FF => {
        const jF = CF[FF];
        jF && hF(jF)
      })), RF()
    }

    function fF(FF) {
      ZF = {
        name: FF,
        stepsDone: new Set
      }, RF()
    }

    function aF() {
      (ZF || 0 !== lF.size || 0 !== sF.size) && (ZF = null, lF.clear(), sF.clear(), RF())
    }

    function VF(FF, jF) {
      const pF = jF ? FF : iF === FF ? null : iF;
      pF !== iF && (iF = pF, RF())
    }

    function EF(FF, jF) {
      yF.has(FF) === jF && (jF ? yF.delete(FF) : yF.add(FF), RF())
    }

    function dF(FF) {
      return JF.add(FF), () => {
        JF.delete(FF)
      }
    }
  },
  40909: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);