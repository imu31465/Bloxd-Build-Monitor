export const id = 163;
export const ids = [163];
export const modules = {
  37667: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      MetaInventoryTutorial: () => mO
    });
    EO(9043);
    var kO = EO(58),
      LO = EO(74),
      zO = EO(1836),
      nO = EO(21),
      dO = EO(11594),
      BO = EO(1358),
      HO = EO(1768),
      QO = EO(1643),
      hO = EO(37671),
      VO = EO(1284),
      tO = EO(6180),
      gO = EO(9060),
      wO = EO(7055),
      bO = EO(4976),
      DO = EO(1238),
      UO = EO(1265);
    const RO = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      KO = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      cO = ".PauseMenuHub .PauseMenuSettings",
      FO = DO.b ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
      fO = ".AccountSettingsViewProfile",
      GO = '[data-menu-tab="account"]',
      ZO = ".MenuBarTabsDropdown",
      vO = "[data-meta-inventory-row]";
    let JO = !1;

    function pO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const EO of document.querySelectorAll(OO)) {
        const OO = EO.getBoundingClientRect(),
          kO = OO.width > 0 && OO.height > 0 && (yO || OO.bottom > 0 && OO.right > 0 && OO.top < window.innerHeight && OO.left < window.innerWidth),
          LO = "function" !== typeof EO.checkVisibility || EO.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (kO && LO) return EO
      }
      return null
    }

    function mO() {
      var OO;
      const {
        t: yO
      } = (0, BO.B)(), {
        userContext: EO
      } = (0, VO.d)(), mO = (0, bO.E)(EO), {
        pathname: jO
      } = (0, zO.s)(), {
        gameState: sO
      } = (0, nO.r)(["gameState"]), oO = (0, gO.e)(), [iO, lO] = (0, kO.useState)(null), [TO, uO] = (0, kO.useState)(!1), qO = (0, kO.useRef)(null), [xO, NO] = (0, kO.useState)(JO), IO = null !== (OO = null === mO || void 0 === mO ? void 0 : mO.items[mO.items.length - 1]) && void 0 !== OO ? OO : null, YO = !xO && null !== mO && !mO.tutorialSeen && null !== IO && "landingPage" === sO && jO !== wO.b && "other" !== oO;
      (0, kO.useEffect)((() => {
        if (lO(null), uO(!1), !YO) return;
        let OO = 0;
        const yO = () => {
          const yO = function(OO) {
            if ("blockPass" === OO) {
              const OO = pO(FO, !0);
              return OO && {
                element: OO,
                step: "blockPassExit"
              }
            }
            if ("hub" === OO) {
              const OO = pO(cO, !0);
              return OO && {
                element: OO,
                step: "hubSettings"
              }
            }
            if ("settings" === OO) {
              var yO;
              const OO = pO(fO, !0);
              if (OO) return {
                element: OO,
                step: "viewProfile"
              };
              const EO = null !== (yO = pO(GO, !0)) && void 0 !== yO ? yO : pO(ZO, !0);
              return EO && {
                element: EO,
                step: "accountTab"
              }
            }
            const EO = pO(vO, !0);
            if (EO) return {
              element: EO,
              step: "row"
            };
            const kO = pO(KO);
            return kO && {
              element: kO,
              step: "opener"
            }
          }(oO);
          lO((OO => null !== OO && null !== yO && OO.element === yO.element && OO.step === yO.step ? OO : yO)), OO++, null === yO && OO >= 6 && uO(!0)
        };
        yO();
        const EO = setInterval(yO, 500);
        return () => {
          clearInterval(EO)
        }
      }), [YO, oO, jO]);
      const XO = YO && null !== IO && (null !== iO || null === iO && TO && null === oO),
        aO = null === iO || "row" === iO.step,
        CO = aO ? () => {
          (0, bO.l)(EO, !0)
        } : () => {
          JO = !0, NO(!0)
        },
        PO = null !== iO && "blockPassExit" === iO.step;
      (0, dO.n)("popup", qO, CO, XO && !PO);
      const rO = !DO.b && PO ? iO.element : null;
      if ((0, kO.useEffect)((() => {
          null === rO || void 0 === rO || rO.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [rO]), !XO) return null;
      let WO;
      WO = null === iO ? `${yO(RO[IO.kind])} ${yO("metaInventory:tutorialWhere")}` : "opener" === iO.step ? `${yO(RO[IO.kind])} ${yO("metaInventory:tutorialOpener")}` : "blockPassExit" === iO.step ? `${yO(RO.xpBoost)} ${yO("metaInventory:tutorialOpener")}` : "hubSettings" === iO.step ? yO("metaInventory:tutorialOpener") : "accountTab" === iO.step ? yO("metaInventory:tutorialAccount") : "viewProfile" === iO.step ? yO("metaInventory:tutorialViewProfile") : yO("metaInventory:tutorialRow");
      const AO = (0, UO.jsxs)(UO.Fragment, {
        children: [(0, UO.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== iO && (0, UO.jsx)(tO.d, {}), (0, UO.jsx)("span", {
            children: WO
          })]
        }), (0, UO.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, UO.jsx)(HO.g, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: CO,
            children: yO(aO ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === iO ? (0, LO.createPortal)((0, UO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, UO.jsxs)("div", {
          ref: qO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, UO.jsx)(tO.d, {
            className: "MetaInventoryTutorialIcon"
          }), AO]
        })
      }), (0, QO.o)()) : (0, UO.jsx)(hO.e, {
        target: iO.element,
        placement: "row" === iO.step ? "top" : "accountTab" === iO.step ? "bottom-start" : "bottom",
        boxRef: qO,
        spotlight: !PO,
        children: AO
      })
    }
  },
  9060: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO,
      e: () => HO
    });
    var kO = EO(58),
      LO = EO(399),
      zO = EO(1235),
      nO = EO(1245),
      dO = EO(1631),
      BO = EO(4976);

    function HO() {
      const OO = (0, zO.h)();
      if (function() {
          const [OO, yO] = (0, kO.useState)((() => dO.NotificationProvider.hasPopup()));
          return (0, kO.useEffect)((() => {
            const OO = () => {
              yO(dO.NotificationProvider.hasPopup())
            };
            return OO(), dO.NotificationProvider.subscribePopupChanges(OO)
          }), []), OO
        }()) return "other";
      if (0 === OO.length) return null;
      if ((0, nO.m)(OO)) return "hub";
      const yO = (0, nO.u)(OO);
      return yO === LO.m.SETTINGS ? "settings" : yO === LO.m.SEASON_PASS && (0, BO.G)() ? "blockPass" : "other"
    }

    function QO() {
      zO.c.close({
        gameState: "landingPage"
      })
    }
  },
  37671: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => GO,
      e: () => FO,
      g: () => fO,
      j: () => gO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(74),
      dO = EO(1646),
      BO = EO(1768),
      HO = EO(1643),
      QO = EO(1443),
      hO = EO(1358),
      VO = EO(37674),
      tO = EO(1265);

    function gO(OO) {
      const [yO, EO] = (0, zO.useState)((() => (0, VO.t)(OO)));
      return (0, zO.useEffect)((() => (EO((0, VO.t)(OO)), (0, VO.S)((() => {
        EO((0, VO.t)(OO))
      })))), [OO]), yO
    }

    function wO(OO, yO) {
      "function" === typeof OO ? OO(yO) : OO && (OO.current = yO)
    }

    function bO(OO) {
      let {
        tutorial: yO,
        step: EO,
        enabled: kO = !0
      } = OO;
      const LO = gO(yO);
      return kO && LO === EO
    }

    function DO(OO, yO) {
      const EO = (0, VO.u)(OO),
        kO = EO.indexOf(yO);
      return !EO.slice(kO + 1).some((yO => (0, VO.D)(OO, yO)))
    }

    function UO(OO, yO, EO, kO) {
      let {
        tutorial: LO,
        step: zO,
        waitForClick: nO = !1,
        onPrevious: dO
      } = OO;
      const BO = yO && (0, VO.A)(LO, zO),
        HO = yO && !DO(LO, zO),
        hO = nO ? kO : EO;
      let tO = null;
      BO ? tO = () => {
        null === dO || void 0 === dO || dO(), (0, VO.x)(LO, zO)
      } : HO && (tO = () => {
        (0, VO.p)(LO)
      }), (0, QO.s)("popup", null !== hO && void 0 !== hO ? hO : EO, tO, yO && null !== hO, null, BO ? void 0 : "controller:menusSkipTutorial")
    }

    function RO(OO) {
      let {
        tutorial: yO,
        step: EO,
        text: kO,
        waitForClick: LO = !1,
        onPrevious: zO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), dO = DO(yO, EO);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialStepText",
          children: kO
        }), (0, tO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, VO.A)(yO, EO) && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zO || void 0 === zO || zO(), (0, VO.x)(yO, EO)
            },
            children: nO("tutorial:back")
          }), !LO && (0, tO.jsx)(BO.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.i)(EO)
            },
            padDefaultFocus: !0,
            children: nO(dO ? "tutorial:done" : "tutorial:next")
          }), !dO && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.p)(yO)
            },
            children: nO("tutorial:skip")
          })]
        })]
      })
    }
    const KO = 6;

    function cO(OO) {
      let {
        rect: yO,
        margin: EO
      } = OO;
      const kO = Math.max(0, yO.top - EO),
        LO = yO.bottom + EO,
        zO = Math.max(0, yO.left - EO),
        nO = yO.right + EO;
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: LO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: 0,
            width: zO,
            height: LO - kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: nO,
            right: 0,
            height: LO - kO
          }
        })]
      })
    }

    function FO(OO) {
      let {
        target: yO,
        placement: EO,
        boxRef: kO,
        className: BO,
        spotlight: QO = !0,
        spotlightMargin: hO = KO,
        children: VO
      } = OO;
      const {
        getArrowProps: gO,
        getTooltipProps: wO,
        setTooltipRef: bO,
        setTriggerRef: DO,
        update: UO
      } = (0, dO.e)({
        placement: EO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hO]
      });
      (0, zO.useLayoutEffect)((() => {
        DO(yO)
      }), [yO, DO]);
      const RO = function(OO, yO) {
        const [EO, kO] = (0, zO.useState)(null);
        return (0, zO.useEffect)((() => {
          if (!yO || !OO) return void kO(null);
          let EO = 0,
            LO = null;
          const zO = () => {
            const yO = OO.getBoundingClientRect();
            LO && yO.left === LO.left && yO.top === LO.top && yO.width === LO.width && yO.height === LO.height || (LO = yO, kO(yO)), EO = requestAnimationFrame(zO)
          };
          return zO(), () => {
            cancelAnimationFrame(EO)
          }
        }), [OO, yO]), EO
      }(yO, QO);
      (0, zO.useEffect)((() => {
        null === UO || void 0 === UO || UO()
      }), [RO, UO]), (0, zO.useEffect)((() => {
        if (QO || !yO || !UO) return;
        const OO = new ResizeObserver((() => {
          UO()
        }));
        return OO.observe(yO), yO.parentElement && OO.observe(yO.parentElement), () => {
          OO.disconnect()
        }
      }), [yO, QO, UO]), (0, zO.useEffect)((() => {
        QO && (null === yO || void 0 === yO || yO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [yO, QO]);
      const FO = (0, zO.useCallback)((OO => {
        bO(OO), kO && (kO.current = OO)
      }), [bO, kO]);
      return (0, nO.createPortal)((0, tO.jsxs)(tO.Fragment, {
        children: [RO && (0, tO.jsx)(cO, {
          rect: RO,
          margin: hO
        }), (0, tO.jsxs)("div", {
          ref: FO,
          ...wO({
            className: LO()("tooltip-container SmallTextLight TutorialStep", BO)
          }),
          children: [VO, (0, tO.jsx)("div", {
            ...gO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HO.o)())
    }
    const fO = (0, zO.forwardRef)((function(OO, yO) {
      let {
        placement: EO = "right",
        children: kO,
        ...LO
      } = OO;
      const nO = bO(LO),
        dO = (0, zO.useRef)(null),
        BO = (0, zO.useRef)(null);
      UO(LO, nO, dO, BO);
      const [HO, QO] = (0, zO.useState)(null), hO = kO.ref, VO = (0, zO.useCallback)((OO => {
        BO.current = OO, QO(OO), wO(yO, OO), wO(hO, OO)
      }), [yO, hO]);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, zO.cloneElement)(kO, {
          ref: VO
        }), nO && (0, tO.jsx)(FO, {
          target: HO,
          placement: EO,
          boxRef: dO,
          children: (0, tO.jsx)(RO, {
            ...LO
          })
        })]
      })
    }));

    function GO(OO) {
      const yO = bO(OO),
        EO = (0, zO.useRef)(null);
      return UO(OO, yO, EO, null), yO ? (0, nO.createPortal)((0, tO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, tO.jsx)("div", {
          ref: EO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, tO.jsx)(RO, {
            ...OO
          })
        })
      }), (0, HO.o)()) : null
    }
  },
  11594: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => tO,
      g: () => VO,
      h: () => LO.j,
      j: () => LO.m,
      m: () => LO.o,
      n: () => LO.s
    });
    var kO = EO(2937),
      LO = EO(1443);
    const zO = OO => {
        const yO = [];
        let EO = OO;
        for (; EO && EO !== document.body;) {
          const OO = getComputedStyle(EO).zIndex;
          "auto" !== OO && yO.push(Number(OO) || 0), EO = EO.parentElement
        }
        return yO.reverse()
      },
      nO = (OO, yO) => {
        const EO = ((OO, yO) => {
          const EO = Math.max(OO.length, yO.length);
          for (let zO = 0; zO < EO; zO++) {
            var kO, LO;
            const EO = (null !== (kO = OO[zO]) && void 0 !== kO ? kO : 0) - (null !== (LO = yO[zO]) && void 0 !== LO ? LO : 0);
            if (0 !== EO) return EO
          }
          return 0
        })(zO(OO), zO(yO));
        if (0 !== EO) return EO > 0;
        if (OO.contains(yO)) return !1;
        if (yO.contains(OO)) return !0;
        const kO = OO.compareDocumentPosition(yO);
        return !!(kO & Node.DOCUMENT_POSITION_PRECEDING) || !(kO & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      dO = (OO, yO) => {
        var EO;
        return null !== (EO = nO(OO.root, yO.root)) && void 0 !== EO ? EO : OO.order > yO.order
      },
      BO = (OO, yO) => yO.some((yO => !yO.contains(OO) && !OO.contains(yO) && !0 === nO(yO, OO)));
    let HO = null,
      QO = null,
      hO = -1;
    const VO = () => {
        var OO;
        const yO = null === (OO = document.timeline) || void 0 === OO ? void 0 : OO.currentTime,
          EO = "number" === typeof yO ? yO : null;
        if (null !== EO && EO === QO && hO === (0, LO.b)()) return HO;
        let zO = null;
        const nO = [],
          VO = [...document.querySelectorAll("[data-pad-covers]")].filter(kO.t);
        for (const HO of (0, LO.f)()) {
          const OO = HO.getRoot(),
            yO = !!OO && (0, kO.t)(OO) && !BO(OO, VO);
          if (HO.shown && !yO && nO.push(HO), HO.shown = yO, !OO || !yO) continue;
          const EO = {
            layer: HO,
            root: OO,
            order: HO.order
          };
          zO && !dO(EO, zO) || (zO = EO)
        }
        HO = zO, QO = EO, hO = (0, LO.b)();
        for (const kO of nO)(0, LO.i)(kO);
        return HO
      },
      tO = () => {
        const OO = VO();
        return !(null === OO || void 0 === OO || !OO.layer.close) && (OO.layer.close(), QO = null, !0)
      }
  },
  37674: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => jO,
      D: () => ZO,
      H: () => lO,
      K: () => TO,
      N: () => uO,
      P: () => iO,
      S: () => qO,
      e: () => BO,
      i: () => pO,
      l: () => dO,
      p: () => oO,
      t: () => vO,
      u: () => FO,
      x: () => sO
    });
    var kO = EO(32);
    const LO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dO = zO.filter((OO => "docsButton" !== OO)),
      BO = nO.filter((OO => "aiHelperButton" !== OO)),
      HO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let VO = null,
      tO = null;
    const gO = new Set,
      wO = new Set;
    let bO = null;
    const DO = new Set,
      UO = new Set;

    function RO() {
      UO.forEach((OO => {
        OO()
      }))
    }

    function KO() {
      if (!VO) {
        const OO = kO.i.getItem(HO);
        VO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return VO
    }

    function cO(OO) {
      const yO = KO();
      yO[OO] || (VO = {
        ...yO,
        [OO]: !0
      }, kO.i.setItem(HO, VO))
    }

    function FO(OO) {
      return "docsOverview" === OO ? zO : "aiHelperOverview" === OO ? nO : tO ? LO[tO] : []
    }

    function fO(OO) {
      return ("worldCodeButton" !== OO || !KO().worldCodeIntroShown) && !DO.has(OO)
    }

    function GO(OO) {
      var yO;
      return (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO ? bO.stepsDone : gO
    }

    function ZO(OO, yO) {
      if (! function(OO) {
          return bO ? bO.name === OO : "welcome" === OO
        }(OO) || !fO(yO) || GO(OO).has(yO)) return !1;
      if (bO) return !0;
      const EO = QO[yO];
      return EO ? !KO()[EO] || wO.has(yO) : !KO()[hO[OO]]
    }

    function vO(OO) {
      var yO;
      return null !== (yO = FO(OO).find((yO => ZO(OO, yO)))) && void 0 !== yO ? yO : null
    }

    function JO(OO) {
      var yO;
      cO(hO[OO]), (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO && (bO = null)
    }

    function pO(OO) {
      const yO = (bO ? [bO.name] : ["welcome", "docsOverview"]).find((yO => vO(yO) === OO));
      if (!yO) return;
      GO(yO).add(OO);
      const EO = QO[OO];
      EO && (cO(EO), bO || wO.add(OO)), null === vO(yO) && JO(yO), RO()
    }

    function mO(OO, yO) {
      const EO = FO(OO),
        kO = GO(OO);
      for (let LO = EO.indexOf(yO) - 1; LO >= 0; LO--)
        if (kO.has(EO[LO]) && fO(EO[LO])) return EO[LO];
      return null
    }

    function jO(OO, yO) {
      return null !== mO(OO, yO)
    }

    function sO(OO, yO) {
      const EO = mO(OO, yO);
      EO && (GO(OO).delete(EO), RO())
    }

    function oO(OO) {
      JO(OO), "welcome" === OO && FO("welcome").forEach((OO => {
        const yO = QO[OO];
        yO && cO(yO)
      })), RO()
    }

    function iO(OO) {
      bO = {
        name: OO,
        stepsDone: new Set
      }, RO()
    }

    function lO() {
      (bO || 0 !== gO.size || 0 !== wO.size) && (bO = null, gO.clear(), wO.clear(), RO())
    }

    function TO(OO, yO) {
      const EO = yO ? OO : tO === OO ? null : tO;
      EO !== tO && (tO = EO, RO())
    }

    function uO(OO, yO) {
      DO.has(OO) === yO && (yO ? DO.delete(OO) : DO.add(OO), RO())
    }

    function qO(OO) {
      return UO.add(OO), () => {
        UO.delete(OO)
      }
    }
  },
  9043: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);