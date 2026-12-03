export const id = 222;
export const ids = [222];
export const modules = {
  11285: (II, RI, sI) => {
    sI.d(RI, {
      c: () => VI,
      e: () => DI,
      i: () => mI
    });
    var WI = sI(73),
      QI = sI(4338),
      TI = sI(1368),
      eI = sI.n(TI),
      gI = sI(2543),
      MI = sI(2739),
      OI = sI(2728),
      lI = sI(2765),
      AI = sI(1872),
      cI = sI(2134),
      zI = sI(2313),
      JI = sI(2528),
      qI = sI(4827),
      XI = sI(4340),
      wI = sI(1468),
      EI = sI(921),
      kI = sI(2707),
      bI = sI(1829),
      xI = sI(2726),
      SI = sI(2763),
      HI = sI(1388),
      pI = sI(1575);

    function vI() {
      (0, kI.d)({
        titleKey: "payments:logInToRestore"
      })
    }

    function KI(II) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: II
      }
    }
    const rI = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      dI = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      jI = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: KI("nothing")
      },
      nI = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      ZI = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: KI("check_failed")
      },
      LI = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      CI = {
        ...rI,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      FI = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function iI(II) {
      return II instanceof QI.b && "storeBusy" === II.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", II), (0, qI.d)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function mI() {
      const II = (0, XI.usePageBillingClient)(),
        {
          userContext: RI
        } = (0, HI.b)(),
        sI = (0, lI.e)(),
        [QI, TI] = (0, WI.useState)(!1),
        [eI, gI] = (0, WI.useState)(null),
        JI = (0, SI.b)(),
        wI = RI.isLoggedIn();
      (0, WI.useEffect)((() => {
        gI(null)
      }), [wI]);
      const kI = RI => II.restorePurchases().then((II => {
          const sI = function(II, RI) {
            switch (II.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return RI;
              case "restored":
                return II.heldByCaller ? ((0, qI.d)(), II.loginRequired ? CI : rI) : II.loginRequired ? LI : RI
            }
          }(II, RI);
          return sI === LI && vI(), sI
        }), iI),
        bI = async function(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return wI || II ? kI(wI ? dI : RI) : (null === sI && vI(), sI)
        }, xI = async () => {
          if (await Promise.all([cI.appBridge.ready, zI.b, wI ? null : EI.e.untilKnown()]), !JI.current) return null;
          const II = EI.e.keepsGuestLogin();
          if (!wI && II && !EI.e.letsGuestsBuy()) return FI;
          const WI = MI.g.isAvailable(RI) ? sI : null;
          return null !== WI ? (async (II, RI) => {
            const sI = await MI.g.find(!1),
              WI = "ok" in sI ? sI.ok : null;
            if (null !== WI && (!wI || WI.current.replaceable)) {
              const RI = WI.accounts.filter((RI => RI.accountId !== II));
              if (RI.length > 0) return (0, AI.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, OI.k)({
                kind: "account",
                verified: {
                  ...WI,
                  accounts: RI
                },
                byStoreAccount: !0
              }, II), null
            }
            if (null !== WI) return bI(RI, nI, nI);
            const QI = "error" in sI && "unavailable" !== sI.error;
            return bI(RI, QI ? ZI : jI)
          })(WI, II) : bI(II, jI)
        };
      return {
        restoring: QI,
        notice: eI,
        restore: () => {
          TI(!0), gI(null), xI().then(gI).finally((() => {
            TI(!1)
          }))
        }
      }
    }

    function VI(II) {
      let {
        restoring: RI,
        notice: sI,
        restore: QI
      } = II;
      const {
        t: TI
      } = (0, wI.H)(), MI = (0, JI.usePurchasesAllowed)(), OI = (0, JI.getBillingStore)(), lI = (0, WI.useRef)(null);
      return (0, WI.useEffect)((() => {
        var II;
        null === (II = lI.current) || void 0 === II || II.scrollIntoView({
          block: "nearest"
        })
      }), [sI]), MI && (0, gI.c)(OI) ? (0, pI.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, pI.jsx)(bI.k, {
          className: "RestorePurchasesButton",
          loading: RI,
          onClick: QI,
          children: TI("payments:restorePurchases")
        }), null !== sI && (0, pI.jsxs)("div", {
          ref: lI,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== sI.key && (0, pI.jsx)("span", {
            className: eI()({
              RestorePurchasesFailed: "failed" === sI.tone,
              RestorePurchasesInfo: "info" === sI.tone
            }),
            children: TI(sI.key)
          }), void 0 !== sI.login && (0, pI.jsxs)(pI.Fragment, {
            children: [null !== sI.key && " ", (0, pI.jsxs)("span", {
              className: eI()({
                RestorePurchasesLoginBelow: "failed" === sI.tone
              }),
              children: [null !== sI.login.lead && (0, pI.jsxs)(pI.Fragment, {
                children: [TI(sI.login.lead), " "]
              }), (0, pI.jsx)(xI.e, {
                onClick: vI,
                analyticsClick: {
                  id: "restore.log_in",
                  value: sI.login.value
                },
                children: TI(sI.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function DI() {
      return (0, pI.jsx)(VI, {
        ...mI()
      })
    }
  },
  11288: (II, RI, sI) => {
    sI.d(RI, {
      b: () => vI,
      d: () => pI
    });
    var WI = sI(709),
      QI = sI(1468),
      TI = sI(4393),
      eI = sI(1747),
      gI = sI(5656),
      MI = sI(11294),
      OI = sI(1368),
      lI = sI.n(OI),
      AI = sI(73),
      cI = sI(3462),
      zI = sI(1575);

    function JI(II, RI, sI) {
      return "times" === RI.unit ? II("store:benefitTimes", {
        count: sI
      }) : sI.toLocaleString()
    }
    const qI = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function XI() {
      const {
        t: II
      } = (0, QI.H)(), RI = function() {
        const [II, RI] = (0, AI.useState)(cI.l);
        return (0, AI.useEffect)((() => (0, cI.n)(RI)), []), II
      }(), sI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        RI && function(II) {
          var RI;
          let sI = null !== (RI = null === II || void 0 === II ? void 0 : II.parentElement) && void 0 !== RI ? RI : null;
          for (; sI && !(["auto", "scroll"].includes(getComputedStyle(sI).overflowY) && sI.scrollHeight > sI.clientHeight + 1);) sI = sI.parentElement;
          if (!II || !sI) return;
          const WI = II.getBoundingClientRect(),
            QI = sI.getBoundingClientRect(),
            TI = sI.scrollTop + WI.top - QI.top - (sI.clientHeight - WI.height) / 2;
          sI.scrollTo({
            top: TI,
            behavior: "smooth"
          })
        }(sI.current)
      }), [RI]), (0, zI.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, zI.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: II("store:benefitsTitle")
        }), (0, zI.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: cI.b.map((WI => {
            const {
              titleKey: QI,
              alsoKey: TI
            } = qI[WI];
            return (0, zI.jsxs)("section", {
              "data-group": WI,
              className: lI()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !QI
              }),
              children: [QI && (0, zI.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [II(QI), TI && (0, zI.jsx)("small", {
                  children: II(TI)
                })]
              }), (0, zI.jsx)("ul", {
                children: cI.d.filter((II => II.group === WI)).map((WI => {
                  const QI = WI.id === (null === RI || void 0 === RI ? void 0 : RI.id);
                  return (0, zI.jsxs)("li", {
                    ref: QI ? sI : void 0,
                    className: lI()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: QI
                    }),
                    children: [(0, zI.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, zI.jsx)(eI.b, {
                        name: WI.icon
                      })
                    }), (0, zI.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, zI.jsx)("b", {
                        children: II(WI.nameKey)
                      }), WI.whereKey && (0, zI.jsx)("small", {
                        children: II(WI.whereKey)
                      })]
                    }), (0, zI.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: JI(II, WI, WI.free)
                    }), (0, zI.jsx)(eI.b, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, zI.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: JI(II, WI, WI.hyper)
                    })]
                  }, QI ? `${WI.id}-${RI.seq}` : WI.id)
                }))
              })]
            }, WI)
          }))
        })]
      })
    }
    var wI = sI(4390),
      EI = sI(3711);
    const kI = 4;

    function bI(II, RI) {
      return II.tiers.flatMap((II => {
        var sI;
        return null !== (sI = II[RI]) && void 0 !== sI ? sI : []
      }))
    }

    function xI(II) {
      const RI = bI(II, "hyper");
      return RI.filter((II => "cosmetic" === II.kind && !(0, TI.x)(II, RI)))
    }

    function SI(II, RI) {
      const sI = bI(II, RI).find((II => "xpBoost" === II.kind));
      return "xpBoost" === (null === sI || void 0 === sI ? void 0 : sI.kind) ? sI.multiplier : null
    }

    function HI(II) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, zI.jsx)(MI.g, {
          text: II("store:colourfulNames")
        }),
        detail: II("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: II("store:perkCapes"),
        detail: II("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: II("store:perkNametag", {
          rank: II((0, EI.k)(WI.d.id).nameKey)
        }),
        detail: II("store:perkNametagDetail")
      }]
    }

    function pI() {
      const {
        t: II
      } = (0, QI.H)(), RI = cI.d.filter((II => "homes" !== II.id && "protectors" !== II.id)).length, sI = [{
        id: "gameLimits",
        icon: "house",
        title: II("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: II("store:perkBattlePassTrack")
      }, ...HI(II), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: II("store:perkNoAdvertsAndMore", {
          count: RI
        })
      }];
      return (0, zI.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: sI.map((II => (0, zI.jsxs)("li", {
          children: [(0, zI.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, zI.jsx)(eI.b, {
              name: II.icon
            })
          }), II.title]
        }, II.id)))
      })
    }

    function vI() {
      const {
        t: II
      } = (0, QI.H)(), RI = [...HI(II), {
        id: "noAdverts",
        icon: "eye-slash",
        title: II("store:perkNoAdverts"),
        detail: II("store:perkNoAdvertsDetail")
      }];
      return (0, zI.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, zI.jsx)(XI, {}), (0, zI.jsx)(KI, {}), RI.map((II => (0, zI.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, zI.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, zI.jsx)(eI.b, {
              name: II.icon
            })
          }), (0, zI.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, zI.jsx)("b", {
              children: II.title
            }), (0, zI.jsx)("small", {
              children: II.detail
            })]
          })]
        }, II.id)))]
      })
    }

    function KI() {
      const {
        t: II,
        selectedLanguage: RI
      } = (0, QI.H)(), sI = (0, wI.h)(Date.now()), WI = function(II) {
        return xI(II).filter((II => null !== (0, TI.q)(II) || null !== (0, TI.s)(II))).reverse()
      }(sI).slice(0, kI), MI = xI(sI).length - WI.length, OI = SI(sI, "hyper"), lI = SI(sI, "free"), AI = (0, QI.f)(RI.code, "store:battlePassTiersEnds", sI.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, zI.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, zI.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, zI.jsx)(eI.b, {
            name: "crown"
          })
        }), (0, zI.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, zI.jsx)("b", {
            children: II("store:battlePassSeason", {
              season: (0, TI.u)(II, sI.seasonId)
            })
          }), (0, zI.jsx)("small", {
            children: II("store:battlePassTiersEnds", {
              tiers: sI.tierCount,
              date: AI
            })
          })]
        }), (0, zI.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": WI.length + (MI > 0 ? 1 : 0)
          },
          children: [WI.map((II => (0, zI.jsx)(gI.e, {
            reward: II,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, II.id))), MI > 0 && (0, zI.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: II("store:battlePassMore", {
              count: MI
            })
          })]
        }), (0, zI.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== OI && null !== lI && (0, zI.jsxs)("li", {
            children: [(0, zI.jsx)(eI.b, {
              name: "angles-up"
            }), II("store:battlePassXp", {
              multiplier: OI,
              freeMultiplier: lI
            })]
          }), (0, zI.jsxs)("li", {
            children: [(0, zI.jsx)(eI.b, {
              name: "lock-open"
            }), II("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11278: (II, RI, sI) => {
    sI.d(RI, {
      c: () => VI
    });
    var WI = sI(73),
      QI = sI(709),
      TI = sI(2528),
      eI = sI(4806),
      gI = sI(117),
      MI = sI(1468),
      OI = sI(4860),
      lI = sI(4865),
      AI = sI(11285),
      cI = sI(1829),
      zI = sI(4190),
      JI = sI(157),
      qI = sI(1703),
      XI = sI(1845),
      wI = sI(1575);

    function EI() {
      const {
        t: II
      } = (0, MI.H)();
      return (0, wI.jsx)("div", {
        className: "SmallTextBold",
        children: II("payments:legalDocumentLoadFailed")
      })
    }
    const kI = (0, WI.lazy)((() => (0, zI.d)(Promise.all([sI.e(145), sI.e(747)]).then((() => sI(8287))), (II => II.default), EI))),
      bI = (0, WI.lazy)((() => (0, zI.d)(sI.e(148).then((() => sI(8299))), (II => II.default), EI))),
      xI = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function SI(II, RI) {
      II.preventDefault(), qI.NotificationProvider.showCustomPopup({
        body: (0, wI.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, wI.jsx)(WI.Suspense, {
            fallback: (0, wI.jsx)(XI.b, {}),
            children: (0, wI.jsx)(RI, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function HI(II) {
      let {
        price: RI,
        perks: sI
      } = II;
      const {
        t: WI
      } = (0, MI.H)();
      return (0, wI.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [sI, (0, wI.jsx)("div", {
          className: "SmallTextLight",
          children: WI("payments:subscriptionRenewsMonthly", {
            price: RI
          })
        }), (0, wI.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === JI.siteUsed && (0, wI.jsx)("a", {
            href: xI,
            target: "_blank",
            rel: "noreferrer",
            children: WI("payments:appleTermsOfUse")
          }), "mobileIos" !== JI.siteUsed && (0, wI.jsx)("a", {
            href: "/terms-of-service",
            onClick: II => {
              SI(II, bI)
            },
            children: WI("homePage:termsOfService")
          }), (0, wI.jsx)("a", {
            href: "/privacy-policy",
            onClick: II => {
              SI(II, kI)
            },
            children: WI("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var pI = sI(11288),
      vI = sI(3542);

    function KI(II) {
      return null === II.displayPrice ? II.price : null
    }
    var rI = sI(4971),
      dI = sI(3711),
      jI = sI(3464),
      nI = sI(4979),
      ZI = sI(4811),
      LI = sI(4340),
      CI = sI(1394),
      FI = sI(2763),
      iI = sI(1388);

    function mI(II) {
      const {
        userContext: RI,
        isUserContextUpdating: sI
      } = (0, iI.b)(), {
        purchaseUnderWay: QI,
        notice: TI,
        subscribe: gI,
        subscriptionsRecordedLater: MI
      } = (0, ZI.e)(), OI = (0, LI.usePageBillingEligible)(RI), [lI, AI] = (0, WI.useState)(null), [cI, zI] = (0, WI.useState)(0), JI = (0, FI.b)(), qI = RI !== CI.NULL_USER_CONTEXT, XI = null !== lI && lI.loadedFor === RI ? lI : null, wI = null !== XI && XI.eligible !== OI, EI = null === XI || wI ? null : XI.offer, kI = null === TI || void 0 === TI ? void 0 : TI.pendingIntentId, bI = (0, WI.useRef)({
        userContext: RI,
        isUserContextUpdating: sI
      });

      function xI() {
        zI((II => II + 1))
      }
      return bI.current = {
        userContext: RI,
        isUserContextUpdating: sI
      }, (0, WI.useEffect)((() => {
        wI && xI()
      }), [wI, XI]), (0, WI.useEffect)((() => {
        if (!qI) return;
        let sI = !1;
        return async function(II, RI) {
          const {
            offering: sI
          } = await (0, LI.getBillingClient)().getOfferings(II), WI = LI.pageBilling.isAccountAndPlatformBillingEligible(RI), QI = null === sI || void 0 === sI ? void 0 : sI.packages.find(eI.isPricedPackage);
          return void 0 === QI ? {
            loadedFor: RI,
            eligible: WI,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: RI,
            eligible: WI,
            offer: {
              kind: "loaded",
              pkg: QI,
              preview: WI ? await (0, nI.f)(QI.productId) : {
                kind: "none"
              }
            }
          }
        }(II, RI).catch((sI => (console.error(`Billing: loading the ${II} subscription or its preview failed:`, sI), {
          loadedFor: RI,
          eligible: LI.pageBilling.isAccountAndPlatformBillingEligible(RI),
          offer: {
            kind: "loadFailed"
          }
        }))).then((II => {
          sI || AI((sI => "loadFailed" === II.offer.kind && null !== sI && sI.loadedFor === RI && sI.eligible === II.eligible ? {
            ...sI
          } : II))
        })), () => {
          sI = !0
        }
      }), [II, RI, qI, cI, MI]), {
        offer: EI,
        purchaseUnderWay: QI,
        notice: TI,
        pendingIntentId: kI,
        mountedRef: JI,
        checkOut: async function(II, sI) {
          const WI = bI.current,
            QI = WI.isUserContextUpdating ? await CI.userContextManager.getCurrentUserContext().catch((II => (console.error("Billing: reading the login to subscribe for failed:", II), null))) : WI.userContext;
          if (!JI.current) return;
          if (QI !== RI) return void xI();
          const TI = await gI(II, OI, sI);
          JI.current && ("unknownPackage" === TI.kind && AI({
            loadedFor: RI,
            eligible: OI,
            offer: {
              kind: "unavailable"
            }
          }), xI())
        }
      }
    }

    function VI(II) {
      let {
        onOfferedChange: RI,
        labelKey: sI,
        gold: WI,
        source: QI
      } = II;
      return (0, TI.usePurchasesAllowed)() && (0, TI.subscriptionsSold)() ? (0, wI.jsx)(DI, {
        onOfferedChange: RI,
        labelKey: sI,
        gold: WI,
        source: QI
      }) : null
    }

    function DI(II) {
      let {
        onOfferedChange: RI,
        labelKey: sI = "payments:subscribeContinue",
        gold: TI = !1,
        source: zI
      } = II;
      const {
        t: JI
      } = (0, MI.H)(), qI = TI ? cI.s : cI.z, {
        offer: XI,
        purchaseUnderWay: EI,
        notice: kI,
        pendingIntentId: bI,
        mountedRef: xI,
        checkOut: SI
      } = mI((0, dI.k)(QI.d.id).placementId), [nI, ZI] = (0, WI.useState)(!1), {
        bundles: LI
      } = (0, eI.useBillingOfferings)("gemShop"), CI = null === XI || "loaded" === XI.kind && "refused" !== XI.preview.kind;
      if ((0, WI.useEffect)((() => {
          RI(CI)
        }), [CI]), null === XI || "unavailable" === XI.kind) return null;
      if ("loadFailed" === XI.kind) return (0, wI.jsx)(lI.f, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: FI,
        preview: iI
      } = XI;
      if ("refused" === iI.kind) return (0, wI.jsx)(lI.f, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(iI.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const VI = (0, OI.d)(FI),
        DI = function(II, RI) {
          const sI = null === RI || void 0 === RI ? void 0 : RI.find((II => II.sku === vI.i[0].sku));
          if (!sI) return 0;
          const WI = KI(II),
            TI = KI(sI.package);
          if (!WI || !TI || WI.currency !== TI.currency) return 0;
          const eI = QI.d.premiumCurrencyPrice * TI.amount / sI.amount;
          return Math.max(0, Math.floor(100 * (1 - WI.amount / eI) + 1e-9))
        }(FI, LI);
      return (0, wI.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: II => {
          II.stopPropagation()
        },
        children: [(0, wI.jsx)(lI.f, {
          notice: kI,
          className: "SmallTextBold"
        }), (null === kI || void 0 === kI ? void 0 : kI.offersRestore) && (0, wI.jsx)(AI.e, {}), (0, wI.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, wI.jsx)(qI, {
            className: "StoreSubscribeButton",
            isShiny: TI,
            onClick: () => {
              !async function(II, RI) {
                if ("refund" === RI.kind) {
                  ZI(!0);
                  const II = await (0, rI.e)(RI);
                  if (!xI.current) return;
                  if (ZI(!1), !II) return
                }
                await SI(II, null !== zI && void 0 !== zI ? zI : (0, jI.j)())
              }(FI, iI)
            },
            disabled: void 0 !== bI,
            loading: EI || nI,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, wI.jsx)("span", {
              className: "StoreCtaLabel",
              children: JI(sI, {
                price: VI
              })
            })
          }), DI > 0 && (0, wI.jsx)("span", {
            className: "StoreSubscribeSave",
            children: JI("payments:subscribeSave", {
              percent: DI
            })
          })]
        }), (0, gI.isMobileApp)() && (0, wI.jsx)(HI, {
          price: VI,
          perks: (0, wI.jsx)(pI.d, {})
        })]
      })
    }
  },
  11294: (II, RI, sI) => {
    sI.d(RI, {
      c: () => FI,
      g: () => nI,
      k: () => LI,
      m: () => jI,
      o: () => dI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(724),
      gI = sI(1969),
      MI = sI(3714),
      OI = sI(1468),
      lI = sI(3681),
      AI = sI(1829),
      cI = sI(4788),
      zI = sI(3807),
      JI = sI(3467),
      qI = sI(1747),
      XI = sI(3533),
      wI = sI(4177),
      EI = sI(5501),
      kI = sI(4369),
      bI = sI(3469),
      xI = sI(5018),
      SI = sI(5023),
      HI = sI(4967),
      pI = sI(4952),
      vI = sI(3711),
      KI = sI(1575);
    const rI = [eI.u.yellow, eI.u.green, eI.u.aqua, eI.u.blue, eI.u.purple, eI.u.red];

    function dI(II) {
      return "needsRecipient" === II || "lookingUp" === II || "gift" === II || "recipientOwns" === II || "recipientSharesOwned" === II || "recipientSubscribed" === II
    }

    function jI(II) {
      const {
        onKeyDown: RI,
        ...sI
      } = (0, AI._)();
      return {
        ...sI,
        "aria-label": II,
        onKeyDown: II => {
          II.target === II.currentTarget && (null === RI || void 0 === RI || RI(II))
        }
      }
    }

    function nI(II) {
      let {
        text: RI
      } = II;
      return (0, KI.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(RI).map(((II, RI) => (0, KI.jsx)("span", {
          style: {
            color: rI[RI % rI.length]
          },
          children: II
        }, RI)))
      })
    }
    const ZI = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function LI(II) {
      let {
        state: RI,
        item: sI,
        price: WI,
        busy: QI,
        highlight: eI = !1,
        secondary: gI = !1,
        onAct: MI,
        onNeedRecipient: cI
      } = II;
      const {
        t: JI
      } = (0, OI.H)(), wI = "superRank" === sI ? (0, vI.r)(Date.now()).product.days : null, EI = "superRank" === sI && "hyper" === (0, vI.p)(Date.now()).look ? AI.z : AI.s, kI = gI ? AI.k : EI, bI = II => null === wI ? JI(II ? "general:gift" : "general:buy") : JI(II ? "store:giftDays" : "store:buyDays", {
        days: wI
      }), xI = (II, RI) => {
        const sI = (0, KI.jsxs)(KI.Fragment, {
          children: [null === II && (0, KI.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== II && (0, KI.jsx)("span", {
            className: "StoreCtaLabel",
            title: II,
            children: II
          })]
        });
        return null !== wI ? (0, KI.jsxs)(KI.Fragment, {
          children: [RI && (0, KI.jsx)("span", {
            className: "StoreCtaIcon",
            children: RI
          }), sI, (0, KI.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, KI.jsx)(zI.c, {
              amount: WI
            })]
          })]
        }) : (0, KI.jsxs)(KI.Fragment, {
          children: [(0, KI.jsxs)("span", {
            className: "StoreCtaLead",
            children: [sI, "\xb7"]
          }), (0, KI.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [RI, (0, KI.jsx)(zI.c, {
              amount: WI
            })]
          })]
        })
      };
      let SI;
      switch (RI) {
        case "pending":
          SI = (0, KI.jsx)(EI, {
            className: "StoreCtaButton",
            disabled: !0,
            children: xI(null)
          });
          break;
        case "owned":
          SI = (0, KI.jsx)(AI.k, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, lI.d)("store")
            },
            children: (0, KI.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, KI.jsx)(qI.b, {
                name: "shirt"
              }), " ", JI("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          SI = (0, KI.jsx)(EI, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, KI.jsx)("span", {
              className: "StoreCtaLabel",
              children: JI(ZI[RI])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          SI = (0, KI.jsx)(EI, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === RI || null === WI,
            loading: "lookingUp" === RI || QI,
            onClick: MI,
            analyticsClick: {
              id: "store.gift",
              value: sI
            },
            children: xI(bI(!0), XI.d)
          });
          break;
        case "buy":
        case "recharge":
          SI = (0, KI.jsx)(kI, {
            className: "StoreCtaButton",
            loading: QI,
            disabled: null === WI,
            onClick: MI,
            analyticsClick: {
              id: "store.buy",
              value: sI
            },
            children: xI(bI(!1))
          })
      }
      return (0, KI.jsx)("div", {
        className: TI()("StoreCta", {
          StoreCtaHighlight: eI,
          StoreCtaLabelFirst: null !== wI
        }),
        onClick: II => {
          II.stopPropagation(), "needsRecipient" === RI && cI()
        },
        children: SI
      })
    }
    const CI = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function FI(II) {
      var RI;
      let {
        pack: sI,
        state: QI,
        busy: eI,
        onOpen: lI,
        onAct: AI,
        onNeedRecipient: zI
      } = II;
      const {
        t: XI
      } = (0, OI.H)(), vI = gI.e[sI], rI = cI.k[sI], nI = (0, JI.m)(sI), ZI = (0, WI.useRef)(null);
      (0, xI.h)(sI, ZI);
      const FI = dI(QI),
        iI = null !== (RI = vI.displayName) && void 0 !== RI ? RI : sI,
        mI = (0, EI.e)((() => {
          (0, wI.f)();
          const II = (0, xI.d)(sI);
          void 0 !== II && (0, bI.i)((0, xI.b)(II))
        })),
        [VI] = (0, WI.useState)(kI.i);
      return (0, KI.jsxs)("div", {
        className: TI()("StoreTile StorePackTile", CI[vI.tier], {
          StorePackTileOwned: "owned" === QI,
          StorePackTileRecipientOwns: "recipientOwns" === QI,
          StoreTileGift: FI
        }),
        ...jI(iI),
        ref: ZI,
        "data-store-item": sI,
        onClick: lI,
        onPointerMove: II => {
          "mouse" !== II.pointerType || 0 === II.movementX && 0 === II.movementY || VI || mI.start()
        },
        onPointerLeave: mI.cancel,
        children: [rI && (0, KI.jsx)(rI, {
          simple: !0
        }), (0, KI.jsx)("div", {
          className: "StorePackCharacters",
          children: nI.map((II => (0, KI.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,JI.e)(II)})`
            }
          }, II)))
        }), (0, KI.jsx)("div", {
          className: "StoreTileScrim"
        }), FI && (0, KI.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, KI.jsx)(pI.c, {
          pack: sI,
          className: TI()({
            PackAnimatedBadgeBesideRibbon: FI
          })
        }), (0, KI.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, KI.jsx)("div", {
            className: "StoreTileTitle",
            children: iI
          }), (0, KI.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, KI.jsx)(SI.d, {
              tier: vI.tier
            }), " \xb7 ", (0, HI.d)(XI, sI), "owned" === QI && (0, KI.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, KI.jsx)(qI.b, {
                name: "check"
              }), " ", XI("general:owned")]
            })]
          }), (0, KI.jsx)(LI, {
            state: QI,
            item: sI,
            price: (0, MI.f)(sI),
            busy: eI,
            onAct: AI,
            onNeedRecipient: zI
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);