export const id = 173;
export const ids = [173];
export const modules = {
  38205: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      MetaInventoryTutorial: () => bD
    });
    FD(9366);
    var kD = FD(66),
      sD = FD(84),
      UD = FD(1952),
      xD = FD(18),
      dD = FD(11939),
      uD = FD(1447),
      pD = FD(1862),
      zD = FD(1761),
      jD = FD(38212),
      tD = FD(1385),
      eD = FD(6440),
      yD = FD(9381),
      hD = FD(7320),
      rD = FD(5141),
      GD = FD(1331),
      BD = FD(1349);
    const LD = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      SD = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      fD = ".PauseMenuHub .PauseMenuSettings",
      nD = GD.b ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
      qD = ".AccountSettingsViewProfile",
      ID = '[data-menu-tab="account"]',
      cD = ".MenuBarTabsDropdown",
      CD = "[data-meta-inventory-row]";
    let ZD = !1;

    function VD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const FD of document.querySelectorAll(DD)) {
        const DD = FD.getBoundingClientRect(),
          kD = DD.width > 0 && DD.height > 0 && (JD || DD.bottom > 0 && DD.right > 0 && DD.top < window.innerHeight && DD.left < window.innerWidth),
          sD = "function" !== typeof FD.checkVisibility || FD.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (kD && sD) return FD
      }
      return null
    }

    function bD() {
      var DD;
      const {
        t: JD
      } = (0, uD.I)(), {
        userContext: FD
      } = (0, tD.b)(), bD = (0, rD.z)(FD), {
        pathname: TD
      } = (0, UD.p)(), {
        gameState: iD
      } = (0, xD.p)(["gameState"]), mD = (0, yD.f)(), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(!1), ND = (0, kD.useRef)(null), [aD, RD] = (0, kD.useState)(ZD), HD = null !== (DD = null === bD || void 0 === bD ? void 0 : bD.items[bD.items.length - 1]) && void 0 !== DD ? DD : null, oD = !aD && null !== bD && !bD.tutorialSeen && null !== HD && "landingPage" === iD && TD !== hD.d && "other" !== mD;
      (0, kD.useEffect)((() => {
        if (ED(null), MD(!1), !oD) return;
        let DD = 0;
        const JD = () => {
          const JD = function(DD) {
            if ("blockPass" === DD) {
              const DD = VD(nD, !0);
              return DD && {
                element: DD,
                step: "blockPassExit"
              }
            }
            if ("hub" === DD) {
              const DD = VD(fD, !0);
              return DD && {
                element: DD,
                step: "hubSettings"
              }
            }
            if ("settings" === DD) {
              var JD;
              const DD = VD(qD, !0);
              if (DD) return {
                element: DD,
                step: "viewProfile"
              };
              const FD = null !== (JD = VD(ID, !0)) && void 0 !== JD ? JD : VD(cD, !0);
              return FD && {
                element: FD,
                step: "accountTab"
              }
            }
            const FD = VD(CD, !0);
            if (FD) return {
              element: FD,
              step: "row"
            };
            const kD = VD(SD);
            return kD && {
              element: kD,
              step: "opener"
            }
          }(mD);
          ED((DD => null !== DD && null !== JD && DD.element === JD.element && DD.step === JD.step ? DD : JD)), DD++, null === JD && DD >= 6 && MD(!0)
        };
        JD();
        const FD = setInterval(JD, 500);
        return () => {
          clearInterval(FD)
        }
      }), [oD, mD, TD]);
      const gD = oD && null !== HD && (null !== KD || null === KD && YD && null === mD),
        vD = null === KD || "row" === KD.step,
        PD = vD ? () => {
          (0, rD.m)(FD, !0)
        } : () => {
          ZD = !0, RD(!0)
        },
        lD = null !== KD && "blockPassExit" === KD.step;
      (0, dD.r)("popup", ND, PD, gD && !lD);
      const OD = !GD.b && lD ? KD.element : null;
      if ((0, kD.useEffect)((() => {
          null === OD || void 0 === OD || OD.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [OD]), !gD) return null;
      let QD;
      QD = null === KD ? `${JD(LD[HD.kind])} ${JD("metaInventory:tutorialWhere")}` : "opener" === KD.step ? `${JD(LD[HD.kind])} ${JD("metaInventory:tutorialOpener")}` : "blockPassExit" === KD.step ? `${JD(LD.xpBoost)} ${JD("metaInventory:tutorialOpener")}` : "hubSettings" === KD.step ? JD("metaInventory:tutorialOpener") : "accountTab" === KD.step ? JD("metaInventory:tutorialAccount") : "viewProfile" === KD.step ? JD("metaInventory:tutorialViewProfile") : JD("metaInventory:tutorialRow");
      const XD = (0, BD.jsxs)(BD.Fragment, {
        children: [(0, BD.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== KD && (0, BD.jsx)(eD.b, {}), (0, BD.jsx)("span", {
            children: QD
          })]
        }), (0, BD.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, BD.jsx)(pD.l, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: PD,
            children: JD(vD ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === KD ? (0, sD.createPortal)((0, BD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, BD.jsxs)("div", {
          ref: ND,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, BD.jsx)(eD.b, {
            className: "MetaInventoryTutorialIcon"
          }), XD]
        })
      }), (0, zD.k)()) : (0, BD.jsx)(jD.d, {
        target: KD.element,
        placement: "row" === KD.step ? "top" : "accountTab" === KD.step ? "bottom-start" : "bottom",
        boxRef: ND,
        spotlight: !lD,
        children: XD
      })
    }
  },
  9381: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => pD
    });
    var kD = FD(66),
      sD = FD(414),
      UD = FD(1324),
      xD = FD(1334),
      dD = FD(1748),
      uD = FD(5141);

    function pD() {
      const DD = (0, UD.h)();
      if (function() {
          const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
          return (0, kD.useEffect)((() => {
            const DD = () => {
              JD(dD.NotificationProvider.hasPopup())
            };
            return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
          }), []), DD
        }()) return "other";
      if (0 === DD.length) return null;
      if ((0, xD.n)(DD)) return "hub";
      const JD = (0, xD.y)(DD);
      return JD === sD.n.SETTINGS ? "settings" : JD === sD.n.SEASON_PASS && (0, uD.A)() ? "blockPass" : "other"
    }

    function zD() {
      UD.d.close({
        gameState: "landingPage"
      })
    }
  },
  38212: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ID,
      d: () => nD,
      f: () => qD,
      j: () => yD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(1763),
      uD = FD(1862),
      pD = FD(1761),
      zD = FD(1536),
      jD = FD(1447),
      tD = FD(38221),
      eD = FD(1349);

    function yD(DD) {
      const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
      return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
        FD((0, tD.o)(DD))
      })))), [DD]), JD
    }

    function hD(DD, JD) {
      "function" === typeof DD ? DD(JD) : DD && (DD.current = JD)
    }

    function rD(DD) {
      let {
        tutorial: JD,
        step: FD,
        enabled: kD = !0
      } = DD;
      const sD = yD(JD);
      return kD && sD === FD
    }

    function GD(DD, JD) {
      const FD = (0, tD.r)(DD),
        kD = FD.indexOf(JD);
      return !FD.slice(kD + 1).some((JD => (0, tD.A)(DD, JD)))
    }

    function BD(DD, JD, FD, kD) {
      let {
        tutorial: sD,
        step: UD,
        waitForClick: xD = !1,
        onPrevious: dD
      } = DD;
      const uD = JD && (0, tD.w)(sD, UD),
        pD = JD && !GD(sD, UD),
        jD = xD ? kD : FD;
      let eD = null;
      uD ? eD = () => {
        null === dD || void 0 === dD || dD(), (0, tD.u)(sD, UD)
      } : pD && (eD = () => {
        (0, tD.l)(sD)
      }), (0, zD.o)("popup", null !== jD && void 0 !== jD ? jD : FD, eD, JD && null !== jD, null, uD ? void 0 : "controller:menusSkipTutorial")
    }

    function LD(DD) {
      let {
        tutorial: JD,
        step: FD,
        text: kD,
        waitForClick: sD = !1,
        onPrevious: UD
      } = DD;
      const {
        t: xD
      } = (0, jD.I)(), dD = GD(JD, FD);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialStepText",
          children: kD
        }), (0, eD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, tD.w)(JD, FD) && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UD || void 0 === UD || UD(), (0, tD.u)(JD, FD)
            },
            children: xD("tutorial:back")
          }), !sD && (0, eD.jsx)(uD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.e)(FD)
            },
            padDefaultFocus: !0,
            children: xD(dD ? "tutorial:done" : "tutorial:next")
          }), !dD && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.l)(JD)
            },
            children: xD("tutorial:skip")
          })]
        })]
      })
    }
    const SD = 6;

    function fD(DD) {
      let {
        rect: JD,
        margin: FD
      } = DD;
      const kD = Math.max(0, JD.top - FD),
        sD = JD.bottom + FD,
        UD = Math.max(0, JD.left - FD),
        xD = JD.right + FD;
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: 0,
            width: UD,
            height: sD - kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: xD,
            right: 0,
            height: sD - kD
          }
        })]
      })
    }

    function nD(DD) {
      let {
        target: JD,
        placement: FD,
        boxRef: kD,
        className: uD,
        spotlight: zD = !0,
        spotlightMargin: jD = SD,
        children: tD
      } = DD;
      const {
        getArrowProps: yD,
        getTooltipProps: hD,
        setTooltipRef: rD,
        setTriggerRef: GD,
        update: BD
      } = (0, dD.d)({
        placement: FD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jD]
      });
      (0, UD.useLayoutEffect)((() => {
        GD(JD)
      }), [JD, GD]);
      const LD = function(DD, JD) {
        const [FD, kD] = (0, UD.useState)(null);
        return (0, UD.useEffect)((() => {
          if (!JD || !DD) return void kD(null);
          let FD = 0,
            sD = null;
          const UD = () => {
            const JD = DD.getBoundingClientRect();
            sD && JD.left === sD.left && JD.top === sD.top && JD.width === sD.width && JD.height === sD.height || (sD = JD, kD(JD)), FD = requestAnimationFrame(UD)
          };
          return UD(), () => {
            cancelAnimationFrame(FD)
          }
        }), [DD, JD]), FD
      }(JD, zD);
      (0, UD.useEffect)((() => {
        null === BD || void 0 === BD || BD()
      }), [LD, BD]), (0, UD.useEffect)((() => {
        if (zD || !JD || !BD) return;
        const DD = new ResizeObserver((() => {
          BD()
        }));
        return DD.observe(JD), JD.parentElement && DD.observe(JD.parentElement), () => {
          DD.disconnect()
        }
      }), [JD, zD, BD]), (0, UD.useEffect)((() => {
        zD && (null === JD || void 0 === JD || JD.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JD, zD]);
      const nD = (0, UD.useCallback)((DD => {
        rD(DD), kD && (kD.current = DD)
      }), [rD, kD]);
      return (0, xD.createPortal)((0, eD.jsxs)(eD.Fragment, {
        children: [LD && (0, eD.jsx)(fD, {
          rect: LD,
          margin: jD
        }), (0, eD.jsxs)("div", {
          ref: nD,
          ...hD({
            className: sD()("tooltip-container SmallTextLight TutorialStep", uD)
          }),
          children: [tD, (0, eD.jsx)("div", {
            ...yD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, pD.k)())
    }
    const qD = (0, UD.forwardRef)((function(DD, JD) {
      let {
        placement: FD = "right",
        children: kD,
        ...sD
      } = DD;
      const xD = rD(sD),
        dD = (0, UD.useRef)(null),
        uD = (0, UD.useRef)(null);
      BD(sD, xD, dD, uD);
      const [pD, zD] = (0, UD.useState)(null), jD = kD.ref, tD = (0, UD.useCallback)((DD => {
        uD.current = DD, zD(DD), hD(JD, DD), hD(jD, DD)
      }), [JD, jD]);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, UD.cloneElement)(kD, {
          ref: tD
        }), xD && (0, eD.jsx)(nD, {
          target: pD,
          placement: FD,
          boxRef: dD,
          children: (0, eD.jsx)(LD, {
            ...sD
          })
        })]
      })
    }));

    function ID(DD) {
      const JD = rD(DD),
        FD = (0, UD.useRef)(null);
      return BD(DD, JD, FD, null), JD ? (0, xD.createPortal)((0, eD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eD.jsx)("div", {
          ref: FD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eD.jsx)(LD, {
            ...DD
          })
        })
      }), (0, pD.k)()) : null
    }
  },
  11939: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => eD,
      h: () => tD,
      i: () => sD.h,
      k: () => sD.j,
      o: () => sD.k,
      r: () => sD.o
    });
    var kD = FD(3185),
      sD = FD(1536);
    const UD = DD => {
        const JD = [];
        let FD = DD;
        for (; FD && FD !== document.body;) {
          const DD = getComputedStyle(FD).zIndex;
          "auto" !== DD && JD.push(Number(DD) || 0), FD = FD.parentElement
        }
        return JD.reverse()
      },
      xD = (DD, JD) => {
        const FD = ((DD, JD) => {
          const FD = Math.max(DD.length, JD.length);
          for (let UD = 0; UD < FD; UD++) {
            var kD, sD;
            const FD = (null !== (kD = DD[UD]) && void 0 !== kD ? kD : 0) - (null !== (sD = JD[UD]) && void 0 !== sD ? sD : 0);
            if (0 !== FD) return FD
          }
          return 0
        })(UD(DD), UD(JD));
        if (0 !== FD) return FD > 0;
        if (DD.contains(JD)) return !1;
        if (JD.contains(DD)) return !0;
        const kD = DD.compareDocumentPosition(JD);
        return !!(kD & Node.DOCUMENT_POSITION_PRECEDING) || !(kD & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      dD = (DD, JD) => {
        var FD;
        return null !== (FD = xD(DD.root, JD.root)) && void 0 !== FD ? FD : DD.order > JD.order
      },
      uD = (DD, JD) => JD.some((JD => !JD.contains(DD) && !DD.contains(JD) && !0 === xD(JD, DD)));
    let pD = null,
      zD = null,
      jD = -1;
    const tD = () => {
        var DD;
        const JD = null === (DD = document.timeline) || void 0 === DD ? void 0 : DD.currentTime,
          FD = "number" === typeof JD ? JD : null;
        if (null !== FD && FD === zD && jD === (0, sD.d)()) return pD;
        let UD = null;
        const xD = [],
          tD = [...document.querySelectorAll("[data-pad-covers]")].filter(kD.q);
        for (const pD of (0, sD.e)()) {
          const DD = pD.getRoot(),
            JD = !!DD && (0, kD.q)(DD) && !uD(DD, tD);
          if (pD.shown && !JD && xD.push(pD), pD.shown = JD, !DD || !JD) continue;
          const FD = {
            layer: pD,
            root: DD,
            order: pD.order
          };
          UD && !dD(FD, UD) || (UD = FD)
        }
        pD = UD, zD = FD, jD = (0, sD.d)();
        for (const kD of xD)(0, sD.f)(kD);
        return pD
      },
      eD = () => {
        const DD = tD();
        return !(null === DD || void 0 === DD || !DD.layer.close) && (DD.layer.close(), zD = null, !0)
      }
  },
  38221: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => cD,
      C: () => ED,
      G: () => YD,
      I: () => MD,
      L: () => KD,
      M: () => ND,
      d: () => uD,
      e: () => VD,
      i: () => dD,
      l: () => mD,
      o: () => CD,
      r: () => nD,
      u: () => iD,
      w: () => TD
    });
    var kD = FD(27);
    const sD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dD = UD.filter((DD => "docsButton" !== DD)),
      uD = xD.filter((DD => "aiHelperButton" !== DD)),
      pD = "codeEditorTutorials",
      zD = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let tD = null,
      eD = null;
    const yD = new Set,
      hD = new Set;
    let rD = null;
    const GD = new Set,
      BD = new Set;

    function LD() {
      BD.forEach((DD => {
        DD()
      }))
    }

    function SD() {
      if (!tD) {
        const DD = kD.h.getItem(pD);
        tD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return tD
    }

    function fD(DD) {
      const JD = SD();
      JD[DD] || (tD = {
        ...JD,
        [DD]: !0
      }, kD.h.setItem(pD, tD))
    }

    function nD(DD) {
      return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
    }

    function qD(DD) {
      return ("worldCodeButton" !== DD || !SD().worldCodeIntroShown) && !GD.has(DD)
    }

    function ID(DD) {
      var JD;
      return (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD ? rD.stepsDone : yD
    }

    function cD(DD, JD) {
      if (! function(DD) {
          return rD ? rD.name === DD : "welcome" === DD
        }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
      if (rD) return !0;
      const FD = zD[JD];
      return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
    }

    function CD(DD) {
      var JD;
      return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
    }

    function ZD(DD) {
      var JD;
      fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
    }

    function VD(DD) {
      const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
      if (!JD) return;
      ID(JD).add(DD);
      const FD = zD[DD];
      FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
    }

    function bD(DD, JD) {
      const FD = nD(DD),
        kD = ID(DD);
      for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
        if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
      return null
    }

    function TD(DD, JD) {
      return null !== bD(DD, JD)
    }

    function iD(DD, JD) {
      const FD = bD(DD, JD);
      FD && (ID(DD).delete(FD), LD())
    }

    function mD(DD) {
      ZD(DD), "welcome" === DD && nD("welcome").forEach((DD => {
        const JD = zD[DD];
        JD && fD(JD)
      })), LD()
    }

    function KD(DD) {
      rD = {
        name: DD,
        stepsDone: new Set
      }, LD()
    }

    function ED() {
      (rD || 0 !== yD.size || 0 !== hD.size) && (rD = null, yD.clear(), hD.clear(), LD())
    }

    function YD(DD, JD) {
      const FD = JD ? DD : eD === DD ? null : eD;
      FD !== eD && (eD = FD, LD())
    }

    function MD(DD, JD) {
      GD.has(DD) === JD && (JD ? GD.delete(DD) : GD.add(DD), LD())
    }

    function ND(DD) {
      return BD.add(DD), () => {
        BD.delete(DD)
      }
    }
  },
  9366: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);