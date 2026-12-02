export const id = 217;
export const ids = [217];
export const modules = {
  11041: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => BV,
      f: () => QV,
      j: () => DV
    });
    var tV = PV(70),
      pV = PV(4229),
      fV = PV(1250),
      IV = PV.n(fV),
      SV = PV(2432),
      gV = PV(2584),
      jV = PV(2572),
      ZV = PV(2615),
      cV = PV(1763),
      bV = PV(1999),
      kV = PV(2178),
      LV = PV(2421),
      TV = PV(4728),
      wV = PV(4237),
      nV = PV(1338),
      eV = PV(871),
      sV = PV(2552),
      YV = PV(1736),
      UV = PV(2569),
      CV = PV(2609),
      lV = PV(1270),
      EV = PV(1452);

    function OV() {
      (0, sV.b)({
        titleKey: "payments:logInToRestore"
      })
    }

    function FV(VV) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: VV
      }
    }
    const KV = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      rV = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      WV = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: FV("nothing")
      },
      dV = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      aV = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: FV("check_failed")
      },
      iV = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      zV = {
        ...KV,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      uV = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function vV(VV) {
      return VV instanceof pV.d && "storeBusy" === VV.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", VV), (0, TV.f)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function DV() {
      const VV = (0, wV.usePageBillingClient)(),
        {
          userContext: XV
        } = (0, lV.d)(),
        PV = (0, ZV.b)(),
        [pV, fV] = (0, tV.useState)(!1),
        [IV, SV] = (0, tV.useState)(null),
        LV = (0, CV.b)(),
        nV = XV.isLoggedIn();
      (0, tV.useEffect)((() => {
        SV(null)
      }), [nV]);
      const sV = XV => VV.restorePurchases().then((VV => {
          const PV = function(VV, XV) {
            switch (VV.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return XV;
              case "restored":
                return VV.heldByCaller ? ((0, TV.f)(), VV.loginRequired ? zV : KV) : VV.loginRequired ? iV : XV
            }
          }(VV, XV);
          return PV === iV && OV(), PV
        }), vV),
        YV = async function(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return nV || VV ? sV(nV ? rV : XV) : (null === PV && OV(), PV)
        }, UV = async () => {
          if (await Promise.all([bV.appBridge.ready, kV.b, nV ? null : eV.c.untilKnown()]), !LV.current) return null;
          const VV = eV.c.keepsGuestLogin();
          if (!nV && VV && !eV.c.letsGuestsBuy()) return uV;
          const tV = gV.h.isAvailable(XV) ? PV : null;
          return null !== tV ? (async (VV, XV) => {
            const PV = await gV.h.find(!1),
              tV = "ok" in PV ? PV.ok : null;
            if (null !== tV && (!nV || tV.current.replaceable)) {
              const XV = tV.accounts.filter((XV => XV.accountId !== VV));
              if (XV.length > 0) return (0, cV.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, jV.g)({
                kind: "account",
                verified: {
                  ...tV,
                  accounts: XV
                },
                byStoreAccount: !0
              }, VV), null
            }
            if (null !== tV) return YV(XV, dV, dV);
            const pV = "error" in PV && "unavailable" !== PV.error;
            return YV(XV, pV ? aV : WV)
          })(tV, VV) : YV(VV, WV)
        };
      return {
        restoring: pV,
        notice: IV,
        restore: () => {
          fV(!0), SV(null), UV().then(SV).finally((() => {
            fV(!1)
          }))
        }
      }
    }

    function BV(VV) {
      let {
        restoring: XV,
        notice: PV,
        restore: pV
      } = VV;
      const {
        t: fV
      } = (0, nV.F)(), gV = (0, LV.usePurchasesAllowed)(), jV = (0, LV.getBillingStore)(), ZV = (0, tV.useRef)(null);
      return (0, tV.useEffect)((() => {
        var VV;
        null === (VV = ZV.current) || void 0 === VV || VV.scrollIntoView({
          block: "nearest"
        })
      }), [PV]), gV && (0, SV.d)(jV) ? (0, EV.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, EV.jsx)(YV.e, {
          className: "RestorePurchasesButton",
          loading: XV,
          onClick: pV,
          children: fV("payments:restorePurchases")
        }), null !== PV && (0, EV.jsxs)("div", {
          ref: ZV,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== PV.key && (0, EV.jsx)("span", {
            className: IV()({
              RestorePurchasesFailed: "failed" === PV.tone,
              RestorePurchasesInfo: "info" === PV.tone
            }),
            children: fV(PV.key)
          }), void 0 !== PV.login && (0, EV.jsxs)(EV.Fragment, {
            children: [null !== PV.key && " ", (0, EV.jsxs)("span", {
              className: IV()({
                RestorePurchasesLoginBelow: "failed" === PV.tone
              }),
              children: [null !== PV.login.lead && (0, EV.jsxs)(EV.Fragment, {
                children: [fV(PV.login.lead), " "]
              }), (0, EV.jsx)(UV.c, {
                onClick: OV,
                analyticsClick: {
                  id: "restore.log_in",
                  value: PV.login.value
                },
                children: fV(PV.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function QV() {
      return (0, EV.jsx)(BV, {
        ...DV()
      })
    }
  },
  11046: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => OV,
      d: () => EV
    });
    var tV = PV(653),
      pV = PV(1338),
      fV = PV(4285),
      IV = PV(1596),
      SV = PV(5491),
      gV = PV(11048),
      jV = PV(1250),
      ZV = PV.n(jV),
      cV = PV(70),
      bV = PV(3357),
      kV = PV(1452);

    function LV(VV, XV, PV) {
      return "times" === XV.unit ? VV("store:benefitTimes", {
        count: PV
      }) : PV.toLocaleString()
    }
    const TV = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function wV() {
      const {
        t: VV
      } = (0, pV.F)(), XV = function() {
        const [VV, XV] = (0, cV.useState)(bV.p);
        return (0, cV.useEffect)((() => (0, bV.r)(XV)), []), VV
      }(), PV = (0, cV.useRef)(null);
      return (0, cV.useEffect)((() => {
        XV && function(VV) {
          var XV;
          let PV = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.parentElement) && void 0 !== XV ? XV : null;
          for (; PV && !(["auto", "scroll"].includes(getComputedStyle(PV).overflowY) && PV.scrollHeight > PV.clientHeight + 1);) PV = PV.parentElement;
          if (!VV || !PV) return;
          const tV = VV.getBoundingClientRect(),
            pV = PV.getBoundingClientRect(),
            fV = PV.scrollTop + tV.top - pV.top - (PV.clientHeight - tV.height) / 2;
          PV.scrollTo({
            top: fV,
            behavior: "smooth"
          })
        }(PV.current)
      }), [XV]), (0, kV.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, kV.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: VV("store:benefitsTitle")
        }), (0, kV.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: bV.e.map((tV => {
            const {
              titleKey: pV,
              alsoKey: fV
            } = TV[tV];
            return (0, kV.jsxs)("section", {
              "data-group": tV,
              className: ZV()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !pV
              }),
              children: [pV && (0, kV.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [VV(pV), fV && (0, kV.jsx)("small", {
                  children: VV(fV)
                })]
              }), (0, kV.jsx)("ul", {
                children: bV.g.filter((VV => VV.group === tV)).map((tV => {
                  const pV = tV.id === (null === XV || void 0 === XV ? void 0 : XV.id);
                  return (0, kV.jsxs)("li", {
                    ref: pV ? PV : void 0,
                    className: ZV()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: pV
                    }),
                    children: [(0, kV.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, kV.jsx)(IV.e, {
                        name: tV.icon
                      })
                    }), (0, kV.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, kV.jsx)("b", {
                        children: VV(tV.nameKey)
                      }), tV.whereKey && (0, kV.jsx)("small", {
                        children: VV(tV.whereKey)
                      })]
                    }), (0, kV.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: LV(VV, tV, tV.free)
                    }), (0, kV.jsx)(IV.e, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, kV.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: LV(VV, tV, tV.hyper)
                    })]
                  }, pV ? `${tV.id}-${XV.seq}` : tV.id)
                }))
              })]
            }, tV)
          }))
        })]
      })
    }
    var nV = PV(4283),
      eV = PV(3596);
    const sV = 4;

    function YV(VV, XV) {
      return VV.tiers.flatMap((VV => {
        var PV;
        return null !== (PV = VV[XV]) && void 0 !== PV ? PV : []
      }))
    }

    function UV(VV) {
      const XV = YV(VV, "hyper");
      return XV.filter((VV => "cosmetic" === VV.kind && !(0, fV.C)(VV, XV)))
    }

    function CV(VV, XV) {
      const PV = YV(VV, XV).find((VV => "xpBoost" === VV.kind));
      return "xpBoost" === (null === PV || void 0 === PV ? void 0 : PV.kind) ? PV.multiplier : null
    }

    function lV(VV) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, kV.jsx)(gV.d, {
          text: VV("store:colourfulNames")
        }),
        detail: VV("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: VV("store:perkCapes"),
        detail: VV("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: VV("store:perkNametag", {
          rank: VV((0, eV.m)(tV.h.id).nameKey)
        }),
        detail: VV("store:perkNametagDetail")
      }]
    }

    function EV() {
      const {
        t: VV
      } = (0, pV.F)(), XV = bV.g.filter((VV => "homes" !== VV.id && "protectors" !== VV.id)).length, PV = [{
        id: "gameLimits",
        icon: "house",
        title: VV("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: VV("store:perkBattlePassTrack")
      }, ...lV(VV), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: VV("store:perkNoAdvertsAndMore", {
          count: XV
        })
      }];
      return (0, kV.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: PV.map((VV => (0, kV.jsxs)("li", {
          children: [(0, kV.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, kV.jsx)(IV.e, {
              name: VV.icon
            })
          }), VV.title]
        }, VV.id)))
      })
    }

    function OV() {
      const {
        t: VV
      } = (0, pV.F)(), XV = [...lV(VV), {
        id: "noAdverts",
        icon: "eye-slash",
        title: VV("store:perkNoAdverts"),
        detail: VV("store:perkNoAdvertsDetail")
      }];
      return (0, kV.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, kV.jsx)(wV, {}), (0, kV.jsx)(FV, {}), XV.map((VV => (0, kV.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, kV.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, kV.jsx)(IV.e, {
              name: VV.icon
            })
          }), (0, kV.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, kV.jsx)("b", {
              children: VV.title
            }), (0, kV.jsx)("small", {
              children: VV.detail
            })]
          })]
        }, VV.id)))]
      })
    }

    function FV() {
      const {
        t: VV,
        selectedLanguage: XV
      } = (0, pV.F)(), PV = (0, nV.h)(Date.now()), tV = function(VV) {
        return UV(VV).filter((VV => null !== (0, fV.v)(VV) || null !== (0, fV.x)(VV))).reverse()
      }(PV).slice(0, sV), gV = UV(PV).length - tV.length, jV = CV(PV, "hyper"), ZV = CV(PV, "free"), cV = (0, pV.f)(XV.code, "store:battlePassTiersEnds", PV.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, kV.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, kV.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, kV.jsx)(IV.e, {
            name: "crown"
          })
        }), (0, kV.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, kV.jsx)("b", {
            children: VV("store:battlePassSeason", {
              season: (0, fV.y)(VV, PV.seasonId)
            })
          }), (0, kV.jsx)("small", {
            children: VV("store:battlePassTiersEnds", {
              tiers: PV.tierCount,
              date: cV
            })
          })]
        }), (0, kV.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": tV.length + (gV > 0 ? 1 : 0)
          },
          children: [tV.map((VV => (0, kV.jsx)(SV.h, {
            reward: VV,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, VV.id))), gV > 0 && (0, kV.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: VV("store:battlePassMore", {
              count: gV
            })
          })]
        }), (0, kV.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== jV && null !== ZV && (0, kV.jsxs)("li", {
            children: [(0, kV.jsx)(IV.e, {
              name: "angles-up"
            }), VV("store:battlePassXp", {
              multiplier: jV,
              freeMultiplier: ZV
            })]
          }), (0, kV.jsxs)("li", {
            children: [(0, kV.jsx)(IV.e, {
              name: "lock-open"
            }), VV("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11033: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => DV
    });
    var tV = PV(70),
      pV = PV(653),
      fV = PV(2421),
      IV = PV(4709),
      SV = PV(112),
      gV = PV(1338),
      jV = PV(4763),
      ZV = PV(4766),
      cV = PV(11041),
      bV = PV(1736),
      kV = PV(4067),
      LV = PV(146),
      TV = PV(1634),
      wV = PV(1593),
      nV = PV(1452);

    function eV() {
      const {
        t: VV
      } = (0, gV.F)();
      return (0, nV.jsx)("div", {
        className: "SmallTextBold",
        children: VV("payments:legalDocumentLoadFailed")
      })
    }
    const sV = (0, tV.lazy)((() => (0, kV.c)(Promise.all([PV.e(141), PV.e(729)]).then((() => PV(8017))), (VV => VV.default), eV))),
      YV = (0, tV.lazy)((() => (0, kV.c)(PV.e(144).then((() => PV(8030))), (VV => VV.default), eV))),
      UV = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function CV(VV, XV) {
      VV.preventDefault(), TV.NotificationProvider.showCustomPopup({
        body: (0, nV.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, nV.jsx)(tV.Suspense, {
            fallback: (0, nV.jsx)(wV.d, {}),
            children: (0, nV.jsx)(XV, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function lV(VV) {
      let {
        price: XV,
        perks: PV
      } = VV;
      const {
        t: tV
      } = (0, gV.F)();
      return (0, nV.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [PV, (0, nV.jsx)("div", {
          className: "SmallTextLight",
          children: tV("payments:subscriptionRenewsMonthly", {
            price: XV
          })
        }), (0, nV.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === LV.siteUsed && (0, nV.jsx)("a", {
            href: UV,
            target: "_blank",
            rel: "noreferrer",
            children: tV("payments:appleTermsOfUse")
          }), "mobileIos" !== LV.siteUsed && (0, nV.jsx)("a", {
            href: "/terms-of-service",
            onClick: VV => {
              CV(VV, YV)
            },
            children: tV("homePage:termsOfService")
          }), (0, nV.jsx)("a", {
            href: "/privacy-policy",
            onClick: VV => {
              CV(VV, sV)
            },
            children: tV("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var EV = PV(11046),
      OV = PV(3437);

    function FV(VV) {
      return null === VV.displayPrice ? VV.price : null
    }
    var KV = PV(4863),
      rV = PV(3596),
      WV = PV(4865),
      dV = PV(4718),
      aV = PV(4237),
      iV = PV(1272),
      zV = PV(2609),
      uV = PV(1270);

    function vV(VV) {
      const {
        userContext: XV,
        isUserContextUpdating: PV
      } = (0, uV.d)(), {
        purchaseUnderWay: pV,
        notice: fV,
        subscribe: SV,
        subscriptionsRecordedLater: gV
      } = (0, dV.c)(), jV = (0, aV.usePageBillingEligible)(XV), [ZV, cV] = (0, tV.useState)(null), [bV, kV] = (0, tV.useState)(0), LV = (0, zV.b)(), TV = XV !== iV.NULL_USER_CONTEXT, wV = null !== ZV && ZV.loadedFor === XV ? ZV : null, nV = null !== wV && wV.eligible !== jV, eV = null === wV || nV ? null : wV.offer, sV = null === fV || void 0 === fV ? void 0 : fV.pendingIntentId, YV = (0, tV.useRef)({
        userContext: XV,
        isUserContextUpdating: PV
      });

      function UV() {
        kV((VV => VV + 1))
      }
      return YV.current = {
        userContext: XV,
        isUserContextUpdating: PV
      }, (0, tV.useEffect)((() => {
        nV && UV()
      }), [nV, wV]), (0, tV.useEffect)((() => {
        if (!TV) return;
        let PV = !1;
        return async function(VV, XV) {
          const {
            offering: PV
          } = await (0, aV.getBillingClient)().getOfferings(VV), tV = aV.pageBilling.isAccountAndPlatformBillingEligible(XV), pV = null === PV || void 0 === PV ? void 0 : PV.packages.find(IV.isPricedPackage);
          return void 0 === pV ? {
            loadedFor: XV,
            eligible: tV,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: XV,
            eligible: tV,
            offer: {
              kind: "loaded",
              pkg: pV,
              preview: tV ? await (0, WV.h)(pV.productId) : {
                kind: "none"
              }
            }
          }
        }(VV, XV).catch((PV => (console.error(`Billing: loading the ${VV} subscription or its preview failed:`, PV), {
          loadedFor: XV,
          eligible: aV.pageBilling.isAccountAndPlatformBillingEligible(XV),
          offer: {
            kind: "loadFailed"
          }
        }))).then((VV => {
          PV || cV((PV => "loadFailed" === VV.offer.kind && null !== PV && PV.loadedFor === XV && PV.eligible === VV.eligible ? {
            ...PV
          } : VV))
        })), () => {
          PV = !0
        }
      }), [VV, XV, TV, bV, gV]), {
        offer: eV,
        purchaseUnderWay: pV,
        notice: fV,
        pendingIntentId: sV,
        mountedRef: LV,
        checkOut: async function(VV) {
          const PV = YV.current,
            tV = PV.isUserContextUpdating ? await iV.userContextManager.getCurrentUserContext().catch((VV => (console.error("Billing: reading the login to subscribe for failed:", VV), null))) : PV.userContext;
          if (!LV.current) return;
          if (tV !== XV) return void UV();
          const pV = await SV(VV, jV);
          LV.current && ("unknownPackage" === pV.kind && cV({
            loadedFor: XV,
            eligible: jV,
            offer: {
              kind: "unavailable"
            }
          }), UV())
        }
      }
    }

    function DV(VV) {
      let {
        onOfferedChange: XV,
        labelKey: PV,
        gold: tV
      } = VV;
      return (0, fV.usePurchasesAllowed)() && (0, fV.subscriptionsSold)() ? (0, nV.jsx)(BV, {
        onOfferedChange: XV,
        labelKey: PV,
        gold: tV
      }) : null
    }

    function BV(VV) {
      let {
        onOfferedChange: XV,
        labelKey: PV = "payments:subscribeContinue",
        gold: fV = !1
      } = VV;
      const {
        t: kV
      } = (0, gV.F)(), LV = fV ? bV.k : bV.q, {
        offer: TV,
        purchaseUnderWay: wV,
        notice: eV,
        pendingIntentId: sV,
        mountedRef: YV,
        checkOut: UV
      } = vV((0, rV.m)(pV.h.id).placementId), [CV, WV] = (0, tV.useState)(!1), {
        bundles: dV
      } = (0, IV.useBillingOfferings)("gemShop"), aV = null === TV || "loaded" === TV.kind && "refused" !== TV.preview.kind;
      if ((0, tV.useEffect)((() => {
          XV(aV)
        }), [aV]), null === TV || "unavailable" === TV.kind) return null;
      if ("loadFailed" === TV.kind) return (0, nV.jsx)(ZV.c, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: iV,
        preview: zV
      } = TV;
      if ("refused" === zV.kind) return (0, nV.jsx)(ZV.c, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(zV.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const uV = (0, jV.f)(iV),
        DV = function(VV, XV) {
          const PV = null === XV || void 0 === XV ? void 0 : XV.find((VV => VV.sku === OV.l[0].sku));
          if (!PV) return 0;
          const tV = FV(VV),
            fV = FV(PV.package);
          if (!tV || !fV || tV.currency !== fV.currency) return 0;
          const IV = pV.h.premiumCurrencyPrice * fV.amount / PV.amount;
          return Math.max(0, Math.floor(100 * (1 - tV.amount / IV) + 1e-9))
        }(iV, dV);
      return (0, nV.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: VV => {
          VV.stopPropagation()
        },
        children: [(0, nV.jsx)(ZV.c, {
          notice: eV,
          className: "SmallTextBold"
        }), (null === eV || void 0 === eV ? void 0 : eV.offersRestore) && (0, nV.jsx)(cV.f, {}), (0, nV.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, nV.jsx)(LV, {
            className: "StoreSubscribeButton",
            isShiny: fV,
            onClick: () => {
              !async function(VV, XV) {
                if ("refund" === XV.kind) {
                  WV(!0);
                  const VV = await (0, KV.c)(XV, null);
                  if (!YV.current) return;
                  if (WV(!1), !VV) return
                }
                await UV(VV)
              }(iV, zV)
            },
            disabled: void 0 !== sV,
            loading: wV || CV,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, nV.jsx)("span", {
              className: "StoreCtaLabel",
              children: kV(PV, {
                price: uV
              })
            })
          }), DV > 0 && (0, nV.jsx)("span", {
            className: "StoreSubscribeSave",
            children: kV("payments:subscribeSave", {
              percent: DV
            })
          })]
        }), (0, SV.isMobileApp)() && (0, nV.jsx)(lV, {
          price: uV,
          perks: (0, nV.jsx)(EV.d, {})
        })]
      })
    }
  },
  11048: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => uV,
      d: () => dV,
      h: () => iV,
      i: () => WV,
      m: () => rV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(663),
      SV = PV(1845),
      gV = PV(3601),
      jV = PV(1338),
      ZV = PV(3573),
      cV = PV(1736),
      bV = PV(4682),
      kV = PV(3688),
      LV = PV(3364),
      TV = PV(1596),
      wV = PV(3432),
      nV = PV(4057),
      eV = PV(5365),
      sV = PV(4261),
      YV = PV(3369),
      UV = PV(4892),
      CV = PV(4898),
      lV = PV(4856),
      EV = PV(4843),
      OV = PV(3596),
      FV = PV(1452);
    const KV = [IV.y.yellow, IV.y.green, IV.y.aqua, IV.y.blue, IV.y.purple, IV.y.red];

    function rV(VV) {
      return "needsRecipient" === VV || "lookingUp" === VV || "gift" === VV || "recipientOwns" === VV || "recipientSharesOwned" === VV || "recipientSubscribed" === VV
    }

    function WV(VV) {
      const {
        onKeyDown: XV,
        ...PV
      } = (0, cV.W)();
      return {
        ...PV,
        "aria-label": VV,
        onKeyDown: VV => {
          VV.target === VV.currentTarget && (null === XV || void 0 === XV || XV(VV))
        }
      }
    }

    function dV(VV) {
      let {
        text: XV
      } = VV;
      return (0, FV.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(XV).map(((VV, XV) => (0, FV.jsx)("span", {
          style: {
            color: KV[XV % KV.length]
          },
          children: VV
        }, XV)))
      })
    }
    const aV = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function iV(VV) {
      let {
        state: XV,
        item: PV,
        price: tV,
        busy: pV,
        highlight: IV = !1,
        secondary: SV = !1,
        onAct: gV,
        onNeedRecipient: bV
      } = VV;
      const {
        t: LV
      } = (0, jV.F)(), nV = "superRank" === PV ? (0, OV.t)(Date.now()).product.days : null, eV = "superRank" === PV && "hyper" === (0, OV.r)(Date.now()).look ? cV.q : cV.k, sV = SV ? cV.e : eV, YV = VV => null === nV ? LV(VV ? "general:gift" : "general:buy") : LV(VV ? "store:giftDays" : "store:buyDays", {
        days: nV
      }), UV = (VV, XV) => {
        const PV = (0, FV.jsxs)(FV.Fragment, {
          children: [null === VV && (0, FV.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== VV && (0, FV.jsx)("span", {
            className: "StoreCtaLabel",
            title: VV,
            children: VV
          })]
        });
        return null !== nV ? (0, FV.jsxs)(FV.Fragment, {
          children: [XV && (0, FV.jsx)("span", {
            className: "StoreCtaIcon",
            children: XV
          }), PV, (0, FV.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, FV.jsx)(kV.e, {
              amount: tV
            })]
          })]
        }) : (0, FV.jsxs)(FV.Fragment, {
          children: [(0, FV.jsxs)("span", {
            className: "StoreCtaLead",
            children: [PV, "\xb7"]
          }), (0, FV.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [XV, (0, FV.jsx)(kV.e, {
              amount: tV
            })]
          })]
        })
      };
      let CV;
      switch (XV) {
        case "pending":
          CV = (0, FV.jsx)(eV, {
            className: "StoreCtaButton",
            disabled: !0,
            children: UV(null)
          });
          break;
        case "owned":
          CV = (0, FV.jsx)(cV.e, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, ZV.b)("store")
            },
            children: (0, FV.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, FV.jsx)(TV.e, {
                name: "shirt"
              }), " ", LV("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          CV = (0, FV.jsx)(eV, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, FV.jsx)("span", {
              className: "StoreCtaLabel",
              children: LV(aV[XV])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          CV = (0, FV.jsx)(eV, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === XV || null === tV,
            loading: "lookingUp" === XV || pV,
            onClick: gV,
            analyticsClick: {
              id: "store.gift",
              value: PV
            },
            children: UV(YV(!0), wV.e)
          });
          break;
        case "buy":
        case "recharge":
          CV = (0, FV.jsx)(sV, {
            className: "StoreCtaButton",
            loading: pV,
            disabled: null === tV,
            onClick: gV,
            analyticsClick: {
              id: "store.buy",
              value: PV
            },
            children: UV(YV(!1))
          })
      }
      return (0, FV.jsx)("div", {
        className: fV()("StoreCta", {
          StoreCtaHighlight: IV,
          StoreCtaLabelFirst: null !== nV
        }),
        onClick: VV => {
          VV.stopPropagation(), "needsRecipient" === XV && bV()
        },
        children: CV
      })
    }
    const zV = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function uV(VV) {
      var XV;
      let {
        pack: PV,
        state: pV,
        busy: IV,
        onOpen: ZV,
        onAct: cV,
        onNeedRecipient: kV
      } = VV;
      const {
        t: wV
      } = (0, jV.F)(), OV = SV.e[PV], KV = bV.i[PV], dV = (0, LV.s)(PV), aV = (0, tV.useRef)(null);
      (0, UV.k)(PV, aV);
      const uV = rV(pV),
        vV = null !== (XV = OV.displayName) && void 0 !== XV ? XV : PV,
        DV = (0, eV.d)((() => {
          (0, nV.d)();
          const VV = (0, UV.h)(PV);
          void 0 !== VV && (0, YV.h)((0, UV.e)(VV))
        })),
        [BV] = (0, tV.useState)(sV.l);
      return (0, FV.jsxs)("div", {
        className: fV()("StoreTile StorePackTile", zV[OV.tier], {
          StorePackTileOwned: "owned" === pV,
          StorePackTileRecipientOwns: "recipientOwns" === pV,
          StoreTileGift: uV
        }),
        ...WV(vV),
        ref: aV,
        "data-store-item": PV,
        onClick: ZV,
        onPointerMove: VV => {
          "mouse" !== VV.pointerType || 0 === VV.movementX && 0 === VV.movementY || BV || DV.start()
        },
        onPointerLeave: DV.cancel,
        children: [KV && (0, FV.jsx)(KV, {
          simple: !0
        }), (0, FV.jsx)("div", {
          className: "StorePackCharacters",
          children: dV.map((VV => (0, FV.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,LV.h)(VV)})`
            }
          }, VV)))
        }), (0, FV.jsx)("div", {
          className: "StoreTileScrim"
        }), uV && (0, FV.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, FV.jsx)(EV.b, {
          pack: PV,
          className: fV()({
            PackAnimatedBadgeBesideRibbon: uV
          })
        }), (0, FV.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, FV.jsx)("div", {
            className: "StoreTileTitle",
            children: vV
          }), (0, FV.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, FV.jsx)(CV.b, {
              tier: OV.tier
            }), " \xb7 ", (0, lV.e)(wV, PV), "owned" === pV && (0, FV.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, FV.jsx)(TV.e, {
                name: "check"
              }), " ", wV("general:owned")]
            })]
          }), (0, FV.jsx)(iV, {
            state: pV,
            item: PV,
            price: (0, gV.d)(PV),
            busy: IV,
            onAct: cV,
            onNeedRecipient: kV
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);