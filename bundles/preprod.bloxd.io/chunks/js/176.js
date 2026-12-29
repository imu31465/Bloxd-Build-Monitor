export const id = 176;
export const ids = [176];
export const modules = {
  55749: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      onCreatorPurchaseGameMessage: () => We
    });
    var Xk = Ck(2756),
      Sk = Ck(42969),
      Tk = Ck(1874),
      wk = Ck(2043),
      ik = Ck(5522),
      Gk = Ck(3398),
      Vk = Ck(6288);
    Ck(5295);
    var Yk = Ck(2856),
      dk = Ck(1510),
      uk = Ck(5246),
      Kk = Ck(4702),
      Qk = Ck(62),
      Jk = Ck(1363),
      Pk = Ck.n(Jk),
      xk = Ck(2007);
    class ck {
      constructor(kk, ek) {
        this.delayMs = kk, this.now = ek, this.readyAt = null, this.pressStartedAt = null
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

    function Ak(kk) {
      const [ek, Ck] = (0, Qk.useState)(!1);
      return (0, Qk.useEffect)((() => {
        kk.open();
        const ek = setTimeout((() => {
          Ck(!0)
        }), kk.delayMs);
        return () => {
          clearTimeout(ek)
        }
      }), [kk]), {
        ready: ek,
        wrapperProps: {
          "data-pad-arming": ek ? void 0 : "",
          onPointerDownCapture: () => {
            kk.pressStarted()
          },
          onKeyDownCapture: ek => {
            if ("Enter" === ek.key || " " === ek.key) return ek.repeat || !kk.isReady() ? (ek.preventDefault(), void ek.stopPropagation()) : void kk.pressStarted()
          }
        }
      }
    }
    var yk = Ck(1402);
    const Uk = 2100;

    function Rk(kk) {
      let {
        disabled: ek = !1,
        loading: Ck = !1,
        onBuy: Xk,
        analyticsClick: Sk,
        children: Tk
      } = kk;
      const [ik] = (0, Qk.useState)((() => new ck(Uk, (() => performance.now())))), {
        ready: Gk,
        wrapperProps: Vk
      } = Ak(ik);
      return (0, yk.jsxs)("div", {
        className: Pk()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !Gk
        }),
        ...Vk,
        children: [(0, yk.jsx)(xk.i, {
          disabled: ek,
          loading: Ck,
          padDefaultFocus: !0,
          onClick: () => {
            ik.takeClick() && null === document.pointerLockElement && (Sk && (0, wk.reportAnalyticsClick)(Sk), Xk())
          },
          children: Tk
        }), (0, yk.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${Uk}ms`
          }
        })]
      })
    }
    var lk = Ck(5326),
      pk = Ck(5476),
      nk = Ck(5624),
      fk = Ck(5652),
      Zk = Ck(3129),
      ak = Ck(10545),
      qk = Ck(1618),
      bk = Ck(1917),
      rk = Ck(2921),
      Mk = Ck(2019);

    function jk(kk) {
      let {
        title: ek,
        aside: Ck
      } = kk;
      return (0, yk.jsxs)(qk.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, yk.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: ek
        }), Ck]
      })
    }

    function Lk(kk) {
      let {
        kind: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)();
      return (0, yk.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, yk.jsx)("div", {
          children: Ck("creatorPurchase:testFree")
        }), "membership" === ek && (0, yk.jsx)("div", {
          children: Ck("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function zk(kk) {
      let {
        icon: ek,
        className: Ck
      } = kk;
      return (0, yk.jsxs)("div", {
        className: Ck,
        children: [(0, ak.l)(ek) && (0, yk.jsx)(bk.c, {
          name: ek
        }), !(0, ak.l)(ek) && (0, yk.jsx)(rk.d, {
          itemName: ek,
          amount: 0
        })]
      })
    }

    function hk(kk) {
      let {
        prompt: ek,
        price: Ck
      } = kk;
      return (0, yk.jsxs)("div", {
        className: Pk()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(Ck)
        }),
        children: [(0, yk.jsx)(zk, {
          icon: ek.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, yk.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, yk.jsx)("b", {
            children: ek.name
          }), "" !== ek.description && (0, yk.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: ek.description
          })]
        }), Ck]
      })
    }

    function Dk(kk) {
      let {
        hint: ek,
        label: Ck
      } = kk;
      return (0, yk.jsxs)(yk.Fragment, {
        children: [(0, yk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: ek
        }), (0, yk.jsx)(xk.i, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: Ck
        })]
      })
    }

    function Ek(kk) {
      let {
        messageKey: ek,
        onRetry: Ck
      } = kk;
      return (0, yk.jsx)(fk.c, {
        messageKey: ek,
        retry: Ck,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function sk() {
      return (0, yk.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, yk.jsx)(Mk.b, {})
      })
    }

    function Ik(kk) {
      let {
        ending: {
          messageKey: ek,
          tone: Ck
        },
        item: Xk
      } = kk;
      const {
        t: Sk
      } = (0, dk.D)();
      return (0, yk.jsx)("div", {
        className: Pk()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === Ck
        }),
        children: Sk(ek, {
          item: Xk
        })
      })
    }

    function tk(kk) {
      var ek;
      let {
        shortBy: Ck,
        source: Xk,
        onPaid: Sk,
        onLogIn: Tk,
        onOpenStore: wk
      } = kk;
      const {
        t: ik
      } = (0, dk.D)(), {
        bundles: Gk,
        loadFailed: Vk,
        retry: Yk,
        purchaseUnderWay: uk,
        notice: Jk,
        buyBundle: xk
      } = (0, lk.d)(Ck, Tk, {
        tagsShown: !1
      }), [ck, Ak] = (0, Qk.useState)(null);
      if (Vk) return (0, yk.jsx)(Ek, {
        messageKey: "homePage:premiumCurrencyBundlesUnavailable",
        onRetry: Yk
      });
      if (!Gk) return (0, yk.jsx)(sk, {});
      const {
        suggested: Uk,
        covers: ak
      } = (0, pk.d)(Gk, Ck), qk = null !== (ek = Uk.find((kk => kk.sku === ck))) && void 0 !== ek ? ek : Uk[0], bk = qk.amount - Ck, rk = ak ? qk === Uk[0] ? "covers" : "upsell" : "short";
      return (0, yk.jsxs)(yk.Fragment, {
        children: [(0, yk.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: Uk.map((kk => {
            const ek = kk === qk;
            return (0, yk.jsxs)("button", {
              type: "button",
              className: Pk()("CreatorPurchaseBundle", {
                Selected: ek
              }),
              "aria-pressed": ek,
              disabled: uk,
              onClick: () => {
                Ak(kk.sku)
              },
              children: [(0, yk.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, yk.jsx)(Kk.e, {
                  amount: kk.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), ak && kk !== Uk[0] && (0, yk.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: ik("creatorPurchase:recommended")
                })]
              }), (0, yk.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, nk.e)(kk.package)
              })]
            }, kk.sku)
          }))
        }), ak && bk > 0 && (0, yk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: ik("creatorPurchase:leftOver", {
            amount: bk.toLocaleString()
          })
        }), !ak && (0, yk.jsx)(Zk.d, {
          className: "CreatorPurchaseMoreGems",
          onClick: wk,
          children: ik("creatorPurchase:getMoreGems")
        }), (0, yk.jsx)(fk.b, {
          notice: Jk,
          className: "CreatorPurchaseNotice"
        }), (0, yk.jsx)(Rk, {
          loading: uk,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${qk.sku}:${rk}`
          },
          onBuy: () => {
            !async function(kk) {
              const ek = await xk(kk, Xk);
              ak && "completed" === ek.kind && Sk()
            }(qk)
          },
          children: ik("general:buy")
        })]
      })
    }
    var Wk = Ck(3168),
      Hk = Ck(40198);

    function vk(kk) {
      let {
        prompt: ek,
        buy: Ck,
        store: Xk,
        data: Sk,
        spendable: Tk,
        shortOutcome: wk,
        endings: ik,
        gaveUp: Gk,
        onShort: Vk
      } = kk;
      const Yk = (0, Wk.b)(),
        [dk, uk] = (0, Qk.useState)({
          kind: "choose"
        }),
        Kk = (0, Qk.useCallback)((() => {
          (async () => {
            let kk;
            uk({
              kind: "buying"
            });
            try {
              kk = await Ck(ek.price)
            } catch (Sk) {
              console.error("Creator purchase: sending failed", ek.sku, Sk), kk = "failed"
            }
            if ("purchased" !== kk) {
              if (Yk.current) kk === wk ? (await Vk(), Yk.current && uk({
                kind: "choose"
              })) : uk({
                kind: "ended",
                ending: ik[kk]
              })
            } else ek.isTest || Xk.refresh()
          })()
        }), [Ck, ik, Yk, Vk, ek.isTest, ek.price, ek.sku, wk, Xk]);
      (0, Hk.c)({
        waiting: "awaiting" === dk.kind,
        store: Xk,
        data: Sk,
        arrived: kk => null !== kk && Tk(kk) >= ek.price,
        onArrived: Kk,
        onGaveUp: () => {
          uk({
            kind: "ended",
            ending: Gk
          })
        }
      });
      const Jk = (0, Qk.useCallback)((() => {
        uk((kk => "choose" === kk.kind ? {
          kind: "awaiting"
        } : kk))
      }), []);
      return {
        step: dk,
        purchase: Kk,
        onPaid: Jk
      }
    }

    function mk(kk) {
      let {
        skip: ek = !1,
        watch: Ck
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Xk = (0, Wk.b)(),
        [Sk, Tk] = (0, Qk.useState)(!ek),
        wk = (0, Qk.useCallback)((async () => {
          Tk(!0), await kk.refresh(), Xk.current && Tk(!1)
        }), [Xk, kk]);
      return (0, Qk.useEffect)((() => {
        ek || wk()
      }), [wk, ek]), (0, Qk.useEffect)((() => ek || null === Ck || void 0 === Ck ? void 0 : Ck()), [ek, Ck]), {
        reading: Sk,
        read: wk
      }
    }
    const Ok = {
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
      gk = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function Nk() {
      return uk.premiumCurrencyWalletStore.refresh()
    }

    function Bk(kk) {
      var ek, Ck;
      let {
        prompt: Xk,
        buy: Sk,
        onLogIn: Tk,
        onOpenStore: wk
      } = kk;
      const {
        t: ik
      } = (0, dk.D)(), Gk = (0, Yk.usePurchasesAllowed)(), Vk = (0, uk.usePremiumCurrencyWalletState)(), Qk = null !== (ek = null === (Ck = Vk.data) || void 0 === Ck ? void 0 : Ck.balance) && void 0 !== ek ? ek : null, Jk = mk(uk.premiumCurrencyWalletStore, {
        skip: Xk.isTest
      }), {
        step: Pk,
        purchase: xk,
        onPaid: ck
      } = vk({
        prompt: Xk,
        buy: Sk,
        store: uk.premiumCurrencyWalletStore,
        data: Vk.data,
        spendable: kk => kk.balance,
        shortOutcome: "notEnough",
        endings: Ok,
        gaveUp: gk,
        onShort: Nk
      }), Ak = Xk.isTest || null === Qk ? 0 : Xk.price - Qk, Uk = null === Qk && !Xk.isTest, lk = "choose" === Pk.kind && Uk && Vk.failed && !Jk.reading, pk = Xk.name, nk = "choose" === Pk.kind && Ak <= 0 && !lk, fk = ("choose" === Pk.kind || "awaiting" === Pk.kind) && !nk;
      return (0, yk.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, yk.jsx)(jk, {
          title: ik("creatorPurchase:title", {
            item: pk
          }),
          aside: !Xk.isTest && !lk && (0, yk.jsx)(Kk.e, {
            amount: Qk,
            className: "CreatorPurchaseBalance",
            children: (0, yk.jsx)("span", {
              children: ik("creatorPurchase:owned")
            })
          })
        }), (0, yk.jsx)(hk, {
          prompt: Xk,
          price: fk && (0, yk.jsx)(Kk.e, {
            amount: Xk.price,
            className: "CreatorPurchasePrice"
          })
        }), Xk.isTest && (0, yk.jsx)(Lk, {
          kind: "product"
        }), lk && (0, yk.jsx)(Ek, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            Jk.read()
          }
        }), "choose" === Pk.kind && Ak > 0 && (0, yk.jsxs)(yk.Fragment, {
          children: [(0, yk.jsx)("div", {
            className: "CreatorPurchaseShort SmallTextBold",
            children: ik("creatorPurchase:shortBy", {
              amount: Ak.toLocaleString()
            })
          }), Gk && (0, yk.jsx)(tk, {
            shortBy: Ak,
            source: (Zk = Xk.sku, `creatorProduct:${Zk}`),
            onPaid: ck,
            onLogIn: Tk,
            onOpenStore: wk
          })]
        }), nk && (0, yk.jsx)(Rk, {
          disabled: Uk,
          loading: Uk,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: Xk.sku
          },
          onBuy: xk,
          children: (0, yk.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [ik("general:buy"), (0, yk.jsx)("span", {
              children: "\xb7"
            }), (0, yk.jsx)(Kk.e, {
              amount: Xk.price
            })]
          })
        }, Uk ? "awaitingBalance" : "ready"), ("awaiting" === Pk.kind || "buying" === Pk.kind) && (0, yk.jsx)(Dk, {
          hint: "awaiting" === Pk.kind ? ik("creatorPurchase:awaitingGems") : ik("creatorPurchase:buying", {
            item: pk
          }),
          label: ik("general:buy")
        }), "ended" === Pk.kind && (0, yk.jsx)(Ik, {
          ending: Pk.ending,
          item: pk
        })]
      });
      var Zk
    }
    var Fk = Ck(2882),
      ke = Ck(10804),
      ee = Ck(5248),
      Ce = Ck(6355),
      Xe = Ck(10860),
      Se = Ck(2886),
      oe = Ck(3352),
      Te = Ck(10873),
      we = Ck(156),
      ie = Ck(5707),
      Ge = Ck(5727),
      Ve = Ck(10813),
      Ye = Ck(10820),
      de = Ck(10826),
      ue = Ck(4654),
      Ke = Ck(5959),
      Qe = Ck(5701);

    function Je(kk) {
      let {
        item: ek,
        coresNeeded: Ck,
        sku: Xk,
        upgrading: Sk,
        heldPlan: Tk,
        noPlan: wk,
        tooFewSold: ik,
        onPaid: Gk,
        onLogIn: Vk
      } = kk;
      const {
        t: Yk
      } = (0, dk.D)(), {
        plans: uk,
        loadFailed: Kk,
        retry: Qk,
        purchaseUnderWay: Jk,
        subscribeHeld: Pk,
        notice: xk,
        subscribePlan: ck,
        changePlan: Ak
      } = (0, Ye.c)(Vk, {
        inPopup: !0
      }), Uk = (0, de.f)(Ve.m, null !== Tk), lk = null !== Uk.subscription && Uk.subscription.info.currentPeriodEnd <= Date.now();
      if (Kk) return (0, yk.jsx)(Ek, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Qk
      });
      if (null === uk || Uk.loading) return (0, yk.jsx)(sk, {});
      if (null !== Tk && lk) return Tk;
      const pk = null === Sk ? (0, Ve.p)(uk, Ck) : (0, Ve.p)((0, Ve.f)(uk, Sk.from.levels), Sk.cores);
      if (null === pk) return 0 === uk.length ? wk : ik;
      const nk = (0, ie.f)(Yk, pk.pkg, "long"),
        Zk = 1 === Ck;
      let ak = "creatorPurchase:planNeedsBigger";
      return pk.cores === Ck && (ak = Zk ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, yk.jsxs)(yk.Fragment, {
        children: [null === Sk && (0, yk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Yk(ak, {
            item: ek,
            count: Ck,
            cores: pk.cores,
            price: nk,
            lock: (0, we.db)(Fk.f)
          })
        }), (0, yk.jsx)(fk.b, {
          notice: xk,
          className: "CreatorPurchaseNotice"
        }), (null === xk || void 0 === xk ? void 0 : xk.offersRestore) && (0, yk.jsx)(Ke.i, {}), (0, yk.jsx)(Rk, {
          disabled: Pk,
          loading: Jk,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${Xk}:${pk.cores}`
          },
          onBuy: () => {
            !async function() {
              const kk = function(kk) {
                  return `creatorMembership:${kk}`
                }(Xk),
                ek = await (null === Sk ? ck(pk, kk) : Ak(Sk.from, pk, kk));
              "completed" === (null === ek || void 0 === ek ? void 0 : ek.kind) && Gk()
            }()
          },
          children: Yk(null === Sk ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
        }), (0, Qe.f)() && (0, yk.jsx)(Qe.c, {
          pkg: pk.pkg
        })]
      })
    }

    function Pe(kk) {
      var ek, Ck;
      let {
        cores: Xk,
        appStorePlanChange: Sk,
        tooFewSold: Tk,
        ...wk
      } = kk;
      const ik = (0, de.f)(Ve.m, !0),
        Gk = (0, Ye.f)(ik),
        Vk = null !== (ek = null === (Ck = ik.subscription) || void 0 === Ck ? void 0 : Ck.storePage) && void 0 !== ek ? ek : null;
      if (ik.loading) return (0, yk.jsx)(sk, {});
      if (ik.loadFailed && !ik.loaded) return (0, yk.jsx)(Ek, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: ik.reload
      });
      if (null === Gk) {
        const kk = Sk && (0, Qe.f)() && "appStore" === (null === Vk || void 0 === Vk ? void 0 : Vk.store) ? Vk.url : null;
        return null === kk ? wk.noPlan : (0, yk.jsx)(xe, {
          url: kk,
          cores: Xk,
          sku: wk.sku,
          tooFewSold: Tk
        })
      }
      return (0, yk.jsx)(Je, {
        ...wk,
        upgrading: {
          from: Gk,
          cores: Xk
        },
        heldPlan: null,
        tooFewSold: wk.noPlan
      })
    }

    function xe(kk) {
      let {
        url: ek,
        cores: Ck,
        sku: Xk,
        tooFewSold: Sk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), {
        plans: wk,
        loadFailed: Gk,
        retry: Vk
      } = (0, Ye.c)(ik.d, {
        inPopup: !0
      });
      return Gk ? (0, yk.jsx)(Ek, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: Vk
      }) : null === wk ? (0, yk.jsx)(sk, {}) : null === (0, Ve.p)(wk, Ck) ? Sk : (0, yk.jsx)(xk._, {
        className: "CreatorPurchaseMemberCores",
        analyticsClick: {
          id: "creator_purchase.store_plan_page",
          value: Xk
        },
        onClick: () => {
          (0, ue.i)(ek).catch((() => {}))
        },
        children: Tk("memberCores:changePlanInStore", {
          store: Ge.y.appStore
        })
      })
    }
    var ce = Ck(10842);
    const Ae = {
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
      },
      freeFrom: {
        one: "creatorPurchase:coresFreeFrom_one",
        other: "creatorPurchase:coresFreeFrom_other"
      }
    };

    function ye(kk) {
      let {
        shortfall: ek,
        plural: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, dk.D)(), Tk = Ae.freeFrom[Ck];
      return (0, yk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Xk(Tk, {
          memberships: (0, Te.c)(Sk.code, Tk, ek.toEnd),
          date: (0, Xe.c)(Sk.code, Tk, ek.until)
        })
      })
    }

    function Ue(kk) {
      let {
        shortfall: ek,
        price: Ck,
        item: Xk,
        sku: Sk,
        onOpenMemberCores: Tk,
        onPaid: wk,
        onLogIn: ik
      } = kk;
      const {
        t: Gk
      } = (0, dk.D)(), Vk = (0, Yk.useMemberCorePlansSold)(), uk = 1 === ek.shortBy ? "one" : "other", Kk = Ae["ownTooFew" === ek.kind ? "more" : "free"][uk], Qk = (0, yk.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: Gk(Kk, {
          count: ek.shortBy
        })
      }), Jk = (0, yk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Gk("creatorPurchase:coresNotSoldHere")
      }), Pk = Vk && (0, ce.d)(ek), ck = kk => (0, yk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Gk("creatorPurchase:noPlanGivesCores", {
          cores: String(kk)
        })
      }), Ak = (0, yk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Gk("creatorPurchase:coresRanOutHint")
      }), Uk = Vk && ek.upgradeTo <= Se.z[Se.z.length - 1], Rk = (0, yk.jsx)(xk._, {
        className: "CreatorPurchaseMemberCores",
        href: oe.g,
        showPress: !0,
        analyticsClick: {
          id: "creator_purchase.open_membercores",
          value: Sk
        },
        onClick: Tk,
        children: Gk("memberCores:title")
      }), lk = Vk && "ownTooFew" === ek.kind && !Pk, pk = (0, yk.jsxs)(yk.Fragment, {
        children: [(0, yk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Gk("creatorPurchase:planCantGrow")
        }), Rk]
      }), nk = (0, yk.jsxs)(yk.Fragment, {
        children: ["locked" === ek.kind && (0, yk.jsx)(ye, {
          shortfall: ek,
          plural: uk
        }), "freeable" === ek.kind && (0, yk.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: Gk(Ae.freeHint[uk])
        })]
      });
      return (0, ce.j)(ek, Vk) ? (0, yk.jsx)(Je, {
        item: Xk,
        coresNeeded: Ck,
        sku: Sk,
        upgrading: null,
        heldPlan: (0, yk.jsxs)(yk.Fragment, {
          children: [Qk, Ak, Rk]
        }),
        noPlan: (0, yk.jsxs)(yk.Fragment, {
          children: [Qk, Jk]
        }),
        tooFewSold: (0, yk.jsxs)(yk.Fragment, {
          children: [Qk, ck(Ck)]
        }),
        onPaid: wk,
        onLogIn: ik
      }) : (0, yk.jsxs)(yk.Fragment, {
        children: [Qk, "ownTooFew" === ek.kind && !Vk && Jk, !Uk && nk, Pk && Ak, ("freeable" === ek.kind || "locked" === ek.kind || Pk || lk && !Uk) && Rk, Uk && (0, yk.jsx)(Pe, {
          cores: ek.upgradeTo,
          item: Xk,
          coresNeeded: Ck,
          sku: Sk,
          noPlan: lk ? pk : nk,
          appStorePlanChange: !Pk,
          tooFewSold: (0, yk.jsxs)(yk.Fragment, {
            children: [ck(ek.upgradeTo), lk && Rk, !lk && nk]
          }),
          onPaid: wk,
          onLogIn: ik
        })]
      })
    }
    const Re = {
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
      le = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      pe = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function ne() {
      return ke.e.refetchWhileShown()
    }

    function fe(kk) {
      let {
        price: ek,
        item: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, dk.D)(), Tk = (0, Ce.c)(6e4), wk = 1 === ek ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, yk.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: Xk(wk, {
          count: ek,
          item: Ck,
          date: (0, Xe.c)(Sk.code, wk, Tk + Fk.f)
        })
      })
    }

    function Ze(kk) {
      const {
        t: ek
      } = (0, dk.D)(), {
        prompt: Ck
      } = kk;
      return Ck.isHeld ? (0, yk.jsx)(ae, {
        prompt: Ck,
        title: ek("creatorPurchase:titleMember", {
          item: Ck.name
        }),
        children: (0, yk.jsx)(xk.i, {
          className: "CreatorPurchaseOk",
          padDefaultFocus: !0,
          onClick: kk.onClose,
          children: ek("creatorPurchase:ok")
        })
      }) : Ck.isTest || Fk.j ? (0, yk.jsx)(qe, {
        ...kk
      }) : (0, yk.jsx)(ae, {
        prompt: Ck,
        title: ek("creatorPurchase:titleJoin", {
          item: Ck.name
        }),
        children: (0, yk.jsx)(Ik, {
          ending: pe,
          item: Ck.name
        })
      })
    }

    function ae(kk) {
      let {
        prompt: ek,
        title: Ck,
        children: Xk
      } = kk;
      return (0, yk.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, yk.jsx)(jk, {
          title: Ck,
          aside: null
        }), (0, yk.jsx)(hk, {
          prompt: ek,
          price: !1
        }), Xk]
      })
    }

    function qe(kk) {
      var ek, Ck;
      let {
        prompt: Xk,
        buy: Sk,
        onOpenMemberCores: Tk,
        onLogIn: wk
      } = kk;
      const {
        t: ik
      } = (0, dk.D)(), Gk = (0, ee.j)(ke.e, !1), {
        reading: Vk,
        read: Yk
      } = mk(ke.e, {
        skip: Xk.isTest,
        watch: ne
      }), uk = (0, Qk.useCallback)((() => {
        Yk()
      }), [Yk]), {
        step: Jk,
        purchase: Pk,
        onPaid: xk
      } = vk({
        prompt: Xk,
        buy: Sk,
        store: ke.e,
        data: Gk.data,
        spendable: kk => kk.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Re,
        gaveUp: le,
        onShort: uk
      }), ck = Vk || Gk.failed ? null : Gk.data, Ak = null === ck && !Xk.isTest, Uk = Xk.isTest || null === ck ? null : (0, ce.c)(ck, Xk.price, Date.now()), lk = "choose" === Jk.kind && Ak && Gk.failed && !Vk, pk = Xk.name, nk = Xk.isTest || Gk.failed && !Vk || "ended" === Jk.kind ? 0 : null !== (ek = null === (Ck = Gk.data) || void 0 === Ck ? void 0 : Ck.freeCores) && void 0 !== ek ? ek : 0, fk = "choose" === Jk.kind && null === Uk && !lk, Zk = ("choose" === Jk.kind || "awaiting" === Jk.kind) && !fk;
      return (0, yk.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, yk.jsx)(jk, {
          title: ik("creatorPurchase:titleJoin", {
            item: pk
          }),
          aside: nk > 0 && (0, yk.jsx)(Kk.c, {
            amount: nk,
            className: "CreatorPurchaseBalance"
          })
        }), (0, yk.jsx)(hk, {
          prompt: Xk,
          price: Zk && (0, yk.jsx)(Kk.c, {
            amount: Xk.price,
            className: "CreatorPurchasePrice"
          })
        }), Xk.isTest && (0, yk.jsx)(Lk, {
          kind: "membership"
        }), lk && (0, yk.jsx)(Ek, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            Yk()
          }
        }), "choose" === Jk.kind && null !== Uk && (0, yk.jsx)(Ue, {
          shortfall: Uk,
          price: Xk.price,
          item: pk,
          sku: Xk.sku,
          onOpenMemberCores: Tk,
          onPaid: xk,
          onLogIn: wk
        }), fk && (0, yk.jsxs)(yk.Fragment, {
          children: [!Xk.isTest && (0, yk.jsx)(fe, {
            price: Xk.price,
            item: pk
          }), (0, yk.jsx)(Rk, {
            disabled: Ak,
            loading: Ak,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: Xk.sku
            },
            onBuy: Pk,
            children: (0, yk.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [ik("creatorPurchase:join"), (0, yk.jsx)("span", {
                children: "\xb7"
              }), (0, yk.jsx)(Kk.c, {
                amount: Xk.price
              })]
            })
          }, Ak ? "awaitingCores" : "ready")]
        }), ("awaiting" === Jk.kind || "buying" === Jk.kind) && (0, yk.jsx)(Dk, {
          hint: "awaiting" === Jk.kind ? ik("creatorPurchase:awaitingCores") : ik("creatorPurchase:joining", {
            item: pk
          }),
          label: ik("creatorPurchase:join")
        }), "ended" === Jk.kind && (0, yk.jsx)(Ik, {
          ending: Jk.ending,
          item: pk
        })]
      })
    }
    const be = 600,
      re = [{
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

    function Me(kk) {
      let {
        prompt: ek,
        gate: Ck,
        close: Xk
      } = kk;
      const {
        t: Sk
      } = (0, dk.D)(), {
        wrapperProps: Tk
      } = Ak(Ck);
      return (0, yk.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${be}ms`
        },
        children: [(0, yk.jsx)(jk, {
          title: Sk("creatorPurchase:got", {
            item: ek.name
          }),
          aside: ek.isTest && (0, yk.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: Sk("creatorPurchase:testBadge")
          })
        }), (0, yk.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, yk.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, yk.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, yk.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: re.map(((kk, ek) => {
                let {
                  angle: Ck,
                  reach: Xk,
                  delayMs: Sk,
                  colour: Tk,
                  size: wk,
                  spin: ik
                } = kk;
                const Gk = Ck * Math.PI / 180;
                return (0, yk.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${Tk}`,
                  style: {
                    "--x": Math.cos(Gk) * Xk,
                    "--y": Math.sin(Gk) * Xk,
                    "--angle": `${Ck}deg`,
                    "--delay": `${Sk}ms`,
                    "--size": wk,
                    "--spin": `${ik}deg`
                  }
                }, ek)
              }))
            }), (0, yk.jsx)(zk, {
              icon: ek.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, yk.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== ek.description && (0, yk.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: ek.description
            }), (0, yk.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...Tk,
              children: (0, yk.jsx)(xk.i, {
                padDefaultFocus: !0,
                onClick: () => {
                  Ck.takeClick() && Xk()
                },
                children: Sk("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function je(kk) {
      const {
        prompt: ek
      } = kk;
      let Ck = !1,
        Xk = !1,
        Sk = () => {},
        Yk = null;
      const dk = () => {
          Yk ??= function(kk) {
            const ek = new ck(be, (() => performance.now())),
              Ck = Tk.NotificationProvider.showCustomPopup({
                body: Ck => (0, yk.jsx)(Me, {
                  prompt: kk,
                  gate: ek,
                  close: Ck
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  ek.isReady() && Ck.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return Ck.tearDownNotification
          }(ek)
        },
        uk = () => {
          Xk || Sk()
        };

      function Kk(kk) {
        return async ek => {
          Xk = !0;
          try {
            const Xk = await kk(ek);
            return "purchased" === Xk && (Ck = !0, dk(), Sk()), Xk
          } finally {
            Xk = !1
          }
        }
      }
      const Qk = Tk.NotificationProvider.showCustomPopup({
        body: ek => {
          Sk = ek;
          const Ck = () => {
            ek(), (0, ik.d)()
          };
          return "membership" === kk.kind ? (0, yk.jsx)(Ze, {
            prompt: kk.prompt,
            buy: Kk(kk.buy),
            onOpenMemberCores: () => {
              ek(), (0, Vk.b)(kk.prompt)
            },
            onLogIn: Ck,
            onClose: ek
          }) : (0, yk.jsx)(Bk, {
            prompt: kk.prompt,
            buy: Kk(kk.buy),
            onLogIn: Ck,
            onOpenStore: () => {
              ek(), (0, Gk.t)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: uk,
        onExitButton: uk,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: Qk.getResult().then((() => (Ck || ek.isHeld || (0, wk.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: ek.sku
        }), Ck ? "purchased" : "declined"))),
        showSuccess: dk,
        close: () => {
          var kk;
          Qk.tearDownNotification(), null === (kk = Yk) || void 0 === kk || kk()
        }
      }
    }
    const Le = 24e4;
    let ze = null;

    function he(kk, ek) {
      const Ck = kk.waitingBuy;
      kk.waitingBuy = null, null === Ck || void 0 === Ck || Ck.settle(ek)
    }

    function De(kk, ek) {
      Xk.gameBridge.send("answerCreatorPurchase", {
        Ww: kk,
        accepted: !0,
        Hw: ek
      })
    }

    function Ee(kk) {
      Xk.gameBridge.send("answerCreatorPurchase", {
        Ww: kk,
        accepted: !1,
        Hw: 0
      })
    }

    function se(kk) {
      return "notEnoughCores" === kk || "alreadyMember" === kk ? (console.warn(`Creator purchase: a product prompt got the membership state ${kk}`), "failed") : kk
    }

    function Ie(kk) {
      return "notEnough" === kk ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : kk
    }

    function te(kk, ek) {
      const Ck = {
          sku: kk.cpSku,
          name: kk.cpName,
          description: kk.cpDescription,
          icon: kk.cpIcon,
          price: kk.cpPrice,
          gameName: kk.cpGameName,
          isTest: kk.cpIsTest,
          isHeld: kk.cpIsHeld
        },
        Xk = kk => Ck => function(kk, ek, Ck) {
          return new Promise((Xk => {
            const Sk = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${kk.Ww}`), he(kk, "failed")
            }), Le);
            kk.waitingBuy = {
              Hw: ek,
              settle: kk => {
                clearTimeout(Sk), Xk(Ck(kk))
              }
            }, De(kk.Ww, ek)
          }))
        }(ek, Ck, kk);
      return "product" === kk.cpProductKind ? {
        kind: "product",
        prompt: Ck,
        buy: Xk(se)
      } : {
        kind: "membership",
        prompt: Ck,
        buy: Xk(Ie)
      }
    }

    function We(kk) {
      const ek = kk;
      "prompt" === ek.cpMsg ? function(kk) {
        var ek;
        if ((null === (ek = ze) || void 0 === ek ? void 0 : ek.Ww) === kk.cpPromptId) return void(ze.declined ? Ee(ze.Ww) : null !== ze.waitingBuy && De(ze.Ww, ze.waitingBuy.Hw));
        const Ck = {
            Ww: kk.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          Xk = je(te(kk, Ck));
        Ck.close = Xk.close, Ck.showSuccess = Xk.showSuccess, ze = Ck, (0, Sk.b)((() => {
          Ck.ended = !0, Xk.close(), he(Ck, "failed"), ze === Ck && (ze = null)
        })), Xk.result.then((kk => {
          "declined" !== kk || Ck.ended || (Ck.declined = !0, Ee(Ck.Ww))
        }))
      }(ek) : "state" === ek.cpMsg ? function(kk) {
        const {
          cpPromptId: ek,
          cpState: Ck
        } = kk, Xk = ze, Sk = "notEnough" === Ck || "notEnoughCores" === Ck;
        (null === Xk || void 0 === Xk ? void 0 : Xk.Ww) !== ek || Xk.ended || Sk && null === Xk.waitingBuy || (Sk || (Xk.ended = !0), "closed" === Ck || null === Xk.waitingBuy ? Xk.close() : "purchased" === Ck && Xk.showSuccess(), he(Xk, "closed" === Ck ? "failed" : Ck))
      }(ek) : console.warn("Creator purchase: unknown game message", kk)
    }
  },
  10842: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return kk.active.reduce(((kk, ek) => kk + ek.cores), ek)
    }

    function Sk(kk, ek, Ck) {
      const Sk = ek - kk.freeCores;
      if (Sk <= 0) return null;
      const Tk = Xk(kk, ek);
      if (kk.ownedCores < ek) return {
        shortBy: Sk,
        kind: "ownTooFew",
        owned: kk.ownedCores,
        delegated: Tk - ek,
        upgradeTo: Tk
      };
      const wk = Tk - kk.ownedCores;
      let ik = 0;
      const Gk = [],
        Vk = [];
      for (const Xk of kk.active) Xk.unlocked || Xk.lockedUntil <= Ck ? (ik += Xk.cores, Gk.push(Xk)) : Vk.push(Xk);
      if (ik >= wk) return {
        shortBy: Sk,
        kind: "freeable",
        upgradeTo: Tk
      };
      Vk.sort(((kk, ek) => kk.lockedUntil - ek.lockedUntil));
      let Yk = Ck;
      for (const Xk of Vk) {
        if (ik >= wk && Xk.lockedUntil > Yk) break;
        Yk = Xk.lockedUntil, Gk.push(Xk), ik += Xk.cores
      }
      Gk.sort(((kk, ek) => ek.cores - kk.cores));
      const dk = [];
      let uk = 0,
        Kk = 0;
      for (const [Xk, Pk] of Gk.entries()) {
        if (uk >= wk) break;
        dk.push(Pk), uk += Pk.cores, Kk = Xk
      }
      const Qk = dk[dk.length - 1],
        Jk = Gk.findLast(((kk, ek) => ek > Kk && uk - Qk.cores + kk.cores >= wk));
      return void 0 !== Jk && (dk[dk.length - 1] = Jk), {
        shortBy: Sk,
        kind: "locked",
        until: Yk,
        toEnd: dk,
        upgradeTo: Tk
      }
    }

    function Tk(kk, ek) {
      return ek && "ownTooFew" === (null === kk || void 0 === kk ? void 0 : kk.kind) && 0 === kk.owned && 0 === kk.delegated
    }

    function wk(kk) {
      return "ownTooFew" === kk.kind && 0 === kk.owned && kk.delegated > 0
    }
    Ck.d(ek, {
      c: () => Sk,
      d: () => wk,
      f: () => Xk,
      j: () => Tk
    })
  },
  40198: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(62);
    const Sk = 2e3,
      Tk = 10;

    function wk(kk) {
      let {
        waiting: ek,
        store: Ck,
        data: wk,
        arrived: ik,
        onArrived: Gk,
        onGaveUp: Vk
      } = kk;
      const Yk = (0, Xk.useRef)({
        arrived: ik,
        onArrived: Gk,
        onGaveUp: Vk
      });
      Yk.current = {
        arrived: ik,
        onArrived: Gk,
        onGaveUp: Vk
      }, (0, Xk.useEffect)((() => {
        ek && Yk.current.arrived(wk) && Yk.current.onArrived()
      }), [ek, wk]), (0, Xk.useEffect)((() => {
        if (!ek) return;
        let kk, Xk = !1,
          wk = 0;
        const ik = () => {
            kk = setTimeout((() => {
              Gk()
            }), Sk)
          },
          Gk = async () => {
            wk++, await Ck.refresh(), Xk || Yk.current.arrived(Ck.getState().data) || (wk >= Tk ? Yk.current.onGaveUp() : ik())
          };
        return ik(), () => {
          Xk = !0, clearTimeout(kk)
        }
      }), [ek, Ck])
    }
  },
  10860: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1510);

    function Sk(kk, ek, Ck) {
      return (0, Xk.g)(kk, ek, function(kk) {
        return 6e4 * Math.ceil(kk / 6e4)
      }(Ck), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10873: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1510);

    function Sk(kk, ek, Ck) {
      const Sk = (0, Xk.r)(kk, ek),
        Tk = Ck.map((kk => {
          let {
            membershipName: ek,
            game: Ck
          } = kk;
          return null === Ck ? ek : (0, Xk.x)(Sk, "memberCores:membershipInGame", {
            membership: ek,
            game: Ck.name
          })
        }));
      return new Intl.ListFormat(Sk, {
        type: "conjunction"
      }).format(Tk)
    }
  },
  10804: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      f: () => uk,
      g: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(5248),
      Tk = Ck(2058),
      wk = Ck(2261),
      ik = Ck(1414),
      Gk = Ck(1420);
    class Vk extends Sk.e {
      constructor() {
        super("MemberCore delegations", ((kk, ek) => Tk.c.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
          retries: ek ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(wk.e, "memberships")
      }
      async end(kk) {
        const ek = {
            delegationId: kk
          },
          Ck = await this.send("/social/membercores/end", ek);
        return "ended" === Ck.outcome && this.refresh(), Ck
      }
      async endLockNow(kk) {
        const ek = {
          delegationId: kk
        };
        await this.send("/social/membercores/end-lock-now", ek), this.refresh()
      }
      async send(kk, ek) {
        return await Tk.c.makeSocialApiRequest(kk, await Gk.userContextManager.getCurrentUserContext(), ek, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const Yk = new Vk;

    function dk() {
      const {
        userContext: kk
      } = (0, ik.b)();
      (0, Xk.useEffect)((() => Yk.refetchWhileShown()), []);
      const ek = (0, Sk.j)(Yk, !0);
      return ek.accountId === kk.whamm ? ek : {
        ...ek,
        data: null
      }
    }

    function uk(kk, ek) {
      return null !== kk && 0 === kk.ownedCores && ek.loaded && null === ek.subscription
    }
  },
  10813: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      f: () => Vk,
      i: () => wk,
      l: () => Yk,
      m: () => ik,
      p: () => Tk
    });
    var Xk = Ck(2886),
      Sk = Ck(10815);

    function Tk(kk, ek) {
      var Ck;
      return null !== (Ck = kk.find((kk => kk.cores >= ek))) && void 0 !== Ck ? Ck : null
    }

    function wk(kk) {
      return kk.flatMap((kk => {
        const ek = (0, Xk.M)(kk.productId);
        return null === ek ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
          cores: ek,
          pkg: kk
        }]
      })).sort(((kk, ek) => kk.cores - ek.cores))
    }
    const ik = {
      entitlementId: Xk.G,
      placementId: Xk.P
    };

    function Gk(kk) {
      return kk.flatMap((kk => {
        const ek = (0, Xk.M)(kk);
        return null === ek ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [ek]
      }))
    }

    function Vk(kk, ek) {
      return kk.filter((kk => ek.includes(kk.cores)))
    }

    function Yk(kk, ek, Ck) {
      if (null === kk) return new Map;
      let Xk = [];
      return kk.date.renews ? null !== ek && (Xk = (0, Sk.e)(Ck, ek)) : Xk = Ck, new Map(Xk.map((ek => {
        let {
          delegationId: Ck
        } = ek;
        return [Ck, kk.date.at]
      })))
    }
  },
  10820: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk,
      e: () => Kk,
      f: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(2886),
      Tk = Ck(5701),
      wk = Ck(2856),
      ik = Ck(10804),
      Gk = Ck(10813),
      Vk = Ck(5953);

    function Yk(kk) {
      return null !== kk && kk.info.store === (0, wk.getBillingStore)()
    }

    function dk(kk) {
      return (0, Xk.useMemo)((() => null === kk ? [] : (0, Gk.c)(kk)), [kk])
    }

    function uk(kk) {
      let {
        subscription: ek,
        reload: Ck
      } = kk;
      const Xk = dk(Yk(ek) && (0, wk.storeChangesPlansHere)() ? ek.actions.changeTo : null);
      return null === ek || 0 === Xk.length ? null : {
        subscription: ek,
        levels: Xk,
        reload: Ck
      }
    }

    function Kk(kk) {
      let {
        subscription: ek
      } = kk;
      const Ck = Yk(ek),
        Xk = dk(Ck ? ek.actions.changeAtRenewalTo : null),
        Tk = Ck ? ek.info.pendingProductId : null,
        wk = null === Tk ? null : (0, Sk.M)(Tk);
      return null === ek || 0 === Xk.length && null === wk ? null : {
        subscription: ek,
        levels: Xk,
        movingTo: wk
      }
    }
    const Qk = {
      placementId: Sk.P,
      plan: {
        item: Sk.P
      },
      loadPreview: null
    };

    function Jk(kk) {
      let {
        inPopup: ek = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ck = (0, wk.useMemberCorePlansSold)(),
        {
          offer: Yk,
          purchaseUnderWay: dk,
          notice: uk,
          subscribeHeld: Kk,
          mountedRef: Jk,
          checkOut: Pk,
          retry: xk
        } = (0, Vk.f)(Qk, kk),
        [ck, Ak] = (0, Xk.useState)(!1);
      let yk = null;
      async function Uk(kk) {
        if (!(0, Tk.f)() || ek) return !0;
        Ak(!0);
        const Ck = await (0, Tk.h)((0, Sk.I)(kk.cores), kk.pkg);
        return Jk.current && Ak(!1), Ck && Jk.current
      }
      return Ck && "unavailable" !== (null === Yk || void 0 === Yk ? void 0 : Yk.kind) ? "loaded" === (null === Yk || void 0 === Yk ? void 0 : Yk.kind) && (yk = (0, Gk.i)(Yk.packages)) : yk = [], {
        plans: yk,
        loadFailed: Ck && "loadFailed" === (null === Yk || void 0 === Yk ? void 0 : Yk.kind),
        retry: xk,
        purchaseUnderWay: dk || ck,
        subscribeHeld: Kk,
        notice: uk,
        subscribePlan: async function(kk, ek) {
          if (!await Uk(kk)) return null;
          const Ck = await Pk(kk.pkg, ek);
          return "completed" === (null === Ck || void 0 === Ck ? void 0 : Ck.kind) && ik.e.refresh(), Ck
        },
        changePlan: async function(kk, ek, Ck) {
          if (!await Uk(ek)) return null;
          const Xk = await Pk(ek.pkg, Ck, kk.subscription.key);
          return "completed" === (null === Xk || void 0 === Xk ? void 0 : Xk.kind) && (ik.e.refresh(), Jk.current && kk.reload()), Xk
        }
      }
    }
  },
  10826: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => xk,
      f: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(5369),
      Tk = Ck(5362),
      wk = Ck(145),
      ik = Ck(1414),
      Gk = Ck(2261),
      Vk = Ck(2856),
      Yk = Ck(5419),
      dk = Ck(5727),
      uk = Ck(5733),
      Kk = Ck(5716),
      Qk = Ck(5333),
      Jk = Ck(5342);

    function Pk(kk, ek) {
      let {
        customerInfo: Ck
      } = kk;
      const Xk = (0, wk.e)(Ck.entitlements, ek);
      if (void 0 !== Xk) return Object.entries(Ck.subscriptions).find((kk => {
        let [, ek] = kk;
        return ek.productId === Xk.productId && ek.store === Xk.store && !(0, Sk.o)(ek.status)
      }))
    }

    function xk(kk) {
      var ek;
      return null !== (ek = kk.pendingProductId) && void 0 !== ek ? ek : kk.productId
    }

    function ck(kk, ek) {
      var Ck;
      const {
        userContext: Sk
      } = (0, ik.b)(), ck = (0, Vk.usePurchasesAllowed)(), Ak = ek && ck, yk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== Ck ? Ck : null, Uk = (0, Xk.useRef)(kk);
      Uk.current = kk;
      const [Rk, lk] = (0, Xk.useState)(null), [pk, nk] = (0, Xk.useState)(!1), [fk, Zk] = (0, Xk.useState)(!1), [ak, qk] = (0, Xk.useState)(null), [bk, rk] = (0, Xk.useState)(0);
      (0, Xk.useEffect)((() => {
        if (!Ak) return;
        let kk = !1;
        const ek = () => {
          (async function(kk) {
            var ek, Ck;
            const [Xk, Sk] = await Promise.all([(0, Jk.getBillingClient)().getSubscriptions(), null === kk ? [] : (0, Qk.k)(kk.placementId)]), Tk = void 0 === (null === kk || void 0 === kk ? void 0 : kk.renewalPlacementIdOf) ? void 0 : Pk(Xk, kk.entitlementId), wk = void 0 === Tk ? null : null !== (ek = null === kk || void 0 === kk || null === (Ck = kk.renewalPlacementIdOf) || void 0 === Ck ? void 0 : Ck.call(kk, xk(Tk[1]))) && void 0 !== ek ? ek : null;
            return [Xk, null === wk ? Sk : await (0, Qk.k)(wk)]
          })(Uk.current).then((ek => {
            let [Ck, Xk] = ek;
            kk || (lk({
              for: Sk,
              answer: Ck,
              packages: Xk
            }), nk(!1))
          }), (ek => {
            console.error("Billing: loading the player's subscriptions failed:", ek), kk || nk(!0)
          }))
        };
        ek();
        const Ck = Gk.e.addRefetchListener("billing", ek);
        return () => {
          kk = !0, Ck()
        }
      }), [Ak, Sk, yk, bk]);
      const Mk = Ak && null !== kk && null !== Rk && Rk.for === Sk,
        jk = Mk ? function(kk, ek, Ck, Xk) {
          var Sk, ik;
          const Gk = (0, Kk.b)(kk.customerInfo, ek, Xk),
            Yk = null === Gk ? void 0 : Pk(kk, ek);
          if (null === Gk || void 0 === Yk) return null;
          const [uk, Qk] = Yk, Jk = (0, Vk.getBillingStore)(), ck = (0, Vk.getBillingSurface)(), Ak = xk(Qk), yk = Qk.store === Jk && null !== (Sk = Ck.find((kk => kk.productId === Ak))) && void 0 !== Sk ? Sk : null;
          return {
            key: uk,
            info: Qk,
            actions: (0, dk.v)(null !== (ik = (0, wk.e)(kk.actions, uk)) && void 0 !== ik ? ik : Tk.s, Qk, ck),
            date: Gk,
            pkg: yk,
            storePage: (0, dk.p)(Qk, ck)
          }
        }(Rk.answer, kk.entitlementId, Rk.packages, Date.now()) : null;
      const Lk = Ak && null !== kk && pk;
      return {
        subscription: jk,
        loaded: Mk,
        loading: Ak && null !== kk && !Mk && !Lk,
        loadFailed: Lk,
        busy: fk,
        errorKey: ak,
        change: async function(kk, ek) {
          if (null === jk || fk || (0, uk.d)(Sk)) return !1;
          if (void 0 !== ek && !await ek()) return !1;
          Zk(!0), qk(null);
          try {
            const ek = await
            function(kk, ek) {
              const Ck = (0, Jk.getBillingClient)();
              switch (ek) {
                case "cancel":
                  return Ck.cancelSubscription(kk);
                case "resume":
                  return Ck.resumeSubscription(kk);
                default:
                  return Ck.changeSubscriptionAtRenewal(kk, ek.changeAtRenewalTo)
              }
            }(jk.key, kk);
            return lk((kk => null === kk ? null : {
              ...kk,
              for: Sk,
              answer: ek
            })), (0, Yk.g)(), !1
          } catch (Ck) {
            return (0, uk.j)(Ck, qk), !0
          } finally {
            Zk(!1)
          }
        },
        openManagePage: async function() {
          if (null !== jk && !fk && !(0, uk.d)(Sk)) {
            Zk(!0), qk(null);
            try {
              await (0, uk.g)(jk.key)
            } catch (kk) {
              (0, uk.j)(kk, qk)
            } finally {
              Zk(!1)
            }
          }
        },
        reload: function() {
          nk(!1), rk((kk => kk + 1))
        }
      }
    }
  },
  10558: (kk, ek, Ck) => {
    function Xk(kk) {
      let ek = Tk[kk];
      const Ck = kk.split(" ");
      if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
        const kk = Ck.join(" "),
          Xk = Sk[kk];
        Xk && (ek = Xk)
      }
      return ek
    }
    Ck.d(ek, {
      b: () => Tk,
      d: () => Xk
    });
    const Sk = {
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
      Tk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10709: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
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
  10545: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      i: () => xk,
      k: () => Qk,
      l: () => dk,
      m: () => uk
    });
    var Xk = Ck(10553),
      Sk = Ck(10561),
      Tk = Ck(10558),
      wk = Ck(145);
    const ik = new Set(["Air", "Unloaded", "temp"]),
      Gk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Vk = new Set(Xk.f);

    function Yk(kk) {
      var ek;
      return !ik.has(kk) && !Gk.test(kk) && (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.name) === kk
    }

    function dk(kk) {
      return Vk.has(kk)
    }

    function uk(kk) {
      return Yk(kk) || dk(kk)
    }
    const Kk = ["SuperGem", "MemberCore"];

    function Qk(kk) {
      return Kk.includes(kk)
    }
    let Jk = null;

    function Pk() {
      return null === Jk && (Sk.c.finish(), Jk = Object.keys(Sk.e).filter(Yk).sort(((kk, ek) => Number(void 0 === Sk.e[kk].type) - Number(void 0 === Sk.e[ek].type)))), Jk
    }

    function xk(kk) {
      var ek, Ck;
      return ("GrayscaleArmour" === (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.type) || Object.hasOwn(Tk.b, kk)) && null !== (Ck = (0, Tk.d)(kk)) && void 0 !== Ck ? Ck : null
    }
  },
  10815: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      let Ck = function(kk) {
        let ek = 0;
        for (const {
            cores: Ck
          }
          of kk) ek += Ck;
        return ek
      }(kk);
      const Xk = [],
        Sk = [...kk].sort(((kk, ek) => ek.startedAt - kk.startedAt));
      for (const Tk of Sk) {
        if (Ck <= ek) break;
        Xk.push(Tk), Ck -= Tk.cores
      }
      return Xk
    }
    Ck.d(ek, {
      e: () => Xk
    })
  },
  10553: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => Sk
    });
    const Xk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Sk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);