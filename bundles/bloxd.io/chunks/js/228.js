export const id = 228;
export const ids = [228];
export const modules = {
  36029: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => ux,
      e: () => Fx,
      g: () => ax
    });
    var rx = Ox(1912),
      Kx = Ox(701),
      hx = Ox(1388),
      cx = Ox(1360),
      Jx = Ox(5278),
      tx = Ox(1641),
      Sx = Ox(5286),
      Dx = Ox(36020),
      ox = Ox(1271),
      ix = Ox.n(ox),
      Xx = Ox(64),
      Ix = Ox(3349),
      jx = Ox(1484);

    function Nx(xx, Hx, Ox) {
      return "times" === Hx.unit ? xx("store:benefitTimes", {
        count: Ox
      }) : Ox.toLocaleString()
    }

    function Ax() {
      const {
        t: xx
      } = (0, cx.D)(), Hx = function() {
        const [xx, Hx] = (0, Xx.useState)(Ix.j);
        return (0, Xx.useEffect)((() => (0, Ix.l)(Hx)), []), xx
      }(), Ox = (0, Xx.useRef)(null);
      return (0, Xx.useEffect)((() => {
        Hx && function(xx) {
          var Hx;
          let Ox = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.parentElement) && void 0 !== Hx ? Hx : null;
          for (; Ox && !(["auto", "scroll"].includes(getComputedStyle(Ox).overflowY) && Ox.scrollHeight > Ox.clientHeight + 1);) Ox = Ox.parentElement;
          if (!xx || !Ox) return;
          const rx = xx.getBoundingClientRect(),
            Kx = Ox.getBoundingClientRect(),
            hx = Ox.scrollTop + rx.top - Kx.top - (Ox.clientHeight - rx.height) / 2;
          Ox.scrollTo({
            top: hx,
            behavior: "smooth"
          })
        }(Ox.current)
      }), [Hx]), (0, jx.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankGameBenefits",
        children: [(0, jx.jsx)("b", {
          className: "HyperRankGameBenefitsTitle",
          children: xx("store:benefitsTitle")
        }), (0, jx.jsx)("ul", {
          children: Ix.c.map((rx => {
            const Kx = rx.id === (null === Hx || void 0 === Hx ? void 0 : Hx.id);
            return (0, jx.jsxs)("li", {
              ref: Kx ? Ox : void 0,
              className: ix()("HyperRankGameBenefit", {
                HyperRankGameBenefitFocused: Kx
              }),
              children: [(0, jx.jsx)("span", {
                className: "HyperRankPerkIcon",
                children: (0, jx.jsx)(tx.e, {
                  name: rx.icon
                })
              }), (0, jx.jsxs)("span", {
                className: "HyperRankGameBenefitText",
                children: [(0, jx.jsx)("b", {
                  children: xx(rx.nameKey)
                }), rx.whereKey && (0, jx.jsx)("small", {
                  children: xx(rx.whereKey)
                })]
              }), (0, jx.jsx)("span", {
                className: "HyperRankGameBenefitFree",
                children: Nx(xx, rx, rx.free)
              }), (0, jx.jsx)(tx.e, {
                className: "HyperRankGameBenefitArrow",
                name: "arrow-right"
              }), (0, jx.jsx)("span", {
                className: "HyperRankGameBenefitHyper",
                children: Nx(xx, rx, rx.hyper)
              })]
            }, Kx ? `${rx.id}-${Hx.seq}` : rx.id)
          }))
        })]
      })
    }
    var fx = Ox(3269);
    const Tx = 4;

    function ax(xx) {
      var Hx;
      return null !== (Hx = (0, rx.h)(xx)) && void 0 !== Hx ? Hx : rx.m[rx.m.length - 1]
    }

    function Px(xx, Hx) {
      return xx.tiers.flatMap((xx => {
        var Ox;
        return null !== (Ox = xx[Hx]) && void 0 !== Ox ? Ox : []
      }))
    }

    function zx(xx) {
      const Hx = Px(xx, "hyper");
      return Hx.filter((xx => "cosmetic" === xx.kind && !(0, Jx.C)(xx, Hx)))
    }

    function Wx(xx, Hx) {
      const Ox = Px(xx, Hx).find((xx => "xpBoost" === xx.kind));
      return "xpBoost" === (null === Ox || void 0 === Ox ? void 0 : Ox.kind) ? Ox : null
    }

    function Yx(xx) {
      return [{
        id: "colourfulNames",
        icon: "palette",
        title: (0, jx.jsx)(Dx.f, {
          text: xx("store:colourfulNames")
        }),
        detail: xx("store:perkColourfulNamesDetail")
      }, {
        id: "capes",
        icon: "shirt",
        title: xx("store:perkCapes"),
        detail: xx("store:perkCapesDetail")
      }, {
        id: "nametag",
        icon: "user",
        title: xx("store:perkNametag", {
          rank: xx((0, fx.l)(Kx.d.id).nameKey)
        }),
        detail: xx("store:perkNametagDetail")
      }, {
        id: "noAdverts",
        icon: "eye-slash",
        title: xx("store:perkNoAdverts"),
        detail: xx("store:perkNoAdvertsDetail")
      }]
    }

    function Fx() {
      const {
        t: xx
      } = (0, cx.D)(), Hx = [{
        id: "gameLimits",
        icon: "house",
        title: xx("store:perkGameLimits")
      }, {
        id: "battlePass",
        icon: "crown",
        title: xx("store:perkBattlePassTrack")
      }, ...Yx(xx), {
        id: "friends",
        icon: "user-group",
        title: xx("store:perkFriends", {
          count: (0, hx.e)([Kx.d.rank])
        })
      }];
      return (0, jx.jsx)("ul", {
        className: "HyperRankTilePerks",
        children: Hx.map((xx => (0, jx.jsxs)("li", {
          children: [(0, jx.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, jx.jsx)(tx.e, {
              name: xx.icon
            })
          }), xx.title]
        }, xx.id)))
      })
    }

    function ux() {
      const {
        t: xx
      } = (0, cx.D)();
      return (0, jx.jsxs)("div", {
        className: "HyperRankPerkTiles",
        children: [(0, jx.jsx)(Ax, {}), (0, jx.jsx)(dx, {}), Yx(xx).map((xx => (0, jx.jsxs)("div", {
          className: "HyperRankPerkTile",
          children: [(0, jx.jsx)("span", {
            className: "HyperRankPerkIcon",
            children: (0, jx.jsx)(tx.e, {
              name: xx.icon
            })
          }), (0, jx.jsxs)("div", {
            className: "HyperRankPerkText",
            children: [(0, jx.jsx)("b", {
              children: xx.title
            }), (0, jx.jsx)("small", {
              children: xx.detail
            })]
          })]
        }, xx.id)))]
      })
    }

    function dx() {
      const {
        t: xx,
        selectedLanguage: Hx
      } = (0, cx.D)(), Ox = ax(Date.now()), rx = zx(Ox), Kx = function(xx) {
        return zx(xx).filter((xx => null !== (0, Jx.v)(xx) || null !== (0, Jx.y)(xx))).reverse()
      }(Ox).slice(0, Tx), hx = Wx(Ox, "hyper"), Dx = Wx(Ox, "free"), ox = (0, cx.f)(Hx.code, "store:battlePassTiersEnds", Ox.endsAtMs, {
        month: "long",
        day: "numeric"
      });
      return (0, jx.jsxs)("div", {
        className: "HyperRankPerkTile HyperRankBattlePassPerk",
        children: [(0, jx.jsx)("span", {
          className: "HyperRankPerkIcon",
          children: (0, jx.jsx)(tx.e, {
            name: "crown"
          })
        }), (0, jx.jsxs)("div", {
          className: "HyperRankPerkText",
          children: [(0, jx.jsx)("b", {
            children: xx("store:battlePassSeason", {
              season: Ox.seasonNumber
            })
          }), (0, jx.jsx)("small", {
            children: xx("store:battlePassTiersEnds", {
              tiers: Ox.tierCount,
              date: ox
            })
          })]
        }), (0, jx.jsxs)("div", {
          className: "HyperRankBattlePassRewards",
          children: [(0, jx.jsx)("span", {
            className: "HyperRankBattlePassCount",
            children: 1 === rx.length ? xx("store:battlePassOneCosmetic") : xx("store:battlePassCosmetics", {
              count: rx.length
            })
          }), (0, jx.jsxs)("div", {
            className: "HyperRankBattlePassFeatured",
            children: [Kx.map((Hx => (0, jx.jsx)("span", {
              className: "HyperRankBattlePassReward",
              title: (0, Jx.l)(Hx, xx),
              children: (0, jx.jsx)(Sx.c, {
                reward: Hx
              })
            }, Hx.id))), rx.length > Kx.length && (0, jx.jsx)("span", {
              className: "HyperRankBattlePassReward HyperRankBattlePassMore",
              children: xx("store:battlePassMore", {
                count: rx.length - Kx.length
              })
            })]
          })]
        }), (0, jx.jsxs)("ul", {
          className: "HyperRankBattlePassFacts",
          children: [hx && Dx && (0, jx.jsxs)("li", {
            children: [(0, jx.jsx)(tx.e, {
              name: "angles-up"
            }), xx("store:battlePassXp", {
              multiplier: hx.multiplier,
              minutes: hx.minutes,
              freeMinutes: Dx.minutes
            })]
          }), (0, jx.jsxs)("li", {
            children: [(0, jx.jsx)(tx.e, {
              name: "lock-open"
            }), xx("store:battlePassUnlockAtOnce")]
          })]
        })]
      })
    }
  },
  36035: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => lx
    });
    var rx = Ox(64),
      Kx = Ox(701),
      hx = Ox(3260),
      cx = Ox(4399),
      Jx = Ox(99),
      tx = Ox(1360),
      Sx = Ox(4464),
      Dx = Ox(4471),
      ox = Ox(1778),
      ix = Ox(3938),
      Xx = Ox(142),
      Ix = Ox(1662),
      jx = Ox(1636),
      Nx = Ox(1484);

    function Ax() {
      const {
        t: xx
      } = (0, tx.D)();
      return (0, Nx.jsx)("div", {
        className: "SmallTextBold",
        children: xx("payments:legalDocumentLoadFailed")
      })
    }
    const fx = (0, rx.lazy)((() => (0, ix.b)(Promise.all([Ox.e(141), Ox.e(717)]).then((() => Ox(7838))), (xx => xx.default), Ax))),
      Tx = (0, rx.lazy)((() => (0, ix.b)(Ox.e(143).then((() => Ox(7857))), (xx => xx.default), Ax))),
      ax = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

    function Px(xx, Hx) {
      xx.preventDefault(), Ix.NotificationProvider.showCustomPopup({
        body: (0, Nx.jsx)("div", {
          className: "AppLegalDocument",
          children: (0, Nx.jsx)(rx.Suspense, {
            fallback: (0, Nx.jsx)(jx.c, {}),
            children: (0, Nx.jsx)(Hx, {})
          })
        }),
        middleScreenPopupClassName: "AppLegalDocumentPopup",
        unlockPointerKey: "appLegalDocument"
      })
    }

    function zx(xx) {
      let {
        price: Hx,
        perks: Ox
      } = xx;
      const {
        t: rx
      } = (0, tx.D)();
      return (0, Nx.jsxs)("div", {
        className: "StoreSubscriptionTerms",
        children: [Ox, (0, Nx.jsx)("div", {
          className: "SmallTextLight",
          children: rx("payments:subscriptionRenewsMonthly", {
            price: Hx
          })
        }), (0, Nx.jsxs)("div", {
          className: "StoreSubscriptionTermsLinks SmallTextLight",
          children: ["mobileIos" === Xx.siteUsed && (0, Nx.jsx)("a", {
            href: ax,
            target: "_blank",
            rel: "noreferrer",
            children: rx("payments:appleTermsOfUse")
          }), "mobileIos" !== Xx.siteUsed && (0, Nx.jsx)("a", {
            href: "/terms-of-service",
            onClick: xx => {
              Px(xx, Tx)
            },
            children: rx("homePage:termsOfService")
          }), (0, Nx.jsx)("a", {
            href: "/privacy-policy",
            onClick: xx => {
              Px(xx, fx)
            },
            children: rx("homePage:privacyPolicy")
          })]
        })]
      })
    }
    var Wx = Ox(36029),
      Yx = Ox(3379);

    function Fx(xx) {
      return null === xx.displayPrice ? xx.price : null
    }
    var ux = Ox(4559),
      dx = Ox(3269),
      Gx = Ox(4561),
      bx = Ox(4422),
      Mx = Ox(4401),
      Qx = Ox(1294),
      mx = Ox(5068),
      sx = Ox(1289);

    function nx(xx) {
      const {
        userContext: Hx
      } = (0, sx.b)(), {
        purchaseUnderWay: Ox,
        notice: Kx,
        subscribe: Jx
      } = (0, bx.c)(), [tx, Sx] = (0, rx.useState)(null), [Dx, ox] = (0, rx.useState)(0), ix = (0, mx.d)(), Xx = Hx !== Qx.NULL_USER_CONTEXT, Ix = Xx && (Hx.mayBuy() || (0, hx.guestsMayBuy)()), jx = null !== tx && tx.loadedFor === Hx ? tx.offer : null, Nx = null === Kx || void 0 === Kx ? void 0 : Kx.pendingIntentId, Ax = (0, rx.useRef)(Nx);

      function fx() {
        ox((xx => xx + 1))
      }
      return (0, rx.useEffect)((() => {
        void 0 !== Ax.current && void 0 === Nx && fx(), Ax.current = Nx
      }), [Nx]), (0, rx.useEffect)((() => {
        if (!Xx) return;
        let Ox = !1;
        return async function(xx, Hx) {
          const {
            offering: Ox
          } = await (0, Mx.getBillingClient)().getOfferings(xx), rx = null === Ox || void 0 === Ox ? void 0 : Ox.packages.find(cx.isPricedPackage);
          return void 0 === rx ? {
            kind: "unavailable"
          } : Hx ? {
            kind: "loaded",
            pkg: rx,
            preview: await (0, Gx.h)(rx.productId)
          } : {
            kind: "loaded",
            pkg: rx,
            preview: {
              kind: "none"
            }
          }
        }(xx, Ix).catch((Hx => (console.error(`Billing: loading the ${xx} subscription or its preview failed:`, Hx), {
          kind: "loadFailed"
        }))).then((xx => {
          Ox || Sx((Ox => "loadFailed" === xx.kind && (null === Ox || void 0 === Ox ? void 0 : Ox.loadedFor) === Hx ? Ox : {
            loadedFor: Hx,
            offer: xx
          }))
        })), () => {
          Ox = !0
        }
      }), [xx, Hx, Xx, Ix, Dx]), {
        offer: jx,
        purchaseUnderWay: Ox,
        notice: Kx,
        pendingIntentId: Nx,
        mountedRef: ix,
        checkOut: async function(xx) {
          const Ox = await Jx(xx);
          ix.current && ("unknownPackage" === Ox.kind && Sx({
            loadedFor: Hx,
            offer: {
              kind: "unavailable"
            }
          }), fx())
        }
      }
    }

    function lx(xx) {
      let {
        onOfferedChange: Hx,
        labelKey: Ox
      } = xx;
      return (0, hx.usePurchasesAllowed)() && (0, hx.subscriptionsSold)() ? (0, Nx.jsx)(ex, {
        onOfferedChange: Hx,
        labelKey: Ox
      }) : null
    }

    function ex(xx) {
      let {
        onOfferedChange: Hx,
        labelKey: Ox = "payments:subscribeContinue"
      } = xx;
      const {
        t: hx
      } = (0, tx.D)(), {
        offer: ix,
        purchaseUnderWay: Xx,
        notice: Ix,
        pendingIntentId: jx,
        mountedRef: Ax,
        checkOut: fx
      } = nx((0, dx.l)(Kx.d.id).placementId), [Tx, ax] = (0, rx.useState)(!1), {
        bundles: Px
      } = (0, cx.useBillingOfferings)("gemShop"), Gx = null === ix || "loaded" === ix.kind && "refused" !== ix.preview.kind;
      if ((0, rx.useEffect)((() => {
          null === Hx || void 0 === Hx || Hx(Gx)
        }), [Gx]), null === ix || "unavailable" === ix.kind) return null;
      if ("loadFailed" === ix.kind) return (0, Nx.jsx)(Dx.h, {
        notice: {
          kind: "error",
          key: "payments:subscriptionLoadFailed"
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const {
        pkg: bx,
        preview: Mx
      } = ix;
      if ("refused" === Mx.kind) return (0, Nx.jsx)(Dx.h, {
        notice: {
          kind: "error",
          key: "payments:subscribeRefusedGemRank",
          values: {
            date: new Date(Mx.until).toLocaleDateString()
          }
        },
        className: "StoreSubscribe SmallTextBold"
      });
      const Qx = (0, Sx.d)(bx),
        mx = function(xx, Hx) {
          const Ox = null === Hx || void 0 === Hx ? void 0 : Hx.find((xx => xx.sku === Yx.i[0].sku));
          if (!Ox) return 0;
          const rx = Fx(xx),
            hx = Fx(Ox.package);
          if (!rx || !hx || rx.currency !== hx.currency) return 0;
          const cx = Kx.d.premiumCurrencyPrice * hx.amount / Ox.amount;
          return Math.max(0, Math.floor(100 * (1 - rx.amount / cx) + 1e-9))
        }(bx, Px);
      return (0, Nx.jsxs)("div", {
        className: "StoreSubscribe",
        onClick: xx => {
          xx.stopPropagation()
        },
        children: [(0, Nx.jsx)(Dx.h, {
          notice: Ix,
          className: "SmallTextBold"
        }), (0, Nx.jsx)(Dx.d, {
          className: "SmallTextBold"
        }), (0, Nx.jsxs)("div", {
          className: "StoreCta StoreSubscribeCta",
          children: [(0, Nx.jsx)(ox.s, {
            className: "StoreSubscribeButton",
            onClick: () => {
              !async function(xx, Hx) {
                if ("refund" === Hx.kind) {
                  ax(!0);
                  const xx = await (0, ux.b)(Hx, null);
                  if (!Ax.current) return;
                  if (ax(!1), !xx) return
                }
                await fx(xx)
              }(bx, Mx)
            },
            disabled: void 0 !== jx,
            loading: Xx || Tx,
            analyticsClick: {
              id: "store.buy",
              value: "subscription"
            },
            children: (0, Nx.jsx)("span", {
              className: "StoreCtaLabel",
              children: hx(Ox, {
                price: Qx
              })
            })
          }), mx > 0 && (0, Nx.jsx)("span", {
            className: "StoreSubscribeSave",
            children: hx("payments:subscribeSave", {
              percent: mx
            })
          })]
        }), (0, Jx.isMobileApp)() && (0, Nx.jsx)(zx, {
          price: Qx,
          perks: (0, Nx.jsx)(Wx.e, {})
        })]
      })
    }
  },
  36020: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => nx,
      f: () => Mx,
      i: () => mx,
      j: () => bx,
      l: () => Gx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(716),
      Jx = Ox(1892),
      tx = Ox(3339),
      Sx = Ox(1360),
      Dx = Ox(3492),
      ox = Ox(1778),
      ix = Ox(4374),
      Xx = Ox(3579),
      Ix = Ox(3273),
      jx = Ox(1641),
      Nx = Ox(3371),
      Ax = Ox(3926),
      fx = Ox(5118),
      Tx = Ox(4255),
      ax = Ox(3279),
      Px = Ox(4577),
      zx = Ox(4585),
      Wx = Ox(4553),
      Yx = Ox(4541),
      Fx = Ox(3269),
      ux = Ox(1484);
    const dx = [cx.r.yellow, cx.r.green, cx.r.aqua, cx.r.blue, cx.r.purple, cx.r.red];

    function Gx(xx) {
      return "needsRecipient" === xx || "lookingUp" === xx || "gift" === xx || "recipientOwns" === xx || "recipientSharesOwned" === xx || "recipientSubscribed" === xx
    }

    function bx(xx) {
      const {
        onKeyDown: Hx,
        ...Ox
      } = (0, ox.U)();
      return {
        ...Ox,
        "aria-label": xx,
        onKeyDown: xx => {
          xx.target === xx.currentTarget && (null === Hx || void 0 === Hx || Hx(xx))
        }
      }
    }

    function Mx(xx) {
      let {
        text: Hx
      } = xx;
      return (0, ux.jsx)("span", {
        className: "StoreRainbowText",
        children: Array.from(Hx).map(((xx, Hx) => (0, ux.jsx)("span", {
          style: {
            color: dx[Hx % dx.length]
          },
          children: xx
        }, Hx)))
      })
    }
    const Qx = {
      recipientOwns: "store:alreadyOwns",
      sharesOwned: "store:sharesOwned",
      recipientSharesOwned: "store:recipientSharesOwned",
      subscribed: "store:subscribed",
      recipientSubscribed: "store:recipientSubscribed"
    };

    function mx(xx) {
      let {
        state: Hx,
        item: Ox,
        price: rx,
        busy: Kx,
        highlight: cx = !1,
        secondary: Jx = !1,
        onAct: tx,
        onNeedRecipient: ix,
        onLogin: Ix
      } = xx;
      const {
        t: Ax
      } = (0, Sx.D)(), fx = "superRank" === Ox ? (0, Fx.r)(Date.now()).product.days : null, Tx = "superRank" === Ox && "hyper" === (0, Fx.o)(Date.now()).look ? ox.s : ox.l, ax = Jx ? ox.h : Tx, Px = xx => null === fx ? Ax(xx ? "general:gift" : "general:buy") : Ax(xx ? "store:giftDays" : "store:buyDays", {
        days: fx
      }), zx = (xx, Hx) => {
        const Ox = (0, ux.jsxs)(ux.Fragment, {
          children: [null === xx && (0, ux.jsx)("span", {
            className: "StoreCtaLabel StoreCtaLabelPending"
          }), null !== xx && (0, ux.jsx)("span", {
            className: "StoreCtaLabel",
            title: xx,
            children: xx
          })]
        });
        return null !== fx ? (0, ux.jsxs)(ux.Fragment, {
          children: [Hx && (0, ux.jsx)("span", {
            className: "StoreCtaIcon",
            children: Hx
          }), Ox, (0, ux.jsxs)("span", {
            className: "StoreCtaPrice",
            children: ["\xb7", (0, ux.jsx)(Xx.b, {
              amount: rx
            })]
          })]
        }) : (0, ux.jsxs)(ux.Fragment, {
          children: [(0, ux.jsxs)("span", {
            className: "StoreCtaLead",
            children: [Ox, "\xb7"]
          }), (0, ux.jsxs)("span", {
            className: "StoreCtaPrice",
            children: [Hx, (0, ux.jsx)(Xx.b, {
              amount: rx
            })]
          })]
        })
      };
      let Wx;
      switch (Hx) {
        case "pending":
          Wx = (0, ux.jsx)(Tx, {
            className: "StoreCtaButton",
            disabled: !0,
            children: zx(null)
          });
          break;
        case "login":
          Wx = (0, ux.jsx)(ax, {
            className: "StoreCtaButton",
            onClick: Ix,
            children: zx(Px(!1))
          });
          break;
        case "owned":
          Wx = (0, ux.jsx)(ox.h, {
            className: "StoreCtaButton",
            onClick: () => {
              (0, Dx.e)("store")
            },
            children: (0, ux.jsxs)("span", {
              className: "StoreCtaLabel",
              children: [(0, ux.jsx)(jx.e, {
                name: "shirt"
              }), " ", Ax("store:equip")]
            })
          });
          break;
        case "recipientOwns":
        case "sharesOwned":
        case "recipientSharesOwned":
        case "subscribed":
        case "recipientSubscribed":
          Wx = (0, ux.jsx)(Tx, {
            className: "StoreCtaButton",
            disabled: !0,
            children: (0, ux.jsx)("span", {
              className: "StoreCtaLabel",
              children: Ax(Qx[Hx])
            })
          });
          break;
        case "needsRecipient":
        case "lookingUp":
        case "gift":
          Wx = (0, ux.jsx)(Tx, {
            className: "StoreCtaButton",
            disabled: "needsRecipient" === Hx || null === rx,
            loading: "lookingUp" === Hx || Kx,
            onClick: tx,
            analyticsClick: {
              id: "store.gift",
              value: Ox
            },
            children: zx(Px(!0), Nx.c)
          });
          break;
        case "buy":
        case "recharge":
          Wx = (0, ux.jsx)(ax, {
            className: "StoreCtaButton",
            loading: Kx,
            disabled: null === rx,
            onClick: tx,
            analyticsClick: {
              id: "store.buy",
              value: Ox
            },
            children: zx(Px(!1))
          })
      }
      return (0, ux.jsx)("div", {
        className: hx()("StoreCta", {
          StoreCtaHighlight: cx,
          StoreCtaLabelFirst: null !== fx
        }),
        onClick: xx => {
          xx.stopPropagation(), "needsRecipient" === Hx && ix()
        },
        children: Wx
      })
    }
    const sx = {
      common: "StorePackTileCommon",
      rare: "StorePackTileRare",
      epic: "StorePackTileEpic",
      legendary: "StorePackTileLegendary",
      mythic: "StorePackTileMythic"
    };

    function nx(xx) {
      var Hx;
      let {
        pack: Ox,
        state: Kx,
        busy: cx,
        onOpen: Dx,
        onAct: ox,
        onNeedRecipient: Xx,
        onLogin: Nx
      } = xx;
      const {
        t: Fx
      } = (0, Sx.D)(), dx = Jx.d[Ox], Mx = ix.i[Ox], Qx = (0, Ix.l)(Ox), nx = (0, rx.useRef)(null);
      (0, Px.j)(Ox, nx);
      const lx = Gx(Kx),
        ex = null !== (Hx = dx.displayName) && void 0 !== Hx ? Hx : Ox,
        px = (0, fx.d)((() => {
          (0, Ax.e)();
          const xx = (0, Px.e)(Ox);
          void 0 !== xx && (0, ax.h)((0, Px.b)(xx))
        })),
        [Ex] = (0, rx.useState)(Tx.j);
      return (0, ux.jsxs)("div", {
        className: hx()("StoreTile StorePackTile", sx[dx.tier], {
          StorePackTileOwned: "owned" === Kx,
          StorePackTileRecipientOwns: "recipientOwns" === Kx,
          StoreTileGift: lx
        }),
        ...bx(ex),
        ref: nx,
        "data-store-item": Ox,
        onClick: Dx,
        onPointerMove: xx => {
          "mouse" !== xx.pointerType || 0 === xx.movementX && 0 === xx.movementY || Ex || px.start()
        },
        onPointerLeave: px.cancel,
        children: [Mx && (0, ux.jsx)(Mx, {
          simple: !0
        }), (0, ux.jsx)("div", {
          className: "StorePackCharacters",
          children: Qx.map((xx => (0, ux.jsx)("div", {
            className: "StorePackCharacter",
            style: {
              backgroundImage: `url(${(0,Ix.g)(xx)})`
            }
          }, xx)))
        }), (0, ux.jsx)("div", {
          className: "StoreTileScrim"
        }), lx && (0, ux.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, ux.jsx)(Yx.b, {
          pack: Ox,
          className: hx()({
            PackAnimatedBadgeBesideRibbon: lx
          })
        }), (0, ux.jsxs)("div", {
          className: "StoreTileContent",
          children: [(0, ux.jsx)("div", {
            className: "StoreTileTitle",
            children: ex
          }), (0, ux.jsxs)("div", {
            className: "StoreTileMeta",
            children: [(0, ux.jsx)(zx.d, {
              tier: dx.tier
            }), " \xb7 ", (0, Wx.c)(Fx, Ox), "owned" === Kx && (0, ux.jsxs)("span", {
              className: "StoreTileOwned",
              children: [" \xb7 ", (0, ux.jsx)(jx.e, {
                name: "check"
              }), " ", Fx("general:owned")]
            })]
          }), (0, ux.jsx)(mx, {
            state: Kx,
            item: Ox,
            price: (0, tx.f)(Ox),
            busy: cx,
            onAct: ox,
            onNeedRecipient: Xx,
            onLogin: Nx
          })]
        })]
      })
    }
  },
  35992: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      d: () => cx
    });
    var rx = Ox(3260),
      Kx = Ox(3330);

    function hx() {
      return (0, rx.purchasesAllowed)() && (0, Kx.c)(Date.now())
    }

    function cx() {
      return (0, rx.usePurchasesAllowed)(), hx()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);