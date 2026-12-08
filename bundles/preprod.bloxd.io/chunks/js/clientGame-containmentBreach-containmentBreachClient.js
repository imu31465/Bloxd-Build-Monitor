export const id = 17;
export const ids = [17];
export const modules = {
  40769: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => hP,
      f: () => DP,
      g: () => TP,
      i: () => yP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(93),
      GP = RP(1681),
      lP = RP(1784),
      wP = RP(1673),
      IP = RP(1521),
      gP = RP(1442),
      jP = RP(40771),
      vP = RP(1536);

    function yP(PP) {
      const [JP, RP] = (0, sP.useState)((() => (0, jP.o)(PP)));
      return (0, sP.useEffect)((() => (RP((0, jP.o)(PP)), (0, jP.J)((() => {
        RP((0, jP.o)(PP))
      })))), [PP]), JP
    }

    function zP(PP, JP) {
      "function" === typeof PP ? PP(JP) : PP && (PP.current = JP)
    }

    function pP(PP) {
      let {
        tutorial: JP,
        step: RP,
        enabled: AP = !0
      } = PP;
      const fP = yP(JP);
      return AP && fP === RP
    }

    function xP(PP, JP) {
      const RP = (0, jP.q)(PP),
        AP = RP.indexOf(JP);
      return !RP.slice(AP + 1).some((JP => (0, jP.x)(PP, JP)))
    }

    function LP(PP, JP, RP, AP) {
      let {
        tutorial: fP,
        step: sP,
        waitForClick: SP = !1,
        onPrevious: GP
      } = PP;
      const lP = JP && (0, jP.v)(fP, sP),
        wP = JP && !xP(fP, sP),
        gP = SP ? AP : RP;
      let vP = null;
      lP ? vP = () => {
        null === GP || void 0 === GP || GP(), (0, jP.s)(fP, sP)
      } : wP && (vP = () => {
        (0, jP.k)(fP)
      }), (0, IP.t)("popup", null !== gP && void 0 !== gP ? gP : RP, vP, JP && null !== gP, null, lP ? void 0 : "controller:menusSkipTutorial")
    }

    function HP(PP) {
      let {
        tutorial: JP,
        step: RP,
        text: AP,
        waitForClick: fP = !1,
        onPrevious: sP
      } = PP;
      const {
        t: SP
      } = (0, gP.A)(), GP = xP(JP, RP);
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, vP.jsx)("div", {
          className: "TutorialStepText",
          children: AP
        }), (0, vP.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, jP.v)(JP, RP) && (0, vP.jsx)(lP.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === sP || void 0 === sP || sP(), (0, jP.s)(JP, RP)
            },
            children: SP("tutorial:back")
          }), !fP && (0, vP.jsx)(lP.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, jP.e)(RP)
            },
            padDefaultFocus: !0,
            children: SP(GP ? "tutorial:done" : "tutorial:next")
          }), !GP && (0, vP.jsx)(lP.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, jP.k)(JP)
            },
            children: SP("tutorial:skip")
          })]
        })]
      })
    }
    const ZP = 6;

    function nP(PP) {
      let {
        rect: JP,
        margin: RP
      } = PP;
      const AP = Math.max(0, JP.top - RP),
        fP = JP.bottom + RP,
        sP = Math.max(0, JP.left - RP),
        SP = JP.right + RP;
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: AP
          }
        }), (0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fP,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AP,
            left: 0,
            width: sP,
            height: fP - AP
          }
        }), (0, vP.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AP,
            left: SP,
            right: 0,
            height: fP - AP
          }
        })]
      })
    }

    function DP(PP) {
      let {
        target: JP,
        placement: RP,
        boxRef: AP,
        className: lP,
        spotlight: IP = !0,
        spotlightMargin: gP = ZP,
        children: jP
      } = PP;
      const {
        getArrowProps: yP,
        getTooltipProps: zP,
        setTooltipRef: pP,
        setTriggerRef: xP,
        update: LP
      } = (0, GP.d)({
        placement: RP,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, gP]
      });
      (0, sP.useLayoutEffect)((() => {
        xP(JP)
      }), [JP, xP]);
      const HP = function(PP, JP) {
        const [RP, AP] = (0, sP.useState)(null);
        return (0, sP.useEffect)((() => {
          if (!JP || !PP) return void AP(null);
          let RP = 0,
            fP = null;
          const sP = () => {
            const JP = PP.getBoundingClientRect();
            fP && JP.left === fP.left && JP.top === fP.top && JP.width === fP.width && JP.height === fP.height || (fP = JP, AP(JP)), RP = requestAnimationFrame(sP)
          };
          return sP(), () => {
            cancelAnimationFrame(RP)
          }
        }), [PP, JP]), RP
      }(JP, IP);
      (0, sP.useEffect)((() => {
        null === LP || void 0 === LP || LP()
      }), [HP, LP]), (0, sP.useEffect)((() => {
        if (IP || !JP || !LP) return;
        const PP = new ResizeObserver((() => {
          LP()
        }));
        return PP.observe(JP), JP.parentElement && PP.observe(JP.parentElement), () => {
          PP.disconnect()
        }
      }), [JP, IP, LP]), (0, sP.useEffect)((() => {
        IP && (null === JP || void 0 === JP || JP.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JP, IP]);
      const DP = (0, sP.useCallback)((PP => {
        pP(PP), AP && (AP.current = PP)
      }), [pP, AP]);
      return (0, SP.createPortal)((0, vP.jsxs)(vP.Fragment, {
        children: [HP && (0, vP.jsx)(nP, {
          rect: HP,
          margin: gP
        }), (0, vP.jsxs)("div", {
          ref: DP,
          ...zP({
            className: fP()("tooltip-container SmallTextLight TutorialStep", lP)
          }),
          children: [jP, (0, vP.jsx)("div", {
            ...yP({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, wP.o)())
    }
    const TP = (0, sP.forwardRef)((function(PP, JP) {
      let {
        placement: RP = "right",
        children: AP,
        ...fP
      } = PP;
      const SP = pP(fP),
        GP = (0, sP.useRef)(null),
        lP = (0, sP.useRef)(null);
      LP(fP, SP, GP, lP);
      const [wP, IP] = (0, sP.useState)(null), gP = AP.ref, jP = (0, sP.useCallback)((PP => {
        lP.current = PP, IP(PP), zP(JP, PP), zP(gP, PP)
      }), [JP, gP]);
      return (0, vP.jsxs)(vP.Fragment, {
        children: [(0, sP.cloneElement)(AP, {
          ref: jP
        }), SP && (0, vP.jsx)(DP, {
          target: wP,
          placement: RP,
          boxRef: GP,
          children: (0, vP.jsx)(HP, {
            ...fP
          })
        })]
      })
    }));

    function hP(PP) {
      const JP = pP(PP),
        RP = (0, sP.useRef)(null);
      return LP(PP, JP, RP, null), JP ? (0, SP.createPortal)((0, vP.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, vP.jsx)("div", {
          ref: RP,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, vP.jsx)(HP, {
            ...PP
          })
        })
      }), (0, wP.o)()) : null
    }
  },
  42477: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP, RP) {
        this.lg = PP, this.beforeOpen = JP, this.afterClose = RP, this.open = !1, this.Yy = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Yy && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(PP) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(PP)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Yy = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Yy || (this.snapshot = this.buildSnapshot(), this.lg(this.snapshot))
      }
    }
  },
  40771: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => NP,
      C: () => cP,
      D: () => FP,
      H: () => oP,
      J: () => kP,
      c: () => lP,
      e: () => WP,
      i: () => GP,
      k: () => XP,
      o: () => YP,
      q: () => DP,
      s: () => rP,
      v: () => OP,
      x: () => aP
    });
    var AP = RP(36);
    const fP = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      sP = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      SP = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      GP = sP.filter((PP => "docsButton" !== PP)),
      lP = SP.filter((PP => "aiHelperButton" !== PP)),
      wP = "codeEditorTutorials",
      IP = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      gP = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let jP = null,
      vP = null;
    const yP = new Set,
      zP = new Set;
    let pP = null;
    const xP = new Set,
      LP = new Set;

    function HP() {
      LP.forEach((PP => {
        PP()
      }))
    }

    function ZP() {
      if (!jP) {
        const PP = AP.h.getItem(wP);
        jP = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof PP && null !== PP ? PP : {}
        }
      }
      return jP
    }

    function nP(PP) {
      const JP = ZP();
      JP[PP] || (jP = {
        ...JP,
        [PP]: !0
      }, AP.h.setItem(wP, jP))
    }

    function DP(PP) {
      return "docsOverview" === PP ? sP : "aiHelperOverview" === PP ? SP : vP ? fP[vP] : []
    }

    function TP(PP) {
      return ("worldCodeButton" !== PP || !ZP().worldCodeIntroShown) && !xP.has(PP)
    }

    function hP(PP) {
      var JP;
      return (null === (JP = pP) || void 0 === JP ? void 0 : JP.name) === PP ? pP.stepsDone : yP
    }

    function aP(PP, JP) {
      if (! function(PP) {
          return pP ? pP.name === PP : "welcome" === PP
        }(PP) || !TP(JP) || hP(PP).has(JP)) return !1;
      if (pP) return !0;
      const RP = IP[JP];
      return RP ? !ZP()[RP] || zP.has(JP) : !ZP()[gP[PP]]
    }

    function YP(PP) {
      var JP;
      return null !== (JP = DP(PP).find((JP => aP(PP, JP)))) && void 0 !== JP ? JP : null
    }

    function iP(PP) {
      var JP;
      nP(gP[PP]), (null === (JP = pP) || void 0 === JP ? void 0 : JP.name) === PP && (pP = null)
    }

    function WP(PP) {
      const JP = (pP ? [pP.name] : ["welcome", "docsOverview"]).find((JP => YP(JP) === PP));
      if (!JP) return;
      hP(JP).add(PP);
      const RP = IP[PP];
      RP && (nP(RP), pP || zP.add(PP)), null === YP(JP) && iP(JP), HP()
    }

    function mP(PP, JP) {
      const RP = DP(PP),
        AP = hP(PP);
      for (let fP = RP.indexOf(JP) - 1; fP >= 0; fP--)
        if (AP.has(RP[fP]) && TP(RP[fP])) return RP[fP];
      return null
    }

    function OP(PP, JP) {
      return null !== mP(PP, JP)
    }

    function rP(PP, JP) {
      const RP = mP(PP, JP);
      RP && (hP(PP).delete(RP), HP())
    }

    function XP(PP) {
      iP(PP), "welcome" === PP && DP("welcome").forEach((PP => {
        const JP = IP[PP];
        JP && nP(JP)
      })), HP()
    }

    function oP(PP) {
      pP = {
        name: PP,
        stepsDone: new Set
      }, HP()
    }

    function NP() {
      (pP || 0 !== yP.size || 0 !== zP.size) && (pP = null, yP.clear(), zP.clear(), HP())
    }

    function cP(PP, JP) {
      const RP = JP ? PP : vP === PP ? null : vP;
      RP !== vP && (vP = RP, HP())
    }

    function FP(PP, JP) {
      xP.has(PP) === JP && (JP ? xP.delete(PP) : xP.add(PP), HP())
    }

    function kP(PP) {
      return LP.add(PP), () => {
        LP.delete(PP)
      }
    }
  },
  42524: PP => {
    PP.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);