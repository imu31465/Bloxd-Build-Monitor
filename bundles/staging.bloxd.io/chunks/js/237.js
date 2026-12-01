export const id = 237;
export const ids = [237];
export const modules = {
  36005: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Jr
    });
    var pr = tr(72),
      sr = tr(646),
      Kr = tr(3215),
      Cr = tr(4467),
      br = tr(107),
      kr = tr(1317),
      Sr = tr(4527),
      Rr = tr(4530),
      Nr = tr(1678),
      yr = tr(3966),
      qr = tr(144),
      Br = tr(1583),
      ar = tr(1548),
      er = tr(1423);

    function Zr() {
      const {
        t: rr
      } = (0, kr.z)();
      return (0, er.jsx)("div", {
        className: "SmallTextBold",
        children: rr("payments:legalDocumentLoadFailed")
      })
    }
    const vr = (0, pr.lazy)((() => (0, yr.b)(Promise.all([tr.e(141), tr.e(727)]).then((() => tr(7791))), (rr => rr.default), Zr))),
      wr = (0, pr.lazy)((() => (0, yr.b)(tr.e(144).then((() => tr(7806))), (rr => rr.default), Zr))),
      xr = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function jr(rr, Lr) {
      rr.preventDefault(), Br.NotificationProvider.showCustomPopup({
        body: (0, er.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, er.jsx)(pr.Suspense, {
            fallback: (0, er.jsx)(ar.e, {}),
            children: (0, er.jsx)(Lr, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function gr(rr) {
      let {
        price: Lr,
        perks: tr
      } = rr;
      const {
        t: pr
      } = (0, kr.z)();
      return (0, er.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [tr, (0, er.jsx)("div", {
          className: "SmallTextLight",
          children: pr("payments:subscriptionRenewsMonthly", {
            price: Lr
          })
        }), (0, er.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === qr.siteUsed && (0, er.jsx)("a", {
            href: xr,
            target: "_blank",
            rel: "noreferrer",
            children: pr("payments:appleTermsOfUse")
          }), "mobileIos" !== qr.siteUsed && (0, er.jsx)("a", {
            href: "/terms-of-service",
            onClick: rr => {
              jr(rr, wr)
            },
            children: pr("homePage:termsOfService")
          }), (0, er.jsx)("a", {
            href: "/privacy-policy",
            onClick: rr => {
              jr(rr, vr)
            },
            children: pr("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var cr = tr(7820),
      lr = tr(3323);

    function fr(rr) {
      return null === rr.displayPrice ? rr.price : null
    }
    var ur = tr(4600),
      Hr = tr(3489),
      Er = tr(4604),
      Yr = tr(4496),
      Fr = tr(4472),
      ir = tr(1244),
      nr = tr(5079),
      Dr = tr(1239);

    function Tr(rr) {
      const {
        userContext: Lr
      } = (0, Dr.b)(), {
        purchaseUnderWay: tr,
        notice: sr,
        subscribe: br,
        subscriptionsRecordedLater: kr
      } = (0, Yr.e)(), [Sr, Rr] = (0, pr.useState)(null), [Nr, yr] = (0, pr.useState)(0), qr = (0, nr.d)(), Br = Lr !== ir.NULL_USER_CONTEXT, ar = Br && (Lr.mayBuy() || (0, Kr.guestsMayBuy)()), er = null !== Sr && Sr.loadedFor === Lr ? Sr.offer : null, Zr = null === sr || void 0 === sr ? void 0 : sr.pendingIntentId;
      return (0, pr.useEffect)((() => {
        if (!Br) return;
        let tr = !1;
        return async function(rr, Lr) {
          const {
            offering: tr
          } = await (0, Fr.getBillingClient)().getOfferings(rr), pr = null === tr || void 0 === tr ? void 0 : tr.packages.find(Cr.isPricedPackage);
          return void 0 === pr ? {
            kind: "unavailable"
          } : Lr ? {
            kind: "loaded",
            pkg: pr,
            preview: await (0, Er.g)(pr.productId)
          } : {
            kind: "loaded",
            pkg: pr,
            preview: {
              kind: "none"
            }
          }
        }(rr, ar).catch((Lr => (console.error(`Billing: loading the ${rr} subscription or its preview failed:`, Lr), {
          kind: "loadFailed"
        }))).then((rr => {
          tr || Rr((tr => "loadFailed" === rr.kind && (null === tr || void 0 === tr ? void 0 : tr.loadedFor) === Lr ? tr : {
            loadedFor: Lr,
            offer: rr
          }))
        })), () => {
          tr = !0
        }
      }), [rr, Lr, Br, ar, Nr, kr]), {
        offer: er,
        purchaseUnderWay: tr,
        notice: sr,
        pendingIntentId: Zr,
        mountedRef: qr,
        checkOut: async function(rr) {
          const tr = await br(rr);
          qr.current && ("unknownPackage" === tr.kind && Rr({
            loadedFor: Lr,
            offer: {
              kind: "unavailable"
            }
          }), yr((rr => rr + 1)))
        }
      }
    }

    function Jr(rr) {
      let {
        onOfferedChange: Lr,
        labelKey: tr,
        gold: pr
      } = rr;
      return (0, Kr.usePurchasesAllowed)() && (0, Kr.subscriptionsSold)() ? (0, er.jsx)(Wr, {
        onOfferedChange: Lr,
        labelKey: tr,
        gold: pr
      }) : null
    }

    function Wr(rr) {
      let {
        onOfferedChange: Lr,
        labelKey: tr = "payments:subscribeContinue",
        gold: Kr = !1
      } = rr;
      const {
        t: yr
      } = (0, kr.z)(), qr = Kr ? Nr.j : Nr.r, {
        offer: Br,
        purchaseUnderWay: ar,
        notice: Zr,
        pendingIntentId: vr,
        mountedRef: wr,
        checkOut: xr
      } = Tr((0, Hr.l)(sr.f.id).placementId), [jr, Er] = (0, pr.useState)(!1), {
        bundles: Yr
      } = (0, Cr.useBillingOfferings)("gemShop"), Fr = null === Br || "loaded" === Br.kind && "refused" !== Br.preview.kind;
      if ((0, pr.useEffect)((() => {
          Lr(Fr)
        }), [Fr]), null === Br || "unavailable" === Br.kind) return null;
      if ("loadFailed" === Br.kind) return (0, er.jsx)(Rr.e, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: ir,
        preview: nr
      } = Br;
      if ("refused" === nr.kind) return (0, er.jsx)(Rr.e, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(nr.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const Dr = (0, Sr.h)(ir),
        Jr = function(rr, Lr) {
          const tr = null === Lr || void 0 === Lr ? void 0 : Lr.find((rr => rr.sku === lr.m[0].sku));
          if (!tr) return 0;
          const pr = fr(rr),
            Kr = fr(tr.package);
          if (!pr || !Kr || pr.currency !== Kr.currency) return 0;
          const Cr = sr.f.premiumCurrencyPrice * Kr.amount / tr.amount;
          return Math.max(0, Math.floor(100 * (1 - pr.amount / Cr) + 1e-9))
        }(ir, Yr);
      return (0, er.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: rr => {
          rr.stopPropagation()
        },
        children: [(0, er.jsx)(Rr.e, {
          notice: Zr,
          className: "SmallTextBold"
        }), (0, er.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, er.jsx)(qr, {
            className: "StoreSubscribeButton",
            isShiny: Kr,
            onClick: () => {
              !async function(rr, Lr) {
                if ("refund" === Lr.kind) {
                  Er(!0);
                  const rr = await (0, ur.b)(Lr, null);
                  if (!wr.current) return;
                  if (Er(!1), !rr) return
                }
                await xr(rr)
              }(ir, nr)
            },
            disabled: void 0 !== vr,
            loading: ar || jr,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, er.jsx)("span", {
              className: "StoreCtaLabel",
              children: yr(tr, {
                price: Dr
              })
            })
          }), Jr > 0 && (0, er.jsx)("span", {
            className: "StoreSubscribeSave",
            children: yr("payments:subscribeSave", {
              percent: Jr
            })
          })]
        }), (0, br.isMobileApp)() && (0, er.jsx)(gr, {
          price: Dr,
          perks: (0, er.jsx)(cr.g, {})
        })]
      })
    }
  },
  54790: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      openRankBenefitPopup: () => Jr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(3493),
      br = tr(4523),
      kr = tr(646),
      Sr = tr(1789),
      Rr = tr(1703),
      Nr = tr(1711),
      yr = tr(3215),
      qr = tr(4513),
      Br = tr(1429),
      ar = tr(1995),
      er = tr(1317),
      Zr = tr(1583),
      vr = tr(3907),
      wr = tr(1589),
      xr = tr(4456),
      jr = tr(3592),
      gr = tr(1678),
      cr = tr(1239),
      lr = tr(36005),
      fr = tr(35958),
      ur = tr(2369),
      Hr = tr(3227),
      Er = tr(4610),
      Yr = tr(1423);
    let Fr = !1;
    const ir = 4,
      nr = "rankBenefitBuy";
    let Dr = !1;

    function Tr(rr) {
      var Lr, tr;
      let {
        popup: pr,
        closePopup: Fr
      } = rr;
      const {
        t: Tr
      } = (0, er.z)(), {
        userContext: Jr
      } = (0, cr.b)(), Wr = (0, fr.h)(), Pr = Jr.getPlayerRanks().includes(kr.f.rank), or = (0, Kr.useRef)(Pr), [Or, Ar] = (0, Kr.useState)(yr.subscriptionsSold), dr = Wr && (0, yr.subscriptionsSold)() && Or, Ir = null !== (Lr = pr.noteKey) && void 0 !== Lr ? Lr : Wr ? function(rr) {
        return "homes" !== rr.benefit ? null : "rankBenefit:homeLockedTitle" === rr.titleKey ? "rankBenefit:homeLockedHint" : rr.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(pr) : null, Xr = Wr && (0, Sr.i)(kr.f.id, Date.now()), Mr = Wr ? dr || !Xr ? "cancel" : "content" : "confirm";
      return (0, Kr.useEffect)((() => {
        Pr && !or.current && Fr(), or.current = Pr
      }), [Pr, Fr]), (0, Yr.jsxs)(wr.e, {
        className: "RankBenefitPopup",
        title: pr.titleKey,
        subtitle: Wr ? pr.textKey : null !== (tr = pr.textKeyNoPurchase) && void 0 !== tr ? tr : pr.textKey,
        textOpts: {
          title: pr.params,
          subtitle: pr.params
        },
        confirm: Wr ? void 0 : {
          text: "general:ok",
          onClick: Fr
        },
        padStartsOn: Mr,
        cancel: Wr ? {
          text: "rankBenefit:notNow",
          onClick: Fr
        } : void 0,
        footer: Wr && (0, Yr.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Fr(), (0, Hr.w)(pr.benefit, "rankBenefitPopup")
          },
          children: Tr("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Yr.jsx)(ur.c, {
          className: "RankBenefitPopupLogo"
        }), pr.details && (0, Yr.jsx)("ul", {
          className: sr()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: pr.details.length > ir
          }),
          children: pr.details.map((rr => (0, Yr.jsx)("li", {
            children: rr
          }, rr)))
        }), Ir && (0, Yr.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Tr(Ir, pr.params)
        }), Wr && (0, Yr.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Yr.jsx)(lr.d, {
            onOfferedChange: Ar,
            labelKey: pr.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0
          }), Xr && (0, Yr.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Yr.jsxs)(gr.e, {
              padDefaultFocus: "content" === Mr,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                if (!Jr.isLoggedIn() && !(0, yr.guestsMayBuy)()) return Fr(), (0, Hr.w)(pr.benefit, "rankBenefitPopup"), void(0, qr.c)("superRank", null);
                Dr ? Fr() : ((0, Br.u)(nr), Fr(), async function() {
                  Dr = !0;
                  try {
                    const rr = Cr.o.id,
                      Lr = await (0, xr.e)(rr, null);
                    if (!Lr) return;
                    const tr = await vr.i.purchase(rr, null, Lr);
                    if (null !== tr) return tr === br.b.rankTierNotSold && (0, Er.c)(rr), void Zr.NotificationProvider.showAlertPopup({
                      title: tr,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, Rr.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), await (0, Nr.flushClientAnalyticsEvents)(), (0, ar.refreshWithoutConfirmation)("/super-rank-welcome")
                  } finally {
                    Dr = !1, (0, Br.r)(nr)
                  }
                }())
              },
              children: [(0, Yr.jsx)("span", {
                className: "StoreCtaLabel",
                children: Tr("store:buyDays", {
                  days: Cr.o.product.days
                })
              }), (0, Yr.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Yr.jsx)(jr.b, {
                  amount: Cr.o.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Jr(rr) {
      if (Fr || rr.onlyWhereSold && !(0, fr.d)()) return;
      Fr = !0;
      Zr.NotificationProvider.showCustomPopup({
        body: Lr => (0, Yr.jsx)(Tr, {
          popup: rr,
          closePopup: Lr
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Fr = !1
      }))
    }
  },
  35958: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => Cr
    });
    var pr = tr(3215),
      sr = tr(3230);

    function Kr() {
      return (0, pr.purchasesAllowed)() && (0, sr.c)(Date.now())
    }

    function Cr() {
      return (0, pr.usePurchasesAllowed)(), Kr()
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);