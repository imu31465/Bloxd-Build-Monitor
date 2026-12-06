export const id = 222;
export const ids = [222];
export const modules = {
  11524: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Us,
      i: () => ys,
      l: () => gs
    });
    var ks = ts(49),
      os = ts(4352),
      Es = ts(1325),
      Ps = ts.n(Es),
      Os = ts(2450),
      zs = ts(2671),
      hs = ts(2657),
      ps = ts(2695),
      xs = ts(1803),
      Ds = ts(2030),
      qs = ts(2196),
      fs = ts(2445),
      Hs = ts(4851),
      Ts = ts(4359),
      Ms = ts(1428),
      ws = ts(1164),
      Xs = ts(2635),
      As = ts(1766),
      Ss = ts(2652),
      us = ts(2693),
      ns = ts(1343),
      vs = ts(1516);

    function ls() {
      (0, Xs.g)({
        titleKey: "payments:logInToRestore"
      })
    }

    function Vs(ss) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: ss
      }
    }
    const Gs = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      as = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      Fs = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: Vs("nothing")
      },
      Bs = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      bs = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: Vs("check_failed")
      },
      cs = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      Ks = {
        ...Gs,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      Rs = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function Ls(ss) {
      return ss instanceof os.b && "storeBusy" === ss.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", ss), (0, Hs.g)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function gs() {
      const ss = (0, Ts.usePageBillingClient)(),
        {
          userContext: Cs
        } = (0, ns.b)(),
        ts = (0, ps.b)(),
        [os, Es] = (0, ks.useState)(!1),
        [Ps, Os] = (0, ks.useState)(null),
        fs = (0, us.e)(),
        Ms = Cs.isLoggedIn();
      (0, ks.useEffect)((() => {
        Os(null)
      }), [Ms]);
      const Xs = Cs => ss.restorePurchases().then((ss => {
          const ts = function(ss, Cs) {
            switch (ss.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return Cs;
              case "restored":
                return ss.heldByCaller ? ((0, Hs.g)(), ss.loginRequired ? Ks : Gs) : ss.loginRequired ? cs : Cs
            }
          }(ss, Cs);
          return ts === cs && ls(), ts
        }), Ls),
        As = async function(ss, Cs) {
          let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return Ms || ss ? Xs(Ms ? as : Cs) : (null === ts && ls(), ts)
        }, Ss = async () => {
          if (await Promise.all([Ds.appBridge.ready, qs.c, Ms ? null : ws.e.untilKnown()]), !fs.current) return null;
          const ss = ws.e.keepsGuestLogin();
          if (!Ms && ss && !ws.e.letsGuestsBuy()) return Rs;
          const ks = zs.h.isAvailable(Cs) ? ts : null;
          return null !== ks ? (async (ss, Cs) => {
            const ts = await zs.h.find(!1),
              ks = "ok" in ts ? ts.ok : null;
            if (null !== ks && (!Ms || ks.current.replaceable)) {
              const Cs = ks.accounts.filter((Cs => Cs.accountId !== ss));
              if (Cs.length > 0) return (0, xs.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, hs.h)({
                kind: "account",
                verified: {
                  ...ks,
                  accounts: Cs
                },
                byStoreAccount: !0
              }, ss), null
            }
            if (null !== ks) return As(Cs, Bs, Bs);
            const os = "error" in ts && "unavailable" !== ts.error;
            return As(Cs, os ? bs : Fs)
          })(ks, ss) : As(ss, Fs)
        };
      return {
        restoring: os,
        notice: Ps,
        restore: () => {
          Es(!0), Os(null), Ss().then(Os).finally((() => {
            Es(!1)
          }))
        }
      }
    }

    function Us(ss) {
      let {
        restoring: Cs,
        notice: ts,
        restore: os
      } = ss;
      const {
        t: Es
      } = (0, Ms.F)(), zs = (0, fs.usePurchasesAllowed)(), hs = (0, fs.getBillingStore)(), ps = (0, ks.useRef)(null);
      return (0, ks.useEffect)((() => {
        var ss;
        null === (ss = ps.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        })
      }), [ts]), zs && (0, Os.c)(hs) ? (0, vs.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, vs.jsx)(As.d, {
          className: "RestorePurchasesButton",
          loading: Cs,
          onClick: os,
          children: Es("payments:restorePurchases")
        }), null !== ts && (0, vs.jsxs)("div", {
          ref: ps,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== ts.key && (0, vs.jsx)("span", {
            className: Ps()({
              RestorePurchasesFailed: "failed" === ts.tone,
              RestorePurchasesInfo: "info" === ts.tone
            }),
            children: Es(ts.key)
          }), void 0 !== ts.login && (0, vs.jsxs)(vs.Fragment, {
            children: [null !== ts.key && " ", (0, vs.jsxs)("span", {
              className: Ps()({
                RestorePurchasesLoginBelow: "failed" === ts.tone
              }),
              children: [null !== ts.login.lead && (0, vs.jsxs)(vs.Fragment, {
                children: [Es(ts.login.lead), " "]
              }), (0, vs.jsx)(Ss.d, {
                onClick: ls,
                analyticsClick: {
                  id: "restore.log_in",
                  value: ts.login.value
                },
                children: Es(ts.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function ys() {
      return (0, vs.jsx)(Us, {
        ...gs()
      })
    }
  },
  11529: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ls,
      f: () => vs
    });
    var ks = ts(676),
      os = ts(1428),
      Es = ts(4428),
      Ps = ts(1679),
      Os = ts(5590),
      zs = ts(11538),
      hs = ts(1325),
      ps = ts.n(hs),
      xs = ts(49),
      Ds = ts(3426),
      qs = ts(1516);

    function fs(ss, Cs, ts) {
      return "times" === Cs.unit ? ss("store:benefitTimes", {
        count: ts
      }) : ts.toLocaleString()
    }
    const Hs = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function Ts() {
      const {
        t: ss
      } = (0, os.F)(), Cs = function() {
        const [ss, Cs] = (0, xs.useState)(Ds.p);
        return (0, xs.useEffect)((() => (0, Ds.r)(Cs)), []), ss
      }(), ts = (0, xs.useRef)(null);
      return (0, xs.useEffect)((() => {
        Cs && function(ss) {
          var Cs;
          let ts = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== Cs ? Cs : null;
          for (; ts && !(["auto", "scroll"].includes(getComputedStyle(ts).overflowY) && ts.scrollHeight > ts.clientHeight + 1);) ts = ts.parentElement;
          if (!ss || !ts) return;
          const ks = ss.getBoundingClientRect(),
            os = ts.getBoundingClientRect(),
            Es = ts.scrollTop + ks.top - os.top - (ts.clientHeight - ks.height) / 2;
          ts.scrollTo({
            top: Es,
            behavior: "smooth"
          })
        }(ts.current)
      }), [Cs]), (0, qs.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, qs.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: ss("store:benefitsTitle")
        }), (0, qs.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: Ds.c.map((ks => {
            const {
              titleKey: os,
              alsoKey: Es
            } = Hs[ks];
            return (0, qs.jsxs)("section", {
              "data-group": ks,
              className: ps()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !os
              }),
              children: [os && (0, qs.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [ss(os), Es && (0, qs.jsx)("small", {
                  children: ss(Es)
                })]
              }), (0, qs.jsx)("ul", {
                children: Ds.f.filter((ss => ss.group === ks)).map((ks => {
                  const os = ks.id === (null === Cs || void 0 === Cs ? void 0 : Cs.id);
                  return (0, qs.jsxs)("li", {
                    ref: os ? ts : void 0,
                    className: ps()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: os
                    }),
                    children: [(0, qs.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, qs.jsx)(Ps.c, {
                        name: ks.icon
                      })
                    }), (0, qs.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, qs.jsx)("b", {
                        children: ss(ks.nameKey)
                      }), ks.whereKey && (0, qs.jsx)("small", {
                        children: ss(ks.whereKey)
                      })]
                    }), (0, qs.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: fs(ss, ks, ks.free)
                    }), (0, qs.jsx)(Ps.c, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, qs.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: fs(ss, ks, ks.hyper)
                    })]
                  }, os ? `${ks.id}-${Cs.seq}` : ks.id)
                }))
              })]
            }, ks)
          }))
        })]
      })
    }
    var Ms = ts(4424),
      ws = ts(3702);
    const Xs = 4;

    function As(ss, Cs) {
      return ss.tiers.flatMap((ss => {
        var ts;
        return null !== (ts = ss[Cs]) && void 0 !== ts ? ts : []
      }))
    }

    function Ss(ss) {
      const Cs = As(ss, "hyper");
      return Cs.filter((ss => "cosmetic" === ss.kind && !(0, Es.B)(ss, Cs)))
    }

    function us(ss, Cs) {
      const ts = As(ss, Cs).find((ss => "xpBoost" === ss.kind));
      return "xpBoost" === (null === ts || void 0 === ts ? void 0 : ts.kind) ? ts.multiplier : null
    }

    function ns(ss) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, qs.jsx)(zs.h, {
          text: ss("store:colourfulNames")
        }),
        detail: ss("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: ss("store:perkCapes"),
        detail: ss("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: ss("store:perkNametag", {
          rank: ss((0, ws.m)(ks.g.id).nameKey)
        }),
        detail: ss("store:perkNametagDetail")
      }]
    }

    function vs() {
      const {
        t: ss
      } = (0, os.F)(), Cs = Ds.f.filter((ss => "homes" !== ss.id && "protectors" !== ss.id)).length, ts = [{
        id: "gameLimits",
        icon: "house",
        title: ss("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: ss("store:perkBattlePassTrack")
      }, ...ns(ss), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: ss("store:perkNoAdvertsAndMore", {
          count: Cs
        })
      }];
      return (0, qs.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: ts.map((ss => (0, qs.jsxs)("li", {
          children: [(0, qs.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, qs.jsx)(Ps.c, {
              name: ss.icon
            })
          }), ss.title]
        }, ss.id)))
      })
    }

    function ls() {
      const {
        t: ss
      } = (0, os.F)(), Cs = [...ns(ss), {
        id: "noAdverts",
        icon: "eye-slash",
        title: ss("store:perkNoAdverts"),
        detail: ss("store:perkNoAdvertsDetail")
      }];
      return (0, qs.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, qs.jsx)(Ts, {}), (0, qs.jsx)(Vs, {}), Cs.map((ss => (0, qs.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, qs.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, qs.jsx)(Ps.c, {
              name: ss.icon
            })
          }), (0, qs.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, qs.jsx)("b", {
              children: ss.title
            }), (0, qs.jsx)("small", {
              children: ss.detail
            })]
          })]
        }, ss.id)))]
      })
    }

    function Vs() {
      const {
        t: ss,
        selectedLanguage: Cs
      } = (0, os.F)(), ts = (0, Ms.f)(Date.now()), ks = function(ss) {
        return Ss(ss).filter((ss => null !== (0, Es.w)(ss) || null !== (0, Es.y)(ss))).reverse()
      }(ts).slice(0, Xs), zs = Ss(ts).length - ks.length, hs = us(ts, "hyper"), ps = us(ts, "free"), xs = (0, os.d)(Cs.code, "store:battlePassTiersEnds", ts.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, qs.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, qs.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, qs.jsx)(Ps.c, {
            name: "crown"
          })
        }), (0, qs.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, qs.jsx)("b", {
            children: ss("store:battlePassSeason", {
              season: (0, Es.z)(ss, ts.seasonId)
            })
          }), (0, qs.jsx)("small", {
            children: ss("store:battlePassTiersEnds", {
              tiers: ts.tierCount,
              date: xs
            })
          })]
        }), (0, qs.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": ks.length + (zs > 0 ? 1 : 0)
          },
          children: [ks.map((ss => (0, qs.jsx)(Os.c, {
            reward: ss,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, ss.id))), zs > 0 && (0, qs.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: ss("store:battlePassMore", {
              count: zs
            })
          })]
        }), (0, qs.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== hs && null !== ps && (0, qs.jsxs)("li", {
            children: [(0, qs.jsx)(Ps.c, {
              name: "angles-up"
            }), ss("store:battlePassXp", {
              multiplier: hs,
              freeMultiplier: ps
            })]
          }), (0, qs.jsxs)("li", {
            children: [(0, qs.jsx)(Ps.c, {
              name: "lock-open"
            }), ss("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11518: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Us
    });
    var ks = ts(49),
      os = ts(676),
      Es = ts(2445),
      Ps = ts(4833),
      Os = ts(91),
      zs = ts(1428),
      hs = ts(4884),
      ps = ts(4886),
      xs = ts(11524),
      Ds = ts(1766),
      qs = ts(4191),
      fs = ts(763),
      Hs = ts(1636),
      Ts = ts(1778),
      Ms = ts(1516);

    function ws() {
      const {
        t: ss
      } = (0, zs.F)();
      return (0, Ms.jsx)("div", {
        className: "SmallTextBold",
        children: ss("payments:legalDocumentLoadFailed")
      })
    }
    const Xs = (0, ks.lazy)((() => (0, qs.d)(Promise.all([ts.e(145), ts.e(746)]).then((() => ts(8450))), (ss => ss.default), ws))),
      As = (0, ks.lazy)((() => (0, qs.d)(ts.e(148).then((() => ts(8464))), (ss => ss.default), ws))),
      Ss = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function us(ss, Cs) {
      ss.preventDefault(), Hs.NotificationProvider.showCustomPopup({
        body: (0, Ms.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, Ms.jsx)(ks.Suspense, {
            fallback: (0, Ms.jsx)(Ts.b, {}),
            children: (0, Ms.jsx)(Cs, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function ns(ss) {
      let {
        price: Cs,
        perks: ts
      } = ss;
      const {
        t: ks
      } = (0, zs.F)();
      return (0, Ms.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [ts, (0, Ms.jsx)("div", {
          className: "SmallTextLight",
          children: ks("payments:subscriptionRenewsMonthly", {
            price: Cs
          })
        }), (0, Ms.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === fs.siteUsed && (0, Ms.jsx)("a", {
            href: Ss,
            target: "_blank",
            rel: "noreferrer",
            children: ks("payments:appleTermsOfUse")
          }), "mobileIos" !== fs.siteUsed && (0, Ms.jsx)("a", {
            href: "/terms-of-service",
            onClick: ss => {
              us(ss, As)
            },
            children: ks("homePage:termsOfService")
          }), (0, Ms.jsx)("a", {
            href: "/privacy-policy",
            onClick: ss => {
              us(ss, Xs)
            },
            children: ks("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var vs = ts(11529),
      ls = ts(3451);

    function Vs(ss) {
      return null === ss.displayPrice ? ss.price : null
    }
    var Gs = ts(4980),
      as = ts(3702),
      Fs = ts(3432),
      Bs = ts(4983),
      bs = ts(4839),
      cs = ts(4359),
      Ks = ts(1350),
      Rs = ts(2693),
      Ls = ts(1343);

    function gs(ss) {
      const {
        userContext: Cs,
        isUserContextUpdating: ts
      } = (0, Ls.b)(), {
        purchaseUnderWay: os,
        notice: Es,
        subscribe: Os,
        subscriptionsRecordedLater: zs
      } = (0, bs.c)(), hs = (0, cs.usePageBillingEligible)(Cs), [ps, xs] = (0, ks.useState)(null), [Ds, qs] = (0, ks.useState)(0), fs = (0, Rs.e)(), Hs = Cs !== Ks.NULL_USER_CONTEXT, Ts = null !== ps && ps.loadedFor === Cs ? ps : null, Ms = null !== Ts && Ts.eligible !== hs, ws = null === Ts || Ms ? null : Ts.offer, Xs = null === Es || void 0 === Es ? void 0 : Es.pendingIntentId, As = (0, ks.useRef)({
        userContext: Cs,
        isUserContextUpdating: ts
      });

      function Ss() {
        qs((ss => ss + 1))
      }
      return As.current = {
        userContext: Cs,
        isUserContextUpdating: ts
      }, (0, ks.useEffect)((() => {
        Ms && Ss()
      }), [Ms, Ts]), (0, ks.useEffect)((() => {
        if (!Hs) return;
        let ts = !1;
        return async function(ss, Cs) {
          const {
            offering: ts
          } = await (0, cs.getBillingClient)().getOfferings(ss), ks = cs.pageBilling.isAccountAndPlatformBillingEligible(Cs), os = null === ts || void 0 === ts ? void 0 : ts.packages.find(Ps.isPricedPackage);
          return void 0 === os ? {
            loadedFor: Cs,
            eligible: ks,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: Cs,
            eligible: ks,
            offer: {
              kind: "loaded",
              pkg: os,
              preview: ks ? await (0, Bs.f)(os.productId) : {
                kind: "none"
              }
            }
          }
        }(ss, Cs).catch((ts => (console.error(`Billing: loading the ${ss} subscription or its preview failed:`, ts), {
          loadedFor: Cs,
          eligible: cs.pageBilling.isAccountAndPlatformBillingEligible(Cs),
          offer: {
            kind: "loadFailed"
          }
        }))).then((ss => {
          ts || xs((ts => "loadFailed" === ss.offer.kind && null !== ts && ts.loadedFor === Cs && ts.eligible === ss.eligible ? {
            ...ts
          } : ss))
        })), () => {
          ts = !0
        }
      }), [ss, Cs, Hs, Ds, zs]), {
        offer: ws,
        purchaseUnderWay: os,
        notice: Es,
        pendingIntentId: Xs,
        mountedRef: fs,
        checkOut: async function(ss, ts) {
          const ks = As.current,
            os = ks.isUserContextUpdating ? await Ks.userContextManager.getCurrentUserContext().catch((ss => (console.error("Billing: reading the login to subscribe for failed:", ss), null))) : ks.userContext;
          if (!fs.current) return;
          if (os !== Cs) return void Ss();
          const Es = await Os(ss, hs, ts);
          fs.current && ("unknownPackage" === Es.kind && xs({
            loadedFor: Cs,
            eligible: hs,
            offer: {
              kind: "unavailable"
            }
          }), Ss())
        }
      }
    }

    function Us(ss) {
      let {
        onOfferedChange: Cs,
        labelKey: ts,
        gold: ks,
        source: os
      } = ss;
      return (0, Es.usePurchasesAllowed)() && (0, Es.subscriptionsSold)() ? (0, Ms.jsx)(ys, {
        onOfferedChange: Cs,
        labelKey: ts,
        gold: ks,
        source: os
      }) : null
    }

    function ys(ss) {
      let {
        onOfferedChange: Cs,
        labelKey: ts = "payments:subscribeContinue",
        gold: Es = !1,
        source: qs
      } = ss;
      const {
        t: fs
      } = (0, zs.F)(), Hs = Es ? Ds.h : Ds.q, {
        offer: Ts,
        purchaseUnderWay: ws,
        notice: Xs,
        pendingIntentId: As,
        mountedRef: Ss,
        checkOut: us
      } = gs((0, as.m)(os.g.id).placementId), [Bs, bs] = (0, ks.useState)(!1), {
        bundles: cs
      } = (0, Ps.useBillingOfferings)("gemShop"), Ks = null === Ts || "loaded" === Ts.kind && "refused" !== Ts.preview.kind;
      if ((0, ks.useEffect)((() => {
          Cs(Ks)
        }), [Ks]), null === Ts || "unavailable" === Ts.kind) return null;
      if ("loadFailed" === Ts.kind) return (0, Ms.jsx)(ps.i, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: Rs,
        preview: Ls
      } = Ts;
      if ("refused" === Ls.kind) return (0, Ms.jsx)(ps.i, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(Ls.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const Us = (0, hs.f)(Rs),
        ys = function(ss, Cs) {
          const ts = null === Cs || void 0 === Cs ? void 0 : Cs.find((ss => ss.sku === ls.o[0].sku));
          if (!ts) return 0;
          const ks = Vs(ss),
            Es = Vs(ts.package);
          if (!ks || !Es || ks.currency !== Es.currency) return 0;
          const Ps = os.g.premiumCurrencyPrice * Es.amount / ts.amount;
          return Math.max(0, Math.floor(100 * (1 - ks.amount / Ps) + 1e-9))
        }(Rs, cs);
      return (0, Ms.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: ss => {
          ss.stopPropagation()
        },
        children: [(0, Ms.jsx)(ps.i, {
          notice: Xs,
          className: "SmallTextBold"
        }), (null === Xs || void 0 === Xs ? void 0 : Xs.offersRestore) && (0, Ms.jsx)(xs.i, {}), (0, Ms.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, Ms.jsx)(Hs, {
            className: "StoreSubscribeButton",
            isShiny: Es,
            onClick: () => {
              !async function(ss, Cs) {
                if ("refund" === Cs.kind) {
                  bs(!0);
                  const ss = await (0, Gs.b)(Cs);
                  if (!Ss.current) return;
                  if (bs(!1), !ss) return
                }
                await us(ss, null !== qs && void 0 !== qs ? qs : (0, Fs.j)())
              }(Rs, Ls)
            },
            disabled: void 0 !== As,
            loading: ws || Bs,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, Ms.jsx)("span", {
              className: "StoreCtaLabel",
              children: fs(ts, {
                price: Us
              })
            })
          }), ys > 0 && (0, Ms.jsx)("span", {
            className: "StoreSubscribeSave",
            children: fs("payments:subscribeSave", {
              percent: ys
            })
          })]
        }), (0, Os.isMobileApp)() && (0, Ms.jsx)(ns, {
          price: Us,
          perks: (0, Ms.jsx)(vs.f, {})
        })]
      })
    }
  },
  11538: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Rs,
      h: () => Bs,
      j: () => cs,
      m: () => Fs,
      o: () => as
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(685),
      Os = ts(1893),
      zs = ts(3704),
      hs = ts(1428),
      ps = ts(3667),
      xs = ts(1766),
      Ds = ts(4808),
      qs = ts(3790),
      fs = ts(3435),
      Hs = ts(1679),
      Ts = ts(3536),
      Ms = ts(4182),
      ws = ts(5473),
      Xs = ts(4388),
      As = ts(3455),
      Ss = ts(5017),
      us = ts(5025),
      ns = ts(4972),
      vs = ts(4959),
      ls = ts(3702),
      Vs = ts(1516);
    const Gs = [Ps.B.yellow, Ps.B.green, Ps.B.aqua, Ps.B.blue, Ps.B.purple, Ps.B.red];

    function as(ss) {
      return "needsRecipient" === ss || "lookingUp" === ss || "gift" === ss || "recipientOwns" === ss || "recipientSharesOwned" === ss || "recipientSubscribed" === ss
    }

    function Fs(ss) {
      const {
        onKeyDown: Cs,
        ...ts
      } = (0, xs.X)();
      return {
        ...ts,
        "aria-label": ss,
        onKeyDown: ss => {
          ss.target === ss.currentTarget && (null === Cs || void 0 === Cs || Cs(ss))
        }
      }
    }

    function Bs(ss) {
      let {
        text: Cs
      } = ss;
      return (0, Vs.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(Cs).map(((ss, Cs) => (0, Vs.jsx)("span", {
          style: {
            color: Gs[Cs % Gs.length]
          },
          children: ss
        }, Cs)))
      })
    }
    const bs = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function cs(ss) {
      let {
        state: Cs,
        item: ts,
        price: ks,
        busy: os,
        highlight: Ps = !1,
        secondary: Os = !1,
        onAct: zs,
        onNeedRecipient: Ds
      } = ss;
      const {
        t: fs
      } = (0, hs.F)(), Ms = "superRank" === ts ? (0, ls.u)(Date.now()).product.days : null, ws = "superRank" === ts && "hyper" === (0, ls.t)(Date.now()).look ? xs.q : xs.h, Xs = Os ? xs.d : ws, As = ss => null === Ms ? fs(ss ? "general:gift" : "general:buy") : fs(ss ? "store:giftDays" : "store:buyDays", {
        days: Ms
      }), Ss = (ss, Cs) => {
        const ts = (0, Vs.jsxs)(Vs.Fragment, {
          children: [null === ss && (0, Vs.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== ss && (0, Vs.jsx)("span", {
            className: "StoreCtaLabel",
            title: ss,
            children: ss
          })]
        });
        return null !== Ms ? (0, Vs.jsxs)(Vs.Fragment, {
          children: [Cs && (0, Vs.jsx)("span", {
            className: "StoreCtaIcon",
            children: Cs
          }), ts, (0, Vs.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, Vs.jsx)(qs.b, {
              amount: ks
            })]
          })]
        }) : (0, Vs.jsxs)(Vs.Fragment, {
          children: [(0, Vs.jsxs)("span", {
            className: "StoreCtaLead",
            children: [ts, "\xb7"]
          }), (0, Vs.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [Cs, (0, Vs.jsx)(qs.b, {
              amount: ks
            })]
          })]
        })
      };
      let us;
      switch (Cs) {
        case "pending":
          us = (0, Vs.jsx)(ws, {
            className: "StoreCtaButton",
            disabled: !0,
            children: Ss(null)
          });
          break;
        case "owned":
          us = (0, Vs.jsx)(xs.d, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, ps.c)("store")
            },
            children: (0, Vs.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, Vs.jsx)(Hs.c, {
                name: "shirt"
              }), " ", fs("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          us = (0, Vs.jsx)(ws, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, Vs.jsx)("span", {
              className: "StoreCtaLabel",
              children: fs(bs[Cs])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          us = (0, Vs.jsx)(ws, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === Cs || null === ks,
            loading: "lookingUp" === Cs || os,
            onClick: zs,
            analyticsClick: {
              id: "store.gift",
              value: ts
            },
            children: Ss(As(!0), Ts.d)
          });
          break;
        case "buy":
        case "recharge":
          us = (0, Vs.jsx)(Xs, {
            className: "StoreCtaButton",
            loading: os,
            disabled: null === ks,
            onClick: zs,
            analyticsClick: {
              id: "store.buy",
              value: ts
            },
            children: Ss(As(!1))
          })
      }
      return (0, Vs.jsx)("div", {
        className: Es()("StoreCta", {
          StoreCtaHighlight: Ps,
          StoreCtaLabelFirst: null !== Ms
        }),
        onClick: ss => {
          ss.stopPropagation(), "needsRecipient" === Cs && Ds()
        },
        children: us
      })
    }
    const Ks = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic",
      ultra: "StorePackTileUltra"
    };

    function Rs(ss) {
      var Cs;
      let {
        pack: ts,
        state: os,
        busy: Ps,
        onOpen: ps,
        onAct: xs,
        onNeedRecipient: qs
      } = ss;
      const {
        t: Ts
      } = (0, hs.F)(), ls = Os.c[ts], Gs = Ds.j[ts], Bs = (0, fs.r)(ts), bs = (0, ks.useRef)(null);
      (0, Ss.k)(ts, bs);
      const Rs = as(os),
        Ls = null !== (Cs = ls.displayName) && void 0 !== Cs ? Cs : ts,
        gs = (0, ws.b)((() => {
          (0, Ms.e)();
          const ss = (0, Ss.e)(ts);
          void 0 !== ss && (0, As.g)((0, Ss.d)(ss))
        })),
        [Us] = (0, ks.useState)(Xs.j);
      return (0, Vs.jsxs)("div", {
        className: Es()("StoreTile StorePackTile", Ks[ls.tier], {
          StorePackTileOwned: "owned" === os,
          StorePackTileRecipientOwns: "recipientOwns" === os,
          StoreTileGift: Rs
        }),
        ...Fs(Ls),
        ref: bs,
        "data-store-item": ts,
        onClick: ps,
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || Us || gs.start()
        },
        onPointerLeave: gs.cancel,
        children: [Gs && (0, Vs.jsx)(Gs, {
          simple: !0
        }), (0, Vs.jsx)("div", {
          className: "StorePackCharacters",
          children: Bs.map((ss => (0, Vs.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,fs.j)(ss)})`
            }
          }, ss)))
        }), (0, Vs.jsx)("div", {
          className: "StoreTileScrim"
        }), Rs && (0, Vs.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Vs.jsx)(vs.d, {
          pack: ts,
          className: Es()({
            PackAnimatedBadgeBesideRibbon: Rs
          })
        }), (0, Vs.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, Vs.jsx)("div", {
            className: "StoreTileTitle",
            children: Ls
          }), (0, Vs.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, Vs.jsx)(us.e, {
              tier: ls.tier
            }), " \xb7 ", (0, ns.e)(Ts, ts), "owned" === os && (0, Vs.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, Vs.jsx)(Hs.c, {
                name: "check"
              }), " ", Ts("general:owned")]
            })]
          }), (0, Vs.jsx)(cs, {
            state: os,
            item: ts,
            price: (0, zs.g)(ts),
            busy: Ps,
            onAct: xs,
            onNeedRecipient: qs
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);