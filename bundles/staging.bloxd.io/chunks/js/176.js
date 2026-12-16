export const id = 176;
export const ids = [176];
export const modules = {
  38228: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      MetaInventoryTutorial: () => fw
    });
    Uw(9491);
    var Fw = Uw(76),
      Dw = Uw(97),
      uw = Uw(2030),
      jw = Uw(18),
      pw = Uw(12073),
      ow = Uw(1527),
      Lw = Uw(1943),
      Kw = Uw(1825),
      tw = Uw(38232),
      ew = Uw(1455),
      Qw = Uw(6628),
      hw = Uw(9506),
      Ew = Uw(7560),
      Zw = Uw(5315),
      gw = Uw(1401),
      Ww = Uw(1428);
    const nw = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      sw = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      aw = ".PauseMenuHub .PauseMenuSettings",
      Aw = gw.b ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
      lw = ".AccountSettingsViewProfile",
      dw = '[data-menu-tab="account"]',
      Hw = ".MenuBarTabsDropdown",
      qw = "[data-meta-inventory-row]";
    let Mw = !1;

    function mw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Uw of document.querySelectorAll(ww)) {
        const ww = Uw.getBoundingClientRect(),
          Fw = ww.width > 0 && ww.height > 0 && (Pw || ww.bottom > 0 && ww.right > 0 && ww.top < window.innerHeight && ww.left < window.innerWidth),
          Dw = "function" !== typeof Uw.checkVisibility || Uw.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (Fw && Dw) return Uw
      }
      return null
    }

    function fw() {
      var ww;
      const {
        t: Pw
      } = (0, ow.F)(), {
        userContext: Uw
      } = (0, ew.b)(), fw = (0, Zw.B)(Uw), {
        pathname: Bw
      } = (0, uw.t)(), {
        gameState: zw
      } = (0, jw.p)(["gameState"]), Yw = (0, hw.h)(), [Sw, iw] = (0, Fw.useState)(null), [kw, xw] = (0, Fw.useState)(!1), Gw = (0, Fw.useRef)(null), [vw, Cw] = (0, Fw.useState)(Mw), yw = null !== (ww = null === fw || void 0 === fw ? void 0 : fw.items[fw.items.length - 1]) && void 0 !== ww ? ww : null, Rw = !vw && null !== fw && !fw.tutorialSeen && null !== yw && "landingPage" === zw && Bw !== Ew.e && "other" !== Yw;
      (0, Fw.useEffect)((() => {
        if (iw(null), xw(!1), !Rw) return;
        let ww = 0;
        const Pw = () => {
          const Pw = function(ww) {
            if ("blockPass" === ww) {
              const ww = mw(Aw, !0);
              return ww && {
                element: ww,
                step: "blockPassExit"
              }
            }
            if ("hub" === ww) {
              const ww = mw(aw, !0);
              return ww && {
                element: ww,
                step: "hubSettings"
              }
            }
            if ("settings" === ww) {
              var Pw;
              const ww = mw(lw, !0);
              if (ww) return {
                element: ww,
                step: "viewProfile"
              };
              const Uw = null !== (Pw = mw(dw, !0)) && void 0 !== Pw ? Pw : mw(Hw, !0);
              return Uw && {
                element: Uw,
                step: "accountTab"
              }
            }
            const Uw = mw(qw, !0);
            if (Uw) return {
              element: Uw,
              step: "row"
            };
            const Fw = mw(sw);
            return Fw && {
              element: Fw,
              step: "opener"
            }
          }(Yw);
          iw((ww => null !== ww && null !== Pw && ww.element === Pw.element && ww.step === Pw.step ? ww : Pw)), ww++, null === Pw && ww >= 6 && xw(!0)
        };
        Pw();
        const Uw = setInterval(Pw, 500);
        return () => {
          clearInterval(Uw)
        }
      }), [Rw, Yw, Bw]);
      const Ow = Rw && null !== yw && (null !== Sw || null === Sw && kw && null === Yw),
        Tw = null === Sw || "row" === Sw.step,
        Jw = Tw ? () => {
          (0, Zw.k)(Uw, !0)
        } : () => {
          Mw = !0, Cw(!0)
        },
        Vw = null !== Sw && "blockPassExit" === Sw.step;
      (0, pw.s)("popup", Gw, Jw, Ow && !Vw);
      const rw = !gw.b && Vw ? Sw.element : null;
      if ((0, Fw.useEffect)((() => {
          null === rw || void 0 === rw || rw.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          })
        }), [rw]), !Ow) return null;
      let Iw;
      Iw = null === Sw ? `${Pw(nw[yw.kind])} ${Pw("metaInventory:tutorialWhere")}` : "opener" === Sw.step ? `${Pw(nw[yw.kind])} ${Pw("metaInventory:tutorialOpener")}` : "blockPassExit" === Sw.step ? `${Pw(nw.xpBoost)} ${Pw("metaInventory:tutorialOpener")}` : "hubSettings" === Sw.step ? Pw("metaInventory:tutorialOpener") : "accountTab" === Sw.step ? Pw("metaInventory:tutorialAccount") : "viewProfile" === Sw.step ? Pw("metaInventory:tutorialViewProfile") : Pw("metaInventory:tutorialRow");
      const Xw = (0, Ww.jsxs)(Ww.Fragment, {
        children: [(0, Ww.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== Sw && (0, Ww.jsx)(Qw.d, {}), (0, Ww.jsx)("span", {
            children: Iw
          })]
        }), (0, Ww.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Ww.jsx)(Lw.k, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Jw,
            children: Pw(Tw ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === Sw ? (0, Dw.createPortal)((0, Ww.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ww.jsxs)("div", {
          ref: Gw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Ww.jsx)(Qw.d, {
            className: "MetaInventoryTutorialIcon"
          }), Xw]
        })
      }), (0, Kw.l)()) : (0, Ww.jsx)(tw.h, {
        target: Sw.element,
        placement: "row" === Sw.step ? "top" : "accountTab" === Sw.step ? "bottom-start" : "bottom",
        boxRef: Gw,
        spotlight: !Vw,
        children: Xw
      })
    }
  },
  9506: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      h: () => Lw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(1392),
      jw = Uw(1409),
      pw = Uw(1813),
      ow = Uw(5315);

    function Lw() {
      const ww = (0, uw.i)();
      if (function() {
          const [ww, Pw] = (0, Fw.useState)((() => pw.NotificationProvider.hasPopup()));
          return (0, Fw.useEffect)((() => {
            const ww = () => {
              Pw(pw.NotificationProvider.hasPopup())
            };
            return ww(), pw.NotificationProvider.subscribePopupChanges(ww)
          }), []), ww
        }()) return "other";
      if (0 === ww.length) return null;
      if ((0, jw.k)(ww)) return "hub";
      const Pw = (0, jw.p)(ww);
      return Pw === Dw.p.SETTINGS ? "settings" : Pw === Dw.p.SEASON_PASS && (0, ow.F)() ? "blockPass" : "other"
    }

    function Kw() {
      uw.b.close({
        gameState: "landingPage"
      })
    }
  },
  38232: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => dw,
      h: () => Aw,
      j: () => lw,
      k: () => hw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(1831),
      ow = Uw(1943),
      Lw = Uw(1825),
      Kw = Uw(1612),
      tw = Uw(1527),
      ew = Uw(38238),
      Qw = Uw(1428);

    function hw(ww) {
      const [Pw, Uw] = (0, uw.useState)((() => (0, ew.m)(ww)));
      return (0, uw.useEffect)((() => (Uw((0, ew.m)(ww)), (0, ew.L)((() => {
        Uw((0, ew.m)(ww))
      })))), [ww]), Pw
    }

    function Ew(ww, Pw) {
      "function" === typeof ww ? ww(Pw) : ww && (ww.current = Pw)
    }

    function Zw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        enabled: Fw = !0
      } = ww;
      const Dw = hw(Pw);
      return Fw && Dw === Uw
    }

    function gw(ww, Pw) {
      const Uw = (0, ew.p)(ww),
        Fw = Uw.indexOf(Pw);
      return !Uw.slice(Fw + 1).some((Pw => (0, ew.x)(ww, Pw)))
    }

    function Ww(ww, Pw, Uw, Fw) {
      let {
        tutorial: Dw,
        step: uw,
        waitForClick: jw = !1,
        onPrevious: pw
      } = ww;
      const ow = Pw && (0, ew.u)(Dw, uw),
        Lw = Pw && !gw(Dw, uw),
        tw = jw ? Fw : Uw;
      let Qw = null;
      ow ? Qw = () => {
        null === pw || void 0 === pw || pw(), (0, ew.r)(Dw, uw)
      } : Lw && (Qw = () => {
        (0, ew.k)(Dw)
      }), (0, Kw.r)("popup", null !== tw && void 0 !== tw ? tw : Uw, Qw, Pw && null !== tw, null, ow ? void 0 : "controller:menusSkipTutorial")
    }

    function nw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        text: Fw,
        waitForClick: Dw = !1,
        onPrevious: uw
      } = ww;
      const {
        t: jw
      } = (0, tw.F)(), pw = gw(Pw, Uw);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialStepText",
          children: Fw
        }), (0, Qw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ew.u)(Pw, Uw) && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === uw || void 0 === uw || uw(), (0, ew.r)(Pw, Uw)
            },
            children: jw("tutorial:back")
          }), !Dw && (0, Qw.jsx)(ow.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.f)(Uw)
            },
            padDefaultFocus: !0,
            children: jw(pw ? "tutorial:done" : "tutorial:next")
          }), !pw && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.k)(Pw)
            },
            children: jw("tutorial:skip")
          })]
        })]
      })
    }
    const sw = 6;

    function aw(ww) {
      let {
        rect: Pw,
        margin: Uw
      } = ww;
      const Fw = Math.max(0, Pw.top - Uw),
        Dw = Pw.bottom + Uw,
        uw = Math.max(0, Pw.left - Uw),
        jw = Pw.right + Uw;
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Dw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: 0,
            width: uw,
            height: Dw - Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: jw,
            right: 0,
            height: Dw - Fw
          }
        })]
      })
    }

    function Aw(ww) {
      let {
        target: Pw,
        placement: Uw,
        boxRef: Fw,
        className: ow,
        spotlight: Kw = !0,
        spotlightMargin: tw = sw,
        children: ew
      } = ww;
      const {
        getArrowProps: hw,
        getTooltipProps: Ew,
        setTooltipRef: Zw,
        setTriggerRef: gw,
        update: Ww
      } = (0, pw.d)({
        placement: Uw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, tw]
      });
      (0, uw.useLayoutEffect)((() => {
        gw(Pw)
      }), [Pw, gw]);
      const nw = function(ww, Pw) {
        const [Uw, Fw] = (0, uw.useState)(null);
        return (0, uw.useEffect)((() => {
          if (!Pw || !ww) return void Fw(null);
          let Uw = 0,
            Dw = null;
          const uw = () => {
            const Pw = ww.getBoundingClientRect();
            Dw && Pw.left === Dw.left && Pw.top === Dw.top && Pw.width === Dw.width && Pw.height === Dw.height || (Dw = Pw, Fw(Pw)), Uw = requestAnimationFrame(uw)
          };
          return uw(), () => {
            cancelAnimationFrame(Uw)
          }
        }), [ww, Pw]), Uw
      }(Pw, Kw);
      (0, uw.useEffect)((() => {
        null === Ww || void 0 === Ww || Ww()
      }), [nw, Ww]), (0, uw.useEffect)((() => {
        if (Kw || !Pw || !Ww) return;
        const ww = new ResizeObserver((() => {
          Ww()
        }));
        return ww.observe(Pw), Pw.parentElement && ww.observe(Pw.parentElement), () => {
          ww.disconnect()
        }
      }), [Pw, Kw, Ww]), (0, uw.useEffect)((() => {
        Kw && (null === Pw || void 0 === Pw || Pw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pw, Kw]);
      const Aw = (0, uw.useCallback)((ww => {
        Zw(ww), Fw && (Fw.current = ww)
      }), [Zw, Fw]);
      return (0, jw.createPortal)((0, Qw.jsxs)(Qw.Fragment, {
        children: [nw && (0, Qw.jsx)(aw, {
          rect: nw,
          margin: tw
        }), (0, Qw.jsxs)("div", {
          ref: Aw,
          ...Ew({
            className: Dw()("tooltip-container SmallTextLight TutorialStep", ow)
          }),
          children: [ew, (0, Qw.jsx)("div", {
            ...hw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lw.l)())
    }
    const lw = (0, uw.forwardRef)((function(ww, Pw) {
      let {
        placement: Uw = "right",
        children: Fw,
        ...Dw
      } = ww;
      const jw = Zw(Dw),
        pw = (0, uw.useRef)(null),
        ow = (0, uw.useRef)(null);
      Ww(Dw, jw, pw, ow);
      const [Lw, Kw] = (0, uw.useState)(null), tw = Fw.ref, ew = (0, uw.useCallback)((ww => {
        ow.current = ww, Kw(ww), Ew(Pw, ww), Ew(tw, ww)
      }), [Pw, tw]);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, uw.cloneElement)(Fw, {
          ref: ew
        }), jw && (0, Qw.jsx)(Aw, {
          target: Lw,
          placement: Uw,
          boxRef: pw,
          children: (0, Qw.jsx)(nw, {
            ...Dw
          })
        })]
      })
    }));

    function dw(ww) {
      const Pw = Zw(ww),
        Uw = (0, uw.useRef)(null);
      return Ww(ww, Pw, Uw, null), Pw ? (0, jw.createPortal)((0, Qw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Qw.jsx)("div", {
          ref: Uw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Qw.jsx)(nw, {
            ...ww
          })
        })
      }), (0, Lw.l)()) : null
    }
  },
  12073: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Qw,
      f: () => ew,
      j: () => Dw.l,
      n: () => Dw.m,
      o: () => Dw.n,
      s: () => Dw.r
    });
    var Fw = Uw(3184),
      Dw = Uw(1612);
    const uw = ww => {
        const Pw = [];
        let Uw = ww;
        for (; Uw && Uw !== document.body;) {
          const ww = getComputedStyle(Uw).zIndex;
          "auto" !== ww && Pw.push(Number(ww) || 0), Uw = Uw.parentElement
        }
        return Pw.reverse()
      },
      jw = (ww, Pw) => {
        const Uw = ((ww, Pw) => {
          const Uw = Math.max(ww.length, Pw.length);
          for (let uw = 0; uw < Uw; uw++) {
            var Fw, Dw;
            const Uw = (null !== (Fw = ww[uw]) && void 0 !== Fw ? Fw : 0) - (null !== (Dw = Pw[uw]) && void 0 !== Dw ? Dw : 0);
            if (0 !== Uw) return Uw
          }
          return 0
        })(uw(ww), uw(Pw));
        if (0 !== Uw) return Uw > 0;
        if (ww.contains(Pw)) return !1;
        if (Pw.contains(ww)) return !0;
        const Fw = ww.compareDocumentPosition(Pw);
        return !!(Fw & Node.DOCUMENT_POSITION_PRECEDING) || !(Fw & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      pw = (ww, Pw) => {
        var Uw;
        return null !== (Uw = jw(ww.root, Pw.root)) && void 0 !== Uw ? Uw : ww.order > Pw.order
      },
      ow = (ww, Pw) => Pw.some((Pw => !Pw.contains(ww) && !ww.contains(Pw) && !0 === jw(Pw, ww)));
    let Lw = null,
      Kw = null,
      tw = -1;
    const ew = () => {
        var ww;
        const Pw = null === (ww = document.timeline) || void 0 === ww ? void 0 : ww.currentTime,
          Uw = "number" === typeof Pw ? Pw : null;
        if (null !== Uw && Uw === Kw && tw === (0, Dw.e)()) return Lw;
        let uw = null;
        const jw = [],
          ew = [...document.querySelectorAll("[data-pad-covers]")].filter(Fw.k);
        for (const Lw of (0, Dw.g)()) {
          const ww = Lw.getRoot(),
            Pw = !!ww && (0, Fw.k)(ww) && !ow(ww, ew);
          if (Lw.shown && !Pw && jw.push(Lw), Lw.shown = Pw, !ww || !Pw) continue;
          const Uw = {
            layer: Lw,
            root: ww,
            order: Lw.order
          };
          uw && !pw(Uw, uw) || (uw = Uw)
        }
        Lw = uw, Kw = Uw, tw = (0, Dw.e)();
        for (const Fw of jw)(0, Dw.h)(Fw);
        return Lw
      },
      Qw = () => {
        const ww = ew();
        return !(null === ww || void 0 === ww || !ww.layer.close) && (ww.layer.close(), Kw = null, !0)
      }
  },
  38238: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => iw,
      F: () => kw,
      H: () => xw,
      I: () => Sw,
      L: () => Gw,
      b: () => ow,
      f: () => mw,
      i: () => pw,
      k: () => Yw,
      m: () => qw,
      p: () => Aw,
      r: () => zw,
      u: () => Bw,
      x: () => Hw
    });
    var Fw = Uw(36);
    const Dw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      uw = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      jw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pw = uw.filter((ww => "docsButton" !== ww)),
      ow = jw.filter((ww => "aiHelperButton" !== ww)),
      Lw = "codeEditorTutorials",
      Kw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      tw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ew = null,
      Qw = null;
    const hw = new Set,
      Ew = new Set;
    let Zw = null;
    const gw = new Set,
      Ww = new Set;

    function nw() {
      Ww.forEach((ww => {
        ww()
      }))
    }

    function sw() {
      if (!ew) {
        const ww = Fw.h.getItem(Lw);
        ew = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return ew
    }

    function aw(ww) {
      const Pw = sw();
      Pw[ww] || (ew = {
        ...Pw,
        [ww]: !0
      }, Fw.h.setItem(Lw, ew))
    }

    function Aw(ww) {
      return "docsOverview" === ww ? uw : "aiHelperOverview" === ww ? jw : Qw ? Dw[Qw] : []
    }

    function lw(ww) {
      return ("worldCodeButton" !== ww || !sw().worldCodeIntroShown) && !gw.has(ww)
    }

    function dw(ww) {
      var Pw;
      return (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww ? Zw.stepsDone : hw
    }

    function Hw(ww, Pw) {
      if (! function(ww) {
          return Zw ? Zw.name === ww : "welcome" === ww
        }(ww) || !lw(Pw) || dw(ww).has(Pw)) return !1;
      if (Zw) return !0;
      const Uw = Kw[Pw];
      return Uw ? !sw()[Uw] || Ew.has(Pw) : !sw()[tw[ww]]
    }

    function qw(ww) {
      var Pw;
      return null !== (Pw = Aw(ww).find((Pw => Hw(ww, Pw)))) && void 0 !== Pw ? Pw : null
    }

    function Mw(ww) {
      var Pw;
      aw(tw[ww]), (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww && (Zw = null)
    }

    function mw(ww) {
      const Pw = (Zw ? [Zw.name] : ["welcome", "docsOverview"]).find((Pw => qw(Pw) === ww));
      if (!Pw) return;
      dw(Pw).add(ww);
      const Uw = Kw[ww];
      Uw && (aw(Uw), Zw || Ew.add(ww)), null === qw(Pw) && Mw(Pw), nw()
    }

    function fw(ww, Pw) {
      const Uw = Aw(ww),
        Fw = dw(ww);
      for (let Dw = Uw.indexOf(Pw) - 1; Dw >= 0; Dw--)
        if (Fw.has(Uw[Dw]) && lw(Uw[Dw])) return Uw[Dw];
      return null
    }

    function Bw(ww, Pw) {
      return null !== fw(ww, Pw)
    }

    function zw(ww, Pw) {
      const Uw = fw(ww, Pw);
      Uw && (dw(ww).delete(Uw), nw())
    }

    function Yw(ww) {
      Mw(ww), "welcome" === ww && Aw("welcome").forEach((ww => {
        const Pw = Kw[ww];
        Pw && aw(Pw)
      })), nw()
    }

    function Sw(ww) {
      Zw = {
        name: ww,
        stepsDone: new Set
      }, nw()
    }

    function iw() {
      (Zw || 0 !== hw.size || 0 !== Ew.size) && (Zw = null, hw.clear(), Ew.clear(), nw())
    }

    function kw(ww, Pw) {
      const Uw = Pw ? ww : Qw === ww ? null : Qw;
      Uw !== Qw && (Qw = Uw, nw())
    }

    function xw(ww, Pw) {
      gw.has(ww) === Pw && (Pw ? gw.delete(ww) : gw.add(ww), nw())
    }

    function Gw(ww) {
      return Ww.add(ww), () => {
        Ww.delete(ww)
      }
    }
  },
  9491: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);