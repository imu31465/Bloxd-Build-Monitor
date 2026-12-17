export const id = 184;
export const ids = [184];
export const modules = {
  38680: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      MetaInventoryTutorial: () => WO
    });
    MO(9822);
    var TO = MO(63),
      SO = MO(80),
      HO = MO(2014),
      IO = MO(13),
      uO = MO(12551),
      kO = MO(1489),
      aO = MO(1940),
      QO = MO(1812),
      LO = MO(38687),
      gO = MO(1410),
      zO = MO(6648),
      EO = MO(383),
      PO = MO(1357),
      xO = MO(1372),
      XO = MO(1804),
      pO = MO(5254);

    function wO() {
      const OO = (0, PO.n)();
      if (function() {
          const [OO, DO] = (0, TO.useState)((() => XO.NotificationProvider.hasPopup()));
          return (0, TO.useEffect)((() => {
            const OO = () => {
              DO(XO.NotificationProvider.hasPopup())
            };
            return OO(), XO.NotificationProvider.subscribePopupChanges(OO)
          }), []), OO
        }()) return "other";
      if (0 === OO.length) return null;
      if ((0, xO.j)(OO)) return "hub";
      const DO = (0, xO.q)(OO);
      return DO === EO.s.SETTINGS ? "settings" : DO === EO.s.SEASON_PASS && (0, pO.C)() ? "blockPass" : "other"
    }
    var CO = MO(7530),
      ZO = MO(1386);
    const KO = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      UO = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      sO = ".PauseMenuHub .PauseMenuSettings",
      AO = ".EverythingMenuCloseButton",
      RO = ".AccountSettingsViewProfile",
      jO = '[data-menu-tab="account"]',
      eO = ".MenuBarTabsDropdown",
      yO = "[data-meta-inventory-row]";
    let iO = !1;

    function YO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const MO of document.querySelectorAll(OO)) {
        const OO = MO.getBoundingClientRect(),
          TO = OO.width > 0 && OO.height > 0 && (DO || OO.bottom > 0 && OO.right > 0 && OO.top < window.innerHeight && OO.left < window.innerWidth),
          SO = "function" !== typeof MO.checkVisibility || MO.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (TO && SO) return MO
      }
      return null
    }

    function WO() {
      var OO;
      const {
        t: DO
      } = (0, kO.E)(), {
        userContext: MO
      } = (0, gO.d)(), EO = (0, pO.A)(MO), {
        pathname: PO
      } = (0, HO.s)(), {
        gameState: xO
      } = (0, IO.n)(["gameState"]), XO = wO(), [WO, fO] = (0, TO.useState)(null), [NO, lO] = (0, TO.useState)(!1), dO = (0, TO.useRef)(null), [qO, hO] = (0, TO.useState)(iO), rO = null !== (OO = null === EO || void 0 === EO ? void 0 : EO.items[EO.items.length - 1]) && void 0 !== OO ? OO : null, cO = !qO && null !== EO && !EO.tutorialSeen && null !== rO && "landingPage" === xO && PO !== CO.d && "other" !== XO;
      (0, TO.useEffect)((() => {
        if (fO(null), lO(!1), !cO) return;
        let OO = 0;
        const DO = () => {
          const DO = function(OO) {
            if ("blockPass" === OO) {
              const OO = YO(AO, !0);
              return OO && {
                element: OO,
                step: "blockPassExit"
              }
            }
            if ("hub" === OO) {
              const OO = YO(sO, !0);
              return OO && {
                element: OO,
                step: "hubSettings"
              }
            }
            if ("settings" === OO) {
              var DO;
              const OO = YO(RO, !0);
              if (OO) return {
                element: OO,
                step: "viewProfile"
              };
              const MO = null !== (DO = YO(jO, !0)) && void 0 !== DO ? DO : YO(eO, !0);
              return MO && {
                element: MO,
                step: "accountTab"
              }
            }
            const MO = YO(yO, !0);
            if (MO) return {
              element: MO,
              step: "row"
            };
            const TO = YO(UO);
            return TO && {
              element: TO,
              step: "opener"
            }
          }(XO);
          fO((OO => null !== OO && null !== DO && OO.element === DO.element && OO.step === DO.step ? OO : DO)), OO++, null === DO && OO >= 6 && lO(!0)
        };
        DO();
        const MO = setInterval(DO, 500);
        return () => {
          clearInterval(MO)
        }
      }), [cO, XO, PO]);
      const JO = cO && null !== rO && (null !== WO || null === WO && NO && null === XO),
        BO = null === WO || "row" === WO.step,
        mO = BO ? () => {
          (0, pO.n)(MO, !0)
        } : () => {
          iO = !0, hO(!0)
        },
        FO = null !== WO && "blockPassExit" === WO.step;
      if ((0, uO.r)("popup", dO, mO, JO && !FO), !JO) return null;
      let tO;
      tO = null === WO ? `${DO(KO[rO.kind])} ${DO("metaInventory:tutorialWhere")}` : "opener" === WO.step ? `${DO(KO[rO.kind])} ${DO("metaInventory:tutorialOpener")}` : "blockPassExit" === WO.step ? `${DO(KO.xpBoost)} ${DO("metaInventory:tutorialOpener")}` : "hubSettings" === WO.step ? DO("metaInventory:tutorialOpener") : "accountTab" === WO.step ? DO("metaInventory:tutorialAccount") : "viewProfile" === WO.step ? DO("metaInventory:tutorialViewProfile") : DO("metaInventory:tutorialRow");
      const oO = (0, ZO.jsxs)(ZO.Fragment, {
        children: [(0, ZO.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== WO && (0, ZO.jsx)(zO.c, {}), (0, ZO.jsx)("span", {
            children: tO
          })]
        }), (0, ZO.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, ZO.jsx)(aO.i, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: mO,
            children: DO(BO ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === WO ? (0, SO.createPortal)((0, ZO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, ZO.jsxs)("div", {
          ref: dO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, ZO.jsx)(zO.c, {
            className: "MetaInventoryTutorialIcon"
          }), oO]
        })
      }), (0, QO.g)()) : (0, ZO.jsx)(LO.f, {
        target: WO.element,
        placement: "row" === WO.step ? "top" : "accountTab" === WO.step ? "bottom-start" : "bottom",
        boxRef: dO,
        spotlight: !FO,
        children: oO
      })
    }
  },
  38687: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO,
      f: () => KO,
      i: () => UO,
      j: () => EO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(80),
      uO = MO(1821),
      kO = MO(1940),
      aO = MO(1812),
      QO = MO(1579),
      LO = MO(1489),
      gO = MO(38696),
      zO = MO(1386);

    function EO(OO) {
      const [DO, MO] = (0, HO.useState)((() => (0, gO.l)(OO)));
      return (0, HO.useEffect)((() => (MO((0, gO.l)(OO)), (0, gO.P)((() => {
        MO((0, gO.l)(OO))
      })))), [OO]), DO
    }

    function PO(OO, DO) {
      "function" === typeof OO ? OO(DO) : OO && (OO.current = DO)
    }

    function xO(OO) {
      let {
        tutorial: DO,
        step: MO,
        enabled: TO = !0
      } = OO;
      const SO = EO(DO);
      return TO && SO === MO
    }

    function XO(OO, DO) {
      const MO = (0, gO.p)(OO),
        TO = MO.indexOf(DO);
      return !MO.slice(TO + 1).some((DO => (0, gO.w)(OO, DO)))
    }

    function pO(OO, DO, MO, TO) {
      let {
        tutorial: SO,
        step: HO,
        waitForClick: IO = !1,
        onPrevious: uO
      } = OO;
      const kO = DO && (0, gO.u)(SO, HO),
        aO = DO && !XO(SO, HO),
        LO = IO ? TO : MO;
      let zO = null;
      kO ? zO = () => {
        null === uO || void 0 === uO || uO(), (0, gO.t)(SO, HO)
      } : aO && (zO = () => {
        (0, gO.h)(SO)
      }), (0, QO.r)("popup", null !== LO && void 0 !== LO ? LO : MO, zO, DO && null !== LO, null, kO ? void 0 : "controller:menusSkipTutorial")
    }

    function wO(OO) {
      let {
        tutorial: DO,
        step: MO,
        text: TO,
        waitForClick: SO = !1,
        onPrevious: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)(), uO = XO(DO, MO);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialStepText",
          children: TO
        }), (0, zO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, gO.u)(DO, MO) && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === HO || void 0 === HO || HO(), (0, gO.t)(DO, MO)
            },
            children: IO("tutorial:back")
          }), !SO && (0, zO.jsx)(kO.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.e)(MO)
            },
            padDefaultFocus: !0,
            children: IO(uO ? "tutorial:done" : "tutorial:next")
          }), !uO && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.h)(DO)
            },
            children: IO("tutorial:skip")
          })]
        })]
      })
    }
    const CO = 6;

    function ZO(OO) {
      let {
        rect: DO,
        margin: MO
      } = OO;
      const TO = Math.max(0, DO.top - MO),
        SO = DO.bottom + MO,
        HO = Math.max(0, DO.left - MO),
        IO = DO.right + MO;
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: SO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: 0,
            width: HO,
            height: SO - TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: IO,
            right: 0,
            height: SO - TO
          }
        })]
      })
    }

    function KO(OO) {
      let {
        target: DO,
        placement: MO,
        boxRef: TO,
        className: kO,
        spotlight: QO = !0,
        spotlightMargin: LO = CO,
        children: gO
      } = OO;
      const {
        getArrowProps: EO,
        getTooltipProps: PO,
        setTooltipRef: xO,
        setTriggerRef: XO,
        update: pO
      } = (0, uO.d)({
        placement: MO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, LO]
      });
      (0, HO.useLayoutEffect)((() => {
        XO(DO)
      }), [DO, XO]);
      const wO = function(OO, DO) {
        const [MO, TO] = (0, HO.useState)(null);
        return (0, HO.useEffect)((() => {
          if (!DO || !OO) return void TO(null);
          let MO = 0,
            SO = null;
          const HO = () => {
            const DO = OO.getBoundingClientRect();
            SO && DO.left === SO.left && DO.top === SO.top && DO.width === SO.width && DO.height === SO.height || (SO = DO, TO(DO)), MO = requestAnimationFrame(HO)
          };
          return HO(), () => {
            cancelAnimationFrame(MO)
          }
        }), [OO, DO]), MO
      }(DO, QO);
      (0, HO.useEffect)((() => {
        null === pO || void 0 === pO || pO()
      }), [wO, pO]), (0, HO.useEffect)((() => {
        if (QO || !DO || !pO) return;
        const OO = new ResizeObserver((() => {
          pO()
        }));
        return OO.observe(DO), DO.parentElement && OO.observe(DO.parentElement), () => {
          OO.disconnect()
        }
      }), [DO, QO, pO]), (0, HO.useEffect)((() => {
        QO && (null === DO || void 0 === DO || DO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [DO, QO]);
      const KO = (0, HO.useCallback)((OO => {
        xO(OO), TO && (TO.current = OO)
      }), [xO, TO]);
      return (0, IO.createPortal)((0, zO.jsxs)(zO.Fragment, {
        children: [wO && (0, zO.jsx)(ZO, {
          rect: wO,
          margin: LO
        }), (0, zO.jsxs)("div", {
          ref: KO,
          ...PO({
            className: SO()("tooltip-container SmallTextLight TutorialStep", kO)
          }),
          children: [gO, (0, zO.jsx)("div", {
            ...EO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, aO.g)())
    }
    const UO = (0, HO.forwardRef)((function(OO, DO) {
      let {
        placement: MO = "right",
        children: TO,
        ...SO
      } = OO;
      const IO = xO(SO),
        uO = (0, HO.useRef)(null),
        kO = (0, HO.useRef)(null);
      pO(SO, IO, uO, kO);
      const [aO, QO] = (0, HO.useState)(null), LO = TO.ref, gO = (0, HO.useCallback)((OO => {
        kO.current = OO, QO(OO), PO(DO, OO), PO(LO, OO)
      }), [DO, LO]);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, HO.cloneElement)(TO, {
          ref: gO
        }), IO && (0, zO.jsx)(KO, {
          target: aO,
          placement: MO,
          boxRef: uO,
          children: (0, zO.jsx)(wO, {
            ...SO
          })
        })]
      })
    }));

    function sO(OO) {
      const DO = xO(OO),
        MO = (0, HO.useRef)(null);
      return pO(OO, DO, MO, null), DO ? (0, IO.createPortal)((0, zO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, zO.jsx)("div", {
          ref: MO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, zO.jsx)(wO, {
            ...OO
          })
        })
      }), (0, aO.g)()) : null
    }
  },
  12551: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => zO,
      g: () => gO,
      h: () => SO.k,
      k: () => SO.n,
      o: () => SO.q,
      r: () => SO.r
    });
    var TO = MO(3137),
      SO = MO(1579);
    const HO = OO => {
        const DO = [];
        let MO = OO;
        for (; MO && MO !== document.body;) {
          const OO = getComputedStyle(MO).zIndex;
          "auto" !== OO && DO.push(Number(OO) || 0), MO = MO.parentElement
        }
        return DO.reverse()
      },
      IO = (OO, DO) => {
        const MO = ((OO, DO) => {
          const MO = Math.max(OO.length, DO.length);
          for (let HO = 0; HO < MO; HO++) {
            var TO, SO;
            const MO = (null !== (TO = OO[HO]) && void 0 !== TO ? TO : 0) - (null !== (SO = DO[HO]) && void 0 !== SO ? SO : 0);
            if (0 !== MO) return MO
          }
          return 0
        })(HO(OO), HO(DO));
        if (0 !== MO) return MO > 0;
        if (OO.contains(DO)) return !1;
        if (DO.contains(OO)) return !0;
        const TO = OO.compareDocumentPosition(DO);
        return !!(TO & Node.DOCUMENT_POSITION_PRECEDING) || !(TO & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      uO = (OO, DO) => {
        var MO;
        return null !== (MO = IO(OO.root, DO.root)) && void 0 !== MO ? MO : OO.order > DO.order
      },
      kO = (OO, DO) => DO.some((DO => !DO.contains(OO) && !OO.contains(DO) && !0 === IO(DO, OO)));
    let aO = null,
      QO = null,
      LO = -1;
    const gO = () => {
        var OO;
        const DO = null === (OO = document.timeline) || void 0 === OO ? void 0 : OO.currentTime,
          MO = "number" === typeof DO ? DO : null;
        if (null !== MO && MO === QO && LO === (0, SO.d)()) return aO;
        let HO = null;
        const IO = [],
          gO = [...document.querySelectorAll("[data-pad-covers]")].filter(TO.r);
        for (const aO of (0, SO.h)()) {
          const OO = aO.getRoot(),
            DO = !!OO && (0, TO.r)(OO) && !kO(OO, gO);
          if (aO.shown && !DO && IO.push(aO), aO.shown = DO, !OO || !DO) continue;
          const MO = {
            layer: aO,
            root: OO,
            order: aO.order
          };
          HO && !uO(MO, HO) || (HO = MO)
        }
        aO = HO, QO = MO, LO = (0, SO.d)();
        for (const TO of IO)(0, SO.j)(TO);
        return aO
      },
      zO = () => {
        const OO = gO();
        return !(null === OO || void 0 === OO || !OO.layer.close) && (OO.layer.close(), QO = null, !0)
      }
  },
  38696: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => lO,
      H: () => dO,
      L: () => fO,
      P: () => qO,
      c: () => kO,
      e: () => eO,
      g: () => uO,
      h: () => WO,
      l: () => RO,
      p: () => KO,
      t: () => YO,
      u: () => iO,
      w: () => AO,
      z: () => NO
    });
    var TO = MO(27);
    const SO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      HO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      IO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      uO = HO.filter((OO => "docsButton" !== OO)),
      kO = IO.filter((OO => "aiHelperButton" !== OO)),
      aO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      LO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let gO = null,
      zO = null;
    const EO = new Set,
      PO = new Set;
    let xO = null;
    const XO = new Set,
      pO = new Set;

    function wO() {
      pO.forEach((OO => {
        OO()
      }))
    }

    function CO() {
      if (!gO) {
        const OO = TO.g.getItem(aO);
        gO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return gO
    }

    function ZO(OO) {
      const DO = CO();
      DO[OO] || (gO = {
        ...DO,
        [OO]: !0
      }, TO.g.setItem(aO, gO))
    }

    function KO(OO) {
      return "docsOverview" === OO ? HO : "aiHelperOverview" === OO ? IO : zO ? SO[zO] : []
    }

    function UO(OO) {
      return ("worldCodeButton" !== OO || !CO().worldCodeIntroShown) && !XO.has(OO)
    }

    function sO(OO) {
      var DO;
      return (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO ? xO.stepsDone : EO
    }

    function AO(OO, DO) {
      if (! function(OO) {
          return xO ? xO.name === OO : "welcome" === OO
        }(OO) || !UO(DO) || sO(OO).has(DO)) return !1;
      if (xO) return !0;
      const MO = QO[DO];
      return MO ? !CO()[MO] || PO.has(DO) : !CO()[LO[OO]]
    }

    function RO(OO) {
      var DO;
      return null !== (DO = KO(OO).find((DO => AO(OO, DO)))) && void 0 !== DO ? DO : null
    }

    function jO(OO) {
      var DO;
      ZO(LO[OO]), (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO && (xO = null)
    }

    function eO(OO) {
      const DO = (xO ? [xO.name] : ["welcome", "docsOverview"]).find((DO => RO(DO) === OO));
      if (!DO) return;
      sO(DO).add(OO);
      const MO = QO[OO];
      MO && (ZO(MO), xO || PO.add(OO)), null === RO(DO) && jO(DO), wO()
    }

    function yO(OO, DO) {
      const MO = KO(OO),
        TO = sO(OO);
      for (let SO = MO.indexOf(DO) - 1; SO >= 0; SO--)
        if (TO.has(MO[SO]) && UO(MO[SO])) return MO[SO];
      return null
    }

    function iO(OO, DO) {
      return null !== yO(OO, DO)
    }

    function YO(OO, DO) {
      const MO = yO(OO, DO);
      MO && (sO(OO).delete(MO), wO())
    }

    function WO(OO) {
      jO(OO), "welcome" === OO && KO("welcome").forEach((OO => {
        const DO = QO[OO];
        DO && ZO(DO)
      })), wO()
    }

    function fO(OO) {
      xO = {
        name: OO,
        stepsDone: new Set
      }, wO()
    }

    function NO() {
      (xO || 0 !== EO.size || 0 !== PO.size) && (xO = null, EO.clear(), PO.clear(), wO())
    }

    function lO(OO, DO) {
      const MO = DO ? OO : zO === OO ? null : zO;
      MO !== zO && (zO = MO, wO())
    }

    function dO(OO, DO) {
      XO.has(OO) === DO && (DO ? XO.delete(OO) : XO.add(OO), wO())
    }

    function qO(OO) {
      return pO.add(OO), () => {
        pO.delete(OO)
      }
    }
  },
  9822: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);