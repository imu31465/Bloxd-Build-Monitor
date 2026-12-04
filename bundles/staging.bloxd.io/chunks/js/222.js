export const id = 222;
export const ids = [222];
export const modules = {
  11324: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => as,
      e: () => ls,
      g: () => zs
    });
    var fs = xs(66),
      Bs = xs(4297),
      Gs = xs(1311),
      Ys = xs.n(Gs),
      Xs = xs(2464),
      rs = xs(2683),
      Es = xs(2671),
      qs = xs(2701),
      Ns = xs(1807),
      Ks = xs(2037),
      ws = xs(2218),
      Ls = xs(2452),
      Vs = xs(4789),
      Fs = xs(4304),
      is = xs(1418),
      Os = xs(1168),
      ps = xs(2643),
      us = xs(1774),
      gs = xs(2665),
      es = xs(2699),
      Rs = xs(1331),
      Ss = xs(1518);

    function bs() {
      (0, ps.h)({
        titleKey: "payments:logInToRestore"
      })
    }

    function Ws(ss) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: ss
      }
    }
    const cs = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      Hs = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      vs = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: Ws("nothing")
      },
      Us = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      Ts = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: Ws("check_failed")
      },
      ys = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      Zs = {
        ...cs,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      Cs = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function As(ss) {
      return ss instanceof Bs.d && "storeBusy" === ss.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", ss), (0, Vs.h)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function zs() {
      const ss = (0, Fs.usePageBillingClient)(),
        {
          userContext: ds
        } = (0, Rs.d)(),
        xs = (0, qs.d)(),
        [Bs, Gs] = (0, fs.useState)(!1),
        [Ys, Xs] = (0, fs.useState)(null),
        Ls = (0, es.c)(),
        is = ds.isLoggedIn();
      (0, fs.useEffect)((() => {
        Xs(null)
      }), [is]);
      const ps = ds => ss.restorePurchases().then((ss => {
          const xs = function(ss, ds) {
            switch (ss.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return ds;
              case "restored":
                return ss.heldByCaller ? ((0, Vs.h)(), ss.loginRequired ? Zs : cs) : ss.loginRequired ? ys : ds
            }
          }(ss, ds);
          return xs === ys && bs(), xs
        }), As),
        us = async function(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return is || ss ? ps(is ? Hs : ds) : (null === xs && bs(), xs)
        }, gs = async () => {
          if (await Promise.all([Ks.appBridge.ready, ws.b, is ? null : Os.d.untilKnown()]), !Ls.current) return null;
          const ss = Os.d.keepsGuestLogin();
          if (!is && ss && !Os.d.letsGuestsBuy()) return Cs;
          const fs = rs.f.isAvailable(ds) ? xs : null;
          return null !== fs ? (async (ss, ds) => {
            const xs = await rs.f.find(!1),
              fs = "ok" in xs ? xs.ok : null;
            if (null !== fs && (!is || fs.current.replaceable)) {
              const ds = fs.accounts.filter((ds => ds.accountId !== ss));
              if (ds.length > 0) return (0, Ns.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, Es.g)({
                kind: "account",
                verified: {
                  ...fs,
                  accounts: ds
                },
                byStoreAccount: !0
              }, ss), null
            }
            if (null !== fs) return us(ds, Us, Us);
            const Bs = "error" in xs && "unavailable" !== xs.error;
            return us(ds, Bs ? Ts : vs)
          })(fs, ss) : us(ss, vs)
        };
      return {
        restoring: Bs,
        notice: Ys,
        restore: () => {
          Gs(!0), Xs(null), gs().then(Xs).finally((() => {
            Gs(!1)
          }))
        }
      }
    }

    function as(ss) {
      let {
        restoring: ds,
        notice: xs,
        restore: Bs
      } = ss;
      const {
        t: Gs
      } = (0, is.I)(), rs = (0, Ls.usePurchasesAllowed)(), Es = (0, Ls.getBillingStore)(), qs = (0, fs.useRef)(null);
      return (0, fs.useEffect)((() => {
        var ss;
        null === (ss = qs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        })
      }), [xs]), rs && (0, Xs.b)(Es) ? (0, Ss.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, Ss.jsx)(us.g, {
          className: "RestorePurchasesButton",
          loading: ds,
          onClick: Bs,
          children: Gs("payments:restorePurchases")
        }), null !== xs && (0, Ss.jsxs)("div", {
          ref: qs,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== xs.key && (0, Ss.jsx)("span", {
            className: Ys()({
              RestorePurchasesFailed: "failed" === xs.tone,
              RestorePurchasesInfo: "info" === xs.tone
            }),
            children: Gs(xs.key)
          }), void 0 !== xs.login && (0, Ss.jsxs)(Ss.Fragment, {
            children: [null !== xs.key && " ", (0, Ss.jsxs)("span", {
              className: Ys()({
                RestorePurchasesLoginBelow: "failed" === xs.tone
              }),
              children: [null !== xs.login.lead && (0, Ss.jsxs)(Ss.Fragment, {
                children: [Gs(xs.login.lead), " "]
              }), (0, Ss.jsx)(gs.b, {
                onClick: bs,
                analyticsClick: {
                  id: "restore.log_in",
                  value: xs.login.value
                },
                children: Gs(xs.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function ls() {
      return (0, Ss.jsx)(as, {
        ...zs()
      })
    }
  },
  11326: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => bs,
      g: () => Ss
    });
    var fs = xs(705),
      Bs = xs(1418),
      Gs = xs(4383),
      Ys = xs(1676),
      Xs = xs(5539),
      rs = xs(11335),
      Es = xs(1311),
      qs = xs.n(Es),
      Ns = xs(66),
      Ks = xs(3433),
      ws = xs(1518);

    function Ls(ss, ds, xs) {
      return "times" === ds.unit ? ss("store:benefitTimes", {
        count: xs
      }) : xs.toLocaleString()
    }
    const Vs = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function Fs() {
      const {
        t: ss
      } = (0, Bs.I)(), ds = function() {
        const [ss, ds] = (0, Ns.useState)(Ks.l);
        return (0, Ns.useEffect)((() => (0, Ks.p)(ds)), []), ss
      }(), xs = (0, Ns.useRef)(null);
      return (0, Ns.useEffect)((() => {
        ds && function(ss) {
          var ds;
          let xs = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== ds ? ds : null;
          for (; xs && !(["auto", "scroll"].includes(getComputedStyle(xs).overflowY) && xs.scrollHeight > xs.clientHeight + 1);) xs = xs.parentElement;
          if (!ss || !xs) return;
          const fs = ss.getBoundingClientRect(),
            Bs = xs.getBoundingClientRect(),
            Gs = xs.scrollTop + fs.top - Bs.top - (xs.clientHeight - fs.height) / 2;
          xs.scrollTo({
            top: Gs,
            behavior: "smooth"
          })
        }(xs.current)
      }), [ds]), (0, ws.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, ws.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: ss("store:benefitsTitle")
        }), (0, ws.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: Ks.e.map((fs => {
            const {
              titleKey: Bs,
              alsoKey: Gs
            } = Vs[fs];
            return (0, ws.jsxs)("section", {
              "data-group": fs,
              className: qs()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !Bs
              }),
              children: [Bs && (0, ws.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [ss(Bs), Gs && (0, ws.jsx)("small", {
                  children: ss(Gs)
                })]
              }), (0, ws.jsx)("ul", {
                children: Ks.f.filter((ss => ss.group === fs)).map((fs => {
                  const Bs = fs.id === (null === ds || void 0 === ds ? void 0 : ds.id);
                  return (0, ws.jsxs)("li", {
                    ref: Bs ? xs : void 0,
                    className: qs()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: Bs
                    }),
                    children: [(0, ws.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, ws.jsx)(Ys.e, {
                        name: fs.icon
                      })
                    }), (0, ws.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, ws.jsx)("b", {
                        children: ss(fs.nameKey)
                      }), fs.whereKey && (0, ws.jsx)("small", {
                        children: ss(fs.whereKey)
                      })]
                    }), (0, ws.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: Ls(ss, fs, fs.free)
                    }), (0, ws.jsx)(Ys.e, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, ws.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: Ls(ss, fs, fs.hyper)
                    })]
                  }, Bs ? `${fs.id}-${ds.seq}` : fs.id)
                }))
              })]
            }, fs)
          }))
        })]
      })
    }
    var is = xs(4374),
      Os = xs(3698);
    const ps = 4;

    function us(ss, ds) {
      return ss.tiers.flatMap((ss => {
        var xs;
        return null !== (xs = ss[ds]) && void 0 !== xs ? xs : []
      }))
    }

    function gs(ss) {
      const ds = us(ss, "hyper");
      return ds.filter((ss => "cosmetic" === ss.kind && !(0, Gs.A)(ss, ds)))
    }

    function es(ss, ds) {
      const xs = us(ss, ds).find((ss => "xpBoost" === ss.kind));
      return "xpBoost" === (null === xs || void 0 === xs ? void 0 : xs.kind) ? xs.multiplier : null
    }

    function Rs(ss) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, ws.jsx)(rs.g, {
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
          rank: ss((0, Os.k)(fs.c.id).nameKey)
        }),
        detail: ss("store:perkNametagDetail")
      }]
    }

    function Ss() {
      const {
        t: ss
      } = (0, Bs.I)(), ds = Ks.f.filter((ss => "homes" !== ss.id && "protectors" !== ss.id)).length, xs = [{
        id: "gameLimits",
        icon: "house",
        title: ss("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: ss("store:perkBattlePassTrack")
      }, ...Rs(ss), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: ss("store:perkNoAdvertsAndMore", {
          count: ds
        })
      }];
      return (0, ws.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: xs.map((ss => (0, ws.jsxs)("li", {
          children: [(0, ws.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, ws.jsx)(Ys.e, {
              name: ss.icon
            })
          }), ss.title]
        }, ss.id)))
      })
    }

    function bs() {
      const {
        t: ss
      } = (0, Bs.I)(), ds = [...Rs(ss), {
        id: "noAdverts",
        icon: "eye-slash",
        title: ss("store:perkNoAdverts"),
        detail: ss("store:perkNoAdvertsDetail")
      }];
      return (0, ws.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, ws.jsx)(Fs, {}), (0, ws.jsx)(Ws, {}), ds.map((ss => (0, ws.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, ws.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, ws.jsx)(Ys.e, {
              name: ss.icon
            })
          }), (0, ws.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, ws.jsx)("b", {
              children: ss.title
            }), (0, ws.jsx)("small", {
              children: ss.detail
            })]
          })]
        }, ss.id)))]
      })
    }

    function Ws() {
      const {
        t: ss,
        selectedLanguage: ds
      } = (0, Bs.I)(), xs = (0, is.f)(Date.now()), fs = function(ss) {
        return gs(ss).filter((ss => null !== (0, Gs.s)(ss) || null !== (0, Gs.u)(ss))).reverse()
      }(xs).slice(0, ps), rs = gs(xs).length - fs.length, Es = es(xs, "hyper"), qs = es(xs, "free"), Ns = (0, Bs.e)(ds.code, "store:battlePassTiersEnds", xs.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, ws.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, ws.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, ws.jsx)(Ys.e, {
            name: "crown"
          })
        }), (0, ws.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, ws.jsx)("b", {
            children: ss("store:battlePassSeason", {
              season: (0, Gs.y)(ss, xs.seasonId)
            })
          }), (0, ws.jsx)("small", {
            children: ss("store:battlePassTiersEnds", {
              tiers: xs.tierCount,
              date: Ns
            })
          })]
        }), (0, ws.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": fs.length + (rs > 0 ? 1 : 0)
          },
          children: [fs.map((ss => (0, ws.jsx)(Xs.d, {
            reward: ss,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, ss.id))), rs > 0 && (0, ws.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: ss("store:battlePassMore", {
              count: rs
            })
          })]
        }), (0, ws.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== Es && null !== qs && (0, ws.jsxs)("li", {
            children: [(0, ws.jsx)(Ys.e, {
              name: "angles-up"
            }), ss("store:battlePassXp", {
              multiplier: Es,
              freeMultiplier: qs
            })]
          }), (0, ws.jsxs)("li", {
            children: [(0, ws.jsx)(Ys.e, {
              name: "lock-open"
            }), ss("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11318: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => as
    });
    var fs = xs(66),
      Bs = xs(705),
      Gs = xs(2452),
      Ys = xs(4773),
      Xs = xs(117),
      rs = xs(1418),
      Es = xs(4824),
      qs = xs(4829),
      Ns = xs(11324),
      Ks = xs(1774),
      ws = xs(4154),
      Ls = xs(803),
      Vs = xs(1636),
      Fs = xs(1787),
      is = xs(1518);

    function Os() {
      const {
        t: ss
      } = (0, rs.I)();
      return (0, is.jsx)("div", {
        className: "SmallTextBold",
        children: ss("payments:legalDocumentLoadFailed")
      })
    }
    const ps = (0, fs.lazy)((() => (0, ws.c)(Promise.all([xs.e(145), xs.e(747)]).then((() => xs(8295))), (ss => ss.default), Os))),
      us = (0, fs.lazy)((() => (0, ws.c)(xs.e(148).then((() => xs(8316))), (ss => ss.default), Os))),
      gs = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function es(ss, ds) {
      ss.preventDefault(), Vs.NotificationProvider.showCustomPopup({
        body: (0, is.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, is.jsx)(fs.Suspense, {
            fallback: (0, is.jsx)(Fs.d, {}),
            children: (0, is.jsx)(ds, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function Rs(ss) {
      let {
        price: ds,
        perks: xs
      } = ss;
      const {
        t: fs
      } = (0, rs.I)();
      return (0, is.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [xs, (0, is.jsx)("div", {
          className: "SmallTextLight",
          children: fs("payments:subscriptionRenewsMonthly", {
            price: ds
          })
        }), (0, is.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === Ls.siteUsed && (0, is.jsx)("a", {
            href: gs,
            target: "_blank",
            rel: "noreferrer",
            children: fs("payments:appleTermsOfUse")
          }), "mobileIos" !== Ls.siteUsed && (0, is.jsx)("a", {
            href: "/terms-of-service",
            onClick: ss => {
              es(ss, us)
            },
            children: fs("homePage:termsOfService")
          }), (0, is.jsx)("a", {
            href: "/privacy-policy",
            onClick: ss => {
              es(ss, ps)
            },
            children: fs("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var Ss = xs(11326),
      bs = xs(3531);

    function Ws(ss) {
      return null === ss.displayPrice ? ss.price : null
    }
    var cs = xs(4935),
      Hs = xs(3698),
      vs = xs(3438),
      Us = xs(4940),
      Ts = xs(4775),
      ys = xs(4304),
      Zs = xs(1339),
      Cs = xs(2699),
      As = xs(1331);

    function zs(ss) {
      const {
        userContext: ds,
        isUserContextUpdating: xs
      } = (0, As.d)(), {
        purchaseUnderWay: Bs,
        notice: Gs,
        subscribe: Xs,
        subscriptionsRecordedLater: rs
      } = (0, Ts.e)(), Es = (0, ys.usePageBillingEligible)(ds), [qs, Ns] = (0, fs.useState)(null), [Ks, ws] = (0, fs.useState)(0), Ls = (0, Cs.c)(), Vs = ds !== Zs.NULL_USER_CONTEXT, Fs = null !== qs && qs.loadedFor === ds ? qs : null, is = null !== Fs && Fs.eligible !== Es, Os = null === Fs || is ? null : Fs.offer, ps = null === Gs || void 0 === Gs ? void 0 : Gs.pendingIntentId, us = (0, fs.useRef)({
        userContext: ds,
        isUserContextUpdating: xs
      });

      function gs() {
        ws((ss => ss + 1))
      }
      return us.current = {
        userContext: ds,
        isUserContextUpdating: xs
      }, (0, fs.useEffect)((() => {
        is && gs()
      }), [is, Fs]), (0, fs.useEffect)((() => {
        if (!Vs) return;
        let xs = !1;
        return async function(ss, ds) {
          const {
            offering: xs
          } = await (0, ys.getBillingClient)().getOfferings(ss), fs = ys.pageBilling.isAccountAndPlatformBillingEligible(ds), Bs = null === xs || void 0 === xs ? void 0 : xs.packages.find(Ys.isPricedPackage);
          return void 0 === Bs ? {
            loadedFor: ds,
            eligible: fs,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: ds,
            eligible: fs,
            offer: {
              kind: "loaded",
              pkg: Bs,
              preview: fs ? await (0, Us.f)(Bs.productId) : {
                kind: "none"
              }
            }
          }
        }(ss, ds).catch((xs => (console.error(`Billing: loading the ${ss} subscription or its preview failed:`, xs), {
          loadedFor: ds,
          eligible: ys.pageBilling.isAccountAndPlatformBillingEligible(ds),
          offer: {
            kind: "loadFailed"
          }
        }))).then((ss => {
          xs || Ns((xs => "loadFailed" === ss.offer.kind && null !== xs && xs.loadedFor === ds && xs.eligible === ss.eligible ? {
            ...xs
          } : ss))
        })), () => {
          xs = !0
        }
      }), [ss, ds, Vs, Ks, rs]), {
        offer: Os,
        purchaseUnderWay: Bs,
        notice: Gs,
        pendingIntentId: ps,
        mountedRef: Ls,
        checkOut: async function(ss, xs) {
          const fs = us.current,
            Bs = fs.isUserContextUpdating ? await Zs.userContextManager.getCurrentUserContext().catch((ss => (console.error("Billing: reading the login to subscribe for failed:", ss), null))) : fs.userContext;
          if (!Ls.current) return;
          if (Bs !== ds) return void gs();
          const Gs = await Xs(ss, Es, xs);
          Ls.current && ("unknownPackage" === Gs.kind && Ns({
            loadedFor: ds,
            eligible: Es,
            offer: {
              kind: "unavailable"
            }
          }), gs())
        }
      }
    }

    function as(ss) {
      let {
        onOfferedChange: ds,
        labelKey: xs,
        gold: fs,
        source: Bs
      } = ss;
      return (0, Gs.usePurchasesAllowed)() && (0, Gs.subscriptionsSold)() ? (0, is.jsx)(ls, {
        onOfferedChange: ds,
        labelKey: xs,
        gold: fs,
        source: Bs
      }) : null
    }

    function ls(ss) {
      let {
        onOfferedChange: ds,
        labelKey: xs = "payments:subscribeContinue",
        gold: Gs = !1,
        source: ws
      } = ss;
      const {
        t: Ls
      } = (0, rs.I)(), Vs = Gs ? Ks.l : Ks.u, {
        offer: Fs,
        purchaseUnderWay: Os,
        notice: ps,
        pendingIntentId: us,
        mountedRef: gs,
        checkOut: es
      } = zs((0, Hs.k)(Bs.c.id).placementId), [Us, Ts] = (0, fs.useState)(!1), {
        bundles: ys
      } = (0, Ys.useBillingOfferings)("gemShop"), Zs = null === Fs || "loaded" === Fs.kind && "refused" !== Fs.preview.kind;
      if ((0, fs.useEffect)((() => {
          ds(Zs)
        }), [Zs]), null === Fs || "unavailable" === Fs.kind) return null;
      if ("loadFailed" === Fs.kind) return (0, is.jsx)(qs.h, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: Cs,
        preview: As
      } = Fs;
      if ("refused" === As.kind) return (0, is.jsx)(qs.h, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(As.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const as = (0, Es.f)(Cs),
        ls = function(ss, ds) {
          const xs = null === ds || void 0 === ds ? void 0 : ds.find((ss => ss.sku === bs.i[0].sku));
          if (!xs) return 0;
          const fs = Ws(ss),
            Gs = Ws(xs.package);
          if (!fs || !Gs || fs.currency !== Gs.currency) return 0;
          const Ys = Bs.c.premiumCurrencyPrice * Gs.amount / xs.amount;
          return Math.max(0, Math.floor(100 * (1 - fs.amount / Ys) + 1e-9))
        }(Cs, ys);
      return (0, is.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: ss => {
          ss.stopPropagation()
        },
        children: [(0, is.jsx)(qs.h, {
          notice: ps,
          className: "SmallTextBold"
        }), (null === ps || void 0 === ps ? void 0 : ps.offersRestore) && (0, is.jsx)(Ns.e, {}), (0, is.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, is.jsx)(Vs, {
            className: "StoreSubscribeButton",
            isShiny: Gs,
            onClick: () => {
              !async function(ss, ds) {
                if ("refund" === ds.kind) {
                  Ts(!0);
                  const ss = await (0, cs.e)(ds);
                  if (!gs.current) return;
                  if (Ts(!1), !ss) return
                }
                await es(ss, null !== ws && void 0 !== ws ? ws : (0, vs.j)())
              }(Cs, As)
            },
            disabled: void 0 !== us,
            loading: Os || Us,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, is.jsx)("span", {
              className: "StoreCtaLabel",
              children: Ls(xs, {
                price: as
              })
            })
          }), ls > 0 && (0, is.jsx)("span", {
            className: "StoreSubscribeSave",
            children: Ls("payments:subscribeSave", {
              percent: ls
            })
          })]
        }), (0, Xs.isMobileApp)() && (0, is.jsx)(Rs, {
          price: as,
          perks: (0, is.jsx)(Ss.g, {})
        })]
      })
    }
  },
  11335: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Cs,
      g: () => Us,
      h: () => ys,
      l: () => vs,
      o: () => Hs
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(721),
      Xs = xs(1886),
      rs = xs(3702),
      Es = xs(1418),
      qs = xs(3667),
      Ns = xs(1774),
      Ks = xs(4754),
      ws = xs(3808),
      Ls = xs(3441),
      Vs = xs(1676),
      Fs = xs(3525),
      is = xs(4145),
      Os = xs(5425),
      ps = xs(4343),
      us = xs(3449),
      gs = xs(4965),
      es = xs(4973),
      Rs = xs(4926),
      Ss = xs(4914),
      bs = xs(3698),
      Ws = xs(1518);
    const cs = [Ys.x.yellow, Ys.x.green, Ys.x.aqua, Ys.x.blue, Ys.x.purple, Ys.x.red];

    function Hs(ss) {
      return "needsRecipient" === ss || "lookingUp" === ss || "gift" === ss || "recipientOwns" === ss || "recipientSharesOwned" === ss || "recipientSubscribed" === ss
    }

    function vs(ss) {
      const {
        onKeyDown: ds,
        ...xs
      } = (0, Ns.ib)();
      return {
        ...xs,
        "aria-label": ss,
        onKeyDown: ss => {
          ss.target === ss.currentTarget && (null === ds || void 0 === ds || ds(ss))
        }
      }
    }

    function Us(ss) {
      let {
        text: ds
      } = ss;
      return (0, Ws.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(ds).map(((ss, ds) => (0, Ws.jsx)("span", {
          style: {
            color: cs[ds % cs.length]
          },
          children: ss
        }, ds)))
      })
    }
    const Ts = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function ys(ss) {
      let {
        state: ds,
        item: xs,
        price: fs,
        busy: Bs,
        highlight: Ys = !1,
        secondary: Xs = !1,
        onAct: rs,
        onNeedRecipient: Ks
      } = ss;
      const {
        t: Ls
      } = (0, Es.I)(), is = "superRank" === xs ? (0, bs.t)(Date.now()).product.days : null, Os = "superRank" === xs && "hyper" === (0, bs.p)(Date.now()).look ? Ns.u : Ns.l, ps = Xs ? Ns.g : Os, us = ss => null === is ? Ls(ss ? "general:gift" : "general:buy") : Ls(ss ? "store:giftDays" : "store:buyDays", {
        days: is
      }), gs = (ss, ds) => {
        const xs = (0, Ws.jsxs)(Ws.Fragment, {
          children: [null === ss && (0, Ws.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== ss && (0, Ws.jsx)("span", {
            className: "StoreCtaLabel",
            title: ss,
            children: ss
          })]
        });
        return null !== is ? (0, Ws.jsxs)(Ws.Fragment, {
          children: [ds && (0, Ws.jsx)("span", {
            className: "StoreCtaIcon",
            children: ds
          }), xs, (0, Ws.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, Ws.jsx)(ws.c, {
              amount: fs
            })]
          })]
        }) : (0, Ws.jsxs)(Ws.Fragment, {
          children: [(0, Ws.jsxs)("span", {
            className: "StoreCtaLead",
            children: [xs, "\xb7"]
          }), (0, Ws.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [ds, (0, Ws.jsx)(ws.c, {
              amount: fs
            })]
          })]
        })
      };
      let es;
      switch (ds) {
        case "pending":
          es = (0, Ws.jsx)(Os, {
            className: "StoreCtaButton",
            disabled: !0,
            children: gs(null)
          });
          break;
        case "owned":
          es = (0, Ws.jsx)(Ns.g, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, qs.c)("store")
            },
            children: (0, Ws.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, Ws.jsx)(Vs.e, {
                name: "shirt"
              }), " ", Ls("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          es = (0, Ws.jsx)(Os, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, Ws.jsx)("span", {
              className: "StoreCtaLabel",
              children: Ls(Ts[ds])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          es = (0, Ws.jsx)(Os, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === ds || null === fs,
            loading: "lookingUp" === ds || Bs,
            onClick: rs,
            analyticsClick: {
              id: "store.gift",
              value: xs
            },
            children: gs(us(!0), Fs.c)
          });
          break;
        case "buy":
        case "recharge":
          es = (0, Ws.jsx)(ps, {
            className: "StoreCtaButton",
            loading: Bs,
            disabled: null === fs,
            onClick: rs,
            analyticsClick: {
              id: "store.buy",
              value: xs
            },
            children: gs(us(!1))
          })
      }
      return (0, Ws.jsx)("div", {
        className: Gs()("StoreCta", {
          StoreCtaHighlight: Ys,
          StoreCtaLabelFirst: null !== is
        }),
        onClick: ss => {
          ss.stopPropagation(), "needsRecipient" === ds && Ks()
        },
        children: es
      })
    }
    const Zs = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic",
      ultra: "StorePackTileUltra"
    };

    function Cs(ss) {
      var ds;
      let {
        pack: xs,
        state: Bs,
        busy: Ys,
        onOpen: qs,
        onAct: Ns,
        onNeedRecipient: ws
      } = ss;
      const {
        t: Fs
      } = (0, Es.I)(), bs = Xs.b[xs], cs = Ks.l[xs], Us = (0, Ls.n)(xs), Ts = (0, fs.useRef)(null);
      (0, gs.m)(xs, Ts);
      const Cs = Hs(Bs),
        As = null !== (ds = bs.displayName) && void 0 !== ds ? ds : xs,
        zs = (0, Os.b)((() => {
          (0, is.e)();
          const ss = (0, gs.f)(xs);
          void 0 !== ss && (0, us.k)((0, gs.e)(ss))
        })),
        [as] = (0, fs.useState)(ps.m);
      return (0, Ws.jsxs)("div", {
        className: Gs()("StoreTile StorePackTile", Zs[bs.tier], {
          StorePackTileOwned: "owned" === Bs,
          StorePackTileRecipientOwns: "recipientOwns" === Bs,
          StoreTileGift: Cs
        }),
        ...vs(As),
        ref: Ts,
        "data-store-item": xs,
        onClick: qs,
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || as || zs.start()
        },
        onPointerLeave: zs.cancel,
        children: [cs && (0, Ws.jsx)(cs, {
          simple: !0
        }), (0, Ws.jsx)("div", {
          className: "StorePackCharacters",
          children: Us.map((ss => (0, Ws.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,Ls.h)(ss)})`
            }
          }, ss)))
        }), (0, Ws.jsx)("div", {
          className: "StoreTileScrim"
        }), Cs && (0, Ws.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Ws.jsx)(Ss.e, {
          pack: xs,
          className: Gs()({
            PackAnimatedBadgeBesideRibbon: Cs
          })
        }), (0, Ws.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, Ws.jsx)("div", {
            className: "StoreTileTitle",
            children: As
          }), (0, Ws.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, Ws.jsx)(es.c, {
              tier: bs.tier
            }), " \xb7 ", (0, Rs.e)(Fs, xs), "owned" === Bs && (0, Ws.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, Ws.jsx)(Vs.e, {
                name: "check"
              }), " ", Fs("general:owned")]
            })]
          }), (0, Ws.jsx)(ys, {
            state: Bs,
            item: xs,
            price: (0, rs.g)(xs),
            busy: Ys,
            onAct: Ns,
            onNeedRecipient: ws
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);