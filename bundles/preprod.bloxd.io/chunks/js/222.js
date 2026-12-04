export const id = 222;
export const ids = [222];
export const modules = {
  11260: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => lF,
      g: () => HF,
      k: () => yF
    });
    var KF = IF(83),
      sF = IF(4247),
      AF = IF(1294),
      uF = IF.n(AF),
      iF = IF(2402),
      bF = IF(2592),
      oF = IF(2582),
      rF = IF(2613),
      GF = IF(1745),
      kF = IF(1967),
      QF = IF(2132),
      YF = IF(2387),
      zF = IF(4737),
      BF = IF(4252),
      JF = IF(1393),
      SF = IF(1177),
      VF = IF(2564),
      tF = IF(1714),
      RF = IF(2578),
      pF = IF(2607),
      fF = IF(1316),
      MF = IF(1490);

    function eF() {
      (0, VF.f)({
        titleKey: "payments:logInToRestore"
      })
    }

    function DF(FF) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: FF
      }
    }
    const LF = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      CF = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      xF = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: DF("nothing")
      },
      aF = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      qF = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: DF("check_failed")
      },
      PF = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      TF = {
        ...LF,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      dF = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function XF(FF) {
      return FF instanceof sF.d && "storeBusy" === FF.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", FF), (0, zF.d)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function yF() {
      const FF = (0, BF.usePageBillingClient)(),
        {
          userContext: cF
        } = (0, fF.e)(),
        IF = (0, rF.c)(),
        [sF, AF] = (0, KF.useState)(!1),
        [uF, iF] = (0, KF.useState)(null),
        YF = (0, pF.c)(),
        JF = cF.isLoggedIn();
      (0, KF.useEffect)((() => {
        iF(null)
      }), [JF]);
      const VF = cF => FF.restorePurchases().then((FF => {
          const IF = function(FF, cF) {
            switch (FF.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return cF;
              case "restored":
                return FF.heldByCaller ? ((0, zF.d)(), FF.loginRequired ? TF : LF) : FF.loginRequired ? PF : cF
            }
          }(FF, cF);
          return IF === PF && eF(), IF
        }), XF),
        tF = async function(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return JF || FF ? VF(JF ? CF : cF) : (null === IF && eF(), IF)
        }, RF = async () => {
          if (await Promise.all([kF.appBridge.ready, QF.c, JF ? null : SF.d.untilKnown()]), !YF.current) return null;
          const FF = SF.d.keepsGuestLogin();
          if (!JF && FF && !SF.d.letsGuestsBuy()) return dF;
          const KF = bF.c.isAvailable(cF) ? IF : null;
          return null !== KF ? (async (FF, cF) => {
            const IF = await bF.c.find(!1),
              KF = "ok" in IF ? IF.ok : null;
            if (null !== KF && (!JF || KF.current.replaceable)) {
              const cF = KF.accounts.filter((cF => cF.accountId !== FF));
              if (cF.length > 0) return (0, GF.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, oF.i)({
                kind: "account",
                verified: {
                  ...KF,
                  accounts: cF
                },
                byStoreAccount: !0
              }, FF), null
            }
            if (null !== KF) return tF(cF, aF, aF);
            const sF = "error" in IF && "unavailable" !== IF.error;
            return tF(cF, sF ? qF : xF)
          })(KF, FF) : tF(FF, xF)
        };
      return {
        restoring: sF,
        notice: uF,
        restore: () => {
          AF(!0), iF(null), RF().then(iF).finally((() => {
            AF(!1)
          }))
        }
      }
    }

    function lF(FF) {
      let {
        restoring: cF,
        notice: IF,
        restore: sF
      } = FF;
      const {
        t: AF
      } = (0, JF.F)(), bF = (0, YF.usePurchasesAllowed)(), oF = (0, YF.getBillingStore)(), rF = (0, KF.useRef)(null);
      return (0, KF.useEffect)((() => {
        var FF;
        null === (FF = rF.current) || void 0 === FF || FF.scrollIntoView({
          block: "nearest"
        })
      }), [IF]), bF && (0, iF.d)(oF) ? (0, MF.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, MF.jsx)(tF.h, {
          className: "RestorePurchasesButton",
          loading: cF,
          onClick: sF,
          children: AF("payments:restorePurchases")
        }), null !== IF && (0, MF.jsxs)("div", {
          ref: rF,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== IF.key && (0, MF.jsx)("span", {
            className: uF()({
              RestorePurchasesFailed: "failed" === IF.tone,
              RestorePurchasesInfo: "info" === IF.tone
            }),
            children: AF(IF.key)
          }), void 0 !== IF.login && (0, MF.jsxs)(MF.Fragment, {
            children: [null !== IF.key && " ", (0, MF.jsxs)("span", {
              className: uF()({
                RestorePurchasesLoginBelow: "failed" === IF.tone
              }),
              children: [null !== IF.login.lead && (0, MF.jsxs)(MF.Fragment, {
                children: [AF(IF.login.lead), " "]
              }), (0, MF.jsx)(RF.d, {
                onClick: eF,
                analyticsClick: {
                  id: "restore.log_in",
                  value: IF.login.value
                },
                children: AF(IF.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function HF() {
      return (0, MF.jsx)(lF, {
        ...yF()
      })
    }
  },
  11263: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => eF,
      e: () => MF
    });
    var KF = IF(709),
      sF = IF(1393),
      AF = IF(4320),
      uF = IF(1625),
      iF = IF(5482),
      bF = IF(11266),
      oF = IF(1294),
      rF = IF.n(oF),
      GF = IF(83),
      kF = IF(3365),
      QF = IF(1490);

    function YF(FF, cF, IF) {
      return "times" === cF.unit ? FF("store:benefitTimes", {
        count: IF
      }) : IF.toLocaleString()
    }
    const zF = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function BF() {
      const {
        t: FF
      } = (0, sF.F)(), cF = function() {
        const [FF, cF] = (0, GF.useState)(kF.n);
        return (0, GF.useEffect)((() => (0, kF.p)(cF)), []), FF
      }(), IF = (0, GF.useRef)(null);
      return (0, GF.useEffect)((() => {
        cF && function(FF) {
          var cF;
          let IF = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== cF ? cF : null;
          for (; IF && !(["auto", "scroll"].includes(getComputedStyle(IF).overflowY) && IF.scrollHeight > IF.clientHeight + 1);) IF = IF.parentElement;
          if (!FF || !IF) return;
          const KF = FF.getBoundingClientRect(),
            sF = IF.getBoundingClientRect(),
            AF = IF.scrollTop + KF.top - sF.top - (IF.clientHeight - KF.height) / 2;
          IF.scrollTo({
            top: AF,
            behavior: "smooth"
          })
        }(IF.current)
      }), [cF]), (0, QF.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, QF.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: FF("store:benefitsTitle")
        }), (0, QF.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: kF.c.map((KF => {
            const {
              titleKey: sF,
              alsoKey: AF
            } = zF[KF];
            return (0, QF.jsxs)("section", {
              "data-group": KF,
              className: rF()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !sF
              }),
              children: [sF && (0, QF.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [FF(sF), AF && (0, QF.jsx)("small", {
                  children: FF(AF)
                })]
              }), (0, QF.jsx)("ul", {
                children: kF.e.filter((FF => FF.group === KF)).map((KF => {
                  const sF = KF.id === (null === cF || void 0 === cF ? void 0 : cF.id);
                  return (0, QF.jsxs)("li", {
                    ref: sF ? IF : void 0,
                    className: rF()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: sF
                    }),
                    children: [(0, QF.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, QF.jsx)(uF.b, {
                        name: KF.icon
                      })
                    }), (0, QF.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, QF.jsx)("b", {
                        children: FF(KF.nameKey)
                      }), KF.whereKey && (0, QF.jsx)("small", {
                        children: FF(KF.whereKey)
                      })]
                    }), (0, QF.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: YF(FF, KF, KF.free)
                    }), (0, QF.jsx)(uF.b, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, QF.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: YF(FF, KF, KF.hyper)
                    })]
                  }, sF ? `${KF.id}-${cF.seq}` : KF.id)
                }))
              })]
            }, KF)
          }))
        })]
      })
    }
    var JF = IF(4316),
      SF = IF(3629);
    const VF = 4;

    function tF(FF, cF) {
      return FF.tiers.flatMap((FF => {
        var IF;
        return null !== (IF = FF[cF]) && void 0 !== IF ? IF : []
      }))
    }

    function RF(FF) {
      const cF = tF(FF, "hyper");
      return cF.filter((FF => "cosmetic" === FF.kind && !(0, AF.D)(FF, cF)))
    }

    function pF(FF, cF) {
      const IF = tF(FF, cF).find((FF => "xpBoost" === FF.kind));
      return "xpBoost" === (null === IF || void 0 === IF ? void 0 : IF.kind) ? IF.multiplier : null
    }

    function fF(FF) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, QF.jsx)(bF.h, {
          text: FF("store:colourfulNames")
        }),
        detail: FF("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: FF("store:perkCapes"),
        detail: FF("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: FF("store:perkNametag", {
          rank: FF((0, SF.r)(KF.f.id).nameKey)
        }),
        detail: FF("store:perkNametagDetail")
      }]
    }

    function MF() {
      const {
        t: FF
      } = (0, sF.F)(), cF = kF.e.filter((FF => "homes" !== FF.id && "protectors" !== FF.id)).length, IF = [{
        id: "gameLimits",
        icon: "house",
        title: FF("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: FF("store:perkBattlePassTrack")
      }, ...fF(FF), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: FF("store:perkNoAdvertsAndMore", {
          count: cF
        })
      }];
      return (0, QF.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: IF.map((FF => (0, QF.jsxs)("li", {
          children: [(0, QF.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, QF.jsx)(uF.b, {
              name: FF.icon
            })
          }), FF.title]
        }, FF.id)))
      })
    }

    function eF() {
      const {
        t: FF
      } = (0, sF.F)(), cF = [...fF(FF), {
        id: "noAdverts",
        icon: "eye-slash",
        title: FF("store:perkNoAdverts"),
        detail: FF("store:perkNoAdvertsDetail")
      }];
      return (0, QF.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, QF.jsx)(BF, {}), (0, QF.jsx)(DF, {}), cF.map((FF => (0, QF.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, QF.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, QF.jsx)(uF.b, {
              name: FF.icon
            })
          }), (0, QF.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, QF.jsx)("b", {
              children: FF.title
            }), (0, QF.jsx)("small", {
              children: FF.detail
            })]
          })]
        }, FF.id)))]
      })
    }

    function DF() {
      const {
        t: FF,
        selectedLanguage: cF
      } = (0, sF.F)(), IF = (0, JF.h)(Date.now()), KF = function(FF) {
        return RF(FF).filter((FF => null !== (0, AF.w)(FF) || null !== (0, AF.x)(FF))).reverse()
      }(IF).slice(0, VF), bF = RF(IF).length - KF.length, oF = pF(IF, "hyper"), rF = pF(IF, "free"), GF = (0, sF.g)(cF.code, "store:battlePassTiersEnds", IF.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, QF.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, QF.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, QF.jsx)(uF.b, {
            name: "crown"
          })
        }), (0, QF.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, QF.jsx)("b", {
            children: FF("store:battlePassSeason", {
              season: (0, AF.z)(FF, IF.seasonId)
            })
          }), (0, QF.jsx)("small", {
            children: FF("store:battlePassTiersEnds", {
              tiers: IF.tierCount,
              date: GF
            })
          })]
        }), (0, QF.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": KF.length + (bF > 0 ? 1 : 0)
          },
          children: [KF.map((FF => (0, QF.jsx)(iF.d, {
            reward: FF,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, FF.id))), bF > 0 && (0, QF.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: FF("store:battlePassMore", {
              count: bF
            })
          })]
        }), (0, QF.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== oF && null !== rF && (0, QF.jsxs)("li", {
            children: [(0, QF.jsx)(uF.b, {
              name: "angles-up"
            }), FF("store:battlePassXp", {
              multiplier: oF,
              freeMultiplier: rF
            })]
          }), (0, QF.jsxs)("li", {
            children: [(0, QF.jsx)(uF.b, {
              name: "lock-open"
            }), FF("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11253: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => lF
    });
    var KF = IF(83),
      sF = IF(709),
      AF = IF(2387),
      uF = IF(4724),
      iF = IF(120),
      bF = IF(1393),
      oF = IF(4772),
      rF = IF(4774),
      GF = IF(11260),
      kF = IF(1714),
      QF = IF(4094),
      YF = IF(810),
      zF = IF(1590),
      BF = IF(1722),
      JF = IF(1490);

    function SF() {
      const {
        t: FF
      } = (0, bF.F)();
      return (0, JF.jsx)("div", {
        className: "SmallTextBold",
        children: FF("payments:legalDocumentLoadFailed")
      })
    }
    const VF = (0, KF.lazy)((() => (0, QF.d)(Promise.all([IF.e(145), IF.e(746)]).then((() => IF(8348))), (FF => FF.default), SF))),
      tF = (0, KF.lazy)((() => (0, QF.d)(IF.e(148).then((() => IF(8359))), (FF => FF.default), SF))),
      RF = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function pF(FF, cF) {
      FF.preventDefault(), zF.NotificationProvider.showCustomPopup({
        body: (0, JF.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, JF.jsx)(KF.Suspense, {
            fallback: (0, JF.jsx)(BF.b, {}),
            children: (0, JF.jsx)(cF, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function fF(FF) {
      let {
        price: cF,
        perks: IF
      } = FF;
      const {
        t: KF
      } = (0, bF.F)();
      return (0, JF.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [IF, (0, JF.jsx)("div", {
          className: "SmallTextLight",
          children: KF("payments:subscriptionRenewsMonthly", {
            price: cF
          })
        }), (0, JF.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === YF.siteUsed && (0, JF.jsx)("a", {
            href: RF,
            target: "_blank",
            rel: "noreferrer",
            children: KF("payments:appleTermsOfUse")
          }), "mobileIos" !== YF.siteUsed && (0, JF.jsx)("a", {
            href: "/terms-of-service",
            onClick: FF => {
              pF(FF, tF)
            },
            children: KF("homePage:termsOfService")
          }), (0, JF.jsx)("a", {
            href: "/privacy-policy",
            onClick: FF => {
              pF(FF, VF)
            },
            children: KF("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var MF = IF(11263),
      eF = IF(3400);

    function DF(FF) {
      return null === FF.displayPrice ? FF.price : null
    }
    var LF = IF(4844),
      CF = IF(3629),
      xF = IF(3368),
      aF = IF(4847),
      qF = IF(4728),
      PF = IF(4252),
      TF = IF(1322),
      dF = IF(2607),
      XF = IF(1316);

    function yF(FF) {
      const {
        userContext: cF,
        isUserContextUpdating: IF
      } = (0, XF.e)(), {
        purchaseUnderWay: sF,
        notice: AF,
        subscribe: iF,
        subscriptionsRecordedLater: bF
      } = (0, qF.d)(), oF = (0, PF.usePageBillingEligible)(cF), [rF, GF] = (0, KF.useState)(null), [kF, QF] = (0, KF.useState)(0), YF = (0, dF.c)(), zF = cF !== TF.NULL_USER_CONTEXT, BF = null !== rF && rF.loadedFor === cF ? rF : null, JF = null !== BF && BF.eligible !== oF, SF = null === BF || JF ? null : BF.offer, VF = null === AF || void 0 === AF ? void 0 : AF.pendingIntentId, tF = (0, KF.useRef)({
        userContext: cF,
        isUserContextUpdating: IF
      });

      function RF() {
        QF((FF => FF + 1))
      }
      return tF.current = {
        userContext: cF,
        isUserContextUpdating: IF
      }, (0, KF.useEffect)((() => {
        JF && RF()
      }), [JF, BF]), (0, KF.useEffect)((() => {
        if (!zF) return;
        let IF = !1;
        return async function(FF, cF) {
          const {
            offering: IF
          } = await (0, PF.getBillingClient)().getOfferings(FF), KF = PF.pageBilling.isAccountAndPlatformBillingEligible(cF), sF = null === IF || void 0 === IF ? void 0 : IF.packages.find(uF.isPricedPackage);
          return void 0 === sF ? {
            loadedFor: cF,
            eligible: KF,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: cF,
            eligible: KF,
            offer: {
              kind: "loaded",
              pkg: sF,
              preview: KF ? await (0, aF.f)(sF.productId) : {
                kind: "none"
              }
            }
          }
        }(FF, cF).catch((IF => (console.error(`Billing: loading the ${FF} subscription or its preview failed:`, IF), {
          loadedFor: cF,
          eligible: PF.pageBilling.isAccountAndPlatformBillingEligible(cF),
          offer: {
            kind: "loadFailed"
          }
        }))).then((FF => {
          IF || GF((IF => "loadFailed" === FF.offer.kind && null !== IF && IF.loadedFor === cF && IF.eligible === FF.eligible ? {
            ...IF
          } : FF))
        })), () => {
          IF = !0
        }
      }), [FF, cF, zF, kF, bF]), {
        offer: SF,
        purchaseUnderWay: sF,
        notice: AF,
        pendingIntentId: VF,
        mountedRef: YF,
        checkOut: async function(FF, IF) {
          const KF = tF.current,
            sF = KF.isUserContextUpdating ? await TF.userContextManager.getCurrentUserContext().catch((FF => (console.error("Billing: reading the login to subscribe for failed:", FF), null))) : KF.userContext;
          if (!YF.current) return;
          if (sF !== cF) return void RF();
          const AF = await iF(FF, oF, IF);
          YF.current && ("unknownPackage" === AF.kind && GF({
            loadedFor: cF,
            eligible: oF,
            offer: {
              kind: "unavailable"
            }
          }), RF())
        }
      }
    }

    function lF(FF) {
      let {
        onOfferedChange: cF,
        labelKey: IF,
        gold: KF,
        source: sF
      } = FF;
      return (0, AF.usePurchasesAllowed)() && (0, AF.subscriptionsSold)() ? (0, JF.jsx)(HF, {
        onOfferedChange: cF,
        labelKey: IF,
        gold: KF,
        source: sF
      }) : null
    }

    function HF(FF) {
      let {
        onOfferedChange: cF,
        labelKey: IF = "payments:subscribeContinue",
        gold: AF = !1,
        source: QF
      } = FF;
      const {
        t: YF
      } = (0, bF.F)(), zF = AF ? kF.m : kF.q, {
        offer: BF,
        purchaseUnderWay: SF,
        notice: VF,
        pendingIntentId: tF,
        mountedRef: RF,
        checkOut: pF
      } = yF((0, CF.r)(sF.f.id).placementId), [aF, qF] = (0, KF.useState)(!1), {
        bundles: PF
      } = (0, uF.useBillingOfferings)("gemShop"), TF = null === BF || "loaded" === BF.kind && "refused" !== BF.preview.kind;
      if ((0, KF.useEffect)((() => {
          cF(TF)
        }), [TF]), null === BF || "unavailable" === BF.kind) return null;
      if ("loadFailed" === BF.kind) return (0, JF.jsx)(rF.e, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: dF,
        preview: XF
      } = BF;
      if ("refused" === XF.kind) return (0, JF.jsx)(rF.e, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(XF.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const lF = (0, oF.f)(dF),
        HF = function(FF, cF) {
          const IF = null === cF || void 0 === cF ? void 0 : cF.find((FF => FF.sku === eF.n[0].sku));
          if (!IF) return 0;
          const KF = DF(FF),
            AF = DF(IF.package);
          if (!KF || !AF || KF.currency !== AF.currency) return 0;
          const uF = sF.f.premiumCurrencyPrice * AF.amount / IF.amount;
          return Math.max(0, Math.floor(100 * (1 - KF.amount / uF) + 1e-9))
        }(dF, PF);
      return (0, JF.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: FF => {
          FF.stopPropagation()
        },
        children: [(0, JF.jsx)(rF.e, {
          notice: VF,
          className: "SmallTextBold"
        }), (null === VF || void 0 === VF ? void 0 : VF.offersRestore) && (0, JF.jsx)(GF.g, {}), (0, JF.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, JF.jsx)(zF, {
            className: "StoreSubscribeButton",
            isShiny: AF,
            onClick: () => {
              !async function(FF, cF) {
                if ("refund" === cF.kind) {
                  qF(!0);
                  const FF = await (0, LF.c)(cF);
                  if (!RF.current) return;
                  if (qF(!1), !FF) return
                }
                await pF(FF, null !== QF && void 0 !== QF ? QF : (0, xF.f)())
              }(dF, XF)
            },
            disabled: void 0 !== tF,
            loading: SF || aF,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, JF.jsx)("span", {
              className: "StoreCtaLabel",
              children: YF(IF, {
                price: lF
              })
            })
          }), HF > 0 && (0, JF.jsx)("span", {
            className: "StoreSubscribeSave",
            children: YF("payments:subscribeSave", {
              percent: HF
            })
          })]
        }), (0, iF.isMobileApp)() && (0, JF.jsx)(fF, {
          price: lF,
          perks: (0, JF.jsx)(MF.e, {})
        })]
      })
    }
  },
  11266: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => dF,
      h: () => aF,
      i: () => PF,
      l: () => xF,
      o: () => CF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(718),
      iF = IF(1821),
      bF = IF(3633),
      oF = IF(1393),
      rF = IF(3604),
      GF = IF(1714),
      kF = IF(4706),
      QF = IF(3722),
      YF = IF(3377),
      zF = IF(1625),
      BF = IF(3470),
      JF = IF(4084),
      SF = IF(5339),
      VF = IF(4285),
      tF = IF(3404),
      RF = IF(4884),
      pF = IF(4893),
      fF = IF(4839),
      MF = IF(4832),
      eF = IF(3629),
      DF = IF(1490);
    const LF = [uF.C.yellow, uF.C.green, uF.C.aqua, uF.C.blue, uF.C.purple, uF.C.red];

    function CF(FF) {
      return "needsRecipient" === FF || "lookingUp" === FF || "gift" === FF || "recipientOwns" === FF || "recipientSharesOwned" === FF || "recipientSubscribed" === FF
    }

    function xF(FF) {
      const {
        onKeyDown: cF,
        ...IF
      } = (0, GF.Y)();
      return {
        ...IF,
        "aria-label": FF,
        onKeyDown: FF => {
          FF.target === FF.currentTarget && (null === cF || void 0 === cF || cF(FF))
        }
      }
    }

    function aF(FF) {
      let {
        text: cF
      } = FF;
      return (0, DF.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(cF).map(((FF, cF) => (0, DF.jsx)("span", {
          style: {
            color: LF[cF % LF.length]
          },
          children: FF
        }, cF)))
      })
    }
    const qF = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function PF(FF) {
      let {
        state: cF,
        item: IF,
        price: KF,
        busy: sF,
        highlight: uF = !1,
        secondary: iF = !1,
        onAct: bF,
        onNeedRecipient: kF
      } = FF;
      const {
        t: YF
      } = (0, oF.F)(), JF = "superRank" === IF ? (0, eF.y)(Date.now()).product.days : null, SF = "superRank" === IF && "hyper" === (0, eF.x)(Date.now()).look ? GF.q : GF.m, VF = iF ? GF.h : SF, tF = FF => null === JF ? YF(FF ? "general:gift" : "general:buy") : YF(FF ? "store:giftDays" : "store:buyDays", {
        days: JF
      }), RF = (FF, cF) => {
        const IF = (0, DF.jsxs)(DF.Fragment, {
          children: [null === FF && (0, DF.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== FF && (0, DF.jsx)("span", {
            className: "StoreCtaLabel",
            title: FF,
            children: FF
          })]
        });
        return null !== JF ? (0, DF.jsxs)(DF.Fragment, {
          children: [cF && (0, DF.jsx)("span", {
            className: "StoreCtaIcon",
            children: cF
          }), IF, (0, DF.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, DF.jsx)(QF.e, {
              amount: KF
            })]
          })]
        }) : (0, DF.jsxs)(DF.Fragment, {
          children: [(0, DF.jsxs)("span", {
            className: "StoreCtaLead",
            children: [IF, "\xb7"]
          }), (0, DF.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [cF, (0, DF.jsx)(QF.e, {
              amount: KF
            })]
          })]
        })
      };
      let pF;
      switch (cF) {
        case "pending":
          pF = (0, DF.jsx)(SF, {
            className: "StoreCtaButton",
            disabled: !0,
            children: RF(null)
          });
          break;
        case "owned":
          pF = (0, DF.jsx)(GF.h, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, rF.e)("store")
            },
            children: (0, DF.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, DF.jsx)(zF.b, {
                name: "shirt"
              }), " ", YF("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          pF = (0, DF.jsx)(SF, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, DF.jsx)("span", {
              className: "StoreCtaLabel",
              children: YF(qF[cF])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          pF = (0, DF.jsx)(SF, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === cF || null === KF,
            loading: "lookingUp" === cF || sF,
            onClick: bF,
            analyticsClick: {
              id: "store.gift",
              value: IF
            },
            children: RF(tF(!0), BF.d)
          });
          break;
        case "buy":
        case "recharge":
          pF = (0, DF.jsx)(VF, {
            className: "StoreCtaButton",
            loading: sF,
            disabled: null === KF,
            onClick: bF,
            analyticsClick: {
              id: "store.buy",
              value: IF
            },
            children: RF(tF(!1))
          })
      }
      return (0, DF.jsx)("div", {
        className: AF()("StoreCta", {
          StoreCtaHighlight: uF,
          StoreCtaLabelFirst: null !== JF
        }),
        onClick: FF => {
          FF.stopPropagation(), "needsRecipient" === cF && kF()
        },
        children: pF
      })
    }
    const TF = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic",
      ultra: "StorePackTileUltra"
    };

    function dF(FF) {
      var cF;
      let {
        pack: IF,
        state: sF,
        busy: uF,
        onOpen: rF,
        onAct: GF,
        onNeedRecipient: QF
      } = FF;
      const {
        t: BF
      } = (0, oF.F)(), eF = iF.c[IF], LF = kF.h[IF], aF = (0, YF.q)(IF), qF = (0, KF.useRef)(null);
      (0, RF.l)(IF, qF);
      const dF = CF(sF),
        XF = null !== (cF = eF.displayName) && void 0 !== cF ? cF : IF,
        yF = (0, SF.e)((() => {
          (0, JF.e)();
          const FF = (0, RF.e)(IF);
          void 0 !== FF && (0, tF.g)((0, RF.c)(FF))
        })),
        [lF] = (0, KF.useState)(VF.l);
      return (0, DF.jsxs)("div", {
        className: AF()("StoreTile StorePackTile", TF[eF.tier], {
          StorePackTileOwned: "owned" === sF,
          StorePackTileRecipientOwns: "recipientOwns" === sF,
          StoreTileGift: dF
        }),
        ...xF(XF),
        ref: qF,
        "data-store-item": IF,
        onClick: rF,
        onPointerMove: FF => {
          "mouse" !== FF.pointerType || 0 === FF.movementX && 0 === FF.movementY || lF || yF.start()
        },
        onPointerLeave: yF.cancel,
        children: [LF && (0, DF.jsx)(LF, {
          simple: !0
        }), (0, DF.jsx)("div", {
          className: "StorePackCharacters",
          children: aF.map((FF => (0, DF.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,YF.h)(FF)})`
            }
          }, FF)))
        }), (0, DF.jsx)("div", {
          className: "StoreTileScrim"
        }), dF && (0, DF.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, DF.jsx)(MF.e, {
          pack: IF,
          className: AF()({
            PackAnimatedBadgeBesideRibbon: dF
          })
        }), (0, DF.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, DF.jsx)("div", {
            className: "StoreTileTitle",
            children: XF
          }), (0, DF.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, DF.jsx)(pF.c, {
              tier: eF.tier
            }), " \xb7 ", (0, fF.c)(BF, IF), "owned" === sF && (0, DF.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, DF.jsx)(zF.b, {
                name: "check"
              }), " ", BF("general:owned")]
            })]
          }), (0, DF.jsx)(PF, {
            state: sF,
            item: IF,
            price: (0, bF.f)(IF),
            busy: uF,
            onAct: GF,
            onNeedRecipient: QF
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);