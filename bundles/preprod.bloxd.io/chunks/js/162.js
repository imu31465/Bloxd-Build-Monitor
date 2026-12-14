export const id = 162;
export const ids = [162];
export const modules = {
  37174: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      MetaInventoryTutorial: () => lT
    });
    NT(8915);
    var dT = NT(78),
      yT = NT(93),
      rT = NT(1901),
      xT = NT(26),
      YT = NT(11402),
      GT = NT(1414),
      oT = NT(1828),
      VT = NT(1734),
      hT = NT(37178),
      mT = NT(1337),
      WT = NT(6188),
      BT = NT(8928),
      FT = NT(7056),
      RT = NT(4991),
      ST = NT(1513);
    const AT = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      DT = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      MT = ".EverythingMenuTabSettings",
      uT = ".AccountSettingsViewProfile",
      fT = '.SettingsMenu [data-menu-tab="account"]',
      kT = "[data-meta-inventory-row]";
    let XT = !1;

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const NT of document.querySelectorAll(TT)) {
        const TT = NT.getBoundingClientRect(),
          dT = TT.width > 0 && TT.height > 0 && (wT || TT.bottom > 0 && TT.right > 0 && TT.top < window.innerHeight && TT.left < window.innerWidth),
          yT = "function" !== typeof NT.checkVisibility || NT.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (dT && yT) return NT
      }
      return null
    }

    function lT() {
      var TT;
      const {
        t: wT
      } = (0, GT.G)(), {
        userContext: NT
      } = (0, mT.b)(), lT = (0, RT.x)(NT), {
        pathname: bT
      } = (0, rT.z)(), {
        gameState: gT
      } = (0, xT.i)(["gameState"]), {
        settingsOpen: eT,
        blockPassOpen: LT,
        otherMenuOpen: ET
      } = (0, BT.h)(), [iT, cT] = (0, dT.useState)(null), [KT, jT] = (0, dT.useState)(!1), PT = (0, dT.useRef)(null), [qT, zT] = (0, dT.useState)(XT), sT = null !== (TT = null === lT || void 0 === lT ? void 0 : lT.items[lT.items.length - 1]) && void 0 !== TT ? TT : null, aT = !qT && null !== lT && !lT.tutorialSeen && null !== sT && "landingPage" === gT && bT !== FT.d && !ET;
      (0, dT.useEffect)((() => {
        if (cT(null), jT(!1), !aT) return;
        let TT = 0;
        const wT = () => {
          const wT = function(TT, wT) {
            if (wT) {
              const TT = UT(MT, !0);
              return TT && {
                element: TT,
                step: "settingsTab"
              }
            }
            if (TT) {
              const TT = UT(uT, !0);
              if (TT) return {
                element: TT,
                step: "viewProfile"
              };
              const wT = UT(fT, !0);
              return wT && {
                element: wT,
                step: "accountTab"
              }
            }
            const NT = UT(kT, !0);
            if (NT) return {
              element: NT,
              step: "row"
            };
            const dT = UT(DT);
            return dT && {
              element: dT,
              step: "opener"
            }
          }(eT, LT);
          cT((TT => null !== TT && null !== wT && TT.element === wT.element && TT.step === wT.step ? TT : wT)), TT++, null === wT && TT >= 6 && jT(!0)
        };
        wT();
        const NT = setInterval(wT, 500);
        return () => {
          clearInterval(NT)
        }
      }), [aT, eT, LT, bT]);
      const pT = aT && null !== sT && (null !== iT || null === iT && KT && !eT && !LT),
        nT = null === iT || "row" === iT.step,
        vT = nT ? () => {
          (0, RT.o)(NT, !0)
        } : () => {
          XT = !0, zT(!0)
        },
        JT = null !== iT && "settingsTab" === iT.step ? iT.element : null,
        OT = null !== JT;
      if ((0, YT.o)("popup", PT, vT, pT && !OT), (0, dT.useEffect)((() => {
          null === JT || void 0 === JT || JT.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [JT]), !pT) return null;
      let CT;
      CT = null === iT ? `${wT(AT[sT.kind])} ${wT("metaInventory:tutorialWhere")}` : "opener" === iT.step ? `${wT(AT[sT.kind])} ${wT("metaInventory:tutorialOpener")}` : "settingsTab" === iT.step ? `${wT(AT.xpBoost)} ${wT("metaInventory:tutorialOpener")}` : "accountTab" === iT.step ? wT("metaInventory:tutorialAccount") : "viewProfile" === iT.step ? wT("metaInventory:tutorialViewProfile") : wT("metaInventory:tutorialRow");
      const ZT = (0, ST.jsxs)(ST.Fragment, {
        children: [(0, ST.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== iT && (0, ST.jsx)(WT.c, {}), (0, ST.jsx)("span", {
            children: CT
          })]
        }), (0, ST.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, ST.jsx)(oT.j, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: vT,
            children: wT(nT ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === iT ? (0, yT.createPortal)((0, ST.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, ST.jsxs)("div", {
          ref: PT,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, ST.jsx)(WT.c, {
            className: "MetaInventoryTutorialIcon"
          }), ZT]
        })
      }), (0, VT.i)()) : (0, ST.jsx)(hT.e, {
        target: iT.element,
        placement: "row" === iT.step ? "top" : "accountTab" === iT.step ? "bottom-start" : "bottom",
        boxRef: PT,
        spotlight: !OT,
        children: ZT
      })
    }
  },
  8928: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      h: () => GT
    });
    var dT = NT(78),
      yT = NT(425),
      rT = NT(26),
      xT = NT(1720),
      YT = NT(4991);

    function GT() {
      const {
        openEverythingMenuName: TT
      } = (0, rT.i)(["openEverythingMenuName"]), wT = function() {
        const [TT, wT] = (0, dT.useState)((() => xT.NotificationProvider.hasPopup()));
        return (0, dT.useEffect)((() => {
          const TT = () => {
            wT(xT.NotificationProvider.hasPopup())
          };
          return TT(), xT.NotificationProvider.subscribePopupChanges(TT)
        }), []), TT
      }(), NT = TT === yT.i.SETTINGS, GT = TT === yT.i.SEASON_PASS && (0, YT.y)();
      return {
        settingsOpen: NT,
        blockPassOpen: GT,
        otherMenuOpen: null !== TT && !NT && !GT || wT
      }
    }

    function oT() {
      rT.b.set({
        gameState: "landingPage",
        openEverythingMenuName: null,
        openInGameMenuName: null
      })
    }
  },
  37178: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => XT,
      e: () => fT,
      f: () => kT,
      i: () => BT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(93),
      YT = NT(1741),
      GT = NT(1828),
      oT = NT(1734),
      VT = NT(1520),
      hT = NT(1414),
      mT = NT(37185),
      WT = NT(1513);

    function BT(TT) {
      const [wT, NT] = (0, rT.useState)((() => (0, mT.m)(TT)));
      return (0, rT.useEffect)((() => (NT((0, mT.m)(TT)), (0, mT.F)((() => {
        NT((0, mT.m)(TT))
      })))), [TT]), wT
    }

    function FT(TT, wT) {
      "function" === typeof TT ? TT(wT) : TT && (TT.current = wT)
    }

    function RT(TT) {
      let {
        tutorial: wT,
        step: NT,
        enabled: dT = !0
      } = TT;
      const yT = BT(wT);
      return dT && yT === NT
    }

    function ST(TT, wT) {
      const NT = (0, mT.o)(TT),
        dT = NT.indexOf(wT);
      return !NT.slice(dT + 1).some((wT => (0, mT.w)(TT, wT)))
    }

    function AT(TT, wT, NT, dT) {
      let {
        tutorial: yT,
        step: rT,
        waitForClick: xT = !1,
        onPrevious: YT
      } = TT;
      const GT = wT && (0, mT.s)(yT, rT),
        oT = wT && !ST(yT, rT),
        hT = xT ? dT : NT;
      let WT = null;
      GT ? WT = () => {
        null === YT || void 0 === YT || YT(), (0, mT.r)(yT, rT)
      } : oT && (WT = () => {
        (0, mT.k)(yT)
      }), (0, VT.m)("popup", null !== hT && void 0 !== hT ? hT : NT, WT, wT && null !== hT, null, GT ? void 0 : "controller:menusSkipTutorial")
    }

    function DT(TT) {
      let {
        tutorial: wT,
        step: NT,
        text: dT,
        waitForClick: yT = !1,
        onPrevious: rT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)(), YT = ST(wT, NT);
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, WT.jsx)("div", {
          className: "TutorialStepText",
          children: dT
        }), (0, WT.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, mT.s)(wT, NT) && (0, WT.jsx)(GT.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === rT || void 0 === rT || rT(), (0, mT.r)(wT, NT)
            },
            children: xT("tutorial:back")
          }), !yT && (0, WT.jsx)(GT.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, mT.f)(NT)
            },
            padDefaultFocus: !0,
            children: xT(YT ? "tutorial:done" : "tutorial:next")
          }), !YT && (0, WT.jsx)(GT.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, mT.k)(wT)
            },
            children: xT("tutorial:skip")
          })]
        })]
      })
    }
    const MT = 6;

    function uT(TT) {
      let {
        rect: wT,
        margin: NT
      } = TT;
      const dT = Math.max(0, wT.top - NT),
        yT = wT.bottom + NT,
        rT = Math.max(0, wT.left - NT),
        xT = wT.right + NT;
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dT
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: yT,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dT,
            left: 0,
            width: rT,
            height: yT - dT
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dT,
            left: xT,
            right: 0,
            height: yT - dT
          }
        })]
      })
    }

    function fT(TT) {
      let {
        target: wT,
        placement: NT,
        boxRef: dT,
        className: GT,
        spotlight: VT = !0,
        spotlightMargin: hT = MT,
        children: mT
      } = TT;
      const {
        getArrowProps: BT,
        getTooltipProps: FT,
        setTooltipRef: RT,
        setTriggerRef: ST,
        update: AT
      } = (0, YT.c)({
        placement: NT,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hT]
      });
      (0, rT.useLayoutEffect)((() => {
        ST(wT)
      }), [wT, ST]);
      const DT = function(TT, wT) {
        const [NT, dT] = (0, rT.useState)(null);
        return (0, rT.useEffect)((() => {
          if (!wT || !TT) return void dT(null);
          let NT = 0,
            yT = null;
          const rT = () => {
            const wT = TT.getBoundingClientRect();
            yT && wT.left === yT.left && wT.top === yT.top && wT.width === yT.width && wT.height === yT.height || (yT = wT, dT(wT)), NT = requestAnimationFrame(rT)
          };
          return rT(), () => {
            cancelAnimationFrame(NT)
          }
        }), [TT, wT]), NT
      }(wT, VT);
      (0, rT.useEffect)((() => {
        null === AT || void 0 === AT || AT()
      }), [DT, AT]), (0, rT.useEffect)((() => {
        if (VT || !wT || !AT) return;
        const TT = new ResizeObserver((() => {
          AT()
        }));
        return TT.observe(wT), wT.parentElement && TT.observe(wT.parentElement), () => {
          TT.disconnect()
        }
      }), [wT, VT, AT]), (0, rT.useEffect)((() => {
        VT && (null === wT || void 0 === wT || wT.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wT, VT]);
      const fT = (0, rT.useCallback)((TT => {
        RT(TT), dT && (dT.current = TT)
      }), [RT, dT]);
      return (0, xT.createPortal)((0, WT.jsxs)(WT.Fragment, {
        children: [DT && (0, WT.jsx)(uT, {
          rect: DT,
          margin: hT
        }), (0, WT.jsxs)("div", {
          ref: fT,
          ...FT({
            className: yT()("tooltip-container SmallTextLight TutorialStep", GT)
          }),
          children: [mT, (0, WT.jsx)("div", {
            ...BT({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, oT.i)())
    }
    const kT = (0, rT.forwardRef)((function(TT, wT) {
      let {
        placement: NT = "right",
        children: dT,
        ...yT
      } = TT;
      const xT = RT(yT),
        YT = (0, rT.useRef)(null),
        GT = (0, rT.useRef)(null);
      AT(yT, xT, YT, GT);
      const [oT, VT] = (0, rT.useState)(null), hT = dT.ref, mT = (0, rT.useCallback)((TT => {
        GT.current = TT, VT(TT), FT(wT, TT), FT(hT, TT)
      }), [wT, hT]);
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, rT.cloneElement)(dT, {
          ref: mT
        }), xT && (0, WT.jsx)(fT, {
          target: oT,
          placement: NT,
          boxRef: YT,
          children: (0, WT.jsx)(DT, {
            ...yT
          })
        })]
      })
    }));

    function XT(TT) {
      const wT = RT(TT),
        NT = (0, rT.useRef)(null);
      return AT(TT, wT, NT, null), wT ? (0, xT.createPortal)((0, WT.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, WT.jsx)("div", {
          ref: NT,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, WT.jsx)(DT, {
            ...TT
          })
        })
      }), (0, oT.i)()) : null
    }
  },
  11402: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => WT,
      h: () => mT,
      j: () => yT.j,
      l: () => yT.k,
      m: () => yT.l,
      o: () => yT.m
    });
    var dT = NT(2993),
      yT = NT(1520);
    const rT = TT => {
        const wT = [];
        let NT = TT;
        for (; NT && NT !== document.body;) {
          const TT = getComputedStyle(NT).zIndex;
          "auto" !== TT && wT.push(Number(TT) || 0), NT = NT.parentElement
        }
        return wT.reverse()
      },
      xT = (TT, wT) => {
        const NT = ((TT, wT) => {
          const NT = Math.max(TT.length, wT.length);
          for (let rT = 0; rT < NT; rT++) {
            var dT, yT;
            const NT = (null !== (dT = TT[rT]) && void 0 !== dT ? dT : 0) - (null !== (yT = wT[rT]) && void 0 !== yT ? yT : 0);
            if (0 !== NT) return NT
          }
          return 0
        })(rT(TT), rT(wT));
        if (0 !== NT) return NT > 0;
        if (TT.contains(wT)) return !1;
        if (wT.contains(TT)) return !0;
        const dT = TT.compareDocumentPosition(wT);
        return !!(dT & Node.DOCUMENT_POSITION_PRECEDING) || !(dT & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      YT = (TT, wT) => {
        var NT;
        return null !== (NT = xT(TT.root, wT.root)) && void 0 !== NT ? NT : TT.order > wT.order
      },
      GT = (TT, wT) => wT.some((wT => !wT.contains(TT) && !TT.contains(wT) && !0 === xT(wT, TT)));
    let oT = null,
      VT = null,
      hT = -1;
    const mT = () => {
        var TT;
        const wT = null === (TT = document.timeline) || void 0 === TT ? void 0 : TT.currentTime,
          NT = "number" === typeof wT ? wT : null;
        if (null !== NT && NT === VT && hT === (0, yT.c)()) return oT;
        let rT = null;
        const xT = [],
          mT = [...document.querySelectorAll("[data-pad-covers]")].filter(dT.q);
        for (const oT of (0, yT.e)()) {
          const TT = oT.getRoot(),
            wT = !!TT && (0, dT.q)(TT) && !GT(TT, mT);
          if (oT.shown && !wT && xT.push(oT), oT.shown = wT, !TT || !wT) continue;
          const NT = {
            layer: oT,
            root: TT,
            order: oT.order
          };
          rT && !YT(NT, rT) || (rT = NT)
        }
        oT = rT, VT = NT, hT = (0, yT.c)();
        for (const dT of xT)(0, yT.i)(dT);
        return oT
      },
      WT = () => {
        const TT = mT();
        return !(null === TT || void 0 === TT || !TT.layer.close) && (TT.layer.close(), VT = null, !0)
      }
  },
  37185: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => PT,
      E: () => cT,
      F: () => qT,
      d: () => GT,
      f: () => gT,
      j: () => YT,
      k: () => iT,
      m: () => lT,
      o: () => fT,
      r: () => ET,
      s: () => LT,
      w: () => UT,
      x: () => KT,
      z: () => jT
    });
    var dT = NT(46);
    const yT = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      rT = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xT = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      YT = rT.filter((TT => "docsButton" !== TT)),
      GT = xT.filter((TT => "aiHelperButton" !== TT)),
      oT = "codeEditorTutorials",
      VT = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hT = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let mT = null,
      WT = null;
    const BT = new Set,
      FT = new Set;
    let RT = null;
    const ST = new Set,
      AT = new Set;

    function DT() {
      AT.forEach((TT => {
        TT()
      }))
    }

    function MT() {
      if (!mT) {
        const TT = dT.i.getItem(oT);
        mT = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof TT && null !== TT ? TT : {}
        }
      }
      return mT
    }

    function uT(TT) {
      const wT = MT();
      wT[TT] || (mT = {
        ...wT,
        [TT]: !0
      }, dT.i.setItem(oT, mT))
    }

    function fT(TT) {
      return "docsOverview" === TT ? rT : "aiHelperOverview" === TT ? xT : WT ? yT[WT] : []
    }

    function kT(TT) {
      return ("worldCodeButton" !== TT || !MT().worldCodeIntroShown) && !ST.has(TT)
    }

    function XT(TT) {
      var wT;
      return (null === (wT = RT) || void 0 === wT ? void 0 : wT.name) === TT ? RT.stepsDone : BT
    }

    function UT(TT, wT) {
      if (! function(TT) {
          return RT ? RT.name === TT : "welcome" === TT
        }(TT) || !kT(wT) || XT(TT).has(wT)) return !1;
      if (RT) return !0;
      const NT = VT[wT];
      return NT ? !MT()[NT] || FT.has(wT) : !MT()[hT[TT]]
    }

    function lT(TT) {
      var wT;
      return null !== (wT = fT(TT).find((wT => UT(TT, wT)))) && void 0 !== wT ? wT : null
    }

    function bT(TT) {
      var wT;
      uT(hT[TT]), (null === (wT = RT) || void 0 === wT ? void 0 : wT.name) === TT && (RT = null)
    }

    function gT(TT) {
      const wT = (RT ? [RT.name] : ["welcome", "docsOverview"]).find((wT => lT(wT) === TT));
      if (!wT) return;
      XT(wT).add(TT);
      const NT = VT[TT];
      NT && (uT(NT), RT || FT.add(TT)), null === lT(wT) && bT(wT), DT()
    }

    function eT(TT, wT) {
      const NT = fT(TT),
        dT = XT(TT);
      for (let yT = NT.indexOf(wT) - 1; yT >= 0; yT--)
        if (dT.has(NT[yT]) && kT(NT[yT])) return NT[yT];
      return null
    }

    function LT(TT, wT) {
      return null !== eT(TT, wT)
    }

    function ET(TT, wT) {
      const NT = eT(TT, wT);
      NT && (XT(TT).delete(NT), DT())
    }

    function iT(TT) {
      bT(TT), "welcome" === TT && fT("welcome").forEach((TT => {
        const wT = VT[TT];
        wT && uT(wT)
      })), DT()
    }

    function cT(TT) {
      RT = {
        name: TT,
        stepsDone: new Set
      }, DT()
    }

    function KT() {
      (RT || 0 !== BT.size || 0 !== FT.size) && (RT = null, BT.clear(), FT.clear(), DT())
    }

    function jT(TT, wT) {
      const NT = wT ? TT : WT === TT ? null : WT;
      NT !== WT && (WT = NT, DT())
    }

    function PT(TT, wT) {
      ST.has(TT) === wT && (wT ? ST.delete(TT) : ST.add(TT), DT())
    }

    function qT(TT) {
      return AT.add(TT), () => {
        AT.delete(TT)
      }
    }
  },
  8915: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);