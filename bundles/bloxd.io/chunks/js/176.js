export const id = 176;
export const ids = [176];
export const modules = {
  55676: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      onCreatorPurchaseGameMessage: () => tR
    });
    var rk = jk(2604),
      Yk = jk(3414),
      Qk = jk(1828),
      wk = jk(1995),
      Tk = jk(4886),
      ck = jk(3224),
      yk = jk(5582),
      Uk = (jk(4699), jk(1528)),
      Ak = jk(4655),
      Ck = jk(4277),
      Ek = jk(76),
      Gk = jk(1383),
      Lk = jk.n(Gk),
      Dk = jk(1970);
    class bk {
      constructor(kk, Rk) {
        this.delayMs = kk, this.now = Rk, this.readyAt = null, this.pressStartedAt = null
      }
      open() {
        this.readyAt = this.now() + this.delayMs
      }
      isReady() {
        return null !== this.readyAt && this.now() >= this.readyAt
      }
      pressStarted() {
        this.pressStartedAt = this.now()
      }
      takeClick() {
        const kk = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === kk || kk >= this.readyAt)
      }
    }

    function Bk(kk) {
      const [Rk, jk] = (0, Ek.useState)(!1);
      return (0, Ek.useEffect)((() => {
        kk.open();
        const Rk = setTimeout((() => {
          jk(!0)
        }), kk.delayMs);
        return () => {
          clearTimeout(Rk)
        }
      }), [kk]), {
        ready: Rk,
        wrapperProps: {
          "data-pad-arming": Rk ? void 0 : "",
          onPointerDownCapture: () => {
            kk.pressStarted()
          },
          onKeyDownCapture: Rk => {
            if ("Enter" === Rk.key || " " === Rk.key) return Rk.repeat || !kk.isReady() ? (Rk.preventDefault(), void Rk.stopPropagation()) : void kk.pressStarted()
          }
        }
      }
    }
    var Ik = jk(1413);
    const dk = 3e3;

    function lk(kk) {
      let {
        disabled: Rk = !1,
        loading: jk = !1,
        onBuy: rk,
        analyticsClick: Yk,
        children: Qk
      } = kk;
      const [Tk] = (0, Ek.useState)((() => new bk(dk, (() => performance.now())))), {
        ready: ck,
        wrapperProps: yk
      } = Bk(Tk);
      return (0, Ik.jsxs)("div", {
        className: Lk()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !ck
        }),
        ...yk,
        children: [(0, Ik.jsx)(Dk.j, {
          disabled: Rk,
          loading: jk,
          padDefaultFocus: !0,
          onClick: () => {
            Tk.takeClick() && null === document.pointerLockElement && (Yk && (0, wk.reportAnalyticsClick)(Yk), rk())
          },
          children: Qk
        }), (0, Ik.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${dk}ms`
          }
        })]
      })
    }
    var Sk = jk(4725),
      qk = jk(4856),
      nk = jk(5021),
      Kk = jk(5043),
      ak = jk(2978),
      pk = jk(9657),
      zk = jk(1642),
      Fk = jk(1867),
      Hk = jk(2757),
      Zk = jk(1982);

    function tk(kk) {
      let {
        title: Rk,
        aside: jk
      } = kk;
      return (0, Ik.jsxs)(zk.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, Ik.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: Rk
        }), jk]
      })
    }

    function Xk(kk) {
      let {
        kind: Rk
      } = kk;
      const {
        t: jk
      } = (0, Uk.D)();
      return (0, Ik.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, Ik.jsx)("div", {
          children: jk("creatorPurchase:testFree")
        }), "membership" === Rk && (0, Ik.jsx)("div", {
          children: jk("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function xk(kk) {
      let {
        icon: Rk,
        className: jk
      } = kk;
      return (0, Ik.jsxs)("div", {
        className: jk,
        children: [(0, pk.h)(Rk) && (0, Ik.jsx)(Fk.e, {
          name: Rk
        }), !(0, pk.h)(Rk) && (0, Ik.jsx)(Hk.c, {
          itemName: Rk,
          amount: 0
        })]
      })
    }

    function Jk(kk) {
      let {
        prompt: Rk,
        price: jk
      } = kk;
      return (0, Ik.jsxs)("div", {
        className: Lk()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(jk)
        }),
        children: [(0, Ik.jsx)(xk, {
          icon: Rk.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, Ik.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, Ik.jsx)("b", {
            children: Rk.name
          }), "" !== Rk.description && (0, Ik.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: Rk.description
          })]
        }), jk]
      })
    }

    function Nk(kk) {
      let {
        hint: Rk,
        label: jk
      } = kk;
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Rk
        }), (0, Ik.jsx)(Dk.j, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: jk
        })]
      })
    }

    function vk(kk) {
      let {
        messageKey: Rk,
        onRetry: jk
      } = kk;
      return (0, Ik.jsx)(Kk.i, {
        messageKey: Rk,
        retry: jk,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function fk() {
      return (0, Ik.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, Ik.jsx)(Zk.c, {})
      })
    }

    function ik(kk) {
      let {
        ending: {
          messageKey: Rk,
          tone: jk
        },
        item: rk
      } = kk;
      const {
        t: Yk
      } = (0, Uk.D)();
      return (0, Ik.jsx)("div", {
        className: Lk()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === jk
        }),
        children: Yk(Rk, {
          item: rk
        })
      })
    }

    function Vk(kk) {
      var Rk;
      let {
        shortBy: jk,
        source: rk,
        onPaid: Yk,
        onLogIn: Qk,
        onOpenStore: wk
      } = kk;
      const {
        t: Tk
      } = (0, Uk.D)(), {
        bundles: ck,
        loadFailed: yk,
        retry: Ak,
        purchaseUnderWay: Gk,
        notice: Dk,
        buyBundle: bk
      } = (0, Sk.d)(Qk), [Bk, dk] = (0, Ek.useState)(null), pk = (0, Ik.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Tk("creatorPurchase:shortBy", {
          amount: jk.toLocaleString()
        })
      });
      if (yk) return (0, Ik.jsxs)(Ik.Fragment, {
        children: [pk, (0, Ik.jsx)(vk, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: Ak
        })]
      });
      if (!ck) return (0, Ik.jsxs)(Ik.Fragment, {
        children: [pk, (0, Ik.jsx)(fk, {})]
      });
      const {
        suggested: zk,
        covers: Fk
      } = (0, qk.b)(ck, jk), Hk = null !== (Rk = zk.find((kk => kk.sku === Bk))) && void 0 !== Rk ? Rk : zk[0], Zk = Hk.amount - jk, tk = Fk ? Hk === zk[0] ? "covers" : "upsell" : "short";
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [pk, (0, Ik.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: zk.map((kk => {
            const Rk = kk === Hk;
            return (0, Ik.jsxs)("button", {
              type: "button",
              className: Lk()("CreatorPurchaseBundle", {
                Selected: Rk
              }),
              "aria-pressed": Rk,
              disabled: Gk,
              onClick: () => {
                dk(kk.sku)
              },
              children: [(0, Ik.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, Ik.jsx)(Ck.g, {
                  amount: kk.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), Fk && kk !== zk[0] && (0, Ik.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: Tk("creatorPurchase:recommended")
                })]
              }), (0, Ik.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, nk.f)(kk.package)
              })]
            }, kk.sku)
          }))
        }), Fk && Zk > 0 && (0, Ik.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Tk("creatorPurchase:leftOver", {
            amount: Zk.toLocaleString()
          })
        }), !Fk && (0, Ik.jsx)(ak.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: wk,
          children: Tk("creatorPurchase:getMoreGems")
        }), (0, Ik.jsx)(Kk.e, {
          notice: Dk,
          className: "CreatorPurchaseNotice"
        }), (0, Ik.jsx)(lk, {
          loading: Gk,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${Hk.sku}:${tk}`
          },
          onBuy: () => {
            !async function(kk) {
              const Rk = await bk(kk, rk);
              Fk && "completed" === Rk.kind && Yk()
            }(Hk)
          },
          children: Tk("general:buy")
        })]
      })
    }
    var sk = jk(3014);
    const uk = 2e3,
      Pk = 10;

    function mk(kk) {
      let {
        prompt: Rk,
        buy: jk,
        store: rk,
        data: Yk,
        spendable: Qk,
        shortOutcome: wk,
        endings: Tk,
        gaveUp: ck,
        onShort: yk
      } = kk;
      const Uk = (0, sk.e)(),
        [Ak, Ck] = (0, Ek.useState)({
          kind: "choose"
        }),
        Gk = (0, Ek.useCallback)((() => {
          (async () => {
            let kk;
            Ck({
              kind: "buying"
            });
            try {
              kk = await jk(Rk.price)
            } catch (Yk) {
              console.error("Creator purchase: sending failed", Rk.sku, Yk), kk = "failed"
            }
            if ("purchased" !== kk) {
              if (Uk.current) kk === wk ? (await yk(), Uk.current && Ck({
                kind: "choose"
              })) : Ck({
                kind: "ended",
                ending: Tk[kk]
              })
            } else Rk.isTest || rk.refresh()
          })()
        }), [jk, Tk, Uk, yk, Rk.isTest, Rk.price, Rk.sku, wk, rk]);
      ! function(kk) {
        let {
          waiting: Rk,
          store: jk,
          data: rk,
          arrived: Yk,
          onArrived: Qk,
          onGaveUp: wk
        } = kk;
        const Tk = (0, Ek.useRef)({
          arrived: Yk,
          onArrived: Qk,
          onGaveUp: wk
        });
        Tk.current = {
          arrived: Yk,
          onArrived: Qk,
          onGaveUp: wk
        }, (0, Ek.useEffect)((() => {
          Rk && Tk.current.arrived(rk) && Tk.current.onArrived()
        }), [Rk, rk]), (0, Ek.useEffect)((() => {
          if (!Rk) return;
          let kk, rk = !1,
            Yk = 0;
          const Qk = () => {
              kk = setTimeout((() => {
                wk()
              }), uk)
            },
            wk = async () => {
              Yk++, await jk.refresh(), rk || Tk.current.arrived(jk.getState().data) || (Yk >= Pk ? Tk.current.onGaveUp() : Qk())
            };
          return Qk(), () => {
            rk = !0, clearTimeout(kk)
          }
        }), [Rk, jk])
      }({
        waiting: "awaiting" === Ak.kind,
        store: rk,
        data: Yk,
        arrived: kk => null !== kk && Qk(kk) >= Rk.price,
        onArrived: Gk,
        onGaveUp: () => {
          Ck({
            kind: "ended",
            ending: ck
          })
        }
      });
      const Lk = (0, Ek.useCallback)((() => {
        Ck((kk => "choose" === kk.kind ? {
          kind: "awaiting"
        } : kk))
      }), []);
      return {
        step: Ak,
        purchase: Gk,
        onPaid: Lk
      }
    }

    function hk(kk) {
      let {
        skip: Rk = !1,
        watch: jk
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const rk = (0, sk.e)(),
        [Yk, Qk] = (0, Ek.useState)(!Rk),
        wk = (0, Ek.useCallback)((async () => {
          Qk(!0), await kk.refresh(), rk.current && Qk(!1)
        }), [rk, kk]);
      return (0, Ek.useEffect)((() => {
        Rk || wk()
      }), [wk, Rk]), (0, Ek.useEffect)((() => Rk || null === jk || void 0 === jk ? void 0 : jk()), [Rk, jk]), {
        reading: Yk,
        read: wk
      }
    }
    const gk = {
        priceChanged: {
          messageKey: "creatorPurchase:priceChanged",
          tone: "failed"
        },
        unavailable: {
          messageKey: "creatorPurchase:notForSale",
          tone: "failed"
        },
        failed: {
          messageKey: "creatorPurchase:failed",
          tone: "failed"
        }
      },
      ek = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Wk() {
      return Ak.premiumCurrencyWalletStore.refresh()
    }

    function Ok(kk) {
      var Rk, jk;
      let {
        prompt: rk,
        buy: Yk,
        onLogIn: Qk,
        onOpenStore: wk
      } = kk;
      const {
        t: Tk
      } = (0, Uk.D)(), ck = (0, Ak.usePremiumCurrencyWalletState)(), yk = null !== (Rk = null === (jk = ck.data) || void 0 === jk ? void 0 : jk.balance) && void 0 !== Rk ? Rk : null, Ek = hk(Ak.premiumCurrencyWalletStore, {
        skip: rk.isTest
      }), {
        step: Gk,
        purchase: Lk,
        onPaid: Dk
      } = mk({
        prompt: rk,
        buy: Yk,
        store: Ak.premiumCurrencyWalletStore,
        data: ck.data,
        spendable: kk => kk.balance,
        shortOutcome: "notEnough",
        endings: gk,
        gaveUp: ek,
        onShort: Wk
      }), bk = rk.isTest || null === yk ? 0 : rk.price - yk, Bk = null === yk && !rk.isTest, dk = "choose" === Gk.kind && Bk && ck.failed && !Ek.reading, Sk = rk.name, qk = "choose" === Gk.kind && bk <= 0 && !dk, nk = ("choose" === Gk.kind || "awaiting" === Gk.kind) && !qk;
      return (0, Ik.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Ik.jsx)(tk, {
          title: Tk("creatorPurchase:title", {
            item: Sk
          }),
          aside: !rk.isTest && (0, Ik.jsx)(Ck.g, {
            amount: yk,
            className: "CreatorPurchaseBalance"
          })
        }), (0, Ik.jsx)(Jk, {
          prompt: rk,
          price: nk && (0, Ik.jsx)(Ck.g, {
            amount: rk.price,
            className: "CreatorPurchasePrice"
          })
        }), rk.isTest && (0, Ik.jsx)(Xk, {
          kind: "product"
        }), dk && (0, Ik.jsx)(vk, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Ek.read()
          }
        }), "choose" === Gk.kind && bk > 0 && (0, Ik.jsx)(Vk, {
          shortBy: bk,
          source: `creatorProduct:${rk.sku}`,
          onPaid: Dk,
          onLogIn: Qk,
          onOpenStore: wk
        }), qk && (0, Ik.jsx)(lk, {
          disabled: Bk,
          loading: Bk,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: rk.sku
          },
          onBuy: Lk,
          children: (0, Ik.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [Tk("general:buy"), (0, Ik.jsx)("span", {
              children: "\xb7"
            }), (0, Ik.jsx)(Ck.g, {
              amount: rk.price
            })]
          })
        }, Bk ? "awaitingBalance" : "ready"), ("awaiting" === Gk.kind || "buying" === Gk.kind) && (0, Ik.jsx)(Nk, {
          hint: "awaiting" === Gk.kind ? Tk("creatorPurchase:awaitingGems") : Tk("creatorPurchase:buying", {
            item: Sk
          }),
          label: Tk("general:buy")
        }), "ended" === Gk.kind && (0, Ik.jsx)(ik, {
          ending: Gk.ending,
          item: Sk
        })]
      })
    }
    var Mk = jk(2720),
      kR = jk(9938),
      RR = jk(4660),
      jR = jk(5660),
      rR = jk(9992),
      YR = jk(3178),
      QR = jk(9945),
      wR = jk(9952),
      TR = jk(9954),
      cR = jk(5293);

    function yR(kk) {
      let {
        item: Rk,
        coresNeeded: jk,
        sku: rk,
        upgrading: Yk,
        onPaid: Qk,
        onLogIn: wk
      } = kk;
      const {
        t: Tk
      } = (0, Uk.D)(), {
        plans: ck,
        loadFailed: yk,
        retry: Ak,
        purchaseUnderWay: Ck,
        notice: Ek,
        subscribePlan: Gk,
        changePlan: Lk
      } = (0, wR.e)(wk);
      if (yk) return (0, Ik.jsx)(vk, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Ak
      });
      if (null === ck) return (0, Ik.jsx)(fk, {});
      const Dk = null === Yk ? (0, QR.m)(ck, jk) : (0, QR.m)((0, QR.e)(ck, Yk.from.levels), Yk.cores);
      if (null === Dk) return null;
      const bk = (0, nk.f)(Dk.pkg),
        Bk = 1 === jk ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other";
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [null === Yk && (0, Ik.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Tk(Dk.cores === jk ? Bk : "creatorPurchase:planNeedsBigger", {
            item: Rk,
            count: jk,
            cores: Dk.cores,
            price: bk
          })
        }), null !== Yk && (0, Ik.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Tk("creatorPurchase:planUpgrade", {
            cores: Dk.cores,
            price: bk
          })
        }), (0, Ik.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Tk(1 === jk ? "creatorPurchase:planCoresStay_one" : "creatorPurchase:planCoresStay_other", {
            item: Rk
          })
        }), (0, Ik.jsx)(Kk.e, {
          notice: Ek,
          className: "CreatorPurchaseNotice"
        }), (0, Ik.jsx)(lk, {
          loading: Ck,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${rk}:${Dk.cores}`
          },
          onBuy: () => {
            !async function() {
              const kk = `creatorMembership:${rk}`,
                Rk = await (null === Yk ? Gk(Dk, kk) : Lk(Yk.from, Dk, kk));
              "completed" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Qk()
            }()
          },
          children: (0, Ik.jsx)("span", {
            className: "CreatorPurchaseSubscribe",
            children: (0, Ik.jsx)(cR.c, {
              label: Tk(null === Yk ? "payments:subscribe" : "payments:upgrade", {
                price: bk
              }),
              price: bk
            })
          })
        })]
      })
    }

    function UR(kk) {
      let {
        cores: Rk,
        ...jk
      } = kk;
      const rk = (0, TR.b)(QR.i, !0),
        Yk = (0, wR.j)(rk);
      return rk.loading ? (0, Ik.jsx)(fk, {}) : rk.loadFailed && !rk.loaded ? (0, Ik.jsx)(vk, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: rk.reload
      }) : null === Yk ? null : (0, Ik.jsx)(yR, {
        ...jk,
        upgrading: {
          from: Yk,
          cores: Rk
        }
      })
    }
    const AR = {
      more: {
        one: "creatorPurchase:shortByCores_one",
        other: "creatorPurchase:shortByCores_other"
      },
      free: {
        one: "creatorPurchase:shortByFreeCores_one",
        other: "creatorPurchase:shortByFreeCores_other"
      },
      freeHint: {
        one: "creatorPurchase:freeCoresHint_one",
        other: "creatorPurchase:freeCoresHint_other"
      }
    };

    function CR(kk) {
      let {
        shortfall: Rk,
        price: jk,
        item: rk,
        sku: Yk,
        onOpenMemberCores: Qk,
        onPaid: wk,
        onLogIn: Tk
      } = kk;
      const {
        t: ck,
        selectedLanguage: yk
      } = (0, Uk.D)();
      if (function(kk) {
          return "ownTooFew" === (null === kk || void 0 === kk ? void 0 : kk.kind) && 0 === kk.owned && 0 === kk.delegated
        }(Rk)) return (0, Ik.jsx)(yR, {
        item: rk,
        coresNeeded: jk,
        sku: Yk,
        upgrading: null,
        onPaid: wk,
        onLogIn: Tk
      });
      const Ak = 1 === Rk.shortBy ? "one" : "other",
        Ck = AR["ownTooFew" === Rk.kind ? "more" : "free"][Ak];
      return (0, Ik.jsxs)(Ik.Fragment, {
        children: [(0, Ik.jsx)("div", {
          className: "CreatorPurchaseShort SmallTextBold",
          children: ck(Ck, {
            count: Rk.shortBy
          })
        }), "ownTooFew" === Rk.kind && (0, Ik.jsx)(UR, {
          cores: Rk.upgradeTo,
          item: rk,
          coresNeeded: jk,
          sku: Yk,
          onPaid: wk,
          onLogIn: Tk
        }), "locked" === Rk.kind && (0, Ik.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: ck("creatorPurchase:coresLockedUntil", {
            date: (0, rR.e)(yk.code, "creatorPurchase:coresLockedUntil", Rk.until)
          })
        }), "freeable" === Rk.kind && (0, Ik.jsxs)(Ik.Fragment, {
          children: [(0, Ik.jsx)("div", {
            className: "CreatorPurchaseHint",
            children: ck(AR.freeHint[Ak])
          }), (0, Ik.jsx)(Dk._, {
            className: "CreatorPurchaseMemberCores",
            href: YR.f,
            showPress: !0,
            analyticsClick: {
              id: "creator_purchase.open_membercores",
              value: Yk
            },
            onClick: Qk,
            children: ck("memberCores:title")
          })]
        })]
      })
    }
    const ER = {
        alreadyMember: {
          messageKey: "creatorPurchase:alreadyMember",
          tone: "info"
        },
        priceChanged: {
          messageKey: "creatorPurchase:membershipPriceChanged",
          tone: "failed"
        },
        unavailable: {
          messageKey: "creatorPurchase:membershipUnavailable",
          tone: "failed"
        },
        failed: {
          messageKey: "creatorPurchase:joinFailed",
          tone: "failed"
        }
      },
      GR = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      LR = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function DR() {
      return kR.e.refetchWhileShown()
    }

    function bR(kk) {
      let {
        price: Rk,
        item: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Yk
      } = (0, Uk.D)(), Qk = (0, jR.c)(6e4), wk = 1 === Rk ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, Ik.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: rk(wk, {
          count: Rk,
          item: jk,
          date: (0, rR.e)(Yk.code, wk, Qk + Mk.d)
        })
      })
    }

    function BR(kk) {
      return kk.prompt.isTest || Mk.e ? (0, Ik.jsx)(dR, {
        ...kk
      }) : (0, Ik.jsx)(IR, {
        prompt: kk.prompt
      })
    }

    function IR(kk) {
      let {
        prompt: Rk
      } = kk;
      const {
        t: jk
      } = (0, Uk.D)();
      return (0, Ik.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Ik.jsx)(tk, {
          title: jk("creatorPurchase:titleJoin", {
            item: Rk.name
          }),
          aside: null
        }), (0, Ik.jsx)(Jk, {
          prompt: Rk,
          price: !1
        }), (0, Ik.jsx)(ik, {
          ending: LR,
          item: Rk.name
        })]
      })
    }

    function dR(kk) {
      var Rk;
      let {
        prompt: jk,
        buy: rk,
        onOpenMemberCores: Yk,
        onLogIn: Qk
      } = kk;
      const {
        t: wk
      } = (0, Uk.D)(), Tk = (0, RR.m)(kR.e, !1), {
        reading: ck,
        read: yk
      } = hk(kR.e, {
        skip: jk.isTest,
        watch: DR
      }), Ak = (0, Ek.useCallback)((() => {
        yk()
      }), [yk]), {
        step: Gk,
        purchase: Lk,
        onPaid: Dk
      } = mk({
        prompt: jk,
        buy: rk,
        store: kR.e,
        data: Tk.data,
        spendable: kk => kk.freeCores,
        shortOutcome: "notEnoughCores",
        endings: ER,
        gaveUp: GR,
        onShort: Ak
      }), bk = ck || Tk.failed ? null : Tk.data, Bk = null === bk && !jk.isTest, dk = jk.isTest || null === bk ? null : function(kk, Rk, jk) {
        const rk = Rk - kk.freeCores;
        if (rk <= 0) return null;
        if (kk.ownedCores < Rk) {
          const jk = kk.active.reduce(((kk, Rk) => kk + Rk.cores), 0);
          return {
            shortBy: rk,
            kind: "ownTooFew",
            owned: kk.ownedCores,
            delegated: jk,
            upgradeTo: Rk + jk
          }
        }
        let Yk = Rk - kk.ownedCores,
          Qk = 0;
        const wk = [];
        for (const ck of kk.active) Yk += ck.cores, ck.unlocked || ck.lockedUntil <= jk ? Qk += ck.cores : wk.push(ck);
        if (Qk >= Yk) return {
          shortBy: rk,
          kind: "freeable"
        };
        wk.sort(((kk, Rk) => kk.lockedUntil - Rk.lockedUntil));
        let Tk = jk;
        for (const ck of wk)
          if (Tk = ck.lockedUntil, Qk += ck.cores, Qk >= Yk) break;
        return {
          shortBy: rk,
          kind: "locked",
          until: Tk
        }
      }(bk, jk.price, Date.now()), Sk = "choose" === Gk.kind && Bk && Tk.failed && !ck, qk = jk.name, nk = !jk.isTest && (ck || !Tk.failed) && "ended" !== Gk.kind, Kk = "choose" === Gk.kind && null === dk && !Sk, ak = ("choose" === Gk.kind || "awaiting" === Gk.kind) && !Kk;
      return (0, Ik.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, Ik.jsx)(tk, {
          title: wk("creatorPurchase:titleJoin", {
            item: qk
          }),
          aside: nk && (0, Ik.jsx)(Ck.b, {
            amount: null !== (Rk = null === bk || void 0 === bk ? void 0 : bk.freeCores) && void 0 !== Rk ? Rk : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, Ik.jsx)("span", {
              children: wk("creatorPurchase:free")
            })
          })
        }), (0, Ik.jsx)(Jk, {
          prompt: jk,
          price: ak && (0, Ik.jsx)(Ck.b, {
            amount: jk.price,
            className: "CreatorPurchasePrice"
          })
        }), jk.isTest && (0, Ik.jsx)(Xk, {
          kind: "membership"
        }), Sk && (0, Ik.jsx)(vk, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            yk()
          }
        }), "choose" === Gk.kind && null !== dk && (0, Ik.jsx)(CR, {
          shortfall: dk,
          price: jk.price,
          item: qk,
          sku: jk.sku,
          onOpenMemberCores: Yk,
          onPaid: Dk,
          onLogIn: Qk
        }), Kk && (0, Ik.jsxs)(Ik.Fragment, {
          children: [!jk.isTest && (0, Ik.jsx)(bR, {
            price: jk.price,
            item: qk
          }), (0, Ik.jsx)(lk, {
            disabled: Bk,
            loading: Bk,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: jk.sku
            },
            onBuy: Lk,
            children: (0, Ik.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [wk("creatorPurchase:join"), (0, Ik.jsx)("span", {
                children: "\xb7"
              }), (0, Ik.jsx)(Ck.b, {
                amount: jk.price
              })]
            })
          }, Bk ? "awaitingCores" : "ready")]
        }), ("awaiting" === Gk.kind || "buying" === Gk.kind) && (0, Ik.jsx)(Nk, {
          hint: "awaiting" === Gk.kind ? wk("creatorPurchase:awaitingCores") : wk("creatorPurchase:joining", {
            item: qk
          }),
          label: wk("creatorPurchase:join")
        }), "ended" === Gk.kind && (0, Ik.jsx)(ik, {
          ending: Gk.ending,
          item: qk
        })]
      })
    }
    const lR = 600,
      SR = [{
        angle: 0,
        reach: 1.1,
        delayMs: 0,
        colour: 0,
        size: 1.2,
        spin: 540
      }, {
        angle: 180,
        reach: 1.1,
        delayMs: 0,
        colour: 1,
        size: 1.2,
        spin: -540
      }, {
        angle: -15,
        reach: .8,
        delayMs: 30,
        colour: 2,
        size: .8,
        spin: -360
      }, {
        angle: -165,
        reach: .8,
        delayMs: 30,
        colour: 3,
        size: .8,
        spin: 360
      }, {
        angle: 15,
        reach: .95,
        delayMs: 60,
        colour: 4,
        size: 1,
        spin: 450
      }, {
        angle: 165,
        reach: .95,
        delayMs: 60,
        colour: 0,
        size: 1,
        spin: -450
      }, {
        angle: -30,
        reach: 1,
        delayMs: 20,
        colour: 1,
        size: 1.4,
        spin: 300
      }, {
        angle: -150,
        reach: 1,
        delayMs: 20,
        colour: 4,
        size: 1.4,
        spin: -300
      }, {
        angle: 30,
        reach: .75,
        delayMs: 100,
        colour: 3,
        size: .7,
        spin: -540
      }, {
        angle: 150,
        reach: .75,
        delayMs: 100,
        colour: 2,
        size: .7,
        spin: 540
      }, {
        angle: -60,
        reach: .6,
        delayMs: 50,
        colour: 0,
        size: .9,
        spin: 420
      }, {
        angle: -120,
        reach: .6,
        delayMs: 50,
        colour: 1,
        size: .9,
        spin: -420
      }, {
        angle: 55,
        reach: .6,
        delayMs: 40,
        colour: 2,
        size: 1.1,
        spin: 360
      }, {
        angle: 125,
        reach: .6,
        delayMs: 40,
        colour: 4,
        size: 1.1,
        spin: -360
      }, {
        angle: -90,
        reach: .5,
        delayMs: 120,
        colour: 3,
        size: 1,
        spin: 600
      }, {
        angle: 90,
        reach: .5,
        delayMs: 120,
        colour: 0,
        size: .8,
        spin: -600
      }];

    function qR(kk) {
      let {
        prompt: Rk,
        gate: jk,
        close: rk
      } = kk;
      const {
        t: Yk
      } = (0, Uk.D)(), {
        wrapperProps: Qk
      } = Bk(jk);
      return (0, Ik.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${lR}ms`
        },
        children: [(0, Ik.jsx)(tk, {
          title: Yk("creatorPurchase:got", {
            item: Rk.name
          }),
          aside: Rk.isTest && (0, Ik.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: Yk("creatorPurchase:testBadge")
          })
        }), (0, Ik.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, Ik.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, Ik.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, Ik.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: SR.map(((kk, Rk) => {
                let {
                  angle: jk,
                  reach: rk,
                  delayMs: Yk,
                  colour: Qk,
                  size: wk,
                  spin: Tk
                } = kk;
                const ck = jk * Math.PI / 180;
                return (0, Ik.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${Qk}`,
                  style: {
                    "--x": Math.cos(ck) * rk,
                    "--y": Math.sin(ck) * rk,
                    "--angle": `${jk}deg`,
                    "--delay": `${Yk}ms`,
                    "--size": wk,
                    "--spin": `${Tk}deg`
                  }
                }, Rk)
              }))
            }), (0, Ik.jsx)(xk, {
              icon: Rk.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, Ik.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== Rk.description && (0, Ik.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: Rk.description
            }), (0, Ik.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...Qk,
              children: (0, Ik.jsx)(Dk.j, {
                padDefaultFocus: !0,
                onClick: () => {
                  jk.takeClick() && rk()
                },
                children: Yk("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function nR(kk) {
      const {
        prompt: Rk
      } = kk;
      let jk = !1,
        rk = !1,
        Yk = () => {},
        Uk = null;
      const Ak = () => {
          Uk ??= function(kk) {
            const Rk = new bk(lR, (() => performance.now())),
              jk = Qk.NotificationProvider.showCustomPopup({
                body: jk => (0, Ik.jsx)(qR, {
                  prompt: kk,
                  gate: Rk,
                  close: jk
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  Rk.isReady() && jk.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return jk.tearDownNotification
          }(Rk)
        },
        Ck = () => {
          rk || Yk()
        };

      function Ek(kk) {
        return async Rk => {
          rk = !0;
          try {
            const rk = await kk(Rk);
            return "purchased" === rk && (jk = !0, Ak(), Yk()), rk
          } finally {
            rk = !1
          }
        }
      }
      const Gk = Qk.NotificationProvider.showCustomPopup({
        body: Rk => {
          Yk = Rk;
          const jk = () => {
            Rk(), (0, Tk.b)()
          };
          return "membership" === kk.kind ? (0, Ik.jsx)(BR, {
            prompt: kk.prompt,
            buy: Ek(kk.buy),
            onOpenMemberCores: () => {
              Rk(), (0, yk.b)(kk.prompt)
            },
            onLogIn: jk
          }) : (0, Ik.jsx)(Ok, {
            prompt: kk.prompt,
            buy: Ek(kk.buy),
            onLogIn: jk,
            onOpenStore: () => {
              Rk(), (0, ck.u)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: Ck,
        onExitButton: Ck,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: Gk.getResult().then((() => (jk || (0, wk.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: Rk.sku
        }), jk ? "purchased" : "declined"))),
        showSuccess: Ak,
        close: () => {
          var kk;
          Gk.tearDownNotification(), null === (kk = Uk) || void 0 === kk || kk()
        }
      }
    }
    const KR = 24e4;
    let aR = null;

    function pR(kk, Rk) {
      const jk = kk.waitingBuy;
      kk.waitingBuy = null, null === jk || void 0 === jk || jk.settle(Rk)
    }

    function zR(kk, Rk) {
      rk.gameBridge.send("answerCreatorPurchase", {
        lU: kk,
        accepted: !0,
        SU: Rk
      })
    }

    function FR(kk) {
      rk.gameBridge.send("answerCreatorPurchase", {
        lU: kk,
        accepted: !1,
        SU: 0
      })
    }

    function HR(kk) {
      return "notEnoughCores" === kk || "alreadyMember" === kk ? (console.warn(`Creator purchase: a product prompt got the membership state ${kk}`), "failed") : kk
    }

    function ZR(kk) {
      return "notEnough" === kk ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : kk
    }

    function oR(kk, Rk) {
      const jk = {
          sku: kk.cpSku,
          name: kk.cpName,
          description: kk.cpDescription,
          icon: kk.cpIcon,
          price: kk.cpPrice,
          gameName: kk.cpGameName,
          isTest: kk.cpIsTest
        },
        rk = kk => jk => function(kk, Rk, jk) {
          return new Promise((rk => {
            const Yk = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${kk.lU}`), pR(kk, "failed")
            }), KR);
            kk.waitingBuy = {
              SU: Rk,
              settle: kk => {
                clearTimeout(Yk), rk(jk(kk))
              }
            }, zR(kk.lU, Rk)
          }))
        }(Rk, jk, kk);
      return "product" === kk.cpProductKind ? {
        kind: "product",
        prompt: jk,
        buy: rk(HR)
      } : {
        kind: "membership",
        prompt: jk,
        buy: rk(ZR)
      }
    }

    function tR(kk) {
      const Rk = kk;
      "prompt" === Rk.cpMsg ? function(kk) {
        var Rk;
        if ((null === (Rk = aR) || void 0 === Rk ? void 0 : Rk.lU) === kk.cpPromptId) return void(aR.declined ? FR(aR.lU) : null !== aR.waitingBuy && zR(aR.lU, aR.waitingBuy.SU));
        const jk = {
            lU: kk.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          rk = nR(oR(kk, jk));
        jk.close = rk.close, jk.showSuccess = rk.showSuccess, aR = jk, (0, Yk.b)((() => {
          jk.ended = !0, rk.close(), pR(jk, "failed"), aR === jk && (aR = null)
        })), rk.result.then((kk => {
          "declined" !== kk || jk.ended || (jk.declined = !0, FR(jk.lU))
        }))
      }(Rk) : "state" === Rk.cpMsg ? function(kk) {
        const {
          cpPromptId: Rk,
          cpState: jk
        } = kk, rk = aR, Yk = "notEnough" === jk || "notEnoughCores" === jk;
        (null === rk || void 0 === rk ? void 0 : rk.lU) !== Rk || rk.ended || Yk && null === rk.waitingBuy || (Yk || (rk.ended = !0), "closed" === jk || null === rk.waitingBuy ? rk.close() : "purchased" === jk && rk.showSuccess(), pR(rk, "closed" === jk ? "failed" : jk))
      }(Rk) : console.warn("Creator purchase: unknown game message", kk)
    }
  },
  9992: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(1528);

    function Yk(kk, Rk, jk) {
      return (0, rk.e)(kk, Rk, function(kk) {
        return 6e4 * Math.ceil(kk / 6e4)
      }(jk), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9938: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      h: () => Ck,
      i: () => Ak
    });
    var rk = jk(76),
      Yk = jk(4660),
      Qk = jk(2015),
      wk = jk(2205),
      Tk = jk(1454),
      ck = jk(1463);
    class yk extends Yk.e {
      constructor() {
        super("MemberCore delegations", ((kk, Rk) => Qk.d.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: Rk ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(wk.d, "memberships")
      }
      async end(kk) {
        const Rk = {
            delegationId: kk
          },
          jk = await this.send("/social/membercores/end", Rk);
        return "ended" === jk.outcome && this.refresh(), jk
      }
      async endLockNow(kk) {
        const Rk = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", Rk), this.refresh()
      }
      async send(kk, Rk) {
        return await Qk.d.makeSocialApiRequest(kk, await ck.userContextManager.getCurrentUserContext(), Rk, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Uk = new yk;

    function Ak() {
      const {
        userContext: kk
      } = (0, Tk.d)();
      (0, rk.useEffect)((() => Uk.refetchWhileShown()), []);
      const Rk = (0, Yk.m)(Uk, !0);
      return Rk.accountId === kk.whamm ? Rk : {
        ...Rk,
        data: null
      }
    }

    function Ck(kk, Rk) {
      return null !== kk && 0 === kk.ownedCores && Rk.loaded && null === Rk.subscription
    }
  },
  9945: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => ck,
      f: () => Qk,
      i: () => wk,
      m: () => Yk
    });
    var rk = jk(2725);

    function Yk(kk, Rk) {
      var jk;
      return null !== (jk = kk.find((kk => kk.cores >= Rk))) && void 0 !== jk ? jk : null
    }

    function Qk(kk) {
      return kk.flatMap((kk => {
        const Rk = (0, rk.n)(kk.productId);
        return null === Rk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: Rk,
          pkg: kk
        }]
      })).sort(((kk, Rk) => kk.cores - Rk.cores))
    }
    const wk = {
      entitlementId: rk.l,
      placementId: rk.r
    };

    function Tk(kk) {
      return kk.flatMap((kk => {
        const Rk = (0, rk.n)(kk);
        return null === Rk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [Rk]
      }))
    }

    function ck(kk, Rk) {
      return kk.filter((kk => Rk.includes(kk.cores)))
    }
  },
  9961: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Ak,
      d: () => Uk,
      f: () => yk,
      j: () => Tk
    });
    var rk = jk(4756),
      Yk = jk(2708),
      Qk = jk(1163),
      wk = jk(4742);
    const Tk = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function ck(kk, Rk) {
      return null !== Rk && void 0 !== Rk ? Rk : rk.l[kk]
    }

    function yk(kk, Rk) {
      const jk = Object.values(kk.subscriptions).find((kk => kk.store === Rk && !(0, rk.i)(kk.status)));
      return void 0 === jk ? null : ck(Rk, jk.managementUrl)
    }

    function Uk(kk, Rk) {
      let {
        store: jk,
        managementUrl: Qk
      } = kk;
      if (!(0, rk.h)(jk)) return null;
      return {
        store: jk,
        url: jk === Rk || !(0, Yk.b)(Rk) ? ck(jk, Qk) : null
      }
    }
    async function Ak() {
      try {
        return function(kk) {
          const Rk = new Map;
          for (const {
              store: jk,
              status: Yk,
              autoRenewStatus: Qk,
              managementUrl: wk
            }
            of Object.values(kk.subscriptions)) !(0, rk.h)(jk) || (0, rk.i)(Yk) || "willNotRenew" === Qk || Rk.has(jk) || Rk.set(jk, ck(jk, wk));
          return Array.from(Rk, (kk => {
            let [Rk, jk] = kk;
            return {
              store: Rk,
              managementUrl: jk
            }
          }))
        }(await (0, Qk.g)((0, wk.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (kk) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", kk), null
      }
    }
  },
  9967: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(4756),
      Yk = jk(163);

    function Qk(kk, Rk, jk) {
      const Qk = (0, Yk.b)(kk.entitlements, Rk);
      return void 0 === Qk || null === Qk.expiresAt || (0, rk.g)(Qk) <= jk ? null : Qk.willRenew && null === Qk.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Qk.expiresAt, jk)
      } : {
        renews: !1,
        at: (0, rk.g)(Qk)
      }
    }
  },
  9952: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ek,
      g: () => Ak,
      j: () => Uk
    });
    var rk = jk(76),
      Yk = jk(2725),
      Qk = jk(2691),
      wk = jk(9945),
      Tk = jk(5277);

    function ck(kk) {
      return null !== kk && kk.info.store === (0, Qk.getBillingStore)()
    }

    function yk(kk) {
      return (0, rk.useMemo)((() => null === kk ? [] : (0, wk.b)(kk)), [kk])
    }

    function Uk(kk) {
      let {
        subscription: Rk,
        reload: jk
      } = kk;
      const rk = yk(ck(Rk) ? Rk.actions.changeTo : null);
      return null === Rk || 0 === rk.length ? null : {
        subscription: Rk,
        levels: rk,
        reload: jk
      }
    }

    function Ak(kk) {
      var Rk;
      let {
        subscription: jk
      } = kk;
      const rk = ck(jk),
        Qk = yk(rk ? jk.actions.changeAtRenewalTo : null),
        wk = rk ? jk.info.pendingProductId : null,
        Tk = null === wk ? null : null !== (Rk = (0, Yk.n)(wk)) && void 0 !== Rk ? Rk : null;
      return null === jk || 0 === Qk.length && null === Tk ? null : {
        subscription: jk,
        levels: Qk,
        movingTo: Tk
      }
    }
    const Ck = {
      placementId: Yk.r,
      plan: {
        item: Yk.r
      },
      loadPreview: null
    };

    function Ek(kk) {
      const Rk = (0, Qk.useMemberCorePlansSold)(),
        {
          offer: jk,
          purchaseUnderWay: rk,
          notice: Yk,
          subscribeHeld: ck,
          mountedRef: yk,
          checkOut: Uk,
          retry: Ak
        } = (0, Tk.g)(Ck, kk);
      let Ek = null;
      return Rk && "unavailable" !== (null === jk || void 0 === jk ? void 0 : jk.kind) ? "loaded" === (null === jk || void 0 === jk ? void 0 : jk.kind) && (Ek = (0, wk.f)(jk.packages)) : Ek = [], {
        plans: Ek,
        loadFailed: Rk && "loadFailed" === (null === jk || void 0 === jk ? void 0 : jk.kind),
        retry: Ak,
        purchaseUnderWay: rk || ck,
        notice: Yk,
        subscribePlan: function(kk, Rk) {
          return Uk(kk.pkg, Rk)
        },
        changePlan: async function(kk, Rk, jk) {
          const rk = await Uk(Rk.pkg, jk, kk.subscription.key);
          return yk.current && "completed" === (null === rk || void 0 === rk ? void 0 : rk.kind) && kk.reload(), rk
        }
      }
    }
  },
  9954: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Sk
    });
    var rk = jk(76),
      Yk = jk(4759),
      Qk = jk(4756),
      wk = jk(163),
      Tk = jk(2956),
      ck = jk(1454),
      yk = jk(2205),
      Uk = jk(835),
      Ak = jk(1583),
      Ck = jk(4230),
      Ek = jk(2691),
      Gk = jk(4783),
      Lk = jk(4795),
      Dk = jk(9961),
      bk = jk(9967),
      Bk = jk(4738),
      Ik = jk(4742);
    const dk = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function lk() {
      (0, Tk.e)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function Sk(kk, Rk) {
      var jk;
      const {
        userContext: Tk
      } = (0, ck.d)(), Sk = (0, Ek.usePurchasesAllowed)(), qk = Rk && Sk, nk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== jk ? jk : null, [Kk, ak] = (0, rk.useState)(null), [pk, zk] = (0, rk.useState)(!1), [Fk, Hk] = (0, rk.useState)(!1), [Zk, tk] = (0, rk.useState)(null), [Xk, xk] = (0, rk.useState)(0);
      (0, rk.useEffect)((() => {
        if (!qk) return;
        let kk = !1;
        const Rk = () => {
          Promise.all([(0, Ik.getBillingClient)().getSubscriptions(), null === nk ? [] : (0, Bk.g)(nk)]).then((Rk => {
            let [jk, rk] = Rk;
            kk || (ak({
              for: Tk,
              answer: jk,
              packages: rk
            }), zk(!1))
          }), (Rk => {
            console.error("Billing: loading the player's subscriptions failed:", Rk), kk || zk(!0)
          }))
        };
        Rk();
        const jk = yk.d.addRefetchListener("billing", Rk);
        return () => {
          kk = !0, jk()
        }
      }), [qk, Tk, nk, Xk]);
      const Jk = qk && null !== kk && null !== Kk && Kk.for === Tk,
        Nk = Jk ? function(kk, Rk, jk, rk) {
          var Yk, Tk, ck;
          const {
            customerInfo: yk,
            actions: Uk
          } = kk, Ak = (0, wk.b)(yk.entitlements, Rk), Ck = (0, bk.e)(yk, Rk, rk);
          if (void 0 === Ak || null === Ck) return null;
          const Gk = Object.entries(yk.subscriptions).find((kk => {
            let [, Rk] = kk;
            return Rk.productId === Ak.productId && Rk.store === Ak.store && !(0, Qk.i)(Rk.status)
          }));
          if (void 0 === Gk) return null;
          const [Lk, Bk] = Gk, Ik = (0, Ek.getBillingStore)(), lk = null !== (Yk = Bk.pendingProductId) && void 0 !== Yk ? Yk : Bk.productId, Sk = Bk.store === Ik && null !== (Tk = jk.find((kk => kk.productId === lk))) && void 0 !== Tk ? Tk : null;
          return {
            key: Lk,
            info: Bk,
            actions: null !== (ck = (0, wk.b)(Uk, Lk)) && void 0 !== ck ? ck : dk,
            date: Ck,
            pkg: Sk,
            storePage: (0, Dk.d)(Bk, Ik)
          }
        }(Kk.answer, kk.entitlementId, Kk.packages, Date.now()) : null;

      function vk() {
        return !(0, Ek.sessionActsForAccount)(Tk) && (lk(), !0)
      }

      function fk(kk) {
        kk instanceof Yk.c && "loginRequired" === kk.code ? lk() : tk(function(kk) {
          if (!(kk instanceof Yk.c)) return console.error("Billing: changing a subscription failed:", kk), "store:subscriptionChangeFailed";
          switch (kk.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", kk), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", kk), "store:subscriptionActionUnavailable";
            default: {
              const Rk = (0, Gk.n)(kk);
              return null === Rk && console.error("Billing: changing a subscription failed:", kk), null !== Rk && void 0 !== Rk ? Rk : "store:subscriptionChangeFailed"
            }
          }
        }(kk))
      }
      const ik = qk && null !== kk && pk;
      return {
        subscription: Nk,
        loaded: Jk,
        loading: qk && null !== kk && !Jk && !ik,
        loadFailed: ik,
        busy: Fk,
        errorKey: Zk,
        change: async function(kk, Rk) {
          if (null === Nk || Fk || vk()) return !1;
          if (void 0 !== Rk && !await Rk()) return !1;
          Hk(!0), tk(null);
          try {
            const Rk = await
            function(kk, Rk) {
              const jk = (0, Ik.getBillingClient)();
              switch (Rk) {
                case "cancel":
                  return jk.cancelSubscription(kk);
                case "resume":
                  return jk.resumeSubscription(kk);
                default:
                  return jk.changeSubscriptionAtRenewal(kk, Rk.changeAtRenewalTo)
              }
            }(Nk.key, kk);
            return ak((kk => null === kk ? null : {
              ...kk,
              for: Tk,
              answer: Rk
            })), (0, Lk.g)(), !1
          } catch (jk) {
            return fk(jk), !0
          } finally {
            Hk(!1)
          }
        },
        openManagePage: async function() {
          if (null === Nk || Fk || vk()) return;
          const kk = (0, Uk.isDiscordClient)() ? null : window.open("", "_blank");
          Hk(!0), tk(null);
          try {
            const Rk = await (0, Ik.getBillingClient)().subscriptionManagementUrl(Nk.key, Ak.i.get().getCurrentLanguageCode());
            null === kk ? await (0, Ck.g)(Rk) : (kk.opener = null, kk.location.href = Rk)
          } catch (Rk) {
            null === kk || void 0 === kk || kk.close(), fk(Rk)
          } finally {
            Hk(!1)
          }
        },
        reload: function() {
          zk(!1), xk((kk => kk + 1))
        }
      }
    }
  },
  9668: (kk, Rk, jk) => {
    function rk(kk) {
      let Rk = Qk[kk];
      const jk = kk.split(" ");
      if (jk.splice(jk.length - 2, 2), jk.length > 0) {
        const kk = jk.join(" "),
          rk = Yk[kk];
        rk && (Rk = rk)
      }
      return Rk
    }
    jk.d(Rk, {
      c: () => Qk,
      f: () => rk
    });
    const Yk = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Qk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9832: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  9657: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Gk,
      g: () => Lk,
      h: () => Ak,
      k: () => Ck
    });
    var rk = jk(9663),
      Yk = jk(9670),
      Qk = jk(9668),
      wk = jk(163);
    const Tk = new Set(["Air", "Unloaded", "temp"]),
      ck = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      yk = new Set(rk.f);

    function Uk(kk) {
      var Rk;
      return !Tk.has(kk) && !ck.test(kk) && (null === (Rk = (0, wk.b)(Yk.l, kk)) || void 0 === Rk ? void 0 : Rk.name) === kk
    }

    function Ak(kk) {
      return yk.has(kk)
    }

    function Ck(kk) {
      return Uk(kk) || Ak(kk)
    }
    let Ek = null;

    function Gk() {
      return Ek ??= Object.keys(Yk.l).filter(Uk).sort(((kk, Rk) => Number(void 0 === Yk.l[kk].type) - Number(void 0 === Yk.l[Rk].type))), Ek
    }

    function Lk(kk) {
      var Rk, jk;
      return ("GrayscaleArmour" === (null === (Rk = (0, wk.b)(Yk.l, kk)) || void 0 === Rk ? void 0 : Rk.type) || Object.hasOwn(Qk.c, kk)) && null !== (jk = (0, Qk.f)(kk)) && void 0 !== jk ? jk : null
    }
  },
  9663: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      f: () => Yk
    });
    const rk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Yk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9791: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => Qk
    });
    var rk = jk(9713);
    const Yk = "Air",
      Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);