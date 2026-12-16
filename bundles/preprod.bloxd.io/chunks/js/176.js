export const id = 176;
export const ids = [176];
export const modules = {
  38565: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      MetaInventoryTutorial: () => AI
    });
    iI(9720);
    var pI = iI(66),
      rI = iI(88),
      mI = iI(2089),
      EI = iI(12),
      gI = iI(12277),
      wI = iI(1566),
      MI = iI(2008),
      uI = iI(1868),
      xI = iI(38574),
      kI = iI(1481),
      eI = iI(6729),
      PI = iI(9736),
      DI = iI(7639),
      LI = iI(5422),
      XI = iI(1432),
      HI = iI(1453);
    const qI = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      hI = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      ZI = ".PauseMenuHub .PauseMenuSettings",
      KI = XI.b ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
      yI = ".AccountSettingsViewProfile",
      cI = '[data-menu-tab="account"]',
      nI = ".MenuBarTabsDropdown",
      CI = "[data-meta-inventory-row]";
    let FI = !1;

    function NI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const iI of document.querySelectorAll(II)) {
        const II = iI.getBoundingClientRect(),
          pI = II.width > 0 && II.height > 0 && (JI || II.bottom > 0 && II.right > 0 && II.top < window.innerHeight && II.left < window.innerWidth),
          rI = "function" !== typeof iI.checkVisibility || iI.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (pI && rI) return iI
      }
      return null
    }

    function AI() {
      var II;
      const {
        t: JI
      } = (0, wI.D)(), {
        userContext: iI
      } = (0, kI.b)(), AI = (0, LI.z)(iI), {
        pathname: VI
      } = (0, mI.r)(), {
        gameState: bI
      } = (0, EI.o)(["gameState"]), WI = (0, PI.g)(), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(!1), sI = (0, pI.useRef)(null), [tI, SI] = (0, pI.useState)(FI), TI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.items[AI.items.length - 1]) && void 0 !== II ? II : null, dI = !tI && null !== AI && !AI.tutorialSeen && null !== TI && "landingPage" === bI && VI !== DI.d && "other" !== WI;
      (0, pI.useEffect)((() => {
        if (jI(null), fI(!1), !dI) return;
        let II = 0;
        const JI = () => {
          const JI = function(II) {
            if ("blockPass" === II) {
              const II = NI(KI, !0);
              return II && {
                element: II,
                step: "blockPassExit"
              }
            }
            if ("hub" === II) {
              const II = NI(ZI, !0);
              return II && {
                element: II,
                step: "hubSettings"
              }
            }
            if ("settings" === II) {
              var JI;
              const II = NI(yI, !0);
              if (II) return {
                element: II,
                step: "viewProfile"
              };
              const iI = null !== (JI = NI(cI, !0)) && void 0 !== JI ? JI : NI(nI, !0);
              return iI && {
                element: iI,
                step: "accountTab"
              }
            }
            const iI = NI(CI, !0);
            if (iI) return {
              element: iI,
              step: "row"
            };
            const pI = NI(hI);
            return pI && {
              element: pI,
              step: "opener"
            }
          }(WI);
          jI((II => null !== II && null !== JI && II.element === JI.element && II.step === JI.step ? II : JI)), II++, null === JI && II >= 6 && fI(!0)
        };
        JI();
        const iI = setInterval(JI, 500);
        return () => {
          clearInterval(iI)
        }
      }), [dI, WI, VI]);
      const aI = dI && null !== TI && (null !== GI || null === GI && oI && null === WI),
        OI = null === GI || "row" === GI.step,
        YI = OI ? () => {
          (0, LI.h)(iI, !0)
        } : () => {
          FI = !0, SI(!0)
        },
        RI = null !== GI && "blockPassExit" === GI.step;
      (0, gI.n)("popup", sI, YI, aI && !RI);
      const QI = !XI.b && RI ? GI.element : null;
      if ((0, pI.useEffect)((() => {
          null === QI || void 0 === QI || QI.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [QI]), !aI) return null;
      let UI;
      UI = null === GI ? `${JI(qI[TI.kind])} ${JI("metaInventory:tutorialWhere")}` : "opener" === GI.step ? `${JI(qI[TI.kind])} ${JI("metaInventory:tutorialOpener")}` : "blockPassExit" === GI.step ? `${JI(qI.xpBoost)} ${JI("metaInventory:tutorialOpener")}` : "hubSettings" === GI.step ? JI("metaInventory:tutorialOpener") : "accountTab" === GI.step ? JI("metaInventory:tutorialAccount") : "viewProfile" === GI.step ? JI("metaInventory:tutorialViewProfile") : JI("metaInventory:tutorialRow");
      const lI = (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== GI && (0, HI.jsx)(eI.c, {}), (0, HI.jsx)("span", {
            children: UI
          })]
        }), (0, HI.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, HI.jsx)(MI.k, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: YI,
            children: JI(OI ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === GI ? (0, rI.createPortal)((0, HI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, HI.jsxs)("div", {
          ref: sI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, HI.jsx)(eI.c, {
            className: "MetaInventoryTutorialIcon"
          }), lI]
        })
      }), (0, uI.n)()) : (0, HI.jsx)(xI.i, {
        target: GI.element,
        placement: "row" === GI.step ? "top" : "accountTab" === GI.step ? "bottom-start" : "bottom",
        boxRef: sI,
        spotlight: !RI,
        children: lI
      })
    }
  },
  9736: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      g: () => MI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(1429),
      EI = iI(1441),
      gI = iI(1857),
      wI = iI(5422);

    function MI() {
      const II = (0, mI.f)();
      if (function() {
          const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
          return (0, pI.useEffect)((() => {
            const II = () => {
              JI(gI.NotificationProvider.hasPopup())
            };
            return II(), gI.NotificationProvider.subscribePopupChanges(II)
          }), []), II
        }()) return "other";
      if (0 === II.length) return null;
      if ((0, EI.l)(II)) return "hub";
      const JI = (0, EI.r)(II);
      return JI === rI.r.SETTINGS ? "settings" : JI === rI.r.SEASON_PASS && (0, wI.C)() ? "blockPass" : "other"
    }

    function uI() {
      mI.b.close({
        gameState: "landingPage"
      })
    }
  },
  38574: (II, JI, iI) => {
    iI.d(JI, {
      e: () => cI,
      i: () => KI,
      l: () => yI,
      o: () => PI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(1877),
      wI = iI(2008),
      MI = iI(1868),
      uI = iI(1653),
      xI = iI(1566),
      kI = iI(38581),
      eI = iI(1453);

    function PI(II) {
      const [JI, iI] = (0, mI.useState)((() => (0, kI.k)(II)));
      return (0, mI.useEffect)((() => (iI((0, kI.k)(II)), (0, kI.G)((() => {
        iI((0, kI.k)(II))
      })))), [II]), JI
    }

    function DI(II, JI) {
      "function" === typeof II ? II(JI) : II && (II.current = JI)
    }

    function LI(II) {
      let {
        tutorial: JI,
        step: iI,
        enabled: pI = !0
      } = II;
      const rI = PI(JI);
      return pI && rI === iI
    }

    function XI(II, JI) {
      const iI = (0, kI.n)(II),
        pI = iI.indexOf(JI);
      return !iI.slice(pI + 1).some((JI => (0, kI.t)(II, JI)))
    }

    function HI(II, JI, iI, pI) {
      let {
        tutorial: rI,
        step: mI,
        waitForClick: EI = !1,
        onPrevious: gI
      } = II;
      const wI = JI && (0, kI.q)(rI, mI),
        MI = JI && !XI(rI, mI),
        xI = EI ? pI : iI;
      let eI = null;
      wI ? eI = () => {
        null === gI || void 0 === gI || gI(), (0, kI.o)(rI, mI)
      } : MI && (eI = () => {
        (0, kI.j)(rI)
      }), (0, uI.m)("popup", null !== xI && void 0 !== xI ? xI : iI, eI, JI && null !== xI, null, wI ? void 0 : "controller:menusSkipTutorial")
    }

    function qI(II) {
      let {
        tutorial: JI,
        step: iI,
        text: pI,
        waitForClick: rI = !1,
        onPrevious: mI
      } = II;
      const {
        t: EI
      } = (0, xI.D)(), gI = XI(JI, iI);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialStepText",
          children: pI
        }), (0, eI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, kI.q)(JI, iI) && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === mI || void 0 === mI || mI(), (0, kI.o)(JI, iI)
            },
            children: EI("tutorial:back")
          }), !rI && (0, eI.jsx)(wI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.c)(iI)
            },
            padDefaultFocus: !0,
            children: EI(gI ? "tutorial:done" : "tutorial:next")
          }), !gI && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.j)(JI)
            },
            children: EI("tutorial:skip")
          })]
        })]
      })
    }
    const hI = 6;

    function ZI(II) {
      let {
        rect: JI,
        margin: iI
      } = II;
      const pI = Math.max(0, JI.top - iI),
        rI = JI.bottom + iI,
        mI = Math.max(0, JI.left - iI),
        EI = JI.right + iI;
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: 0,
            width: mI,
            height: rI - pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: EI,
            right: 0,
            height: rI - pI
          }
        })]
      })
    }

    function KI(II) {
      let {
        target: JI,
        placement: iI,
        boxRef: pI,
        className: wI,
        spotlight: uI = !0,
        spotlightMargin: xI = hI,
        children: kI
      } = II;
      const {
        getArrowProps: PI,
        getTooltipProps: DI,
        setTooltipRef: LI,
        setTriggerRef: XI,
        update: HI
      } = (0, gI.b)({
        placement: iI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xI]
      });
      (0, mI.useLayoutEffect)((() => {
        XI(JI)
      }), [JI, XI]);
      const qI = function(II, JI) {
        const [iI, pI] = (0, mI.useState)(null);
        return (0, mI.useEffect)((() => {
          if (!JI || !II) return void pI(null);
          let iI = 0,
            rI = null;
          const mI = () => {
            const JI = II.getBoundingClientRect();
            rI && JI.left === rI.left && JI.top === rI.top && JI.width === rI.width && JI.height === rI.height || (rI = JI, pI(JI)), iI = requestAnimationFrame(mI)
          };
          return mI(), () => {
            cancelAnimationFrame(iI)
          }
        }), [II, JI]), iI
      }(JI, uI);
      (0, mI.useEffect)((() => {
        null === HI || void 0 === HI || HI()
      }), [qI, HI]), (0, mI.useEffect)((() => {
        if (uI || !JI || !HI) return;
        const II = new ResizeObserver((() => {
          HI()
        }));
        return II.observe(JI), JI.parentElement && II.observe(JI.parentElement), () => {
          II.disconnect()
        }
      }), [JI, uI, HI]), (0, mI.useEffect)((() => {
        uI && (null === JI || void 0 === JI || JI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JI, uI]);
      const KI = (0, mI.useCallback)((II => {
        LI(II), pI && (pI.current = II)
      }), [LI, pI]);
      return (0, EI.createPortal)((0, eI.jsxs)(eI.Fragment, {
        children: [qI && (0, eI.jsx)(ZI, {
          rect: qI,
          margin: xI
        }), (0, eI.jsxs)("div", {
          ref: KI,
          ...DI({
            className: rI()("tooltip-container SmallTextLight TutorialStep", wI)
          }),
          children: [kI, (0, eI.jsx)("div", {
            ...PI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, MI.n)())
    }
    const yI = (0, mI.forwardRef)((function(II, JI) {
      let {
        placement: iI = "right",
        children: pI,
        ...rI
      } = II;
      const EI = LI(rI),
        gI = (0, mI.useRef)(null),
        wI = (0, mI.useRef)(null);
      HI(rI, EI, gI, wI);
      const [MI, uI] = (0, mI.useState)(null), xI = pI.ref, kI = (0, mI.useCallback)((II => {
        wI.current = II, uI(II), DI(JI, II), DI(xI, II)
      }), [JI, xI]);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, mI.cloneElement)(pI, {
          ref: kI
        }), EI && (0, eI.jsx)(KI, {
          target: MI,
          placement: iI,
          boxRef: gI,
          children: (0, eI.jsx)(qI, {
            ...rI
          })
        })]
      })
    }));

    function cI(II) {
      const JI = LI(II),
        iI = (0, mI.useRef)(null);
      return HI(II, JI, iI, null), JI ? (0, EI.createPortal)((0, eI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eI.jsx)("div", {
          ref: iI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eI.jsx)(qI, {
            ...II
          })
        })
      }), (0, MI.n)()) : null
    }
  },
  12277: (II, JI, iI) => {
    iI.d(JI, {
      d: () => eI,
      f: () => kI,
      g: () => rI.g,
      h: () => rI.h,
      k: () => rI.j,
      n: () => rI.m
    });
    var pI = iI(3227),
      rI = iI(1653);
    const mI = II => {
        const JI = [];
        let iI = II;
        for (; iI && iI !== document.body;) {
          const II = getComputedStyle(iI).zIndex;
          "auto" !== II && JI.push(Number(II) || 0), iI = iI.parentElement
        }
        return JI.reverse()
      },
      EI = (II, JI) => {
        const iI = ((II, JI) => {
          const iI = Math.max(II.length, JI.length);
          for (let mI = 0; mI < iI; mI++) {
            var pI, rI;
            const iI = (null !== (pI = II[mI]) && void 0 !== pI ? pI : 0) - (null !== (rI = JI[mI]) && void 0 !== rI ? rI : 0);
            if (0 !== iI) return iI
          }
          return 0
        })(mI(II), mI(JI));
        if (0 !== iI) return iI > 0;
        if (II.contains(JI)) return !1;
        if (JI.contains(II)) return !0;
        const pI = II.compareDocumentPosition(JI);
        return !!(pI & Node.DOCUMENT_POSITION_PRECEDING) || !(pI & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      gI = (II, JI) => {
        var iI;
        return null !== (iI = EI(II.root, JI.root)) && void 0 !== iI ? iI : II.order > JI.order
      },
      wI = (II, JI) => JI.some((JI => !JI.contains(II) && !II.contains(JI) && !0 === EI(JI, II)));
    let MI = null,
      uI = null,
      xI = -1;
    const kI = () => {
        var II;
        const JI = null === (II = document.timeline) || void 0 === II ? void 0 : II.currentTime,
          iI = "number" === typeof JI ? JI : null;
        if (null !== iI && iI === uI && xI === (0, rI.d)()) return MI;
        let mI = null;
        const EI = [],
          kI = [...document.querySelectorAll("[data-pad-covers]")].filter(pI.q);
        for (const MI of (0, rI.e)()) {
          const II = MI.getRoot(),
            JI = !!II && (0, pI.q)(II) && !wI(II, kI);
          if (MI.shown && !JI && EI.push(MI), MI.shown = JI, !II || !JI) continue;
          const iI = {
            layer: MI,
            root: II,
            order: MI.order
          };
          mI && !gI(iI, mI) || (mI = iI)
        }
        MI = mI, uI = iI, xI = (0, rI.d)();
        for (const pI of EI)(0, rI.f)(pI);
        return MI
      },
      eI = () => {
        const II = kI();
        return !(null === II || void 0 === II || !II.layer.close) && (II.layer.close(), uI = null, !0)
      }
  },
  38581: (II, JI, iI) => {
    iI.d(JI, {
      A: () => oI,
      E: () => fI,
      F: () => GI,
      G: () => sI,
      b: () => wI,
      c: () => NI,
      g: () => gI,
      j: () => WI,
      k: () => CI,
      n: () => KI,
      o: () => bI,
      q: () => VI,
      t: () => nI,
      x: () => jI
    });
    var pI = iI(32);
    const rI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gI = mI.filter((II => "docsButton" !== II)),
      wI = EI.filter((II => "aiHelperButton" !== II)),
      MI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let kI = null,
      eI = null;
    const PI = new Set,
      DI = new Set;
    let LI = null;
    const XI = new Set,
      HI = new Set;

    function qI() {
      HI.forEach((II => {
        II()
      }))
    }

    function hI() {
      if (!kI) {
        const II = pI.g.getItem(MI);
        kI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return kI
    }

    function ZI(II) {
      const JI = hI();
      JI[II] || (kI = {
        ...JI,
        [II]: !0
      }, pI.g.setItem(MI, kI))
    }

    function KI(II) {
      return "docsOverview" === II ? mI : "aiHelperOverview" === II ? EI : eI ? rI[eI] : []
    }

    function yI(II) {
      return ("worldCodeButton" !== II || !hI().worldCodeIntroShown) && !XI.has(II)
    }

    function cI(II) {
      var JI;
      return (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II ? LI.stepsDone : PI
    }

    function nI(II, JI) {
      if (! function(II) {
          return LI ? LI.name === II : "welcome" === II
        }(II) || !yI(JI) || cI(II).has(JI)) return !1;
      if (LI) return !0;
      const iI = uI[JI];
      return iI ? !hI()[iI] || DI.has(JI) : !hI()[xI[II]]
    }

    function CI(II) {
      var JI;
      return null !== (JI = KI(II).find((JI => nI(II, JI)))) && void 0 !== JI ? JI : null
    }

    function FI(II) {
      var JI;
      ZI(xI[II]), (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II && (LI = null)
    }

    function NI(II) {
      const JI = (LI ? [LI.name] : ["welcome", "docsOverview"]).find((JI => CI(JI) === II));
      if (!JI) return;
      cI(JI).add(II);
      const iI = uI[II];
      iI && (ZI(iI), LI || DI.add(II)), null === CI(JI) && FI(JI), qI()
    }

    function AI(II, JI) {
      const iI = KI(II),
        pI = cI(II);
      for (let rI = iI.indexOf(JI) - 1; rI >= 0; rI--)
        if (pI.has(iI[rI]) && yI(iI[rI])) return iI[rI];
      return null
    }

    function VI(II, JI) {
      return null !== AI(II, JI)
    }

    function bI(II, JI) {
      const iI = AI(II, JI);
      iI && (cI(II).delete(iI), qI())
    }

    function WI(II) {
      FI(II), "welcome" === II && KI("welcome").forEach((II => {
        const JI = uI[II];
        JI && ZI(JI)
      })), qI()
    }

    function GI(II) {
      LI = {
        name: II,
        stepsDone: new Set
      }, qI()
    }

    function jI() {
      (LI || 0 !== PI.size || 0 !== DI.size) && (LI = null, PI.clear(), DI.clear(), qI())
    }

    function oI(II, JI) {
      const iI = JI ? II : eI === II ? null : eI;
      iI !== eI && (eI = iI, qI())
    }

    function fI(II, JI) {
      XI.has(II) === JI && (JI ? XI.delete(II) : XI.add(II), qI())
    }

    function sI(II) {
      return HI.add(II), () => {
        HI.delete(II)
      }
    }
  },
  9720: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);