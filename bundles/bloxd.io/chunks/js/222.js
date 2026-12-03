export const id = 222;
export const ids = [222];
export const modules = {
  11282: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => kU,
      f: () => BU,
      h: () => IU
    });
    var tU = FU(55),
      aU = FU(4400),
      gU = FU(1331),
      pU = FU.n(gU),
      nU = FU(2506),
      NU = FU(2705),
      dU = FU(2695),
      AU = FU(2741),
      oU = FU(1833),
      WU = FU(2085),
      KU = FU(2264),
      xU = FU(2497),
      LU = FU(4911),
      eU = FU(4403),
      bU = FU(1424),
      qU = FU(884),
      CU = FU(2673),
      vU = FU(1796),
      iU = FU(2691),
      sU = FU(2734),
      GU = FU(1342),
      PU = FU(1548);

    function hU() {
      (0, CU.b)({
        titleKey: "payments:logInToRestore"
      })
    }

    function EU(UU) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: UU
      }
    }
    const yU = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      cU = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      zU = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: EU("nothing")
      },
      JU = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      SU = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: EU("check_failed")
      },
      ZU = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      jU = {
        ...yU,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      QU = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function rU(UU) {
      return UU instanceof aU.b && "storeBusy" === UU.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", UU), (0, LU.f)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function IU() {
      const UU = (0, eU.usePageBillingClient)(),
        {
          userContext: uU
        } = (0, GU.b)(),
        FU = (0, AU.d)(),
        [aU, gU] = (0, tU.useState)(!1),
        [pU, nU] = (0, tU.useState)(null),
        xU = (0, sU.c)(),
        bU = uU.isLoggedIn();
      (0, tU.useEffect)((() => {
        nU(null)
      }), [bU]);
      const CU = uU => UU.restorePurchases().then((UU => {
          const FU = function(UU, uU) {
            switch (UU.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return uU;
              case "restored":
                return UU.heldByCaller ? ((0, LU.f)(), UU.loginRequired ? jU : yU) : UU.loginRequired ? ZU : uU
            }
          }(UU, uU);
          return FU === ZU && hU(), FU
        }), rU),
        vU = async function(UU, uU) {
          let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return bU || UU ? CU(bU ? cU : uU) : (null === FU && hU(), FU)
        }, iU = async () => {
          if (await Promise.all([WU.appBridge.ready, KU.b, bU ? null : qU.c.untilKnown()]), !xU.current) return null;
          const UU = qU.c.keepsGuestLogin();
          if (!bU && UU && !qU.c.letsGuestsBuy()) return QU;
          const tU = NU.e.isAvailable(uU) ? FU : null;
          return null !== tU ? (async (UU, uU) => {
            const FU = await NU.e.find(!1),
              tU = "ok" in FU ? FU.ok : null;
            if (null !== tU && (!bU || tU.current.replaceable)) {
              const uU = tU.accounts.filter((uU => uU.accountId !== UU));
              if (uU.length > 0) return (0, oU.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, dU.i)({
                kind: "account",
                verified: {
                  ...tU,
                  accounts: uU
                },
                byStoreAccount: !0
              }, UU), null
            }
            if (null !== tU) return vU(uU, JU, JU);
            const aU = "error" in FU && "unavailable" !== FU.error;
            return vU(uU, aU ? SU : zU)
          })(tU, UU) : vU(UU, zU)
        };
      return {
        restoring: aU,
        notice: pU,
        restore: () => {
          gU(!0), nU(null), iU().then(nU).finally((() => {
            gU(!1)
          }))
        }
      }
    }

    function kU(UU) {
      let {
        restoring: uU,
        notice: FU,
        restore: aU
      } = UU;
      const {
        t: gU
      } = (0, bU.C)(), NU = (0, xU.usePurchasesAllowed)(), dU = (0, xU.getBillingStore)(), AU = (0, tU.useRef)(null);
      return (0, tU.useEffect)((() => {
        var UU;
        null === (UU = AU.current) || void 0 === UU || UU.scrollIntoView({
          block: "nearest"
        })
      }), [FU]), NU && (0, nU.e)(dU) ? (0, PU.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, PU.jsx)(vU.j, {
          className: "RestorePurchasesButton",
          loading: uU,
          onClick: aU,
          children: gU("payments:restorePurchases")
        }), null !== FU && (0, PU.jsxs)("div", {
          ref: AU,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== FU.key && (0, PU.jsx)("span", {
            className: pU()({
              RestorePurchasesFailed: "failed" === FU.tone,
              RestorePurchasesInfo: "info" === FU.tone
            }),
            children: gU(FU.key)
          }), void 0 !== FU.login && (0, PU.jsxs)(PU.Fragment, {
            children: [null !== FU.key && " ", (0, PU.jsxs)("span", {
              className: pU()({
                RestorePurchasesLoginBelow: "failed" === FU.tone
              }),
              children: [null !== FU.login.lead && (0, PU.jsxs)(PU.Fragment, {
                children: [gU(FU.login.lead), " "]
              }), (0, PU.jsx)(iU.d, {
                onClick: hU,
                analyticsClick: {
                  id: "restore.log_in",
                  value: FU.login.value
                },
                children: gU(FU.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function BU() {
      return (0, PU.jsx)(kU, {
        ...IU()
      })
    }
  },
  11288: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => hU,
      d: () => PU
    });
    var tU = FU(692),
      aU = FU(1424),
      gU = FU(4459),
      pU = FU(1712),
      nU = FU(5703),
      NU = FU(11293),
      dU = FU(1331),
      AU = FU.n(dU),
      oU = FU(55),
      WU = FU(3452),
      KU = FU(1548);

    function xU(UU, uU, FU) {
      return "times" === uU.unit ? UU("store:benefitTimes", {
        count: FU
      }) : FU.toLocaleString()
    }
    const LU = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function eU() {
      const {
        t: UU
      } = (0, aU.C)(), uU = function() {
        const [UU, uU] = (0, oU.useState)(WU.n);
        return (0, oU.useEffect)((() => (0, WU.o)(uU)), []), UU
      }(), FU = (0, oU.useRef)(null);
      return (0, oU.useEffect)((() => {
        uU && function(UU) {
          var uU;
          let FU = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.parentElement) && void 0 !== uU ? uU : null;
          for (; FU && !(["auto", "scroll"].includes(getComputedStyle(FU).overflowY) && FU.scrollHeight > FU.clientHeight + 1);) FU = FU.parentElement;
          if (!UU || !FU) return;
          const tU = UU.getBoundingClientRect(),
            aU = FU.getBoundingClientRect(),
            gU = FU.scrollTop + tU.top - aU.top - (FU.clientHeight - tU.height) / 2;
          FU.scrollTo({
            top: gU,
            behavior: "smooth"
          })
        }(FU.current)
      }), [uU]), (0, KU.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, KU.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: UU("store:benefitsTitle")
        }), (0, KU.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: WU.d.map((tU => {
            const {
              titleKey: aU,
              alsoKey: gU
            } = LU[tU];
            return (0, KU.jsxs)("section", {
              "data-group": tU,
              className: AU()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !aU
              }),
              children: [aU && (0, KU.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [UU(aU), gU && (0, KU.jsx)("small", {
                  children: UU(gU)
                })]
              }), (0, KU.jsx)("ul", {
                children: WU.f.filter((UU => UU.group === tU)).map((tU => {
                  const aU = tU.id === (null === uU || void 0 === uU ? void 0 : uU.id);
                  return (0, KU.jsxs)("li", {
                    ref: aU ? FU : void 0,
                    className: AU()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: aU
                    }),
                    children: [(0, KU.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, KU.jsx)(pU.c, {
                        name: tU.icon
                      })
                    }), (0, KU.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, KU.jsx)("b", {
                        children: UU(tU.nameKey)
                      }), tU.whereKey && (0, KU.jsx)("small", {
                        children: UU(tU.whereKey)
                      })]
                    }), (0, KU.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: xU(UU, tU, tU.free)
                    }), (0, KU.jsx)(pU.c, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, KU.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: xU(UU, tU, tU.hyper)
                    })]
                  }, aU ? `${tU.id}-${uU.seq}` : tU.id)
                }))
              })]
            }, tU)
          }))
        })]
      })
    }
    var bU = FU(4457),
      qU = FU(3721);
    const CU = 4;

    function vU(UU, uU) {
      return UU.tiers.flatMap((UU => {
        var FU;
        return null !== (FU = UU[uU]) && void 0 !== FU ? FU : []
      }))
    }

    function iU(UU) {
      const uU = vU(UU, "hyper");
      return uU.filter((UU => "cosmetic" === UU.kind && !(0, gU.N)(UU, uU)))
    }

    function sU(UU, uU) {
      const FU = vU(UU, uU).find((UU => "xpBoost" === UU.kind));
      return "xpBoost" === (null === FU || void 0 === FU ? void 0 : FU.kind) ? FU.multiplier : null
    }

    function GU(UU) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, KU.jsx)(NU.d, {
          text: UU("store:colourfulNames")
        }),
        detail: UU("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: UU("store:perkCapes"),
        detail: UU("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: UU("store:perkNametag", {
          rank: UU((0, qU.j)(tU.f.id).nameKey)
        }),
        detail: UU("store:perkNametagDetail")
      }]
    }

    function PU() {
      const {
        t: UU
      } = (0, aU.C)(), uU = WU.f.filter((UU => "homes" !== UU.id && "protectors" !== UU.id)).length, FU = [{
        id: "gameLimits",
        icon: "house",
        title: UU("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: UU("store:perkBattlePassTrack")
      }, ...GU(UU), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: UU("store:perkNoAdvertsAndMore", {
          count: uU
        })
      }];
      return (0, KU.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: FU.map((UU => (0, KU.jsxs)("li", {
          children: [(0, KU.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, KU.jsx)(pU.c, {
              name: UU.icon
            })
          }), UU.title]
        }, UU.id)))
      })
    }

    function hU() {
      const {
        t: UU
      } = (0, aU.C)(), uU = [...GU(UU), {
        id: "noAdverts",
        icon: "eye-slash",
        title: UU("store:perkNoAdverts"),
        detail: UU("store:perkNoAdvertsDetail")
      }];
      return (0, KU.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, KU.jsx)(eU, {}), (0, KU.jsx)(EU, {}), uU.map((UU => (0, KU.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, KU.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, KU.jsx)(pU.c, {
              name: UU.icon
            })
          }), (0, KU.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, KU.jsx)("b", {
              children: UU.title
            }), (0, KU.jsx)("small", {
              children: UU.detail
            })]
          })]
        }, UU.id)))]
      })
    }

    function EU() {
      const {
        t: UU,
        selectedLanguage: uU
      } = (0, aU.C)(), FU = (0, bU.h)(Date.now()), tU = function(UU) {
        return iU(UU).filter((UU => null !== (0, gU.B)(UU) || null !== (0, gU.F)(UU))).reverse()
      }(FU).slice(0, CU), NU = iU(FU).length - tU.length, dU = sU(FU, "hyper"), AU = sU(FU, "free"), oU = (0, aU.e)(uU.code, "store:battlePassTiersEnds", FU.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, KU.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, KU.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, KU.jsx)(pU.c, {
            name: "crown"
          })
        }), (0, KU.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, KU.jsx)("b", {
            children: UU("store:battlePassSeason", {
              season: (0, gU.J)(UU, FU.seasonId)
            })
          }), (0, KU.jsx)("small", {
            children: UU("store:battlePassTiersEnds", {
              tiers: FU.tierCount,
              date: oU
            })
          })]
        }), (0, KU.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": tU.length + (NU > 0 ? 1 : 0)
          },
          children: [tU.map((UU => (0, KU.jsx)(nU.f, {
            reward: UU,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, UU.id))), NU > 0 && (0, KU.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: UU("store:battlePassMore", {
              count: NU
            })
          })]
        }), (0, KU.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== dU && null !== AU && (0, KU.jsxs)("li", {
            children: [(0, KU.jsx)(pU.c, {
              name: "angles-up"
            }), UU("store:battlePassXp", {
              multiplier: dU,
              freeMultiplier: AU
            })]
          }), (0, KU.jsxs)("li", {
            children: [(0, KU.jsx)(pU.c, {
              name: "lock-open"
            }), UU("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11276: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => kU
    });
    var tU = FU(55),
      aU = FU(692),
      gU = FU(2497),
      pU = FU(4899),
      nU = FU(101),
      NU = FU(1424),
      dU = FU(4940),
      AU = FU(4946),
      oU = FU(11282),
      WU = FU(1796),
      KU = FU(4228),
      xU = FU(147),
      LU = FU(1667),
      eU = FU(1811),
      bU = FU(1548);

    function qU() {
      const {
        t: UU
      } = (0, NU.C)();
      return (0, bU.jsx)("div", {
        className: "SmallTextBold",
        children: UU("payments:legalDocumentLoadFailed")
      })
    }
    const CU = (0, tU.lazy)((() => (0, KU.b)(Promise.all([FU.e(145), FU.e(747)]).then((() => FU(8206))), (UU => UU.default), qU))),
      vU = (0, tU.lazy)((() => (0, KU.b)(FU.e(148).then((() => FU(8228))), (UU => UU.default), qU))),
      iU = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function sU(UU, uU) {
      UU.preventDefault(), LU.NotificationProvider.showCustomPopup({
        body: (0, bU.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, bU.jsx)(tU.Suspense, {
            fallback: (0, bU.jsx)(eU.d, {}),
            children: (0, bU.jsx)(uU, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function GU(UU) {
      let {
        price: uU,
        perks: FU
      } = UU;
      const {
        t: tU
      } = (0, NU.C)();
      return (0, bU.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [FU, (0, bU.jsx)("div", {
          className: "SmallTextLight",
          children: tU("payments:subscriptionRenewsMonthly", {
            price: uU
          })
        }), (0, bU.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === xU.siteUsed && (0, bU.jsx)("a", {
            href: iU,
            target: "_blank",
            rel: "noreferrer",
            children: tU("payments:appleTermsOfUse")
          }), "mobileIos" !== xU.siteUsed && (0, bU.jsx)("a", {
            href: "/terms-of-service",
            onClick: UU => {
              sU(UU, vU)
            },
            children: tU("homePage:termsOfService")
          }), (0, bU.jsx)("a", {
            href: "/privacy-policy",
            onClick: UU => {
              sU(UU, CU)
            },
            children: tU("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var PU = FU(11288),
      hU = FU(3552);

    function EU(UU) {
      return null === UU.displayPrice ? UU.price : null
    }
    var yU = FU(5038),
      cU = FU(3721),
      zU = FU(3458),
      JU = FU(5047),
      SU = FU(4902),
      ZU = FU(4403),
      jU = FU(1345),
      QU = FU(2734),
      rU = FU(1342);

    function IU(UU) {
      const {
        userContext: uU,
        isUserContextUpdating: FU
      } = (0, rU.b)(), {
        purchaseUnderWay: aU,
        notice: gU,
        subscribe: nU,
        subscriptionsRecordedLater: NU
      } = (0, SU.c)(), dU = (0, ZU.usePageBillingEligible)(uU), [AU, oU] = (0, tU.useState)(null), [WU, KU] = (0, tU.useState)(0), xU = (0, QU.c)(), LU = uU !== jU.NULL_USER_CONTEXT, eU = null !== AU && AU.loadedFor === uU ? AU : null, bU = null !== eU && eU.eligible !== dU, qU = null === eU || bU ? null : eU.offer, CU = null === gU || void 0 === gU ? void 0 : gU.pendingIntentId, vU = (0, tU.useRef)({
        userContext: uU,
        isUserContextUpdating: FU
      });

      function iU() {
        KU((UU => UU + 1))
      }
      return vU.current = {
        userContext: uU,
        isUserContextUpdating: FU
      }, (0, tU.useEffect)((() => {
        bU && iU()
      }), [bU, eU]), (0, tU.useEffect)((() => {
        if (!LU) return;
        let FU = !1;
        return async function(UU, uU) {
          const {
            offering: FU
          } = await (0, ZU.getBillingClient)().getOfferings(UU), tU = ZU.pageBilling.isAccountAndPlatformBillingEligible(uU), aU = null === FU || void 0 === FU ? void 0 : FU.packages.find(pU.isPricedPackage);
          return void 0 === aU ? {
            loadedFor: uU,
            eligible: tU,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: uU,
            eligible: tU,
            offer: {
              kind: "loaded",
              pkg: aU,
              preview: tU ? await (0, JU.g)(aU.productId) : {
                kind: "none"
              }
            }
          }
        }(UU, uU).catch((FU => (console.error(`Billing: loading the ${UU} subscription or its preview failed:`, FU), {
          loadedFor: uU,
          eligible: ZU.pageBilling.isAccountAndPlatformBillingEligible(uU),
          offer: {
            kind: "loadFailed"
          }
        }))).then((UU => {
          FU || oU((FU => "loadFailed" === UU.offer.kind && null !== FU && FU.loadedFor === uU && FU.eligible === UU.eligible ? {
            ...FU
          } : UU))
        })), () => {
          FU = !0
        }
      }), [UU, uU, LU, WU, NU]), {
        offer: qU,
        purchaseUnderWay: aU,
        notice: gU,
        pendingIntentId: CU,
        mountedRef: xU,
        checkOut: async function(UU, FU) {
          const tU = vU.current,
            aU = tU.isUserContextUpdating ? await jU.userContextManager.getCurrentUserContext().catch((UU => (console.error("Billing: reading the login to subscribe for failed:", UU), null))) : tU.userContext;
          if (!xU.current) return;
          if (aU !== uU) return void iU();
          const gU = await nU(UU, dU, FU);
          xU.current && ("unknownPackage" === gU.kind && oU({
            loadedFor: uU,
            eligible: dU,
            offer: {
              kind: "unavailable"
            }
          }), iU())
        }
      }
    }

    function kU(UU) {
      let {
        onOfferedChange: uU,
        labelKey: FU,
        gold: tU,
        source: aU
      } = UU;
      return (0, gU.usePurchasesAllowed)() && (0, gU.subscriptionsSold)() ? (0, bU.jsx)(BU, {
        onOfferedChange: uU,
        labelKey: FU,
        gold: tU,
        source: aU
      }) : null
    }

    function BU(UU) {
      let {
        onOfferedChange: uU,
        labelKey: FU = "payments:subscribeContinue",
        gold: gU = !1,
        source: KU
      } = UU;
      const {
        t: xU
      } = (0, NU.C)(), LU = gU ? WU.r : WU.z, {
        offer: eU,
        purchaseUnderWay: qU,
        notice: CU,
        pendingIntentId: vU,
        mountedRef: iU,
        checkOut: sU
      } = IU((0, cU.j)(aU.f.id).placementId), [JU, SU] = (0, tU.useState)(!1), {
        bundles: ZU
      } = (0, pU.useBillingOfferings)("gemShop"), jU = null === eU || "loaded" === eU.kind && "refused" !== eU.preview.kind;
      if ((0, tU.useEffect)((() => {
          uU(jU)
        }), [jU]), null === eU || "unavailable" === eU.kind) return null;
      if ("loadFailed" === eU.kind) return (0, bU.jsx)(AU.c, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: QU,
        preview: rU
      } = eU;
      if ("refused" === rU.kind) return (0, bU.jsx)(AU.c, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(rU.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const kU = (0, dU.h)(QU),
        BU = function(UU, uU) {
          const FU = null === uU || void 0 === uU ? void 0 : uU.find((UU => UU.sku === hU.i[0].sku));
          if (!FU) return 0;
          const tU = EU(UU),
            gU = EU(FU.package);
          if (!tU || !gU || tU.currency !== gU.currency) return 0;
          const pU = aU.f.premiumCurrencyPrice * gU.amount / FU.amount;
          return Math.max(0, Math.floor(100 * (1 - tU.amount / pU) + 1e-9))
        }(QU, ZU);
      return (0, bU.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: UU => {
          UU.stopPropagation()
        },
        children: [(0, bU.jsx)(AU.c, {
          notice: CU,
          className: "SmallTextBold"
        }), (null === CU || void 0 === CU ? void 0 : CU.offersRestore) && (0, bU.jsx)(oU.f, {}), (0, bU.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, bU.jsx)(LU, {
            className: "StoreSubscribeButton",
            isShiny: gU,
            onClick: () => {
              !async function(UU, uU) {
                if ("refund" === uU.kind) {
                  SU(!0);
                  const UU = await (0, yU.b)(uU);
                  if (!iU.current) return;
                  if (SU(!1), !UU) return
                }
                await sU(UU, null !== KU && void 0 !== KU ? KU : (0, zU.h)())
              }(QU, rU)
            },
            disabled: void 0 !== vU,
            loading: qU || JU,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, bU.jsx)("span", {
              className: "StoreCtaLabel",
              children: xU(FU, {
                price: kU
              })
            })
          }), BU > 0 && (0, bU.jsx)("span", {
            className: "StoreSubscribeSave",
            children: xU("payments:subscribeSave", {
              percent: BU
            })
          })]
        }), (0, nU.isMobileApp)() && (0, bU.jsx)(GU, {
          price: kU,
          perks: (0, bU.jsx)(PU.d, {})
        })]
      })
    }
  },
  11293: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => QU,
      d: () => JU,
      e: () => ZU,
      i: () => zU,
      j: () => cU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(703),
      nU = FU(1900),
      NU = FU(3728),
      dU = FU(1424),
      AU = FU(3699),
      oU = FU(1796),
      WU = FU(4874),
      KU = FU(3826),
      xU = FU(3467),
      LU = FU(1712),
      eU = FU(3547),
      bU = FU(4220),
      qU = FU(5580),
      CU = FU(4435),
      vU = FU(3472),
      iU = FU(5067),
      sU = FU(5069),
      GU = FU(5032),
      PU = FU(5017),
      hU = FU(3721),
      EU = FU(1548);
    const yU = [pU.A.yellow, pU.A.green, pU.A.aqua, pU.A.blue, pU.A.purple, pU.A.red];

    function cU(UU) {
      return "needsRecipient" === UU || "lookingUp" === UU || "gift" === UU || "recipientOwns" === UU || "recipientSharesOwned" === UU || "recipientSubscribed" === UU
    }

    function zU(UU) {
      const {
        onKeyDown: uU,
        ...FU
      } = (0, oU.ib)();
      return {
        ...FU,
        "aria-label": UU,
        onKeyDown: UU => {
          UU.target === UU.currentTarget && (null === uU || void 0 === uU || uU(UU))
        }
      }
    }

    function JU(UU) {
      let {
        text: uU
      } = UU;
      return (0, EU.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(uU).map(((UU, uU) => (0, EU.jsx)("span", {
          style: {
            color: yU[uU % yU.length]
          },
          children: UU
        }, uU)))
      })
    }
    const SU = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function ZU(UU) {
      let {
        state: uU,
        item: FU,
        price: tU,
        busy: aU,
        highlight: pU = !1,
        secondary: nU = !1,
        onAct: NU,
        onNeedRecipient: WU
      } = UU;
      const {
        t: xU
      } = (0, dU.C)(), bU = "superRank" === FU ? (0, hU.m)(Date.now()).product.days : null, qU = "superRank" === FU && "hyper" === (0, hU.l)(Date.now()).look ? oU.z : oU.r, CU = nU ? oU.j : qU, vU = UU => null === bU ? xU(UU ? "general:gift" : "general:buy") : xU(UU ? "store:giftDays" : "store:buyDays", {
        days: bU
      }), iU = (UU, uU) => {
        const FU = (0, EU.jsxs)(EU.Fragment, {
          children: [null === UU && (0, EU.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== UU && (0, EU.jsx)("span", {
            className: "StoreCtaLabel",
            title: UU,
            children: UU
          })]
        });
        return null !== bU ? (0, EU.jsxs)(EU.Fragment, {
          children: [uU && (0, EU.jsx)("span", {
            className: "StoreCtaIcon",
            children: uU
          }), FU, (0, EU.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, EU.jsx)(KU.d, {
              amount: tU
            })]
          })]
        }) : (0, EU.jsxs)(EU.Fragment, {
          children: [(0, EU.jsxs)("span", {
            className: "StoreCtaLead",
            children: [FU, "\xb7"]
          }), (0, EU.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [uU, (0, EU.jsx)(KU.d, {
              amount: tU
            })]
          })]
        })
      };
      let sU;
      switch (uU) {
        case "pending":
          sU = (0, EU.jsx)(qU, {
            className: "StoreCtaButton",
            disabled: !0,
            children: iU(null)
          });
          break;
        case "owned":
          sU = (0, EU.jsx)(oU.j, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, AU.e)("store")
            },
            children: (0, EU.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, EU.jsx)(LU.c, {
                name: "shirt"
              }), " ", xU("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          sU = (0, EU.jsx)(qU, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, EU.jsx)("span", {
              className: "StoreCtaLabel",
              children: xU(SU[uU])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          sU = (0, EU.jsx)(qU, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === uU || null === tU,
            loading: "lookingUp" === uU || aU,
            onClick: NU,
            analyticsClick: {
              id: "store.gift",
              value: FU
            },
            children: iU(vU(!0), eU.b)
          });
          break;
        case "buy":
        case "recharge":
          sU = (0, EU.jsx)(CU, {
            className: "StoreCtaButton",
            loading: aU,
            disabled: null === tU,
            onClick: NU,
            analyticsClick: {
              id: "store.buy",
              value: FU
            },
            children: iU(vU(!1))
          })
      }
      return (0, EU.jsx)("div", {
        className: gU()("StoreCta", {
          StoreCtaHighlight: pU,
          StoreCtaLabelFirst: null !== bU
        }),
        onClick: UU => {
          UU.stopPropagation(), "needsRecipient" === uU && WU()
        },
        children: sU
      })
    }
    const jU = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function QU(UU) {
      var uU;
      let {
        pack: FU,
        state: aU,
        busy: pU,
        onOpen: AU,
        onAct: oU,
        onNeedRecipient: KU
      } = UU;
      const {
        t: eU
      } = (0, dU.C)(), hU = nU.e[FU], yU = WU.l[FU], JU = (0, xU.q)(FU), SU = (0, tU.useRef)(null);
      (0, iU.m)(FU, SU);
      const QU = cU(aU),
        rU = null !== (uU = hU.displayName) && void 0 !== uU ? uU : FU,
        IU = (0, qU.b)((() => {
          (0, bU.e)();
          const UU = (0, iU.f)(FU);
          void 0 !== UU && (0, vU.f)((0, iU.c)(UU))
        })),
        [kU] = (0, tU.useState)(CU.i);
      return (0, EU.jsxs)("div", {
        className: gU()("StoreTile StorePackTile", jU[hU.tier], {
          StorePackTileOwned: "owned" === aU,
          StorePackTileRecipientOwns: "recipientOwns" === aU,
          StoreTileGift: QU
        }),
        ...zU(rU),
        ref: SU,
        "data-store-item": FU,
        onClick: AU,
        onPointerMove: UU => {
          "mouse" !== UU.pointerType || 0 === UU.movementX && 0 === UU.movementY || kU || IU.start()
        },
        onPointerLeave: IU.cancel,
        children: [yU && (0, EU.jsx)(yU, {
          simple: !0
        }), (0, EU.jsx)("div", {
          className: "StorePackCharacters",
          children: JU.map((UU => (0, EU.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,xU.i)(UU)})`
            }
          }, UU)))
        }), (0, EU.jsx)("div", {
          className: "StoreTileScrim"
        }), QU && (0, EU.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, EU.jsx)(PU.b, {
          pack: FU,
          className: gU()({
            PackAnimatedBadgeBesideRibbon: QU
          })
        }), (0, EU.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, EU.jsx)("div", {
            className: "StoreTileTitle",
            children: rU
          }), (0, EU.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, EU.jsx)(sU.e, {
              tier: hU.tier
            }), " \xb7 ", (0, GU.c)(eU, FU), "owned" === aU && (0, EU.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, EU.jsx)(LU.c, {
                name: "check"
              }), " ", eU("general:owned")]
            })]
          }), (0, EU.jsx)(ZU, {
            state: aU,
            item: FU,
            price: (0, NU.d)(FU),
            busy: pU,
            onAct: oU,
            onNeedRecipient: KU
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);