export const id = 228;
export const ids = [228];
export const modules = {
  35777: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Zs,
      f: () => hs,
      h: () => Ns
    });
    var Ts = fs(1738),
      ws = fs(622),
      Ds = fs(1292),
      Ks = fs(1260),
      ls = fs(5228),
      Fs = fs(1500),
      vs = fs(5235),
      Us = fs(35761),
      Hs = fs(1165),
      as = fs.n(Hs),
      Bs = fs(53),
      Os = fs(3206),
      As = fs(1357);

    function Ms(ss, Qs, fs) {
      return "times" === Qs.unit ? ss("store:benefitTimes", {
        count: fs
      }) : fs.toLocaleString()
    }

    function ys() {
      const {
        t: ss
      } = (0, Ks.D)(), Qs = function() {
        const [ss, Qs] = (0, Bs.useState)(Os.h);
        return (0, Bs.useEffect)((() => (0, Os.k)(Qs)), []), ss
      }(), fs = (0, Bs.useRef)(null);
      return (0, Bs.useEffect)((() => {
        Qs && function(ss) {
          var Qs;
          let fs = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== Qs ? Qs : null;
          for (; fs && !(["auto", "scroll"].includes(getComputedStyle(fs).overflowY) && fs.scrollHeight > fs.clientHeight + 1);) fs = fs.parentElement;
          if (!ss || !fs) return;
          const Ts = ss.getBoundingClientRect(),
            ws = fs.getBoundingClientRect(),
            Ds = fs.scrollTop + Ts.top - ws.top - (fs.clientHeight - Ts.height) / 2;
          fs.scrollTo({
            top: Ds,
            behavior: "smooth"
          })
        }(fs.current)
      }), [Qs]), (0, As.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, As.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: ss("store:benefitsTitle")
        }), (0, As.jsx)("ul", {
          children: Os.d.map((Ts => {
            const ws = Ts.id === (null === Qs || void 0 === Qs ? void 0 : Qs.id);
            return (0, As.jsxs)("li", {
              ref: ws ? fs : void 0,
              className: as()("HyperRankGameBenefit", {
                HyperRankGameBenefitFocused: ws
              }),
              children: [(0, As.jsx)("span", {
                className: "HyperRankPerkIcon",
                children: (0, As.jsx)(Fs.e, {
                  name: Ts.icon
                })
              }), (0, As.jsxs)("span", {
                className: "HyperRankGameBenefitText",
                children: [(0, As.jsx)("b", {
                  children: ss(Ts.nameKey)
                }), Ts.whereKey && (0, As.jsx)("small", {
                  children: ss(Ts.whereKey)
                })]
              }), (0, As.jsx)("span", {
                className: "HyperRankGameBenefitFree",
                children: Ms(ss, Ts, Ts.free)
              }), (0, As.jsx)(Fs.e, {
                className: "HyperRankGameBenefitArrow",
                name: "arrow-right"
              }), (0, As.jsx)("span", {
                className: "HyperRankGameBenefitHyper",
                children: Ms(ss, Ts, Ts.hyper)
              })]
            }, ws ? `${Ts.id}-${Qs.seq}` : Ts.id)
          }))
        })]
      })
    }
    var es = fs(3108);
    const ns = 4;

    function Ns(ss) {
      var Qs;
      return null !== (Qs = (0, Ts.g)(ss)) && void 0 !== Qs ? Qs : Ts.k[Ts.k.length - 1]
    }

    function cs(ss, Qs) {
      return ss.tiers.flatMap((ss => {
        var fs;
        return null !== (fs = ss[Qs]) && void 0 !== fs ? fs : []
      }))
    }

    function Gs(ss) {
      const Qs = cs(ss, "hyper");
      return Qs.filter((ss => "cosmetic" === ss.kind && !(0, ls.u)(ss, Qs)))
    }

    function Cs(ss, Qs) {
      const fs = cs(ss, Qs).find((ss => "xpBoost" === ss.kind));
      return "xpBoost" === (null === fs || void 0 === fs ? void 0 : fs.kind) ? fs : null
    }

    function ks(ss) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, As.jsx)(Us.e, {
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
          rank: ss((0, es.q)(ws.d.id).nameKey)
        }),
        detail: ss("store:perkNametagDetail")
      }, {
        id: "noAdverts",
        icon: "eye-slash",
        title: ss("store:perkNoAdverts"),
        detail: ss("store:perkNoAdvertsDetail")
      }]
    }

    function hs() {
      const {
        t: ss
      } = (0, Ks.D)(), Qs = [{
        id: "gameLimits",
        icon: "house",
        title: ss("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: ss("store:perkBattlePassTrack")
      }, ...ks(ss), {
        id: "friends",
        icon: "user-group",
        title: ss("store:perkFriends", {
          count: (0, Ds.b)([ws.d.rank])
        })
      }];
      return (0, As.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: Qs.map((ss => (0, As.jsxs)("li", {
          children: [(0, As.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, As.jsx)(Fs.e, {
              name: ss.icon
            })
          }), ss.title]
        }, ss.id)))
      })
    }

    function Zs() {
      const {
        t: ss
      } = (0, Ks.D)();
      return (0, As.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, As.jsx)(ys, {}), (0, As.jsx)(Ls, {}), ks(ss).map((ss => (0, As.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, As.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, As.jsx)(Fs.e, {
              name: ss.icon
            })
          }), (0, As.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, As.jsx)("b", {
              children: ss.title
            }), (0, As.jsx)("small", {
              children: ss.detail
            })]
          })]
        }, ss.id)))]
      })
    }

    function Ls() {
      const {
        t: ss,
        selectedLanguage: Qs
      } = (0, Ks.D)(), fs = Ns(Date.now()), Ts = Gs(fs), ws = function(ss) {
        return Gs(ss).filter((ss => null !== (0, ls.p)(ss) || null !== (0, ls.t)(ss))).reverse()
      }(fs).slice(0, ns), Ds = Cs(fs, "hyper"), Us = Cs(fs, "free"), Hs = (0, Ks.e)(Qs.code, "store:battlePassTiersEnds", fs.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, As.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, As.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, As.jsx)(Fs.e, {
            name: "crown"
          })
        }), (0, As.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, As.jsx)("b", {
            children: ss("store:battlePassSeason", {
              season: fs.seasonNumber
            })
          }), (0, As.jsx)("small", {
            children: ss("store:battlePassTiersEnds", {
              tiers: fs.tierCount,
              date: Hs
            })
          })]
        }), (0, As.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, As.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === Ts.length ? ss("store:battlePassOneCosmetic") : ss("store:battlePassCosmetics", {
              count: Ts.length
            })
          }), (0, As.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [ws.map((Qs => (0, As.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, ls.j)(Qs, ss),
              children: (0, As.jsx)(vs.c, {
                reward: Qs
              })
            }, Qs.id))), Ts.length > ws.length && (0, As.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: ss("store:battlePassMore", {
                count: Ts.length - ws.length
              })
            })]
          })]
        }), (0, As.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [Ds && Us && (0, As.jsxs)("li", {
            children: [(0, As.jsx)(Fs.e, {
              name: "angles-up"
            }), ss("store:battlePassXp", {
              multiplier: Ds.multiplier,
              minutes: Ds.minutes,
              freeMinutes: Us.minutes
            })]
          }), (0, As.jsxs)("li", {
            children: [(0, As.jsx)(Fs.e, {
              name: "lock-open"
            }), ss("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  35787: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => qs
    });
    var Ts = fs(53),
      ws = fs(622),
      Ds = fs(3089),
      Ks = fs(4315),
      ls = fs(101),
      Fs = fs(1260),
      vs = fs(4377),
      Us = fs(4390),
      Hs = fs(1602),
      as = fs(3847),
      Bs = fs(128),
      Os = fs(1521),
      As = fs(1491),
      Ms = fs(1357);

    function ys() {
      const {
        t: ss
      } = (0, Fs.D)();
      return (0, Ms.jsx)("div", {
        className: "SmallTextBold",
        children: ss("payments:legalDocumentLoadFailed")
      })
    }
    const es = (0, Ts.lazy)((() => (0, as.e)(Promise.all([fs.e(141), fs.e(717)]).then((() => fs(7683))), (ss => ss.default), ys))),
      ns = (0, Ts.lazy)((() => (0, as.e)(fs.e(143).then((() => fs(7699))), (ss => ss.default), ys))),
      Ns = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function cs(ss, Qs) {
      ss.preventDefault(), Os.NotificationProvider.showCustomPopup({
        body: (0, Ms.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, Ms.jsx)(Ts.Suspense, {
            fallback: (0, Ms.jsx)(As.c, {}),
            children: (0, Ms.jsx)(Qs, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function Gs(ss) {
      let {
        price: Qs,
        perks: fs
      } = ss;
      const {
        t: Ts
      } = (0, Fs.D)();
      return (0, Ms.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [fs, (0, Ms.jsx)("div", {
          className: "SmallTextLight",
          children: Ts("payments:subscriptionRenewsMonthly", {
            price: Qs
          })
        }), (0, Ms.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === Bs.siteUsed && (0, Ms.jsx)("a", {
            href: Ns,
            target: "_blank",
            rel: "noreferrer",
            children: Ts("payments:appleTermsOfUse")
          }), "mobileIos" !== Bs.siteUsed && (0, Ms.jsx)("a", {
            href: "/terms-of-service",
            onClick: ss => {
              cs(ss, ns)
            },
            children: Ts("homePage:termsOfService")
          }), (0, Ms.jsx)("a", {
            href: "/privacy-policy",
            onClick: ss => {
              cs(ss, es)
            },
            children: Ts("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var Cs = fs(35777),
      ks = fs(3232);

    function hs(ss) {
      return null === ss.displayPrice ? ss.price : null
    }
    var Zs = fs(4485),
      Ls = fs(3108),
      ds = fs(4492),
      ts = fs(4337),
      rs = fs(4321),
      us = fs(1192),
      Is = fs(5023),
      ps = fs(1183);

    function xs(ss) {
      const {
        userContext: Qs
      } = (0, ps.e)(), {
        purchaseUnderWay: fs,
        notice: ws,
        subscribe: ls
      } = (0, ts.e)(), [Fs, vs] = (0, Ts.useState)(null), [Us, Hs] = (0, Ts.useState)(0), as = (0, Is.b)(), Bs = Qs !== us.NULL_USER_CONTEXT, Os = Bs && (Qs.mayBuy() || (0, Ds.guestsMayBuy)()), As = null !== Fs && Fs.loadedFor === Qs ? Fs.offer : null, Ms = null === ws || void 0 === ws ? void 0 : ws.pendingIntentId, ys = (0, Ts.useRef)(Ms);

      function es() {
        Hs((ss => ss + 1))
      }
      return (0, Ts.useEffect)((() => {
        void 0 !== ys.current && void 0 === Ms && es(), ys.current = Ms
      }), [Ms]), (0, Ts.useEffect)((() => {
        if (!Bs) return;
        let fs = !1;
        return async function(ss, Qs) {
          const {
            offering: fs
          } = await (0, rs.getBillingClient)().getOfferings(ss), Ts = null === fs || void 0 === fs ? void 0 : fs.packages.find(Ks.isPricedPackage);
          return void 0 === Ts ? {
            kind: "unavailable"
          } : Qs ? {
            kind: "loaded",
            pkg: Ts,
            preview: await (0, ds.e)(Ts.productId)
          } : {
            kind: "loaded",
            pkg: Ts,
            preview: {
              kind: "none"
            }
          }
        }(ss, Os).catch((Qs => (console.error(`Billing: loading the ${ss} subscription or its preview failed:`, Qs), {
          kind: "loadFailed"
        }))).then((ss => {
          fs || vs((fs => "loadFailed" === ss.kind && (null === fs || void 0 === fs ? void 0 : fs.loadedFor) === Qs ? fs : {
            loadedFor: Qs,
            offer: ss
          }))
        })), () => {
          fs = !0
        }
      }), [ss, Qs, Bs, Os, Us]), {
        offer: As,
        purchaseUnderWay: fs,
        notice: ws,
        pendingIntentId: Ms,
        mountedRef: as,
        checkOut: async function(ss) {
          const fs = await ls(ss);
          as.current && ("unknownPackage" === fs.kind && vs({
            loadedFor: Qs,
            offer: {
              kind: "unavailable"
            }
          }), es())
        }
      }
    }

    function qs(ss) {
      let {
        onOfferedChange: Qs,
        labelKey: fs
      } = ss;
      return (0, Ds.usePurchasesAllowed)() && (0, Ds.subscriptionsSold)() ? (0, Ms.jsx)(ms, {
        onOfferedChange: Qs,
        labelKey: fs
      }) : null
    }

    function ms(ss) {
      let {
        onOfferedChange: Qs,
        labelKey: fs = "payments:subscribeContinue"
      } = ss;
      const {
        t: Ds
      } = (0, Fs.D)(), {
        offer: as,
        purchaseUnderWay: Bs,
        notice: Os,
        pendingIntentId: As,
        mountedRef: ys,
        checkOut: es
      } = xs((0, Ls.q)(ws.d.id).placementId), [ns, Ns] = (0, Ts.useState)(!1), {
        bundles: cs
      } = (0, Ks.useBillingOfferings)("gemShop"), ds = null === as || "loaded" === as.kind && "refused" !== as.preview.kind;
      if ((0, Ts.useEffect)((() => {
          null === Qs || void 0 === Qs || Qs(ds)
        }), [ds]), null === as || "unavailable" === as.kind) return null;
      if ("loadFailed" === as.kind) return (0, Ms.jsx)(Us.j, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: ts,
        preview: rs
      } = as;
      if ("refused" === rs.kind) return (0, Ms.jsx)(Us.j, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(rs.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const us = (0, vs.g)(ts),
        Is = function(ss, Qs) {
          const fs = null === Qs || void 0 === Qs ? void 0 : Qs.find((ss => ss.sku === ks.i[0].sku));
          if (!fs) return 0;
          const Ts = hs(ss),
            Ds = hs(fs.package);
          if (!Ts || !Ds || Ts.currency !== Ds.currency) return 0;
          const Ks = ws.d.premiumCurrencyPrice * Ds.amount / fs.amount;
          return Math.max(0, Math.floor(100 * (1 - Ts.amount / Ks) + 1e-9))
        }(ts, cs);
      return (0, Ms.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: ss => {
          ss.stopPropagation()
        },
        children: [(0, Ms.jsx)(Us.j, {
          notice: Os,
          className: "SmallTextBold"
        }), (0, Ms.jsx)(Us.d, {
          className: "SmallTextBold"
        }), (0, Ms.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, Ms.jsx)(Hs.z, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(ss, Qs) {
                if ("refund" === Qs.kind) {
                  Ns(!0);
                  const ss = await (0, Zs.b)(Qs, null);
                  if (!ys.current) return;
                  if (Ns(!1), !ss) return
                }
                await es(ss)
              }(ts, rs)
            },
            disabled: void 0 !== As,
            loading: Bs || ns,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, Ms.jsx)("span", {
              className: "StoreCtaLabel",
              children: Ds(fs, {
                price: us
              })
            })
          }), Is > 0 && (0, Ms.jsx)("span", {
            className: "StoreSubscribeSave",
            children: Ds("payments:subscribeSave", {
              percent: Is
            })
          })]
        }), (0, ls.isMobileApp)() && (0, Ms.jsx)(Gs, {
          price: us,
          perks: (0, Ms.jsx)(Cs.f, {})
        })]
      })
    }
  },
  35761: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => xs,
      e: () => rs,
      f: () => Is,
      j: () => ts,
      k: () => ds
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(629),
      ls = fs(1713),
      Fs = fs(3195),
      vs = fs(1260),
      Us = fs(3367),
      Hs = fs(1602),
      as = fs(4296),
      Bs = fs(3458),
      Os = fs(3115),
      As = fs(1500),
      Ms = fs(3226),
      ys = fs(3830),
      es = fs(5082),
      ns = fs(4180),
      Ns = fs(3121),
      cs = fs(4511),
      Gs = fs(4514),
      Cs = fs(4483),
      ks = fs(4468),
      hs = fs(3108),
      Zs = fs(1357);
    const Ls = [Ks.q.yellow, Ks.q.green, Ks.q.aqua, Ks.q.blue, Ks.q.purple, Ks.q.red];

    function ds(ss) {
      return "needsRecipient" === ss || "lookingUp" === ss || "gift" === ss || "recipientOwns" === ss || "recipientSharesOwned" === ss || "recipientSubscribed" === ss
    }

    function ts(ss) {
      const {
        onKeyDown: Qs,
        ...fs
      } = (0, Hs.X)();
      return {
        ...fs,
        "aria-label": ss,
        onKeyDown: ss => {
          ss.target === ss.currentTarget && (null === Qs || void 0 === Qs || Qs(ss))
        }
      }
    }

    function rs(ss) {
      let {
        text: Qs
      } = ss;
      return (0, Zs.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(Qs).map(((ss, Qs) => (0, Zs.jsx)("span", {
          style: {
            color: Ls[Qs % Ls.length]
          },
          children: ss
        }, Qs)))
      })
    }
    const us = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function Is(ss) {
      let {
        state: Qs,
        item: fs,
        price: Ts,
        busy: ws,
        highlight: Ks = !1,
        secondary: ls = !1,
        onAct: Fs,
        onNeedRecipient: as,
        onLogin: Os
      } = ss;
      const {
        t: ys
      } = (0, vs.D)(), es = "superRank" === fs ? (0, hs.w)(Date.now()).product.days : null, ns = "superRank" === fs && "hyper" === (0, hs.v)(Date.now()).look ? Hs.z : Hs.o, Ns = ls ? Hs.k : ns, cs = ss => null === es ? ys(ss ? "general:gift" : "general:buy") : ys(ss ? "store:giftDays" : "store:buyDays", {
        days: es
      }), Gs = (ss, Qs) => {
        const fs = (0, Zs.jsxs)(Zs.Fragment, {
          children: [null === ss && (0, Zs.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== ss && (0, Zs.jsx)("span", {
            className: "StoreCtaLabel",
            title: ss,
            children: ss
          })]
        });
        return null !== es ? (0, Zs.jsxs)(Zs.Fragment, {
          children: [Qs && (0, Zs.jsx)("span", {
            className: "StoreCtaIcon",
            children: Qs
          }), fs, (0, Zs.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, Zs.jsx)(Bs.e, {
              amount: Ts
            })]
          })]
        }) : (0, Zs.jsxs)(Zs.Fragment, {
          children: [(0, Zs.jsxs)("span", {
            className: "StoreCtaLead",
            children: [fs, "\xb7"]
          }), (0, Zs.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [Qs, (0, Zs.jsx)(Bs.e, {
              amount: Ts
            })]
          })]
        })
      };
      let Cs;
      switch (Qs) {
        case "pending":
          Cs = (0, Zs.jsx)(ns, {
            className: "StoreCtaButton",
            disabled: !0,
            children: Gs(null)
          });
          break;
        case "login":
          Cs = (0, Zs.jsx)(Ns, {
            className: "StoreCtaButton",
            onClick: Os,
            children: Gs(cs(!1))
          });
          break;
        case "owned":
          Cs = (0, Zs.jsx)(Hs.k, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, Us.c)("store")
            },
            children: (0, Zs.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, Zs.jsx)(As.e, {
                name: "shirt"
              }), " ", ys("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          Cs = (0, Zs.jsx)(ns, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, Zs.jsx)("span", {
              className: "StoreCtaLabel",
              children: ys(us[Qs])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          Cs = (0, Zs.jsx)(ns, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === Qs || null === Ts,
            loading: "lookingUp" === Qs || ws,
            onClick: Fs,
            analyticsClick: {
              id: "store.gift",
              value: fs
            },
            children: Gs(cs(!0), Ms.d)
          });
          break;
        case "buy":
        case "recharge":
          Cs = (0, Zs.jsx)(Ns, {
            className: "StoreCtaButton",
            loading: ws,
            disabled: null === Ts,
            onClick: Fs,
            analyticsClick: {
              id: "store.buy",
              value: fs
            },
            children: Gs(cs(!1))
          })
      }
      return (0, Zs.jsx)("div", {
        className: Ds()("StoreCta", {
          StoreCtaHighlight: Ks,
          StoreCtaLabelFirst: null !== es
        }),
        onClick: ss => {
          ss.stopPropagation(), "needsRecipient" === Qs && as()
        },
        children: Cs
      })
    }
    const ps = {
      common: "StorePackTileCommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function xs(ss) {
      var Qs;
      let {
        pack: fs,
        state: ws,
        busy: Ks,
        onOpen: Us,
        onAct: Hs,
        onNeedRecipient: Bs,
        onLogin: Ms
      } = ss;
      const {
        t: hs
      } = (0, vs.D)(), Ls = ls.b[fs], rs = as.l[fs], us = (0, Os.l)(fs), xs = (0, Ts.useRef)(null);
      (0, cs.h)(fs, xs);
      const qs = ds(ws),
        ms = null !== (Qs = Ls.displayName) && void 0 !== Qs ? Qs : fs,
        is = (0, es.d)((() => {
          (0, ys.f)();
          const ss = (0, cs.c)(fs);
          void 0 !== ss && (0, Ns.h)((0, cs.b)(ss))
        })),
        [Vs] = (0, Ts.useState)(ns.f);
      return (0, Zs.jsxs)("div", {
        className: Ds()("StoreTile StorePackTile", ps[Ls.tier], {
          StorePackTileOwned: "owned" === ws,
          StorePackTileRecipientOwns: "recipientOwns" === ws,
          StoreTileGift: qs
        }),
        ...ts(ms),
        ref: xs,
        "data-store-item": fs,
        onClick: Us,
        onPointerMove: ss => {
          "mouse" !== ss.pointerType || 0 === ss.movementX && 0 === ss.movementY || Vs || is.start()
        },
        onPointerLeave: is.cancel,
        children: [rs && (0, Zs.jsx)(rs, {
          simple: !0
        }), (0, Zs.jsx)("div", {
          className: "StorePackCharacters",
          children: us.map((ss => (0, Zs.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,Os.g)(ss)})`
            }
          }, ss)))
        }), (0, Zs.jsx)("div", {
          className: "StoreTileScrim"
        }), qs && (0, Zs.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, Zs.jsx)(ks.b, {
          pack: fs,
          className: Ds()({
            PackAnimatedBadgeBesideRibbon: qs
          })
        }), (0, Zs.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, Zs.jsx)("div", {
            className: "StoreTileTitle",
            children: ms
          }), (0, Zs.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, Zs.jsx)(Gs.b, {
              tier: Ls.tier
            }), " \xb7 ", (0, Cs.c)(hs, fs), "owned" === ws && (0, Zs.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, Zs.jsx)(As.e, {
                name: "check"
              }), " ", hs("general:owned")]
            })]
          }), (0, Zs.jsx)(Is, {
            state: ws,
            item: fs,
            price: (0, Fs.e)(fs),
            busy: Ks,
            onAct: Hs,
            onNeedRecipient: Bs,
            onLogin: Ms
          })]
        })]
      })
    }
  },
  35740: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      h: () => Ks
    });
    var Ts = fs(3089),
      ws = fs(3193);

    function Ds() {
      return (0, Ts.purchasesAllowed)() && (0, ws.b)(Date.now())
    }

    function Ks() {
      return (0, Ts.usePurchasesAllowed)(), Ds()
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);