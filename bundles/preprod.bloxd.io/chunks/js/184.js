export const id = 184;
export const ids = [184];
export const modules = {
  38629: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      MetaInventoryTutorial: () => pe
    });
    Ne(9994);
    var Me = Ne(64),
      qe = Ne(80),
      ye = Ne(2034),
      Ye = Ne(23),
      te = Ne(12704),
      le = Ne(1535),
      se = Ne(1974),
      Qe = Ne(1847),
      xe = Ne(38633),
      Re = Ne(1458),
      Le = Ne(6709),
      me = Ne(449),
      he = Ne(1381),
      ue = Ne(1389),
      He = Ne(1834),
      Xe = Ne(5334);

    function de() {
      const ee = (0, he.n)();
      if (function() {
          const [ee, Pe] = (0, Me.useState)((() => He.NotificationProvider.hasPopup()));
          return (0, Me.useEffect)((() => {
            const ee = () => {
              Pe(He.NotificationProvider.hasPopup())
            };
            return ee(), He.NotificationProvider.subscribePopupChanges(ee)
          }), []), ee
        }()) return "other";
      if (0 === ee.length) return null;
      if ((0, ue.m)(ee)) return "hub";
      const Pe = (0, ue.x)(ee);
      return Pe === me.k.SETTINGS ? "settings" : Pe === me.k.SEASON_PASS && (0, Xe.D)() ? "blockPass" : "other"
    }
    var Ve = Ne(7617),
      Fe = Ne(1411);
    const Se = {
        giftVoucher: "metaInventory:tutorialVoucher",
        xpBoost: "metaInventory:tutorialBoost",
        gameGold: "metaInventory:tutorialGold"
      },
      Ze = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
      je = ".PauseMenuHub .PauseMenuSettings",
      Ke = ".EverythingMenuCloseButton",
      ze = ".AccountSettingsViewProfile",
      We = '[data-menu-tab="account"]',
      ke = ".MenuBarTabsDropdown",
      De = "[data-meta-inventory-row]";
    let Je = !1;

    function ve(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      for (const Ne of document.querySelectorAll(ee)) {
        const ee = Ne.getBoundingClientRect(),
          Me = ee.width > 0 && ee.height > 0 && (Pe || ee.bottom > 0 && ee.right > 0 && ee.top < window.innerHeight && ee.left < window.innerWidth),
          qe = "function" !== typeof Ne.checkVisibility || Ne.checkVisibility({
            opacityProperty: !0,
            visibilityProperty: !0
          });
        if (Me && qe) return Ne
      }
      return null
    }

    function pe() {
      var ee;
      const {
        t: Pe
      } = (0, le.D)(), {
        userContext: Ne
      } = (0, Re.d)(), me = (0, Xe.A)(Ne), {
        pathname: he
      } = (0, ye.s)(), {
        gameState: ue
      } = (0, Ye.m)(["gameState"]), He = de(), [pe, Ae] = (0, Me.useState)(null), [ne, Ue] = (0, Me.useState)(!1), we = (0, Me.useRef)(null), [Ee, Te] = (0, Me.useState)(Je), oe = null !== (ee = null === me || void 0 === me ? void 0 : me.items[me.items.length - 1]) && void 0 !== ee ? ee : null, ge = !Ee && null !== me && !me.tutorialSeen && null !== oe && "landingPage" === ue && he !== Ve.c && "other" !== He;
      (0, Me.useEffect)((() => {
        if (Ae(null), Ue(!1), !ge) return;
        let ee = 0;
        const Pe = () => {
          const Pe = function(ee) {
            if ("blockPass" === ee) {
              const ee = ve(Ke, !0);
              return ee && {
                element: ee,
                step: "blockPassExit"
              }
            }
            if ("hub" === ee) {
              const ee = ve(je, !0);
              return ee && {
                element: ee,
                step: "hubSettings"
              }
            }
            if ("settings" === ee) {
              var Pe;
              const ee = ve(ze, !0);
              if (ee) return {
                element: ee,
                step: "viewProfile"
              };
              const Ne = null !== (Pe = ve(We, !0)) && void 0 !== Pe ? Pe : ve(ke, !0);
              return Ne && {
                element: Ne,
                step: "accountTab"
              }
            }
            const Ne = ve(De, !0);
            if (Ne) return {
              element: Ne,
              step: "row"
            };
            const Me = ve(Ze);
            return Me && {
              element: Me,
              step: "opener"
            }
          }(He);
          Ae((ee => null !== ee && null !== Pe && ee.element === Pe.element && ee.step === Pe.step ? ee : Pe)), ee++, null === Pe && ee >= 6 && Ue(!0)
        };
        Pe();
        const Ne = setInterval(Pe, 500);
        return () => {
          clearInterval(Ne)
        }
      }), [ge, He, he]);
      const Ge = ge && null !== oe && (null !== pe || null === pe && ne && null === He),
        re = null === pe || "row" === pe.step,
        Be = re ? () => {
          (0, Xe.l)(Ne, !0)
        } : () => {
          Je = !0, Te(!0)
        },
        Ce = null !== pe && "blockPassExit" === pe.step;
      if ((0, te.k)("popup", we, Be, Ge && !Ce), !Ge) return null;
      let fe;
      fe = null === pe ? `${Pe(Se[oe.kind])} ${Pe("metaInventory:tutorialWhere")}` : "opener" === pe.step ? `${Pe(Se[oe.kind])} ${Pe("metaInventory:tutorialOpener")}` : "blockPassExit" === pe.step ? `${Pe(Se.xpBoost)} ${Pe("metaInventory:tutorialOpener")}` : "hubSettings" === pe.step ? Pe("metaInventory:tutorialOpener") : "accountTab" === pe.step ? Pe("metaInventory:tutorialAccount") : "viewProfile" === pe.step ? Pe("metaInventory:tutorialViewProfile") : Pe("metaInventory:tutorialRow");
      const Ie = (0, Fe.jsxs)(Fe.Fragment, {
        children: [(0, Fe.jsxs)("div", {
          className: "TutorialStepText MetaInventoryTutorialText",
          children: [null !== pe && (0, Fe.jsx)(Le.c, {}), (0, Fe.jsx)("span", {
            children: fe
          })]
        }), (0, Fe.jsx)("div", {
          className: "TutorialStepButtons",
          children: (0, Fe.jsx)(se.i, {
            className: "TutorialStepButton",
            padDefaultFocus: !0,
            onClick: Be,
            children: Pe(re ? "tutorial:done" : "metaInventory:later")
          })
        })]
      });
      return null === pe ? (0, qe.createPortal)((0, Fe.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Fe.jsxs)("div", {
          ref: we,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: [(0, Fe.jsx)(Le.c, {
            className: "MetaInventoryTutorialIcon"
          }), Ie]
        })
      }), (0, Qe.n)()) : (0, Fe.jsx)(xe.d, {
        target: pe.element,
        placement: "row" === pe.step ? "top" : "accountTab" === pe.step ? "bottom-start" : "bottom",
        boxRef: we,
        spotlight: !Ce,
        children: Ie
      })
    }
  },
  38633: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => je,
      d: () => Se,
      e: () => Ze,
      i: () => me
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(80),
      te = Ne(1856),
      le = Ne(1974),
      se = Ne(1847),
      Qe = Ne(1639),
      xe = Ne(1535),
      Re = Ne(38635),
      Le = Ne(1411);

    function me(ee) {
      const [Pe, Ne] = (0, ye.useState)((() => (0, Re.k)(ee)));
      return (0, ye.useEffect)((() => (Ne((0, Re.k)(ee)), (0, Re.I)((() => {
        Ne((0, Re.k)(ee))
      })))), [ee]), Pe
    }

    function he(ee, Pe) {
      "function" === typeof ee ? ee(Pe) : ee && (ee.current = Pe)
    }

    function ue(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        enabled: Me = !0
      } = ee;
      const qe = me(Pe);
      return Me && qe === Ne
    }

    function He(ee, Pe) {
      const Ne = (0, Re.n)(ee),
        Me = Ne.indexOf(Pe);
      return !Ne.slice(Me + 1).some((Pe => (0, Re.x)(ee, Pe)))
    }

    function Xe(ee, Pe, Ne, Me) {
      let {
        tutorial: qe,
        step: ye,
        waitForClick: Ye = !1,
        onPrevious: te
      } = ee;
      const le = Pe && (0, Re.v)(qe, ye),
        se = Pe && !He(qe, ye),
        xe = Ye ? Me : Ne;
      let Le = null;
      le ? Le = () => {
        null === te || void 0 === te || te(), (0, Re.r)(qe, ye)
      } : se && (Le = () => {
        (0, Re.j)(qe)
      }), (0, Qe.m)("popup", null !== xe && void 0 !== xe ? xe : Ne, Le, Pe && null !== xe, null, le ? void 0 : "controller:menusSkipTutorial")
    }

    function de(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        text: Me,
        waitForClick: qe = !1,
        onPrevious: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)(), te = He(Pe, Ne);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialStepText",
          children: Me
        }), (0, Le.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Re.v)(Pe, Ne) && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ye || void 0 === ye || ye(), (0, Re.r)(Pe, Ne)
            },
            children: Ye("tutorial:back")
          }), !qe && (0, Le.jsx)(le.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.e)(Ne)
            },
            padDefaultFocus: !0,
            children: Ye(te ? "tutorial:done" : "tutorial:next")
          }), !te && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.j)(Pe)
            },
            children: Ye("tutorial:skip")
          })]
        })]
      })
    }
    const Ve = 6;

    function Fe(ee) {
      let {
        rect: Pe,
        margin: Ne
      } = ee;
      const Me = Math.max(0, Pe.top - Ne),
        qe = Pe.bottom + Ne,
        ye = Math.max(0, Pe.left - Ne),
        Ye = Pe.right + Ne;
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qe,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: 0,
            width: ye,
            height: qe - Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: Ye,
            right: 0,
            height: qe - Me
          }
        })]
      })
    }

    function Se(ee) {
      let {
        target: Pe,
        placement: Ne,
        boxRef: Me,
        className: le,
        spotlight: Qe = !0,
        spotlightMargin: xe = Ve,
        children: Re
      } = ee;
      const {
        getArrowProps: me,
        getTooltipProps: he,
        setTooltipRef: ue,
        setTriggerRef: He,
        update: Xe
      } = (0, te.d)({
        placement: Ne,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xe]
      });
      (0, ye.useLayoutEffect)((() => {
        He(Pe)
      }), [Pe, He]);
      const de = function(ee, Pe) {
        const [Ne, Me] = (0, ye.useState)(null);
        return (0, ye.useEffect)((() => {
          if (!Pe || !ee) return void Me(null);
          let Ne = 0,
            qe = null;
          const ye = () => {
            const Pe = ee.getBoundingClientRect();
            qe && Pe.left === qe.left && Pe.top === qe.top && Pe.width === qe.width && Pe.height === qe.height || (qe = Pe, Me(Pe)), Ne = requestAnimationFrame(ye)
          };
          return ye(), () => {
            cancelAnimationFrame(Ne)
          }
        }), [ee, Pe]), Ne
      }(Pe, Qe);
      (0, ye.useEffect)((() => {
        null === Xe || void 0 === Xe || Xe()
      }), [de, Xe]), (0, ye.useEffect)((() => {
        if (Qe || !Pe || !Xe) return;
        const ee = new ResizeObserver((() => {
          Xe()
        }));
        return ee.observe(Pe), Pe.parentElement && ee.observe(Pe.parentElement), () => {
          ee.disconnect()
        }
      }), [Pe, Qe, Xe]), (0, ye.useEffect)((() => {
        Qe && (null === Pe || void 0 === Pe || Pe.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pe, Qe]);
      const Se = (0, ye.useCallback)((ee => {
        ue(ee), Me && (Me.current = ee)
      }), [ue, Me]);
      return (0, Ye.createPortal)((0, Le.jsxs)(Le.Fragment, {
        children: [de && (0, Le.jsx)(Fe, {
          rect: de,
          margin: xe
        }), (0, Le.jsxs)("div", {
          ref: Se,
          ...he({
            className: qe()("tooltip-container SmallTextLight TutorialStep", le)
          }),
          children: [Re, (0, Le.jsx)("div", {
            ...me({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, se.n)())
    }
    const Ze = (0, ye.forwardRef)((function(ee, Pe) {
      let {
        placement: Ne = "right",
        children: Me,
        ...qe
      } = ee;
      const Ye = ue(qe),
        te = (0, ye.useRef)(null),
        le = (0, ye.useRef)(null);
      Xe(qe, Ye, te, le);
      const [se, Qe] = (0, ye.useState)(null), xe = Me.ref, Re = (0, ye.useCallback)((ee => {
        le.current = ee, Qe(ee), he(Pe, ee), he(xe, ee)
      }), [Pe, xe]);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, ye.cloneElement)(Me, {
          ref: Re
        }), Ye && (0, Le.jsx)(Se, {
          target: se,
          placement: Ne,
          boxRef: te,
          children: (0, Le.jsx)(de, {
            ...qe
          })
        })]
      })
    }));

    function je(ee) {
      const Pe = ue(ee),
        Ne = (0, ye.useRef)(null);
      return Xe(ee, Pe, Ne, null), Pe ? (0, Ye.createPortal)((0, Le.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Le.jsx)("div", {
          ref: Ne,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Le.jsx)(de, {
            ...ee
          })
        })
      }), (0, se.n)()) : null
    }
  },
  12704: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Le,
      c: () => Re,
      f: () => qe.h,
      g: () => qe.i,
      j: () => qe.j,
      k: () => qe.m
    });
    var Me = Ne(3186),
      qe = Ne(1639);
    const ye = ee => {
        const Pe = [];
        let Ne = ee;
        for (; Ne && Ne !== document.body;) {
          const ee = getComputedStyle(Ne).zIndex;
          "auto" !== ee && Pe.push(Number(ee) || 0), Ne = Ne.parentElement
        }
        return Pe.reverse()
      },
      Ye = (ee, Pe) => {
        const Ne = ((ee, Pe) => {
          const Ne = Math.max(ee.length, Pe.length);
          for (let ye = 0; ye < Ne; ye++) {
            var Me, qe;
            const Ne = (null !== (Me = ee[ye]) && void 0 !== Me ? Me : 0) - (null !== (qe = Pe[ye]) && void 0 !== qe ? qe : 0);
            if (0 !== Ne) return Ne
          }
          return 0
        })(ye(ee), ye(Pe));
        if (0 !== Ne) return Ne > 0;
        if (ee.contains(Pe)) return !1;
        if (Pe.contains(ee)) return !0;
        const Me = ee.compareDocumentPosition(Pe);
        return !!(Me & Node.DOCUMENT_POSITION_PRECEDING) || !(Me & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      te = (ee, Pe) => {
        var Ne;
        return null !== (Ne = Ye(ee.root, Pe.root)) && void 0 !== Ne ? Ne : ee.order > Pe.order
      },
      le = (ee, Pe) => Pe.some((Pe => !Pe.contains(ee) && !ee.contains(Pe) && !0 === Ye(Pe, ee)));
    let se = null,
      Qe = null,
      xe = -1;
    const Re = () => {
        var ee;
        const Pe = null === (ee = document.timeline) || void 0 === ee ? void 0 : ee.currentTime,
          Ne = "number" === typeof Pe ? Pe : null;
        if (null !== Ne && Ne === Qe && xe === (0, qe.c)()) return se;
        let ye = null;
        const Ye = [],
          Re = [...document.querySelectorAll("[data-pad-covers]")].filter(Me.m);
        for (const se of (0, qe.f)()) {
          const ee = se.getRoot(),
            Pe = !!ee && (0, Me.m)(ee) && !le(ee, Re);
          if (se.shown && !Pe && Ye.push(se), se.shown = Pe, !ee || !Pe) continue;
          const Ne = {
            layer: se,
            root: ee,
            order: se.order
          };
          ye && !te(Ne, ye) || (ye = Ne)
        }
        se = ye, Qe = Ne, xe = (0, qe.c)();
        for (const Me of Ye)(0, qe.g)(Me);
        return se
      },
      Le = () => {
        const ee = Re();
        return !(null === ee || void 0 === ee || !ee.layer.close) && (ee.layer.close(), Qe = null, !0)
      }
  },
  38635: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => ne,
      E: () => Ue,
      F: () => we,
      G: () => Ae,
      I: () => Ee,
      c: () => le,
      e: () => ke,
      h: () => te,
      j: () => pe,
      k: () => ze,
      n: () => Se,
      r: () => ve,
      v: () => Je,
      x: () => Ke
    });
    var Me = Ne(37);
    const qe = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ye = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ye = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      te = ye.filter((ee => "docsButton" !== ee)),
      le = Ye.filter((ee => "aiHelperButton" !== ee)),
      se = "codeEditorTutorials",
      Qe = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xe = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Re = null,
      Le = null;
    const me = new Set,
      he = new Set;
    let ue = null;
    const He = new Set,
      Xe = new Set;

    function de() {
      Xe.forEach((ee => {
        ee()
      }))
    }

    function Ve() {
      if (!Re) {
        const ee = Me.k.getItem(se);
        Re = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return Re
    }

    function Fe(ee) {
      const Pe = Ve();
      Pe[ee] || (Re = {
        ...Pe,
        [ee]: !0
      }, Me.k.setItem(se, Re))
    }

    function Se(ee) {
      return "docsOverview" === ee ? ye : "aiHelperOverview" === ee ? Ye : Le ? qe[Le] : []
    }

    function Ze(ee) {
      return ("worldCodeButton" !== ee || !Ve().worldCodeIntroShown) && !He.has(ee)
    }

    function je(ee) {
      var Pe;
      return (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee ? ue.stepsDone : me
    }

    function Ke(ee, Pe) {
      if (! function(ee) {
          return ue ? ue.name === ee : "welcome" === ee
        }(ee) || !Ze(Pe) || je(ee).has(Pe)) return !1;
      if (ue) return !0;
      const Ne = Qe[Pe];
      return Ne ? !Ve()[Ne] || he.has(Pe) : !Ve()[xe[ee]]
    }

    function ze(ee) {
      var Pe;
      return null !== (Pe = Se(ee).find((Pe => Ke(ee, Pe)))) && void 0 !== Pe ? Pe : null
    }

    function We(ee) {
      var Pe;
      Fe(xe[ee]), (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee && (ue = null)
    }

    function ke(ee) {
      const Pe = (ue ? [ue.name] : ["welcome", "docsOverview"]).find((Pe => ze(Pe) === ee));
      if (!Pe) return;
      je(Pe).add(ee);
      const Ne = Qe[ee];
      Ne && (Fe(Ne), ue || he.add(ee)), null === ze(Pe) && We(Pe), de()
    }

    function De(ee, Pe) {
      const Ne = Se(ee),
        Me = je(ee);
      for (let qe = Ne.indexOf(Pe) - 1; qe >= 0; qe--)
        if (Me.has(Ne[qe]) && Ze(Ne[qe])) return Ne[qe];
      return null
    }

    function Je(ee, Pe) {
      return null !== De(ee, Pe)
    }

    function ve(ee, Pe) {
      const Ne = De(ee, Pe);
      Ne && (je(ee).delete(Ne), de())
    }

    function pe(ee) {
      We(ee), "welcome" === ee && Se("welcome").forEach((ee => {
        const Pe = Qe[ee];
        Pe && Fe(Pe)
      })), de()
    }

    function Ae(ee) {
      ue = {
        name: ee,
        stepsDone: new Set
      }, de()
    }

    function ne() {
      (ue || 0 !== me.size || 0 !== he.size) && (ue = null, me.clear(), he.clear(), de())
    }

    function Ue(ee, Pe) {
      const Ne = Pe ? ee : Le === ee ? null : Le;
      Ne !== Le && (Le = Ne, de())
    }

    function we(ee, Pe) {
      He.has(ee) === Pe && (Pe ? He.delete(ee) : He.add(ee), de())
    }

    function Ee(ee) {
      return Xe.add(ee), () => {
        Xe.delete(ee)
      }
    }
  },
  9994: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);