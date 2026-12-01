export const id = 147;
export const ids = [147];
export const modules = {
  7879: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => YF,
      i: () => OF
    });
    var HF = pF(619),
      oF = pF(1314),
      vF = pF(5303),
      WF = pF(1550),
      tF = pF(5310),
      KF = pF(7887),
      zF = pF(1233),
      CF = pF.n(zF),
      qF = pF(51),
      gF = pF(3160),
      iF = pF(1429);

    function lF(FF, jF, pF) {
      return "times" === jF.unit ? FF("store:benefitTimes", {
        count: pF
      }) : pF.toLocaleString()
    }

    function sF() {
      const {
        t: FF
      } = (0, oF.C)(), jF = function() {
        const [FF, jF] = (0, qF.useState)(gF.i);
        return (0, qF.useEffect)((() => (0, gF.k)(jF)), []), FF
      }(), pF = (0, qF.useRef)(null);
      return (0, qF.useEffect)((() => {
        jF && function(FF) {
          var jF;
          let pF = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.parentElement) && void 0 !== jF ? jF : null;
          for (; pF && !(["auto", "scroll"].includes(getComputedStyle(pF).overflowY) && pF.scrollHeight > pF.clientHeight + 1);) pF = pF.parentElement;
          if (!FF || !pF) return;
          const HF = FF.getBoundingClientRect(),
            oF = pF.getBoundingClientRect(),
            vF = pF.scrollTop + HF.top - oF.top - (pF.clientHeight - HF.height) / 2;
          pF.scrollTo({
            top: vF,
            behavior: "smooth"
          })
        }(pF.current)
      }), [jF]), (0, iF.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, iF.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: FF("store:benefitsTitle")
        }), (0, iF.jsx)("ul", {
          children: gF.b.map((HF => {
            const oF = HF.id === (null === jF || void 0 === jF ? void 0 : jF.id);
            return (0, iF.jsxs)("li", {
              ref: oF ? pF : void 0,
              className: CF()("HyperRankGameBenefit", {
                HyperRankGameBenefitFocused: oF
              }),
              children: [(0, iF.jsx)("span", {
                className: "HyperRankPerkIcon",
                children: (0, iF.jsx)(WF.e, {
                  name: HF.icon
                })
              }), (0, iF.jsxs)("span", {
                className: "HyperRankGameBenefitText",
                children: [(0, iF.jsx)("b", {
                  children: FF(HF.nameKey)
                }), HF.whereKey && (0, iF.jsx)("small", {
                  children: FF(HF.whereKey)
                })]
              }), (0, iF.jsx)("span", {
                className: "HyperRankGameBenefitFree",
                children: lF(FF, HF, HF.free)
              }), (0, iF.jsx)(WF.e, {
                className: "HyperRankGameBenefitArrow",
                name: "arrow-right"
              }), (0, iF.jsx)("span", {
                className: "HyperRankGameBenefitHyper",
                children: lF(FF, HF, HF.hyper)
              })]
            }, oF ? `${HF.id}-${jF.seq}` : HF.id)
          }))
        })]
      })
    }
    var ZF = pF(7892),
      yF = pF(3412);
    const JF = 4;

    function RF(FF, jF) {
      return FF.tiers.flatMap((FF => {
        var pF;
        return null !== (pF = FF[jF]) && void 0 !== pF ? pF : []
      }))
    }

    function DF(FF) {
      const jF = RF(FF, "hyper");
      return jF.filter((FF => "cosmetic" === FF.kind && !(0, vF.E)(FF, jF)))
    }

    function hF(FF, jF) {
      const pF = RF(FF, jF).find((FF => "xpBoost" === FF.kind));
      return "xpBoost" === (null === pF || void 0 === pF ? void 0 : pF.kind) ? pF.multiplier : null
    }

    function bF(FF) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, iF.jsx)(KF.f, {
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
          rank: FF((0, yF.j)(HF.h.id).nameKey)
        }),
        detail: FF("store:perkNametagDetail")
      }]
    }

    function OF() {
      const {
        t: FF
      } = (0, oF.C)(), jF = gF.b.filter((FF => "homes" !== FF.id && "protectors" !== FF.id)).length, pF = [{
        id: "gameLimits",
        icon: "house",
        title: FF("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: FF("store:perkBattlePassTrack")
      }, ...bF(FF), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: FF("store:perkNoAdvertsAndMore", {
          count: jF
        })
      }];
      return (0, iF.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: pF.map((FF => (0, iF.jsxs)("li", {
          children: [(0, iF.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, iF.jsx)(WF.e, {
              name: FF.icon
            })
          }), FF.title]
        }, FF.id)))
      })
    }

    function YF() {
      const {
        t: FF
      } = (0, oF.C)(), jF = [...bF(FF), {
        id: "noAdverts",
        icon: "eye-slash",
        title: FF("store:perkNoAdverts"),
        detail: FF("store:perkNoAdvertsDetail")
      }];
      return (0, iF.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, iF.jsx)(sF, {}), (0, iF.jsx)(XF, {}), jF.map((FF => (0, iF.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, iF.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, iF.jsx)(WF.e, {
              name: FF.icon
            })
          }), (0, iF.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, iF.jsx)("b", {
              children: FF.title
            }), (0, iF.jsx)("small", {
              children: FF.detail
            })]
          })]
        }, FF.id)))]
      })
    }

    function XF() {
      const {
        t: FF,
        selectedLanguage: jF
      } = (0, oF.C)(), pF = (0, ZF.g)(Date.now()), HF = DF(pF), KF = function(FF) {
        return DF(FF).filter((FF => null !== (0, vF.y)(FF) || null !== (0, vF.A)(FF))).reverse()
      }(pF).slice(0, JF), zF = hF(pF, "hyper"), CF = hF(pF, "free"), qF = (0, oF.g)(jF.code, "store:battlePassTiersEnds", pF.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, iF.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, iF.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, iF.jsx)(WF.e, {
            name: "crown"
          })
        }), (0, iF.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, iF.jsx)("b", {
            children: FF("store:battlePassSeason", {
              season: (0, vF.B)(FF, pF.seasonId)
            })
          }), (0, iF.jsx)("small", {
            children: FF("store:battlePassTiersEnds", {
              tiers: pF.tierCount,
              date: qF
            })
          })]
        }), (0, iF.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, iF.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === HF.length ? FF("store:battlePassOneCosmetic") : FF("store:battlePassCosmetics", {
              count: HF.length
            })
          }), (0, iF.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [KF.map((jF => (0, iF.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, vF.k)(jF, FF),
              children: (0, iF.jsx)(tF.e, {
                reward: jF
              })
            }, jF.id))), HF.length > KF.length && (0, iF.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: FF("store:battlePassMore", {
                count: HF.length - KF.length
              })
            })]
          })]
        }), (0, iF.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== zF && null !== CF && (0, iF.jsxs)("li", {
            children: [(0, iF.jsx)(WF.e, {
              name: "angles-up"
            }), FF("store:battlePassXp", {
              multiplier: zF,
              freeMultiplier: CF
            })]
          }), (0, iF.jsxs)("li", {
            children: [(0, iF.jsx)(WF.e, {
              name: "lock-open"
            }), FF("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  36102: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => VF
    });
    var HF = pF(51),
      oF = pF(619),
      vF = pF(3143),
      WF = pF(4380),
      tF = pF(84),
      KF = pF(1314),
      zF = pF(4444),
      CF = pF(4449),
      qF = pF(1665),
      gF = pF(3873),
      iF = pF(121),
      lF = pF(1571),
      sF = pF(1545),
      ZF = pF(1429);

    function yF() {
      const {
        t: FF
      } = (0, KF.C)();
      return (0, ZF.jsx)("div", {
        className: "SmallTextBold",
        children: FF("payments:legalDocumentLoadFailed")
      })
    }
    const JF = (0, HF.lazy)((() => (0, gF.c)(Promise.all([pF.e(141), pF.e(727)]).then((() => pF(7841))), (FF => FF.default), yF))),
      RF = (0, HF.lazy)((() => (0, gF.c)(pF.e(144).then((() => pF(7864))), (FF => FF.default), yF))),
      DF = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function hF(FF, jF) {
      FF.preventDefault(), lF.NotificationProvider.showCustomPopup({
        body: (0, ZF.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, ZF.jsx)(HF.Suspense, {
            fallback: (0, ZF.jsx)(sF.b, {}),
            children: (0, ZF.jsx)(jF, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function bF(FF) {
      let {
        price: jF,
        perks: pF
      } = FF;
      const {
        t: HF
      } = (0, KF.C)();
      return (0, ZF.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [pF, (0, ZF.jsx)("div", {
          className: "SmallTextLight",
          children: HF("payments:subscriptionRenewsMonthly", {
            price: jF
          })
        }), (0, ZF.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === iF.siteUsed && (0, ZF.jsx)("a", {
            href: DF,
            target: "_blank",
            rel: "noreferrer",
            children: HF("payments:appleTermsOfUse")
          }), "mobileIos" !== iF.siteUsed && (0, ZF.jsx)("a", {
            href: "/terms-of-service",
            onClick: FF => {
              hF(FF, RF)
            },
            children: HF("homePage:termsOfService")
          }), (0, ZF.jsx)("a", {
            href: "/privacy-policy",
            onClick: FF => {
              hF(FF, JF)
            },
            children: HF("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var OF = pF(7879),
      YF = pF(3259);

    function XF(FF) {
      return null === FF.displayPrice ? FF.price : null
    }
    var QF = pF(4547),
      mF = pF(3412),
      IF = pF(4550),
      MF = pF(4403),
      TF = pF(4389),
      LF = pF(1252),
      xF = pF(5120),
      fF = pF(1247);

    function aF(FF) {
      const {
        userContext: jF
      } = (0, fF.c)(), {
        purchaseUnderWay: pF,
        notice: oF,
        subscribe: tF,
        subscriptionsRecordedLater: KF
      } = (0, MF.e)(), [zF, CF] = (0, HF.useState)(null), [qF, gF] = (0, HF.useState)(0), iF = (0, xF.b)(), lF = jF !== LF.NULL_USER_CONTEXT, sF = lF && (jF.mayBuy() || (0, vF.guestsMayBuy)()), ZF = null !== zF && zF.loadedFor === jF ? zF.offer : null, yF = null === oF || void 0 === oF ? void 0 : oF.pendingIntentId;
      return (0, HF.useEffect)((() => {
        if (!lF) return;
        let pF = !1;
        return async function(FF, jF) {
          const {
            offering: pF
          } = await (0, TF.getBillingClient)().getOfferings(FF), HF = null === pF || void 0 === pF ? void 0 : pF.packages.find(WF.isPricedPackage);
          return void 0 === HF ? {
            kind: "unavailable"
          } : jF ? {
            kind: "loaded",
            pkg: HF,
            preview: await (0, IF.f)(HF.productId)
          } : {
            kind: "loaded",
            pkg: HF,
            preview: {
              kind: "none"
            }
          }
        }(FF, sF).catch((jF => (console.error(`Billing: loading the ${FF} subscription or its preview failed:`, jF), {
          kind: "loadFailed"
        }))).then((FF => {
          pF || CF((pF => "loadFailed" === FF.kind && (null === pF || void 0 === pF ? void 0 : pF.loadedFor) === jF ? pF : {
            loadedFor: jF,
            offer: FF
          }))
        })), () => {
          pF = !0
        }
      }), [FF, jF, lF, sF, qF, KF]), {
        offer: ZF,
        purchaseUnderWay: pF,
        notice: oF,
        pendingIntentId: yF,
        mountedRef: iF,
        checkOut: async function(FF) {
          const pF = await tF(FF);
          iF.current && ("unknownPackage" === pF.kind && CF({
            loadedFor: jF,
            offer: {
              kind: "unavailable"
            }
          }), gF((FF => FF + 1)))
        }
      }
    }

    function VF(FF) {
      let {
        onOfferedChange: jF,
        labelKey: pF,
        gold: HF
      } = FF;
      return (0, vF.usePurchasesAllowed)() && (0, vF.subscriptionsSold)() ? (0, ZF.jsx)(EF, {
        onOfferedChange: jF,
        labelKey: pF,
        gold: HF
      }) : null
    }

    function EF(FF) {
      let {
        onOfferedChange: jF,
        labelKey: pF = "payments:subscribeContinue",
        gold: vF = !1
      } = FF;
      const {
        t: gF
      } = (0, KF.C)(), iF = vF ? qF.l : qF.q, {
        offer: lF,
        purchaseUnderWay: sF,
        notice: yF,
        pendingIntentId: JF,
        mountedRef: RF,
        checkOut: DF
      } = aF((0, mF.j)(oF.h.id).placementId), [hF, IF] = (0, HF.useState)(!1), {
        bundles: MF
      } = (0, WF.useBillingOfferings)("gemShop"), TF = null === lF || "loaded" === lF.kind && "refused" !== lF.preview.kind;
      if ((0, HF.useEffect)((() => {
          null === jF || void 0 === jF || jF(TF)
        }), [TF]), null === lF || "unavailable" === lF.kind) return null;
      if ("loadFailed" === lF.kind) return (0, ZF.jsx)(CF.f, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: LF,
        preview: xF
      } = lF;
      if ("refused" === xF.kind) return (0, ZF.jsx)(CF.f, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(xF.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const fF = (0, zF.f)(LF),
        VF = function(FF, jF) {
          const pF = null === jF || void 0 === jF ? void 0 : jF.find((FF => FF.sku === YF.h[0].sku));
          if (!pF) return 0;
          const HF = XF(FF),
            vF = XF(pF.package);
          if (!HF || !vF || HF.currency !== vF.currency) return 0;
          const WF = oF.h.premiumCurrencyPrice * vF.amount / pF.amount;
          return Math.max(0, Math.floor(100 * (1 - HF.amount / WF) + 1e-9))
        }(LF, MF);
      return (0, ZF.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: FF => {
          FF.stopPropagation()
        },
        children: [(0, ZF.jsx)(CF.f, {
          notice: yF,
          className: "SmallTextBold"
        }), (0, ZF.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, ZF.jsx)(iF, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(FF, jF) {
                if ("refund" === jF.kind) {
                  IF(!0);
                  const FF = await (0, QF.c)(jF, null);
                  if (!RF.current) return;
                  if (IF(!1), !FF) return
                }
                await DF(FF)
              }(LF, xF)
            },
            disabled: void 0 !== JF,
            loading: sF || hF,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, ZF.jsx)("span", {
              className: "StoreCtaLabel",
              children: gF(pF, {
                price: fF
              })
            })
          }), VF > 0 && (0, ZF.jsx)("span", {
            className: "StoreSubscribeSave",
            children: gF("payments:subscribeSave", {
              percent: VF
            })
          })]
        }), (0, tF.isMobileApp)() && (0, ZF.jsx)(bF, {
          price: fF,
          perks: (0, ZF.jsx)(OF.i, {})
        })]
      })
    }
  },
  7887: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => aF,
      f: () => TF,
      i: () => xF,
      l: () => MF,
      n: () => IF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(632),
      tF = pF(1775),
      KF = pF(3414),
      zF = pF(1314),
      CF = pF(3393),
      qF = pF(1665),
      gF = pF(4362),
      iF = pF(3492),
      lF = pF(3173),
      sF = pF(1550),
      ZF = pF(3251),
      yF = pF(3861),
      JF = pF(5163),
      RF = pF(4231),
      DF = pF(3177),
      hF = pF(4575),
      bF = pF(4582),
      OF = pF(4538),
      YF = pF(4530),
      XF = pF(3412),
      QF = pF(1429);
    const mF = [WF.w.yellow, WF.w.green, WF.w.aqua, WF.w.blue, WF.w.purple, WF.w.red];

    function IF(FF) {
      return "needsRecipient" === FF || "lookingUp" === FF || "gift" === FF || "recipientOwns" === FF || "recipientSharesOwned" === FF || "recipientSubscribed" === FF
    }

    function MF(FF) {
      const {
        onKeyDown: jF,
        ...pF
      } = (0, qF.U)();
      return {
        ...pF,
        "aria-label": FF,
        onKeyDown: FF => {
          FF.target === FF.currentTarget && (null === jF || void 0 === jF || jF(FF))
        }
      }
    }

    function TF(FF) {
      let {
        text: jF
      } = FF;
      return (0, QF.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(jF).map(((FF, jF) => (0, QF.jsx)("span", {
          style: {
            color: mF[jF % mF.length]
          },
          children: FF
        }, jF)))
      })
    }
    const LF = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function xF(FF) {
      let {
        state: jF,
        item: pF,
        price: HF,
        busy: oF,
        highlight: WF = !1,
        secondary: tF = !1,
        onAct: KF,
        onNeedRecipient: gF,
        onLogin: lF
      } = FF;
      const {
        t: yF
      } = (0, zF.C)(), JF = "superRank" === pF ? (0, XF.o)(Date.now()).product.days : null, RF = "superRank" === pF && "hyper" === (0, XF.n)(Date.now()).look ? qF.q : qF.l, DF = tF ? qF.g : RF, hF = FF => null === JF ? yF(FF ? "general:gift" : "general:buy") : yF(FF ? "store:giftDays" : "store:buyDays", {
        days: JF
      }), bF = (FF, jF) => {
        const pF = (0, QF.jsxs)(QF.Fragment, {
          children: [null === FF && (0, QF.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== FF && (0, QF.jsx)("span", {
            className: "StoreCtaLabel",
            title: FF,
            children: FF
          })]
        });
        return null !== JF ? (0, QF.jsxs)(QF.Fragment, {
          children: [jF && (0, QF.jsx)("span", {
            className: "StoreCtaIcon",
            children: jF
          }), pF, (0, QF.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, QF.jsx)(iF.c, {
              amount: HF
            })]
          })]
        }) : (0, QF.jsxs)(QF.Fragment, {
          children: [(0, QF.jsxs)("span", {
            className: "StoreCtaLead",
            children: [pF, "\xb7"]
          }), (0, QF.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [jF, (0, QF.jsx)(iF.c, {
              amount: HF
            })]
          })]
        })
      };
      let OF;
      switch (jF) {
        case "pending":
          OF = (0, QF.jsx)(RF, {
            className: "StoreCtaButton",
            disabled: !0,
            children: bF(null)
          });
          break;
        case "login":
          OF = (0, QF.jsx)(DF, {
            className: "StoreCtaButton",
            onClick: lF,
            children: bF(hF(!1))
          });
          break;
        case "owned":
          OF = (0, QF.jsx)(qF.g, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, CF.b)("store")
            },
            children: (0, QF.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, QF.jsx)(sF.e, {
                name: "shirt"
              }), " ", yF("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          OF = (0, QF.jsx)(RF, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, QF.jsx)("span", {
              className: "StoreCtaLabel",
              children: yF(LF[jF])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          OF = (0, QF.jsx)(RF, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === jF || null === HF,
            loading: "lookingUp" === jF || oF,
            onClick: KF,
            analyticsClick: {
              id: "store.gift",
              value: pF
            },
            children: bF(hF(!0), ZF.d)
          });
          break;
        case "buy":
        case "recharge":
          OF = (0, QF.jsx)(DF, {
            className: "StoreCtaButton",
            loading: oF,
            disabled: null === HF,
            onClick: KF,
            analyticsClick: {
              id: "store.buy",
              value: pF
            },
            children: bF(hF(!1))
          })
      }
      return (0, QF.jsx)("div", {
        className: vF()("StoreCta", {
          StoreCtaHighlight: WF,
          StoreCtaLabelFirst: null !== JF
        }),
        onClick: FF => {
          FF.stopPropagation(), "needsRecipient" === jF && gF()
        },
        children: OF
      })
    }
    const fF = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function aF(FF) {
      var jF;
      let {
        pack: pF,
        state: oF,
        busy: WF,
        onOpen: CF,
        onAct: qF,
        onNeedRecipient: iF,
        onLogin: ZF
      } = FF;
      const {
        t: XF
      } = (0, zF.C)(), mF = tF.c[pF], TF = gF.k[pF], LF = (0, lF.p)(pF), aF = (0, HF.useRef)(null);
      (0, hF.k)(pF, aF);
      const VF = IF(oF),
        EF = null !== (jF = mF.displayName) && void 0 !== jF ? jF : pF,
        dF = (0, JF.b)((() => {
          (0, yF.g)();
          const FF = (0, hF.f)(pF);
          void 0 !== FF && (0, DF.g)((0, hF.c)(FF))
        })),
        [nF] = (0, HF.useState)(RF.k);
      return (0, QF.jsxs)("div", {
        className: vF()("StoreTile StorePackTile", fF[mF.tier], {
          StorePackTileOwned: "owned" === oF,
          StorePackTileRecipientOwns: "recipientOwns" === oF,
          StoreTileGift: VF
        }),
        ...MF(EF),
        ref: aF,
        "data-store-item": pF,
        onClick: CF,
        onPointerMove: FF => {
          "mouse" !== FF.pointerType || 0 === FF.movementX && 0 === FF.movementY || nF || dF.start()
        },
        onPointerLeave: dF.cancel,
        children: [TF && (0, QF.jsx)(TF, {
          simple: !0
        }), (0, QF.jsx)("div", {
          className: "StorePackCharacters",
          children: LF.map((FF => (0, QF.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,lF.j)(FF)})`
            }
          }, FF)))
        }), (0, QF.jsx)("div", {
          className: "StoreTileScrim"
        }), VF && (0, QF.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, QF.jsx)(YF.d, {
          pack: pF,
          className: vF()({
            PackAnimatedBadgeBesideRibbon: VF
          })
        }), (0, QF.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, QF.jsx)("div", {
            className: "StoreTileTitle",
            children: EF
          }), (0, QF.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, QF.jsx)(bF.d, {
              tier: mF.tier
            }), " \xb7 ", (0, OF.c)(XF, pF), "owned" === oF && (0, QF.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, QF.jsx)(sF.e, {
                name: "check"
              }), " ", XF("general:owned")]
            })]
          }), (0, QF.jsx)(xF, {
            state: oF,
            item: pF,
            price: (0, KF.i)(pF),
            busy: WF,
            onAct: qF,
            onNeedRecipient: iF,
            onLogin: ZF
          })]
        })]
      })
    }
  },
  7892: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      g: () => tF
    });
    var HF = pF(1784),
      oF = pF(619),
      vF = pF(5303);
    const WF = ["snowmanSet", "skis", "reindeerPet"];

    function tF(FF) {
      var jF;
      return null !== (jF = (0, HF.k)(FF)) && void 0 !== jF ? jF : HF.p[HF.p.length - 1]
    }

    function KF() {
      const FF = tF(Date.now()),
        jF = {};
      let pF = 0;
      for (const oF of FF.tiers) {
        const FF = oF.hyper;
        var HF;
        if ("cosmetic" === (null === FF || void 0 === FF ? void 0 : FF.kind) && WF.includes(FF.id)) Object.assign(jF, null === (HF = (0, vF.v)(FF)) || void 0 === HF ? void 0 : HF.cosmetics), pF++
      }
      return pF < WF.length && console.warn(`Hyper Rank's character wears ${pF} of its ${WF.length} rewards: ${FF.seasonId} lacks the others`), {
        ...jF,
        cape: oF.h.cape
      }
    }
  },
  36063: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      g: () => WF
    });
    var HF = pF(3143),
      oF = pF(3162);

    function vF() {
      return (0, HF.purchasesAllowed)() && (0, oF.b)(Date.now())
    }

    function WF() {
      return (0, HF.usePurchasesAllowed)(), vF()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);