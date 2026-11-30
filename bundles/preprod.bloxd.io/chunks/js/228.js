export const id = 228;
export const ids = [228];
export const modules = {
  35881: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => SC,
      e: () => jC,
      i: () => EC
    });
    var oC = lC(1822),
      aC = lC(673),
      PC = lC(1340),
      AC = lC(1312),
      KC = lC(5229),
      LC = lC(1581),
      vC = lC(5236),
      bC = lC(35871),
      cC = lC(1214),
      hC = lC.n(cC),
      kC = lC(81),
      QC = lC(3306),
      rC = lC(1431);

    function yC(CC, DC, lC) {
      return "times" === DC.unit ? CC("store:benefitTimes", {
        count: lC
      }) : lC.toLocaleString()
    }

    function iC() {
      const {
        t: CC
      } = (0, AC.E)(), DC = function() {
        const [CC, DC] = (0, kC.useState)(QC.h);
        return (0, kC.useEffect)((() => (0, QC.k)(DC)), []), CC
      }(), lC = (0, kC.useRef)(null);
      return (0, kC.useEffect)((() => {
        DC && function(CC) {
          var DC;
          let lC = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.parentElement) && void 0 !== DC ? DC : null;
          for (; lC && !(["auto", "scroll"].includes(getComputedStyle(lC).overflowY) && lC.scrollHeight > lC.clientHeight + 1);) lC = lC.parentElement;
          if (!CC || !lC) return;
          const oC = CC.getBoundingClientRect(),
            aC = lC.getBoundingClientRect(),
            PC = lC.scrollTop + oC.top - aC.top - (lC.clientHeight - oC.height) / 2;
          lC.scrollTo({
            top: PC,
            behavior: "smooth"
          })
        }(lC.current)
      }), [DC]), (0, rC.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, rC.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: CC("store:benefitsTitle")
        }), (0, rC.jsx)("ul", {
          children: QC.b.map((oC => {
            const aC = oC.id === (null === DC || void 0 === DC ? void 0 : DC.id);
            return (0, rC.jsxs)("li", {
              ref: aC ? lC : void 0,
              className: hC()("HyperRankGameBenefit", {
                HyperRankGameBenefitFocused: aC
              }),
              children: [(0, rC.jsx)("span", {
                className: "HyperRankPerkIcon",
                children: (0, rC.jsx)(LC.b, {
                  name: oC.icon
                })
              }), (0, rC.jsxs)("span", {
                className: "HyperRankGameBenefitText",
                children: [(0, rC.jsx)("b", {
                  children: CC(oC.nameKey)
                }), oC.whereKey && (0, rC.jsx)("small", {
                  children: CC(oC.whereKey)
                })]
              }), (0, rC.jsx)("span", {
                className: "HyperRankGameBenefitFree",
                children: yC(CC, oC, oC.free)
              }), (0, rC.jsx)(LC.b, {
                className: "HyperRankGameBenefitArrow",
                name: "arrow-right"
              }), (0, rC.jsx)("span", {
                className: "HyperRankGameBenefitHyper",
                children: yC(CC, oC, oC.hyper)
              })]
            }, aC ? `${oC.id}-${DC.seq}` : oC.id)
          }))
        })]
      })
    }
    var XC = lC(3221);
    const RC = 4;

    function EC(CC) {
      var DC;
      return null !== (DC = (0, oC.h)(CC)) && void 0 !== DC ? DC : oC.n[oC.n.length - 1]
    }

    function xC(CC, DC) {
      return CC.tiers.flatMap((CC => {
        var lC;
        return null !== (lC = CC[DC]) && void 0 !== lC ? lC : []
      }))
    }

    function nC(CC) {
      const DC = xC(CC, "hyper");
      return DC.filter((CC => "cosmetic" === CC.kind && !(0, KC.w)(CC, DC)))
    }

    function wC(CC, DC) {
      const lC = xC(CC, DC).find((CC => "xpBoost" === CC.kind));
      return "xpBoost" === (null === lC || void 0 === lC ? void 0 : lC.kind) ? lC : null
    }

    function uC(CC) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, rC.jsx)(bC.h, {
          text: CC("store:colourfulNames")
        }),
        detail: CC("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: CC("store:perkCapes"),
        detail: CC("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: CC("store:perkNametag", {
          rank: CC((0, XC.j)(aC.e.id).nameKey)
        }),
        detail: CC("store:perkNametagDetail")
      }, {
        id: "noAdverts",
        icon: "eye-slash",
        title: CC("store:perkNoAdverts"),
        detail: CC("store:perkNoAdvertsDetail")
      }]
    }

    function jC() {
      const {
        t: CC
      } = (0, AC.E)(), DC = [{
        id: "gameLimits",
        icon: "house",
        title: CC("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: CC("store:perkBattlePassTrack")
      }, ...uC(CC), {
        id: "friends",
        icon: "user-group",
        title: CC("store:perkFriends", {
          count: (0, PC.d)([aC.e.rank])
        })
      }];
      return (0, rC.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: DC.map((CC => (0, rC.jsxs)("li", {
          children: [(0, rC.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, rC.jsx)(LC.b, {
              name: CC.icon
            })
          }), CC.title]
        }, CC.id)))
      })
    }

    function SC() {
      const {
        t: CC
      } = (0, AC.E)();
      return (0, rC.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, rC.jsx)(iC, {}), (0, rC.jsx)(BC, {}), uC(CC).map((CC => (0, rC.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, rC.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, rC.jsx)(LC.b, {
              name: CC.icon
            })
          }), (0, rC.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, rC.jsx)("b", {
              children: CC.title
            }), (0, rC.jsx)("small", {
              children: CC.detail
            })]
          })]
        }, CC.id)))]
      })
    }

    function BC() {
      const {
        t: CC,
        selectedLanguage: DC
      } = (0, AC.E)(), lC = EC(Date.now()), oC = nC(lC), aC = function(CC) {
        return nC(CC).filter((CC => null !== (0, KC.t)(CC) || null !== (0, KC.u)(CC))).reverse()
      }(lC).slice(0, RC), PC = wC(lC, "hyper"), bC = wC(lC, "free"), cC = (0, AC.f)(DC.code, "store:battlePassTiersEnds", lC.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, rC.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, rC.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, rC.jsx)(LC.b, {
            name: "crown"
          })
        }), (0, rC.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, rC.jsx)("b", {
            children: CC("store:battlePassSeason", {
              season: lC.seasonNumber
            })
          }), (0, rC.jsx)("small", {
            children: CC("store:battlePassTiersEnds", {
              tiers: lC.tierCount,
              date: cC
            })
          })]
        }), (0, rC.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, rC.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === oC.length ? CC("store:battlePassOneCosmetic") : CC("store:battlePassCosmetics", {
              count: oC.length
            })
          }), (0, rC.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [aC.map((DC => (0, rC.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, KC.j)(DC, CC),
              children: (0, rC.jsx)(vC.c, {
                reward: DC
              })
            }, DC.id))), oC.length > aC.length && (0, rC.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: CC("store:battlePassMore", {
                count: oC.length - aC.length
              })
            })]
          })]
        }), (0, rC.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [PC && bC && (0, rC.jsxs)("li", {
            children: [(0, rC.jsx)(LC.b, {
              name: "angles-up"
            }), CC("store:battlePassXp", {
              multiplier: PC.multiplier,
              minutes: PC.minutes,
              freeMinutes: bC.minutes
            })]
          }), (0, rC.jsxs)("li", {
            children: [(0, rC.jsx)(LC.b, {
              name: "lock-open"
            }), CC("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  35894: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => eC
    });
    var oC = lC(81),
      aC = lC(673),
      PC = lC(3200),
      AC = lC(4336),
      KC = lC(125),
      LC = lC(1312),
      vC = lC(4395),
      bC = lC(4410),
      cC = lC(1700),
      hC = lC(3907),
      kC = lC(157),
      QC = lC(1607),
      rC = lC(1572),
      yC = lC(1431);

    function iC() {
      const {
        t: CC
      } = (0, LC.E)();
      return (0, yC.jsx)("div", {
        className: "SmallTextBold",
        children: CC("payments:legalDocumentLoadFailed")
      })
    }
    const XC = (0, oC.lazy)((() => (0, hC.e)(Promise.all([lC.e(141), lC.e(717)]).then((() => lC(7746))), (CC => CC.default), iC))),
      RC = (0, oC.lazy)((() => (0, hC.e)(lC.e(143).then((() => lC(7761))), (CC => CC.default), iC))),
      EC = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function xC(CC, DC) {
      CC.preventDefault(), QC.NotificationProvider.showCustomPopup({
        body: (0, yC.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, yC.jsx)(oC.Suspense, {
            fallback: (0, yC.jsx)(rC.e, {}),
            children: (0, yC.jsx)(DC, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function nC(CC) {
      let {
        price: DC,
        perks: lC
      } = CC;
      const {
        t: oC
      } = (0, LC.E)();
      return (0, yC.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [lC, (0, yC.jsx)("div", {
          className: "SmallTextLight",
          children: oC("payments:subscriptionRenewsMonthly", {
            price: DC
          })
        }), (0, yC.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === kC.siteUsed && (0, yC.jsx)("a", {
            href: EC,
            target: "_blank",
            rel: "noreferrer",
            children: oC("payments:appleTermsOfUse")
          }), "mobileIos" !== kC.siteUsed && (0, yC.jsx)("a", {
            href: "/terms-of-service",
            onClick: CC => {
              xC(CC, RC)
            },
            children: oC("homePage:termsOfService")
          }), (0, yC.jsx)("a", {
            href: "/privacy-policy",
            onClick: CC => {
              xC(CC, XC)
            },
            children: oC("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var wC = lC(35881),
      uC = lC(3319);

    function jC(CC) {
      return null === CC.displayPrice ? CC.price : null
    }
    var SC = lC(4498),
      BC = lC(3221),
      sC = lC(4503),
      ZC = lC(4360),
      UC = lC(4339),
      TC = lC(1237),
      dC = lC(5021),
      MC = lC(1228);

    function IC(CC) {
      const {
        userContext: DC
      } = (0, MC.b)(), {
        purchaseUnderWay: lC,
        notice: aC,
        subscribe: KC
      } = (0, ZC.d)(), [LC, vC] = (0, oC.useState)(null), [bC, cC] = (0, oC.useState)(0), hC = (0, dC.c)(), kC = DC !== TC.NULL_USER_CONTEXT, QC = kC && (DC.mayBuy() || (0, PC.guestsMayBuy)()), rC = null !== LC && LC.loadedFor === DC ? LC.offer : null, yC = null === aC || void 0 === aC ? void 0 : aC.pendingIntentId, iC = (0, oC.useRef)(yC);

      function XC() {
        cC((CC => CC + 1))
      }
      return (0, oC.useEffect)((() => {
        void 0 !== iC.current && void 0 === yC && XC(), iC.current = yC
      }), [yC]), (0, oC.useEffect)((() => {
        if (!kC) return;
        let lC = !1;
        return async function(CC, DC) {
          const {
            offering: lC
          } = await (0, UC.getBillingClient)().getOfferings(CC), oC = null === lC || void 0 === lC ? void 0 : lC.packages.find(AC.isPricedPackage);
          return void 0 === oC ? {
            kind: "unavailable"
          } : DC ? {
            kind: "loaded",
            pkg: oC,
            preview: await (0, sC.e)(oC.productId)
          } : {
            kind: "loaded",
            pkg: oC,
            preview: {
              kind: "none"
            }
          }
        }(CC, QC).catch((DC => (console.error(`Billing: loading the ${CC} subscription or its preview failed:`, DC), {
          kind: "loadFailed"
        }))).then((CC => {
          lC || vC((lC => "loadFailed" === CC.kind && (null === lC || void 0 === lC ? void 0 : lC.loadedFor) === DC ? lC : {
            loadedFor: DC,
            offer: CC
          }))
        })), () => {
          lC = !0
        }
      }), [CC, DC, kC, QC, bC]), {
        offer: rC,
        purchaseUnderWay: lC,
        notice: aC,
        pendingIntentId: yC,
        mountedRef: hC,
        checkOut: async function(CC) {
          const lC = await KC(CC);
          hC.current && ("unknownPackage" === lC.kind && vC({
            loadedFor: DC,
            offer: {
              kind: "unavailable"
            }
          }), XC())
        }
      }
    }

    function eC(CC) {
      let {
        onOfferedChange: DC,
        labelKey: lC
      } = CC;
      return (0, PC.usePurchasesAllowed)() && (0, PC.subscriptionsSold)() ? (0, yC.jsx)(qC, {
        onOfferedChange: DC,
        labelKey: lC
      }) : null
    }

    function qC(CC) {
      let {
        onOfferedChange: DC,
        labelKey: lC = "payments:subscribeContinue"
      } = CC;
      const {
        t: PC
      } = (0, LC.E)(), {
        offer: hC,
        purchaseUnderWay: kC,
        notice: QC,
        pendingIntentId: rC,
        mountedRef: iC,
        checkOut: XC
      } = IC((0, BC.j)(aC.e.id).placementId), [RC, EC] = (0, oC.useState)(!1), {
        bundles: xC
      } = (0, AC.useBillingOfferings)("gemShop"), sC = null === hC || "loaded" === hC.kind && "refused" !== hC.preview.kind;
      if ((0, oC.useEffect)((() => {
          null === DC || void 0 === DC || DC(sC)
        }), [sC]), null === hC || "unavailable" === hC.kind) return null;
      if ("loadFailed" === hC.kind) return (0, yC.jsx)(bC.j, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: ZC,
        preview: UC
      } = hC;
      if ("refused" === UC.kind) return (0, yC.jsx)(bC.j, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(UC.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const TC = (0, vC.e)(ZC),
        dC = function(CC, DC) {
          const lC = null === DC || void 0 === DC ? void 0 : DC.find((CC => CC.sku === uC.j[0].sku));
          if (!lC) return 0;
          const oC = jC(CC),
            PC = jC(lC.package);
          if (!oC || !PC || oC.currency !== PC.currency) return 0;
          const AC = aC.e.premiumCurrencyPrice * PC.amount / lC.amount;
          return Math.max(0, Math.floor(100 * (1 - oC.amount / AC) + 1e-9))
        }(ZC, xC);
      return (0, yC.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: CC => {
          CC.stopPropagation()
        },
        children: [(0, yC.jsx)(bC.j, {
          notice: QC,
          className: "SmallTextBold"
        }), (0, yC.jsx)(bC.c, {
          className: "SmallTextBold"
        }), (0, yC.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, yC.jsx)(cC.s, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(CC, DC) {
                if ("refund" === DC.kind) {
                  EC(!0);
                  const CC = await (0, SC.c)(DC, null);
                  if (!iC.current) return;
                  if (EC(!1), !CC) return
                }
                await XC(CC)
              }(ZC, UC)
            },
            disabled: void 0 !== rC,
            loading: kC || RC,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, yC.jsx)("span", {
              className: "StoreCtaLabel",
              children: PC(lC, {
                price: TC
              })
            })
          }), dC > 0 && (0, yC.jsx)("span", {
            className: "StoreSubscribeSave",
            children: PC("payments:subscribeSave", {
              percent: dC
            })
          })]
        }), (0, KC.isMobileApp)() && (0, yC.jsx)(nC, {
          price: TC,
          perks: (0, yC.jsx)(wC.e, {})
        })]
      })
    }
  },
  35871: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => IC,
      h: () => UC,
      l: () => dC,
      p: () => ZC,
      s: () => sC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(682),
      KC = lC(1803),
      LC = lC(3290),
      vC = lC(1312),
      bC = lC(3427),
      cC = lC(1700),
      hC = lC(4313),
      kC = lC(3511),
      QC = lC(3229),
      rC = lC(1581),
      yC = lC(3316),
      iC = lC(3894),
      XC = lC(5081),
      RC = lC(4172),
      EC = lC(3237),
      xC = lC(4525),
      nC = lC(4534),
      wC = lC(4493),
      uC = lC(4479),
      jC = lC(3221),
      SC = lC(1431);
    const BC = [AC.l.yellow, AC.l.green, AC.l.aqua, AC.l.blue, AC.l.purple, AC.l.red];

    function sC(CC) {
      return "needsRecipient" === CC || "lookingUp" === CC || "gift" === CC || "recipientOwns" === CC || "recipientSharesOwned" === CC || "recipientSubscribed" === CC
    }

    function ZC(CC) {
      const {
        onKeyDown: DC,
        ...lC
      } = (0, cC.V)();
      return {
        ...lC,
        "aria-label": CC,
        onKeyDown: CC => {
          CC.target === CC.currentTarget && (null === DC || void 0 === DC || DC(CC))
        }
      }
    }

    function UC(CC) {
      let {
        text: DC
      } = CC;
      return (0, SC.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(DC).map(((CC, DC) => (0, SC.jsx)("span", {
          style: {
            color: BC[DC % BC.length]
          },
          children: CC
        }, DC)))
      })
    }
    const TC = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function dC(CC) {
      let {
        state: DC,
        item: lC,
        price: oC,
        busy: aC,
        highlight: AC = !1,
        secondary: KC = !1,
        onAct: LC,
        onNeedRecipient: hC,
        onLogin: QC
      } = CC;
      const {
        t: iC
      } = (0, vC.E)(), XC = "superRank" === lC ? (0, jC.s)(Date.now()).product.days : null, RC = "superRank" === lC && "hyper" === (0, jC.r)(Date.now()).look ? cC.s : cC.k, EC = KC ? cC.h : RC, xC = CC => null === XC ? iC(CC ? "general:gift" : "general:buy") : iC(CC ? "store:giftDays" : "store:buyDays", {
        days: XC
      }), nC = (CC, DC) => {
        const lC = (0, SC.jsxs)(SC.Fragment, {
          children: [null === CC && (0, SC.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== CC && (0, SC.jsx)("span", {
            className: "StoreCtaLabel",
            title: CC,
            children: CC
          })]
        });
        return null !== XC ? (0, SC.jsxs)(SC.Fragment, {
          children: [DC && (0, SC.jsx)("span", {
            className: "StoreCtaIcon",
            children: DC
          }), lC, (0, SC.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, SC.jsx)(kC.b, {
              amount: oC
            })]
          })]
        }) : (0, SC.jsxs)(SC.Fragment, {
          children: [(0, SC.jsxs)("span", {
            className: "StoreCtaLead",
            children: [lC, "\xb7"]
          }), (0, SC.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [DC, (0, SC.jsx)(kC.b, {
              amount: oC
            })]
          })]
        })
      };
      let wC;
      switch (DC) {
        case "pending":
          wC = (0, SC.jsx)(RC, {
            className: "StoreCtaButton",
            disabled: !0,
            children: nC(null)
          });
          break;
        case "login":
          wC = (0, SC.jsx)(EC, {
            className: "StoreCtaButton",
            onClick: QC,
            children: nC(xC(!1))
          });
          break;
        case "owned":
          wC = (0, SC.jsx)(cC.h, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, bC.c)("store")
            },
            children: (0, SC.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, SC.jsx)(rC.b, {
                name: "shirt"
              }), " ", iC("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          wC = (0, SC.jsx)(RC, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, SC.jsx)("span", {
              className: "StoreCtaLabel",
              children: iC(TC[DC])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          wC = (0, SC.jsx)(RC, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === DC || null === oC,
            loading: "lookingUp" === DC || aC,
            onClick: LC,
            analyticsClick: {
              id: "store.gift",
              value: lC
            },
            children: nC(xC(!0), yC.d)
          });
          break;
        case "buy":
        case "recharge":
          wC = (0, SC.jsx)(EC, {
            className: "StoreCtaButton",
            loading: aC,
            disabled: null === oC,
            onClick: LC,
            analyticsClick: {
              id: "store.buy",
              value: lC
            },
            children: nC(xC(!1))
          })
      }
      return (0, SC.jsx)("div", {
        className: PC()("StoreCta", {
          StoreCtaHighlight: AC,
          StoreCtaLabelFirst: null !== XC
        }),
        onClick: CC => {
          CC.stopPropagation(), "needsRecipient" === DC && hC()
        },
        children: wC
      })
    }
    const MC = {
      common: "StorePackTileCommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function IC(CC) {
      var DC;
      let {
        pack: lC,
        state: aC,
        busy: AC,
        onOpen: bC,
        onAct: cC,
        onNeedRecipient: kC,
        onLogin: yC
      } = CC;
      const {
        t: jC
      } = (0, vC.E)(), BC = KC.e[lC], UC = hC.p[lC], TC = (0, QC.l)(lC), IC = (0, oC.useRef)(null);
      (0, xC.j)(lC, IC);
      const eC = sC(aC),
        qC = null !== (DC = BC.displayName) && void 0 !== DC ? DC : lC,
        tC = (0, XC.e)((() => {
          (0, iC.i)();
          const CC = (0, xC.c)(lC);
          void 0 !== CC && (0, EC.l)((0, xC.b)(CC))
        })),
        [FC] = (0, oC.useState)(RC.k);
      return (0, SC.jsxs)("div", {
        className: PC()("StoreTile StorePackTile", MC[BC.tier], {
          StorePackTileOwned: "owned" === aC,
          StorePackTileRecipientOwns: "recipientOwns" === aC,
          StoreTileGift: eC
        }),
        ...ZC(qC),
        ref: IC,
        "data-store-item": lC,
        onClick: bC,
        onPointerMove: CC => {
          "mouse" !== CC.pointerType || 0 === CC.movementX && 0 === CC.movementY || FC || tC.start()
        },
        onPointerLeave: tC.cancel,
        children: [UC && (0, SC.jsx)(UC, {
          simple: !0
        }), (0, SC.jsx)("div", {
          className: "StorePackCharacters",
          children: TC.map((CC => (0, SC.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,QC.h)(CC)})`
            }
          }, CC)))
        }), (0, SC.jsx)("div", {
          className: "StoreTileScrim"
        }), eC && (0, SC.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, SC.jsx)(uC.d, {
          pack: lC,
          className: PC()({
            PackAnimatedBadgeBesideRibbon: eC
          })
        }), (0, SC.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, SC.jsx)("div", {
            className: "StoreTileTitle",
            children: qC
          }), (0, SC.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, SC.jsx)(nC.e, {
              tier: BC.tier
            }), " \xb7 ", (0, wC.d)(jC, lC), "owned" === aC && (0, SC.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, SC.jsx)(rC.b, {
                name: "check"
              }), " ", jC("general:owned")]
            })]
          }), (0, SC.jsx)(dC, {
            state: aC,
            item: lC,
            price: (0, LC.e)(lC),
            busy: AC,
            onAct: cC,
            onNeedRecipient: kC,
            onLogin: yC
          })]
        })]
      })
    }
  },
  35848: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC,
      d: () => AC
    });
    var oC = lC(3200),
      aC = lC(3285);

    function PC() {
      return (0, oC.purchasesAllowed)() && (0, aC.e)(Date.now())
    }

    function AC() {
      return (0, oC.usePurchasesAllowed)(), PC()
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);