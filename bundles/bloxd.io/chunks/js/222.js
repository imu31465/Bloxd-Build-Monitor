export const id = 222;
export const ids = [222];
export const modules = {
  11252: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => As,
      d: () => fs,
      f: () => ls
    });
    var Ps = qs(60),
      as = qs(4273),
      Ys = qs(1345),
      bs = qs.n(Ys),
      gs = qs(2475),
      vs = qs(2651),
      Fs = qs(2640),
      zs = qs(2678),
      Xs = qs(1814),
      ds = qs(2059),
      os = qs(2236),
      Bs = qs(2461),
      Os = qs(4756),
      is = qs(4276),
      Ds = qs(1467),
      ts = qs(1186),
      Gs = qs(2615),
      Zs = qs(1785),
      Us = qs(2632),
      Qs = qs(2673),
      Ws = qs(1368),
      Es = qs(1552);

    function cs() {
      (0, Gs.g)({
        titleKey: "payments:logInToRestore"
      })
    }

    function Ss(ss) {
      return {
        lead: "payments:boughtWhileLoggedIn",
        link: "payments:logInToGetItBack",
        value: ss
      }
    }
    const ps = {
        key: "payments:purchasesRestored",
        tone: "plain"
      },
      Hs = {
        key: "payments:nothingToRestore",
        tone: "plain"
      },
      Ks = {
        key: "payments:nothingToRestoreGuest",
        tone: "plain",
        login: Ss("nothing")
      },
      ns = {
        key: "accountRecovery:purchasesHere",
        tone: "plain"
      },
      Is = {
        key: "payments:appleCheckFailed",
        tone: "failed",
        login: Ss("check_failed")
      },
      ks = {
        key: null,
        tone: "plain",
        login: {
          lead: null,
          link: "payments:logInToRestore",
          value: "login_required"
        }
      },
      xs = {
        ...ps,
        login: {
          lead: null,
          link: "payments:logInToRestoreRest",
          value: "login_required"
        }
      },
      Ls = {
        key: "payments:reopenAppToRestore",
        tone: "info"
      };

    function Ts(ss) {
      return ss instanceof as.c && "storeBusy" === ss.code ? {
        key: "payments:storeBusy",
        tone: "failed"
      } : (console.error("Billing: restoring purchases failed:", ss), (0, Os.g)(), {
        key: "payments:restoreFailed",
        tone: "failed"
      })
    }

    function ls() {
      const ss = (0, is.usePageBillingClient)(),
        {
          userContext: Ms
        } = (0, Ws.b)(),
        qs = (0, zs.b)(),
        [as, Ys] = (0, Ps.useState)(!1),
        [bs, gs] = (0, Ps.useState)(null),
        Bs = (0, Qs.c)(),
        Ds = Ms.isLoggedIn();
      (0, Ps.useEffect)((() => {
        gs(null)
      }), [Ds]);
      const Gs = Ms => ss.restorePurchases().then((ss => {
          const qs = function(ss, Ms) {
            switch (ss.status) {
              case "dismissed":
                return null;
              case "nothingToRestore":
                return Ms;
              case "restored":
                return ss.heldByCaller ? ((0, Os.g)(), ss.loginRequired ? xs : ps) : ss.loginRequired ? ks : Ms
            }
          }(ss, Ms);
          return qs === ks && cs(), qs
        }), Ts),
        Zs = async function(ss, Ms) {
          let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          return Ds || ss ? Gs(Ds ? Hs : Ms) : (null === qs && cs(), qs)
        }, Us = async () => {
          if (await Promise.all([ds.appBridge.ready, os.b, Ds ? null : ts.d.untilKnown()]), !Bs.current) return null;
          const ss = ts.d.keepsGuestLogin();
          if (!Ds && ss && !ts.d.letsGuestsBuy()) return Ls;
          const Ps = vs.d.isAvailable(Ms) ? qs : null;
          return null !== Ps ? (async (ss, Ms) => {
            const qs = await vs.d.find(!1),
              Ps = "ok" in qs ? qs.ok : null;
            if (null !== Ps && (!Ds || Ps.current.replaceable)) {
              const Ms = Ps.accounts.filter((Ms => Ms.accountId !== ss));
              if (Ms.length > 0) return (0, Xs.reportAnalyticsClick)({
                id: "account_recovery.open",
                value: "restore"
              }), (0, Fs.j)({
                kind: "account",
                verified: {
                  ...Ps,
                  accounts: Ms
                },
                byStoreAccount: !0
              }, ss), null
            }
            if (null !== Ps) return Zs(Ms, ns, ns);
            const as = "error" in qs && "unavailable" !== qs.error;
            return Zs(Ms, as ? Is : Ks)
          })(Ps, ss) : Zs(ss, Ks)
        };
      return {
        restoring: as,
        notice: bs,
        restore: () => {
          Ys(!0), gs(null), Us().then(gs).finally((() => {
            Ys(!1)
          }))
        }
      }
    }

    function As(ss) {
      let {
        restoring: Ms,
        notice: qs,
        restore: as
      } = ss;
      const {
        t: Ys
      } = (0, Ds.H)(), vs = (0, Bs.usePurchasesAllowed)(), Fs = (0, Bs.getBillingStore)(), zs = (0, Ps.useRef)(null);
      return (0, Ps.useEffect)((() => {
        var ss;
        null === (ss = zs.current) || void 0 === ss || ss.scrollIntoView({
          block: "nearest"
        })
      }), [qs]), vs && (0, gs.c)(Fs) ? (0, Es.jsxs)("div", {
        className: "RestorePurchases",
        children: [(0, Es.jsx)(Zs.d, {
          className: "RestorePurchasesButton",
          loading: Ms,
          onClick: as,
          children: Ys("payments:restorePurchases")
        }), null !== qs && (0, Es.jsxs)("div", {
          ref: zs,
          className: "RestorePurchasesNotice SmallTextBold",
          children: [null !== qs.key && (0, Es.jsx)("span", {
            className: bs()({
              RestorePurchasesFailed: "failed" === qs.tone,
              RestorePurchasesInfo: "info" === qs.tone
            }),
            children: Ys(qs.key)
          }), void 0 !== qs.login && (0, Es.jsxs)(Es.Fragment, {
            children: [null !== qs.key && " ", (0, Es.jsxs)("span", {
              className: bs()({
                RestorePurchasesLoginBelow: "failed" === qs.tone
              }),
              children: [null !== qs.login.lead && (0, Es.jsxs)(Es.Fragment, {
                children: [Ys(qs.login.lead), " "]
              }), (0, Es.jsx)(Us.b, {
                onClick: cs,
                analyticsClick: {
                  id: "restore.log_in",
                  value: qs.login.value
                },
                children: Ys(qs.login.link)
              })]
            })]
          })]
        })]
      }) : null
    }

    function fs() {
      return (0, Es.jsx)(As, {
        ...ls()
      })
    }
  },
  11255: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => cs,
      h: () => Es
    });
    var Ps = qs(740),
      as = qs(1467),
      Ys = qs(4350),
      bs = qs(1713),
      gs = qs(5527),
      vs = qs(11260),
      Fs = qs(1345),
      zs = qs.n(Fs),
      Xs = qs(60),
      ds = qs(3396),
      os = qs(1552);

    function Bs(ss, Ms, qs) {
      return "times" === Ms.unit ? ss("store:benefitTimes", {
        count: qs
      }) : qs.toLocaleString()
    }
    const Os = {
      survival: {
        titleKey: "store:benefitGroupSurvival"
      },
      smp: {
        titleKey: "store:benefitGroupSmp",
        alsoKey: "store:benefitGroupSmpAlso"
      },
      other: {}
    };

    function is() {
      const {
        t: ss
      } = (0, as.H)(), Ms = function() {
        const [ss, Ms] = (0, Xs.useState)(ds.m);
        return (0, Xs.useEffect)((() => (0, ds.n)(Ms)), []), ss
      }(), qs = (0, Xs.useRef)(null);
      return (0, Xs.useEffect)((() => {
        Ms && function(ss) {
          var Ms;
          let qs = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== Ms ? Ms : null;
          for (; qs && !(["auto", "scroll"].includes(getComputedStyle(qs).overflowY) && qs.scrollHeight > qs.clientHeight + 1);) qs = qs.parentElement;
          if (!ss || !qs) return;
          const Ps = ss.getBoundingClientRect(),
            as = qs.getBoundingClientRect(),
            Ys = qs.scrollTop + Ps.top - as.top - (qs.clientHeight - Ps.height) / 2;
          qs.scrollTo({
            top: Ys,
            behavior: "smooth"
          })
        }(qs.current)
      }), [Ms]), (0, os.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, os.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: ss("store:benefitsTitle")
        }), (0, os.jsx)("div", {
          className: "HyperRankGameBenefitGroups",
          children: ds.d.map((Ps => {
            const {
              titleKey: as,
              alsoKey: Ys
            } = Os[Ps];
            return (0, os.jsxs)("section", {
              "data-group": Ps,
              className: zs()("HyperRankGameBenefitGroup", {
                HyperRankGameBenefitGroupWide: !as
              }),
              children: [as && (0, os.jsxs)("h4", {
                className: "HyperRankGameBenefitGroupTitle",
                children: [ss(as), Ys && (0, os.jsx)("small", {
                  children: ss(Ys)
                })]
              }), (0, os.jsx)("ul", {
                children: ds.f.filter((ss => ss.group === Ps)).map((Ps => {
                  const as = Ps.id === (null === Ms || void 0 === Ms ? void 0 : Ms.id);
                  return (0, os.jsxs)("li", {
                    ref: as ? qs : void 0,
                    className: zs()("HyperRankGameBenefit", {
                      HyperRankGameBenefitFocused: as
                    }),
                    children: [(0, os.jsx)("span", {
                      className: "HyperRankPerkIcon",
                      children: (0, os.jsx)(bs.c, {
                        name: Ps.icon
                      })
                    }), (0, os.jsxs)("span", {
                      className: "HyperRankGameBenefitText",
                      children: [(0, os.jsx)("b", {
                        children: ss(Ps.nameKey)
                      }), Ps.whereKey && (0, os.jsx)("small", {
                        children: ss(Ps.whereKey)
                      })]
                    }), (0, os.jsx)("span", {
                      className: "HyperRankGameBenefitFree",
                      children: Bs(ss, Ps, Ps.free)
                    }), (0, os.jsx)(bs.c, {
                      className: "HyperRankGameBenefitArrow",
                      name: "arrow-right"
                    }), (0, os.jsx)("span", {
                      className: "HyperRankGameBenefitHyper",
                      children: Bs(ss, Ps, Ps.hyper)
                    })]
                  }, as ? `${Ps.id}-${Ms.seq}` : Ps.id)
                }))
              })]
            }, Ps)
          }))
        })]
      })
    }
    var Ds = qs(4346),
      ts = qs(3684);
    const Gs = 4;

    function Zs(ss, Ms) {
      return ss.tiers.flatMap((ss => {
        var qs;
        return null !== (qs = ss[Ms]) && void 0 !== qs ? qs : []
      }))
    }

    function Us(ss) {
      const Ms = Zs(ss, "hyper");
      return Ms.filter((ss => "cosmetic" === ss.kind && !(0, Ys.E)(ss, Ms)))
    }

    function Qs(ss, Ms) {
      const qs = Zs(ss, Ms).find((ss => "xpBoost" === ss.kind));
      return "xpBoost" === (null === qs || void 0 === qs ? void 0 : qs.kind) ? qs.multiplier : null
    }

    function Ws(ss) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, os.jsx)(vs.f, {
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
          rank: ss((0, ts.o)(Ps.e.id).nameKey)
        }),
        detail: ss("store:perkNametagDetail")
      }]
    }

    function Es() {
      const {
        t: ss
      } = (0, as.H)(), Ms = ds.f.filter((ss => "homes" !== ss.id && "protectors" !== ss.id)).length, qs = [{
        id: "gameLimits",
        icon: "house",
        title: ss("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: ss("store:perkBattlePassTrack")
      }, ...Ws(ss), {
        id: "noAdvertsAndMore",
        icon: "plus",
        title: ss("store:perkNoAdvertsAndMore", {
          count: Ms
        })
      }];
      return (0, os.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: qs.map((ss => (0, os.jsxs)("li", {
          children: [(0, os.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, os.jsx)(bs.c, {
              name: ss.icon
            })
          }), ss.title]
        }, ss.id)))
      })
    }

    function cs() {
      const {
        t: ss
      } = (0, as.H)(), Ms = [...Ws(ss), {
        id: "noAdverts",
        icon: "eye-slash",
        title: ss("store:perkNoAdverts"),
        detail: ss("store:perkNoAdvertsDetail")
      }];
      return (0, os.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, os.jsx)(is, {}), (0, os.jsx)(Ss, {}), Ms.map((ss => (0, os.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, os.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, os.jsx)(bs.c, {
              name: ss.icon
            })
          }), (0, os.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, os.jsx)("b", {
              children: ss.title
            }), (0, os.jsx)("small", {
              children: ss.detail
            })]
          })]
        }, ss.id)))]
      })
    }

    function Ss() {
      const {
        t: ss,
        selectedLanguage: Ms
      } = (0, as.H)(), qs = (0, Ds.i)(Date.now()), Ps = function(ss) {
        return Us(ss).filter((ss => null !== (0, Ys.x)(ss) || null !== (0, Ys.B)(ss))).reverse()
      }(qs).slice(0, Gs), vs = Us(qs).length - Ps.length, Fs = Qs(qs, "hyper"), zs = Qs(qs, "free"), Xs = (0, as.e)(Ms.code, "store:battlePassTiersEnds", qs.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, os.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, os.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, os.jsx)(bs.c, {
            name: "crown"
          })
        }), (0, os.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, os.jsx)("b", {
            children: ss("store:battlePassSeason", {
              season: (0, Ys.C)(ss, qs.seasonId)
            })
          }), (0, os.jsx)("small", {
            children: ss("store:battlePassTiersEnds", {
              tiers: qs.tierCount,
              date: Xs
            })
          })]
        }), (0, os.jsxs)("div", {
          className: "HyperRankBattlePassFeatured",
          style: {
            "--rewardColumns": Ps.length + (vs > 0 ? 1 : 0)
          },
          children: [Ps.map((ss => (0, os.jsx)(gs.f, {
            reward: ss,
            tileState: "needsHyper",
            track: "hyper",
            size: "large"
          }, ss.id))), vs > 0 && (0, os.jsx)("span", {
            className: "HyperRankBattlePassMore",
            children: ss("store:battlePassMore", {
              count: vs
            })
          })]
        }), (0, os.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [null !== Fs && null !== zs && (0, os.jsxs)("li", {
            children: [(0, os.jsx)(bs.c, {
              name: "angles-up"
            }), ss("store:battlePassXp", {
              multiplier: Fs,
              freeMultiplier: zs
            })]
          }), (0, os.jsxs)("li", {
            children: [(0, os.jsx)(bs.c, {
              name: "lock-open"
            }), ss("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  11248: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => As
    });
    var Ps = qs(60),
      as = qs(740),
      Ys = qs(2461),
      bs = qs(4735),
      gs = qs(90),
      vs = qs(1467),
      Fs = qs(4792),
      zs = qs(4794),
      Xs = qs(11252),
      ds = qs(1785),
      os = qs(4132),
      Bs = qs(830),
      Os = qs(1666),
      is = qs(1796),
      Ds = qs(1552);

    function ts() {
      const {
        t: ss
      } = (0, vs.H)();
      return (0, Ds.jsx)("div", {
        className: "SmallTextBold",
        children: ss("payments:legalDocumentLoadFailed")
      })
    }
    const Gs = (0, Ps.lazy)((() => (0, os.b)(Promise.all([qs.e(145), qs.e(746)]).then((() => qs(8243))), (ss => ss.default), ts))),
      Zs = (0, Ps.lazy)((() => (0, os.b)(qs.e(148).then((() => qs(8256))), (ss => ss.default), ts))),
      Us = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function Qs(ss, Ms) {
      ss.preventDefault(), Os.NotificationProvider.showCustomPopup({
        body: (0, Ds.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, Ds.jsx)(Ps.Suspense, {
            fallback: (0, Ds.jsx)(is.c, {}),
            children: (0, Ds.jsx)(Ms, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function Ws(ss) {
      let {
        price: Ms,
        perks: qs
      } = ss;
      const {
        t: Ps
      } = (0, vs.H)();
      return (0, Ds.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [qs, (0, Ds.jsx)("div", {
          className: "SmallTextLight",
          children: Ps("payments:subscriptionRenewsMonthly", {
            price: Ms
          })
        }), (0, Ds.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === Bs.siteUsed && (0, Ds.jsx)("a", {
            href: Us,
            target: "_blank",
            rel: "noreferrer",
            children: Ps("payments:appleTermsOfUse")
          }), "mobileIos" !== Bs.siteUsed && (0, Ds.jsx)("a", {
            href: "/terms-of-service",
            onClick: ss => {
              Qs(ss, Zs)
            },
            children: Ps("homePage:termsOfService")
          }), (0, Ds.jsx)("a", {
            href: "/privacy-policy",
            onClick: ss => {
              Qs(ss, Gs)
            },
            children: Ps("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var Es = qs(11255),
      cs = qs(3421);

    function Ss(ss) {
      return null === ss.displayPrice ? ss.price : null
    }
    var ps = qs(4870),
      Hs = qs(3684),
      Ks = qs(3404),
      ns = qs(4876),
      Is = qs(4741),
      ks = qs(4276),
      xs = qs(1377),
      Ls = qs(2673),
      Ts = qs(1368);

    function ls(ss) {
      const {
        userContext: Ms,
        isUserContextUpdating: qs
      } = (0, Ts.b)(), {
        purchaseUnderWay: as,
        notice: Ys,
        subscribe: gs,
        subscriptionsRecordedLater: vs
      } = (0, Is.c)(), Fs = (0, ks.usePageBillingEligible)(Ms), [zs, Xs] = (0, Ps.useState)(null), [ds, os] = (0, Ps.useState)(0), Bs = (0, Ls.c)(), Os = Ms !== xs.NULL_USER_CONTEXT, is = null !== zs && zs.loadedFor === Ms ? zs : null, Ds = null !== is && is.eligible !== Fs, ts = null === is || Ds ? null : is.offer, Gs = null === Ys || void 0 === Ys ? void 0 : Ys.pendingIntentId, Zs = (0, Ps.useRef)({
        userContext: Ms,
        isUserContextUpdating: qs
      });

      function Us() {
        os((ss => ss + 1))
      }
      return Zs.current = {
        userContext: Ms,
        isUserContextUpdating: qs
      }, (0, Ps.useEffect)((() => {
        Ds && Us()
      }), [Ds, is]), (0, Ps.useEffect)((() => {
        if (!Os) return;
        let qs = !1;
        return async function(ss, Ms) {
          const {
            offering: qs
          } = await (0, ks.getBillingClient)().getOfferings(ss), Ps = ks.pageBilling.isAccountAndPlatformBillingEligible(Ms), as = null === qs || void 0 === qs ? void 0 : qs.packages.find(bs.isPricedPackage);
          return void 0 === as ? {
            loadedFor: Ms,
            eligible: Ps,
            offer: {
              kind: "unavailable"
            }
          } : {
            loadedFor: Ms,
            eligible: Ps,
            offer: {
              kind: "loaded",
              pkg: as,
              preview: Ps ? await (0, ns.f)(as.productId) : {
                kind: "none"
              }
            }
          }
        }(ss, Ms).catch((qs => (console.error(`Billing: loading the ${ss} subscription or its preview failed:`, qs), {
          loadedFor: Ms,
          eligible: ks.pageBilling.isAccountAndPlatformBillingEligible(Ms),
          offer: {
            kind: "loadFailed"
          }
        }))).then((ss => {
          qs || Xs((qs => "loadFailed" === ss.offer.kind && null !== qs && qs.loadedFor === Ms && qs.eligible === ss.eligible ? {
            ...qs
          } : ss))
        })), () => {
          qs = !0
        }
      }), [ss, Ms, Os, ds, vs]), {
        offer: ts,
        purchaseUnderWay: as,
        notice: Ys,
        pendingIntentId: Gs,
        mountedRef: Bs,
        checkOut: async function(ss, qs) {
          const Ps = Zs.current,
            as = Ps.isUserContextUpdating ? await xs.userContextManager.getCurrentUserContext().catch((ss => (console.error("Billing: reading the login to subscribe for failed:", ss), null))) : Ps.userContext;
          if (!Bs.current) return;
          if (as !== Ms) return void Us();
          const Ys = await gs(ss, Fs, qs);
          Bs.current && ("unknownPackage" === Ys.kind && Xs({
            loadedFor: Ms,
            eligible: Fs,
            offer: {
              kind: "unavailable"
            }
          }), Us())
        }
      }
    }

    function As(ss) {
      let {
        onOfferedChange: Ms,
        labelKey: qs,
        gold: Ps,
        source: as
      } = ss;
      return (0, Ys.usePurchasesAllowed)() && (0, Ys.subscriptionsSold)() ? (0, Ds.jsx)(fs, {
        onOfferedChange: Ms,
        labelKey: qs,
        gold: Ps,
        source: as
      }) : null
    }

    function fs(ss) {
      let {
        onOfferedChange: Ms,
        labelKey: qs = "payments:subscribeContinue",
        gold: Ys = !1,
        source: os
      } = ss;
      const {
        t: Bs
      } = (0, vs.H)(), Os = Ys ? ds.j : ds.s, {
        offer: is,
        purchaseUnderWay: ts,
        notice: Gs,
        pendingIntentId: Zs,
        mountedRef: Us,
        checkOut: Qs
      } = ls((0, Hs.o)(as.e.id).placementId), [ns, Is] = (0, Ps.useState)(!1), {
        bundles: ks
      } = (0, bs.useBillingOfferings)("gemShop"), xs = null === is || "loaded" === is.kind && "refused" !== is.preview.kind;
      if ((0, Ps.useEffect)((() => {
          Ms(xs)
        }), [xs]), null === is || "unavailable" === is.kind) return null;
      if ("loadFailed" === is.kind) return (0, Ds.jsx)(zs.f, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: Ls,
        preview: Ts
      } = is;
      if ("refused" === Ts.kind) return (0, Ds.jsx)(zs.f, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(Ts.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const As = (0, Fs.f)(Ls),
        fs = function(ss, Ms) {
          const qs = null === Ms || void 0 === Ms ? void 0 : Ms.find((ss => ss.sku === cs.i[0].sku));
          if (!qs) return 0;
          const Ps = Ss(ss),
            Ys = Ss(qs.package);
          if (!Ps || !Ys || Ps.currency !== Ys.currency) return 0;
          const bs = as.e.premiumCurrencyPrice * Ys.amount / qs.amount;
          return Math.max(0, Math.floor(100 * (1 - Ps.amount / bs) + 1e-9))
        }(Ls, ks);
      return (0, Ds.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: ss => {
          ss.stopPropagation()
        },
        children: [(0, Ds.jsx)(zs.f, {
          notice: Gs,
          className: "SmallTextBold"
        }), (null === Gs || void 0 === Gs ? void 0 : Gs.offersRestore) && (0, Ds.jsx)(Xs.d, {}), (0, Ds.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, Ds.jsx)(Os, {
            className: "StoreSubscribeButton",
            isShiny: Ys,
            onClick: () => {
              !async function(ss, Ms) {
                if ("refund" === Ms.kind) {
                  Is(!0);
                  const ss = await (0, ps.c)(Ms);
                  if (!Us.current) return;
                  if (Is(!1), !ss) return
                }
                await Qs(ss, null !== os && void 0 !== os ? os : (0, Ks.e)())
              }(Ls, Ts)
            },
            disabled: void 0 !== Zs,
            loading: ts || ns,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, Ds.jsx)("span", {
              className: "StoreCtaLabel",
              children: Bs(qs, {
                price: As
              })
            })
          }), fs > 0 && (0, Ds.jsx)("span", {
            className: "StoreSubscribeSave",
            children: Bs("payments:subscribeSave", {
              percent: fs
            })
          })]
        }), (0, gs.isMobileApp)() && (0, Ds.jsx)(Ws, {
          price: As,
          perks: (0, Ds.jsx)(Es.h, {})
        })]
      })
    }
  },
  11260: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ls,
      f: () => ns,
      i: () => ks,
      j: () => Ks,
      n: () => Hs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(747),
      gs = qs(1894),
      vs = qs(3693),
      Fs = qs(1467),
      zs = qs(3653),
      Xs = qs(1785),
      ds = qs(4717),
      os = qs(3769),
      Bs = qs(3408),
      Os = qs(1713),
      is = qs(3508),
      Ds = qs(4123),
      ts = qs(5376),
      Gs = qs(4312),
      Zs = qs(3427),
      Us = qs(4906),
      Qs = qs(4911),
      Ws = qs(4864),
      Es = qs(4860),
      cs = qs(3684),
      Ss = qs(1552);
    const ps = [bs.B.yellow, bs.B.green, bs.B.aqua, bs.B.blue, bs.B.purple, bs.B.red];

    function Hs(ss) {
      return "needsRecipient" === ss || "lookingUp" === ss || "gift" === ss || "recipientOwns" === ss || "recipientSharesOwned" === ss || "recipientSubscribed" === ss
    }

    function Ks(ss) {
      const {
        onKeyDown: Ms,
        ...qs
      } = (0, Xs.X)();
      return {
        ...qs,
        "aria-label": ss,
        onKeyDown: ss => {
          ss.target === ss.currentTarget && (null === Ms || void 0 === Ms || Ms(ss))
        }
      }
    }

    function ns(ss) {
      let {
        text: Ms
      } = ss;
      return (0, Ss.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(Ms).map(((ss, Ms) => (0, Ss.jsx)("span", {
          style: {
            color: ps[Ms % ps.length]
          },
          children: ss
        }, Ms)))
      })
    }
    const Is = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function ks(ss) {
      let {
        state: Ms,
        item: qs,
        price: Ps,
        busy: as,
        highlight: bs = !1,
        secondary: gs = !1,
        onAct: vs,
        onNeedRecipient: ds
      } = ss;
      const {
        t: Bs
      } = (0, Fs.H)(), Ds = "superRank" === qs ? (0, cs.s)(Date.now()).product.days : null, ts = "superRank" === qs && "hyper" === (0, cs.r)(Date.now()).look ? Xs.s : Xs.j, Gs = gs ? Xs.d : ts, Zs = ss => null === Ds ? Bs(ss ? "general:gift" : "general:buy") : Bs(ss ? "store:giftDays" : "store:buyDays", {
        days: Ds
      }), Us = (ss, Ms) => {
        const qs = (0, Ss.jsxs)(Ss.Fragment, {
          children: [null === ss && (0, Ss.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== ss && (0, Ss.jsx)("span", {
            className: "StoreCtaLabel",
            title: ss,
            children: ss
          })]
        });
        return null !== Ds ? (0, Ss.jsxs)(Ss.Fragment, {
          children: [Ms && (0, Ss.jsx)("span", {
            className: "StoreCtaIcon",
            children: Ms
          }), qs, (0, Ss.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, Ss.jsx)(os.e, {
              amount: Ps
            })]
          })]
        }) : (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsxs)("span", {
            className: "StoreCtaLead",
            children: [qs, "\xb7"]
          }), (0, Ss.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [Ms, (0, Ss.jsx)(os.e, {
              amount: Ps
            })]
          })]
        })
      };
      let Qs;
      switch (Ms) {
        case "pending":
          Qs = (0, Ss.jsx)(ts, {
            className: "StoreCtaButton",
            disabled: !0,
            children: Us(null)
          });
          break;
        case "owned":
          Qs = (0, Ss.jsx)(Xs.d, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, zs.c)("store")
            },
            children: (0, Ss.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, Ss.jsx)(Os.c, {
                name: "shirt"
              }), " ", Bs("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          Qs = (0, Ss.jsx)(ts, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, Ss.jsx)("span", {
              className: "StoreCtaLabel",
              children: Bs(Is[Ms])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          Qs = (0, Ss.jsx)(ts, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === Ms || null === Ps,
            loading: "lookingUp" === Ms || as,
            onClick: vs,
            analyticsClick: {
              id: "store.gift",
              value: qs
            },
            children: Us(Zs(!0), is.d)
          });
          break;
        case "buy":
        case "recharge":
          Qs = (0, Ss.jsx)(Gs, {
            className: "StoreCtaButton",
            loading: as,
            disabled: null === Ps,
            onClick: vs,
            analyticsClick: {
              id: "store.buy",
              value: qs
            },
            children: Us(Zs(!1))
          })
      }
      return (0, Ss.jsx)("div", {
        className: Ys()("StoreCta", {
          StoreCtaHighlight: bs,
          StoreCtaLabelFirst: null !== Ds
        }),
        onClick: ss => {
          ss.stopPropagation(), "needsRecipient" === Ms && ds()
        },
        children: Qs
      })
    }
    const xs = {
      common: "StorePackTileCommon",
      uncommon: "StorePackTileUncommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic",
      ultra: "StorePackTileUltra"
    };

    function Ls(ss) {
      var Ms;
      let {
        pack: qs,
        state: as,
        busy: bs,
        onOpen: zs,
        onAct: Xs,
        onNeedRecipient: os
      } = ss;
      const {
        t: is
      } = (0, Fs.H)(), cs = gs.e[qs], ps = ds.f[qs], ns = (0, Bs.u)(qs), Is = (0, Ps.useRef)(null);
      (0, Us.k)(qs, Is);
      const Ls = Hs(as),
        Ts = null !== (Ms = cs.displayName) && void 0 !== Ms ? Ms : qs,
        ls = (0, ts.e)((() => {
          (0, Ds.g)();
          const ss = (0, Us.g)(qs);
          void 0 !== ss && (0, Zs.i)((0, Us.e)(ss))
        })),
        [As] = (0, Ps.useState)(Gs.e);
      return (0, Ss.jsxs)("div", {
        className: Ys()("StoreTile StorePackTile", xs[cs.tier], {
          StorePackTileOwned: "owned" === as,
          StorePackTileRecipientOwns: "recipientOwns" === as,
          StoreTileGift: Ls
        }),
        ...Ks(Ts),
        ref: Is,
        "data-store-item": qs,
        onClick: zs,
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || As || ls.start()
        },
        onPointerLeave: ls.cancel,
        children: [ps && (0, Ss.jsx)(ps, {
          simple: !0
        }), (0, Ss.jsx)("div", {
          className: "StorePackCharacters",
          children: ns.map((ss => (0, Ss.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,Bs.l)(ss)})`
            }
          }, ss)))
        }), (0, Ss.jsx)("div", {
          className: "StoreTileScrim"
        }), Ls && (0, Ss.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Ss.jsx)(Es.c, {
          pack: qs,
          className: Ys()({
            PackAnimatedBadgeBesideRibbon: Ls
          })
        }), (0, Ss.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, Ss.jsx)("div", {
            className: "StoreTileTitle",
            children: Ts
          }), (0, Ss.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, Ss.jsx)(Qs.b, {
              tier: cs.tier
            }), " \xb7 ", (0, Ws.b)(is, qs), "owned" === as && (0, Ss.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, Ss.jsx)(Os.c, {
                name: "check"
              }), " ", is("general:owned")]
            })]
          }), (0, Ss.jsx)(ks, {
            state: as,
            item: qs,
            price: (0, vs.c)(qs),
            busy: bs,
            onAct: Xs,
            onNeedRecipient: os
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);