export const id = 184;
export const ids = [184];
export const modules = {
  39112: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      MetaInventoryTutorial: () => rU
    });
    eU(10188);
    var nU = eU(70),
      FU = eU(91),
      OU = eU(2051),
      pU = eU(15),
      KU = eU(12894),
      TU = eU(1527),
      wU = eU(1979),
      qU = eU(1863),
      uU = eU(39120),
      AU = eU(1468),
      lU = eU(6826),
      JU = eU(460),
      WU = eU(1414),
      aU = eU(1424),
      zU = eU(1853),
      fU = eU(5417);

    function tU() {
      const UU = (0, WU.i)();
      if (function() {
          const [UU, jU] = (0, nU.useState)((() => zU.NotificationProvider.hasPopup()));
          return (0, nU.useEffect)((() => {
            const UU = () => {
              jU(zU.NotificationProvider.hasPopup())
            };
            return UU(), zU.NotificationProvider.subscribePopupChanges(UU)
          }), []), UU
        }()) return "other";
      if (0 === UU.length) return null;
      if ((0, aU.k)(UU)) return "hub";
      const jU = (0, aU.r)(UU);
      return jU === JU.q.SETTINGS ? "settings" : jU === JU.q.SEASON_PASS && (0, fU.C)() ? "blockPass" : "other"
    }
    var HU = eU(7738),
      DU = eU(1435);
    const RU = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      LU = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      SU = ".PauseMenuHub .PauseMenuSettings",
      cU = ".EverythingMenuCloseButton",
      NU = ".AccountSettingsViewProfile",
      XU = '[data-menu-tab="account"]',
      oU = ".MenuBarTabsDropdown",
      EU = "[data-meta-inventory-row]";
    let BU = !1;

    function ZU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const eU of document.querySelectorAll(UU)) {
        const UU = eU.getBoundingClientRect(),
          nU = UU.width > 0 && UU.height > 0 && (jU || UU.bottom > 0 && UU.right > 0 && UU.top < window.innerHeight && UU.left < window.innerWidth),
          FU = "function" !== typeof eU.checkVisibility || eU.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (nU && FU) return eU
      }
      return null
    }

    function rU() {
      var UU;
      const {
        t: jU
      } = (0, TU.P)(), {
        userContext: eU
      } = (0, AU.b)(), JU = (0, fU.B)(eU), {
        pathname: WU
      } = (0, OU.u)(), {
        gameState: aU
      } = (0, pU.p)(["gameState"]), zU = tU(), [rU, YU] = (0, nU.useState)(null), [IU, GU] = (0, nU.useState)(!1), hU = (0, nU.useRef)(null), [VU, yU] = (0, nU.useState)(BU), iU = null !== (UU = null === JU || void 0 === JU ? void 0 : JU.items[JU.items.length - 1]) && void 0 !== UU ? UU : null, gU = !VU && null !== JU && !JU.tutorialSeen && null !== iU && "landingPage" === aU && WU !== HU.b && "other" !== zU;
      (0, nU.useEffect)((() => {
        if (YU(null), GU(!1), !gU) return;
        let UU = 0;
        const jU = () => {
          const jU = function(UU) {
            if ("blockPass" === UU) {
              const UU = ZU(cU, !0);
              return UU && {
                element: UU,
                step: "blockPassExit"
              }
            }
            if ("hub" === UU) {
              const UU = ZU(SU, !0);
              return UU && {
                element: UU,
                step: "hubSettings"
              }
            }
            if ("settings" === UU) {
              var jU;
              const UU = ZU(NU, !0);
              if (UU) return {
                element: UU,
                step: "viewProfile"
              };
              const eU = null !== (jU = ZU(XU, !0)) && void 0 !== jU ? jU : ZU(oU, !0);
              return eU && {
                element: eU,
                step: "accountTab"
              }
            }
            const eU = ZU(EU, !0);
            if (eU) return {
              element: eU,
              step: "row"
            };
            const nU = ZU(LU);
            return nU && {
              element: nU,
              step: "opener"
            }
          }(zU);
          YU((UU => null !== UU && null !== jU && UU.element === jU.element && UU.step === jU.step ? UU : jU)), UU++, null === jU && UU >= 6 && GU(!0)
        };
        jU();
        const eU = setInterval(jU, 500);
        return () => {
          clearInterval(eU)
        }
      }), [gU, zU, WU]);
      const QU = gU && null !== iU && (null !== rU || null === rU && IU && null === zU),
        CU = null === rU || "row" === rU.step,
        mU = CU ? () => {
          (0, fU.l)(eU, !0)
        } : () => {
          BU = !0, yU(!0)
        },
        kU = null !== rU && "blockPassExit" === rU.step;
      if ((0, KU.p)("popup", hU, mU, QU && !kU), !QU) return null;
      let sU;
      sU = null === rU ? `${jU(RU[iU.kind])} ${jU("metaInventory:tutorialWhere")}` : "opener" === rU.step ? `${jU(RU[iU.kind])} ${jU("metaInventory:tutorialOpener")}` : "blockPassExit" === rU.step ? `${jU(RU.xpBoost)} ${jU("metaInventory:tutorialOpener")}` : "hubSettings" === rU.step ? jU("metaInventory:tutorialOpener") : "accountTab" === rU.step ? jU("metaInventory:tutorialAccount") : "viewProfile" === rU.step ? jU("metaInventory:tutorialViewProfile") : jU("metaInventory:tutorialRow");
      const bU = (0, DU.jsxs)(DU.Fragment, {
        children: [(0, DU.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== rU && (0, DU.jsx)(lU.b, {}), (0, DU.jsx)("span", {
            children: sU
          })]
        }), (0, DU.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, DU.jsx)(wU.i, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: mU,
            children: jU(CU ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === rU ? (0, FU.createPortal)((0, DU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, DU.jsxs)("div", {
          ref: hU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, DU.jsx)(lU.b, {
            className: "MetaInventoryTutorialIcon"
          }), bU]
        })
      }), (0, qU.j)()) : (0, DU.jsx)(uU.g, {
        target: rU.element,
        placement: "row" === rU.step ? "top" : "accountTab" === rU.step ? "bottom-start" : "bottom",
        boxRef: hU,
        spotlight: !kU,
        children: bU
      })
    }
  },
  39120: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => SU,
      g: () => RU,
      j: () => LU,
      k: () => JU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(91),
      KU = eU(1868),
      TU = eU(1979),
      wU = eU(1863),
      qU = eU(1637),
      uU = eU(1527),
      AU = eU(39122),
      lU = eU(1435);

    function JU(UU) {
      const [jU, eU] = (0, OU.useState)((() => (0, AU.m)(UU)));
      return (0, OU.useEffect)((() => (eU((0, AU.m)(UU)), (0, AU.I)((() => {
        eU((0, AU.m)(UU))
      })))), [UU]), jU
    }

    function WU(UU, jU) {
      "function" === typeof UU ? UU(jU) : UU && (UU.current = jU)
    }

    function aU(UU) {
      let {
        tutorial: jU,
        step: eU,
        enabled: nU = !0
      } = UU;
      const FU = JU(jU);
      return nU && FU === eU
    }

    function zU(UU, jU) {
      const eU = (0, AU.n)(UU),
        nU = eU.indexOf(jU);
      return !eU.slice(nU + 1).some((jU => (0, AU.v)(UU, jU)))
    }

    function fU(UU, jU, eU, nU) {
      let {
        tutorial: FU,
        step: OU,
        waitForClick: pU = !1,
        onPrevious: KU
      } = UU;
      const TU = jU && (0, AU.s)(FU, OU),
        wU = jU && !zU(FU, OU),
        uU = pU ? nU : eU;
      let lU = null;
      TU ? lU = () => {
        null === KU || void 0 === KU || KU(), (0, AU.q)(FU, OU)
      } : wU && (lU = () => {
        (0, AU.j)(FU)
      }), (0, qU.r)("popup", null !== uU && void 0 !== uU ? uU : eU, lU, jU && null !== uU, null, TU ? void 0 : "controller:menusSkipTutorial")
    }

    function tU(UU) {
      let {
        tutorial: jU,
        step: eU,
        text: nU,
        waitForClick: FU = !1,
        onPrevious: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)(), KU = zU(jU, eU);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialStepText",
          children: nU
        }), (0, lU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.s)(jU, eU) && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === OU || void 0 === OU || OU(), (0, AU.q)(jU, eU)
            },
            children: pU("tutorial:back")
          }), !FU && (0, lU.jsx)(TU.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.c)(eU)
            },
            padDefaultFocus: !0,
            children: pU(KU ? "tutorial:done" : "tutorial:next")
          }), !KU && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.j)(jU)
            },
            children: pU("tutorial:skip")
          })]
        })]
      })
    }
    const HU = 6;

    function DU(UU) {
      let {
        rect: jU,
        margin: eU
      } = UU;
      const nU = Math.max(0, jU.top - eU),
        FU = jU.bottom + eU,
        OU = Math.max(0, jU.left - eU),
        pU = jU.right + eU;
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: FU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: 0,
            width: OU,
            height: FU - nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: pU,
            right: 0,
            height: FU - nU
          }
        })]
      })
    }

    function RU(UU) {
      let {
        target: jU,
        placement: eU,
        boxRef: nU,
        className: TU,
        spotlight: qU = !0,
        spotlightMargin: uU = HU,
        children: AU
      } = UU;
      const {
        getArrowProps: JU,
        getTooltipProps: WU,
        setTooltipRef: aU,
        setTriggerRef: zU,
        update: fU
      } = (0, KU.b)({
        placement: eU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uU]
      });
      (0, OU.useLayoutEffect)((() => {
        zU(jU)
      }), [jU, zU]);
      const tU = function(UU, jU) {
        const [eU, nU] = (0, OU.useState)(null);
        return (0, OU.useEffect)((() => {
          if (!jU || !UU) return void nU(null);
          let eU = 0,
            FU = null;
          const OU = () => {
            const jU = UU.getBoundingClientRect();
            FU && jU.left === FU.left && jU.top === FU.top && jU.width === FU.width && jU.height === FU.height || (FU = jU, nU(jU)), eU = requestAnimationFrame(OU)
          };
          return OU(), () => {
            cancelAnimationFrame(eU)
          }
        }), [UU, jU]), eU
      }(jU, qU);
      (0, OU.useEffect)((() => {
        null === fU || void 0 === fU || fU()
      }), [tU, fU]), (0, OU.useEffect)((() => {
        if (qU || !jU || !fU) return;
        const UU = new ResizeObserver((() => {
          fU()
        }));
        return UU.observe(jU), jU.parentElement && UU.observe(jU.parentElement), () => {
          UU.disconnect()
        }
      }), [jU, qU, fU]), (0, OU.useEffect)((() => {
        qU && (null === jU || void 0 === jU || jU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jU, qU]);
      const RU = (0, OU.useCallback)((UU => {
        aU(UU), nU && (nU.current = UU)
      }), [aU, nU]);
      return (0, pU.createPortal)((0, lU.jsxs)(lU.Fragment, {
        children: [tU && (0, lU.jsx)(DU, {
          rect: tU,
          margin: uU
        }), (0, lU.jsxs)("div", {
          ref: RU,
          ...WU({
            className: FU()("tooltip-container SmallTextLight TutorialStep", TU)
          }),
          children: [AU, (0, lU.jsx)("div", {
            ...JU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, wU.j)())
    }
    const LU = (0, OU.forwardRef)((function(UU, jU) {
      let {
        placement: eU = "right",
        children: nU,
        ...FU
      } = UU;
      const pU = aU(FU),
        KU = (0, OU.useRef)(null),
        TU = (0, OU.useRef)(null);
      fU(FU, pU, KU, TU);
      const [wU, qU] = (0, OU.useState)(null), uU = nU.ref, AU = (0, OU.useCallback)((UU => {
        TU.current = UU, qU(UU), WU(jU, UU), WU(uU, UU)
      }), [jU, uU]);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, OU.cloneElement)(nU, {
          ref: AU
        }), pU && (0, lU.jsx)(RU, {
          target: wU,
          placement: eU,
          boxRef: KU,
          children: (0, lU.jsx)(tU, {
            ...FU
          })
        })]
      })
    }));

    function SU(UU) {
      const jU = aU(UU),
        eU = (0, OU.useRef)(null);
      return fU(UU, jU, eU, null), jU ? (0, pU.createPortal)((0, lU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, lU.jsx)("div", {
          ref: eU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, lU.jsx)(tU, {
            ...UU
          })
        })
      }), (0, wU.j)()) : null
    }
  },
  12894: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => lU,
      e: () => AU,
      i: () => FU.j,
      m: () => FU.l,
      n: () => FU.n,
      p: () => FU.r
    });
    var nU = eU(3258),
      FU = eU(1637);
    const OU = UU => {
        const jU = [];
        let eU = UU;
        for (; eU && eU !== document.body;) {
          const UU = getComputedStyle(eU).zIndex;
          "auto" !== UU && jU.push(Number(UU) || 0), eU = eU.parentElement
        }
        return jU.reverse()
      },
      pU = (UU, jU) => {
        const eU = ((UU, jU) => {
          const eU = Math.max(UU.length, jU.length);
          for (let OU = 0; OU < eU; OU++) {
            var nU, FU;
            const eU = (null !== (nU = UU[OU]) && void 0 !== nU ? nU : 0) - (null !== (FU = jU[OU]) && void 0 !== FU ? FU : 0);
            if (0 !== eU) return eU
          }
          return 0
        })(OU(UU), OU(jU));
        if (0 !== eU) return eU > 0;
        if (UU.contains(jU)) return !1;
        if (jU.contains(UU)) return !0;
        const nU = UU.compareDocumentPosition(jU);
        return !!(nU & Node.DOCUMENT_POSITION_PRECEDING) || !(nU & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      KU = (UU, jU) => {
        var eU;
        return null !== (eU = pU(UU.root, jU.root)) && void 0 !== eU ? eU : UU.order > jU.order
      },
      TU = (UU, jU) => jU.some((jU => !jU.contains(UU) && !UU.contains(jU) && !0 === pU(jU, UU)));
    let wU = null,
      qU = null,
      uU = -1;
    const AU = () => {
        var UU;
        const jU = null === (UU = document.timeline) || void 0 === UU ? void 0 : UU.currentTime,
          eU = "number" === typeof jU ? jU : null;
        if (null !== eU && eU === qU && uU === (0, FU.d)()) return wU;
        let OU = null;
        const pU = [],
          AU = [...document.querySelectorAll("[data-pad-covers]")].filter(nU.q);
        for (const wU of (0, FU.f)()) {
          const UU = wU.getRoot(),
            jU = !!UU && (0, nU.q)(UU) && !TU(UU, AU);
          if (wU.shown && !jU && pU.push(wU), wU.shown = jU, !UU || !jU) continue;
          const eU = {
            layer: wU,
            root: UU,
            order: wU.order
          };
          OU && !KU(eU, OU) || (OU = eU)
        }
        wU = OU, qU = eU, uU = (0, FU.d)();
        for (const nU of pU)(0, FU.g)(nU);
        return wU
      },
      lU = () => {
        const UU = AU();
        return !(null === UU || void 0 === UU || !UU.layer.close) && (UU.layer.close(), qU = null, !0)
      }
  },
  39122: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => GU,
      G: () => hU,
      H: () => YU,
      I: () => VU,
      b: () => TU,
      c: () => oU,
      f: () => KU,
      j: () => rU,
      m: () => NU,
      n: () => RU,
      q: () => ZU,
      s: () => BU,
      v: () => cU,
      z: () => IU
    });
    var nU = eU(32);
    const FU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      OU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KU = OU.filter((UU => "docsButton" !== UU)),
      TU = pU.filter((UU => "aiHelperButton" !== UU)),
      wU = "codeEditorTutorials",
      qU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      lU = null;
    const JU = new Set,
      WU = new Set;
    let aU = null;
    const zU = new Set,
      fU = new Set;

    function tU() {
      fU.forEach((UU => {
        UU()
      }))
    }

    function HU() {
      if (!AU) {
        const UU = nU.g.getItem(wU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function DU(UU) {
      const jU = HU();
      jU[UU] || (AU = {
        ...jU,
        [UU]: !0
      }, nU.g.setItem(wU, AU))
    }

    function RU(UU) {
      return "docsOverview" === UU ? OU : "aiHelperOverview" === UU ? pU : lU ? FU[lU] : []
    }

    function LU(UU) {
      return ("worldCodeButton" !== UU || !HU().worldCodeIntroShown) && !zU.has(UU)
    }

    function SU(UU) {
      var jU;
      return (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU ? aU.stepsDone : JU
    }

    function cU(UU, jU) {
      if (! function(UU) {
          return aU ? aU.name === UU : "welcome" === UU
        }(UU) || !LU(jU) || SU(UU).has(jU)) return !1;
      if (aU) return !0;
      const eU = qU[jU];
      return eU ? !HU()[eU] || WU.has(jU) : !HU()[uU[UU]]
    }

    function NU(UU) {
      var jU;
      return null !== (jU = RU(UU).find((jU => cU(UU, jU)))) && void 0 !== jU ? jU : null
    }

    function XU(UU) {
      var jU;
      DU(uU[UU]), (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU && (aU = null)
    }

    function oU(UU) {
      const jU = (aU ? [aU.name] : ["welcome", "docsOverview"]).find((jU => NU(jU) === UU));
      if (!jU) return;
      SU(jU).add(UU);
      const eU = qU[UU];
      eU && (DU(eU), aU || WU.add(UU)), null === NU(jU) && XU(jU), tU()
    }

    function EU(UU, jU) {
      const eU = RU(UU),
        nU = SU(UU);
      for (let FU = eU.indexOf(jU) - 1; FU >= 0; FU--)
        if (nU.has(eU[FU]) && LU(eU[FU])) return eU[FU];
      return null
    }

    function BU(UU, jU) {
      return null !== EU(UU, jU)
    }

    function ZU(UU, jU) {
      const eU = EU(UU, jU);
      eU && (SU(UU).delete(eU), tU())
    }

    function rU(UU) {
      XU(UU), "welcome" === UU && RU("welcome").forEach((UU => {
        const jU = qU[UU];
        jU && DU(jU)
      })), tU()
    }

    function YU(UU) {
      aU = {
        name: UU,
        stepsDone: new Set
      }, tU()
    }

    function IU() {
      (aU || 0 !== JU.size || 0 !== WU.size) && (aU = null, JU.clear(), WU.clear(), tU())
    }

    function GU(UU, jU) {
      const eU = jU ? UU : lU === UU ? null : lU;
      eU !== lU && (lU = eU, tU())
    }

    function hU(UU, jU) {
      zU.has(UU) === jU && (jU ? zU.delete(UU) : zU.add(UU), tU())
    }

    function VU(UU) {
      return fU.add(UU), () => {
        fU.delete(UU)
      }
    }
  },
  10188: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);