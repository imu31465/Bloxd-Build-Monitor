export const id = 176;
export const ids = [176];
export const modules = {
  56113: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      onCreatorPurchaseGameMessage: () => rj
    });
    var nU = eU(2690),
      FU = eU(3502),
      OU = eU(1853),
      pU = eU(2004),
      KU = eU(4945),
      TU = eU(3319),
      wU = eU(5722),
      qU = (eU(4745), eU(1527)),
      uU = eU(4702),
      AU = eU(4297),
      lU = eU(70),
      JU = eU(1406),
      WU = eU.n(JU),
      aU = eU(1979);
    class zU {
      constructor(UU, jU) {
        this.delayMs = UU, this.now = jU, this.readyAt = null, this.pressStartedAt = null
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
        const UU = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === UU || UU >= this.readyAt)
      }
    }

    function fU(UU) {
      const [jU, eU] = (0, lU.useState)(!1);
      return (0, lU.useEffect)((() => {
        UU.open();
        const jU = setTimeout((() => {
          eU(!0)
        }), UU.delayMs);
        return () => {
          clearTimeout(jU)
        }
      }), [UU]), {
        ready: jU,
        wrapperProps: {
          "data-pad-arming": jU ? void 0 : "",
          onPointerDownCapture: () => {
            UU.pressStarted()
          },
          onKeyDownCapture: jU => {
            if ("Enter" === jU.key || " " === jU.key) return jU.repeat || !UU.isReady() ? (jU.preventDefault(), void jU.stopPropagation()) : void UU.pressStarted()
          }
        }
      }
    }
    var tU = eU(1435);
    const HU = 3e3;

    function DU(UU) {
      let {
        disabled: jU = !1,
        loading: eU = !1,
        onBuy: nU,
        analyticsClick: FU,
        children: OU
      } = UU;
      const [KU] = (0, lU.useState)((() => new zU(HU, (() => performance.now())))), {
        ready: TU,
        wrapperProps: wU
      } = fU(KU);
      return (0, tU.jsxs)("div", {
        className: WU()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !TU
        }),
        ...wU,
        children: [(0, tU.jsx)(aU.o, {
          disabled: jU,
          loading: eU,
          padDefaultFocus: !0,
          onClick: () => {
            KU.takeClick() && null === document.pointerLockElement && (FU && (0, pU.reportAnalyticsClick)(FU), nU())
          },
          children: OU
        }), (0, tU.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${HU}ms`
          }
        })]
      })
    }
    var RU = eU(4775),
      LU = eU(4912),
      SU = eU(5106),
      cU = eU(5142),
      NU = eU(3039),
      XU = eU(9923),
      oU = eU(1662),
      EU = eU(1899),
      BU = eU(2841),
      ZU = eU(1985);

    function rU(UU) {
      let {
        title: jU,
        aside: eU
      } = UU;
      return (0, tU.jsxs)(oU.c, {
        className: "CreatorPurchaseHeader",
        children: [(0, tU.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: jU
        }), eU]
      })
    }

    function YU(UU) {
      let {
        kind: jU
      } = UU;
      const {
        t: eU
      } = (0, qU.P)();
      return (0, tU.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, tU.jsx)("div", {
          children: eU("creatorPurchase:testFree")
        }), "membership" === jU && (0, tU.jsx)("div", {
          children: eU("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function IU(UU) {
      let {
        icon: jU,
        className: eU
      } = UU;
      return (0, tU.jsxs)("div", {
        className: eU,
        children: [(0, XU.j)(jU) && (0, tU.jsx)(EU.c, {
          name: jU
        }), !(0, XU.j)(jU) && (0, tU.jsx)(BU.c, {
          itemName: jU,
          amount: 0
        })]
      })
    }

    function GU(UU) {
      let {
        prompt: jU,
        price: eU
      } = UU;
      return (0, tU.jsxs)("div", {
        className: WU()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(eU)
        }),
        children: [(0, tU.jsx)(IU, {
          icon: jU.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, tU.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, tU.jsx)("b", {
            children: jU.name
          }), "" !== jU.description && (0, tU.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: jU.description
          })]
        }), eU]
      })
    }

    function hU(UU) {
      let {
        hint: jU,
        label: eU
      } = UU;
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: jU
        }), (0, tU.jsx)(aU.o, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: eU
        })]
      })
    }

    function VU(UU) {
      let {
        messageKey: jU,
        onRetry: eU
      } = UU;
      return (0, tU.jsx)(cU.g, {
        messageKey: jU,
        retry: eU,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function yU() {
      return (0, tU.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, tU.jsx)(ZU.e, {})
      })
    }

    function iU(UU) {
      let {
        ending: {
          messageKey: jU,
          tone: eU
        },
        item: nU
      } = UU;
      const {
        t: FU
      } = (0, qU.P)();
      return (0, tU.jsx)("div", {
        className: WU()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === eU
        }),
        children: FU(jU, {
          item: nU
        })
      })
    }

    function gU(UU) {
      var jU;
      let {
        shortBy: eU,
        source: nU,
        onPaid: FU,
        onLogIn: OU,
        onOpenStore: pU
      } = UU;
      const {
        t: KU
      } = (0, qU.P)(), {
        bundles: TU,
        loadFailed: wU,
        retry: uU,
        purchaseUnderWay: JU,
        notice: aU,
        buyBundle: zU
      } = (0, RU.d)(OU), [fU, HU] = (0, lU.useState)(null), XU = (0, tU.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: KU("creatorPurchase:shortBy", {
          amount: eU.toLocaleString()
        })
      });
      if (wU) return (0, tU.jsxs)(tU.Fragment, {
        children: [XU, (0, tU.jsx)(VU, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: uU
        })]
      });
      if (!TU) return (0, tU.jsxs)(tU.Fragment, {
        children: [XU, (0, tU.jsx)(yU, {})]
      });
      const {
        suggested: oU,
        covers: EU
      } = (0, LU.d)(TU, eU), BU = null !== (jU = oU.find((UU => UU.sku === fU))) && void 0 !== jU ? jU : oU[0], ZU = BU.amount - eU, rU = EU ? BU === oU[0] ? "covers" : "upsell" : "short";
      return (0, tU.jsxs)(tU.Fragment, {
        children: [XU, (0, tU.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: oU.map((UU => {
            const jU = UU === BU;
            return (0, tU.jsxs)("button", {
              type: "button",
              className: WU()("CreatorPurchaseBundle", {
                Selected: jU
              }),
              "aria-pressed": jU,
              disabled: JU,
              onClick: () => {
                HU(UU.sku)
              },
              children: [(0, tU.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, tU.jsx)(AU.f, {
                  amount: UU.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), EU && UU !== oU[0] && (0, tU.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: KU("creatorPurchase:recommended")
                })]
              }), (0, tU.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, SU.f)(UU.package)
              })]
            }, UU.sku)
          }))
        }), EU && ZU > 0 && (0, tU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: KU("creatorPurchase:leftOver", {
            amount: ZU.toLocaleString()
          })
        }), !EU && (0, tU.jsx)(NU.e, {
          className: "CreatorPurchaseMoreGems",
          onClick: pU,
          children: KU("creatorPurchase:getMoreGems")
        }), (0, tU.jsx)(cU.e, {
          notice: aU,
          className: "CreatorPurchaseNotice"
        }), (0, tU.jsx)(DU, {
          loading: JU,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${BU.sku}:${rU}`
          },
          onBuy: () => {
            !async function(UU) {
              const jU = await zU(UU, nU);
              EU && "completed" === jU.kind && FU()
            }(BU)
          },
          children: KU("general:buy")
        })]
      })
    }
    var QU = eU(3075);
    const CU = 2e3,
      mU = 10;

    function kU(UU) {
      let {
        prompt: jU,
        buy: eU,
        store: nU,
        data: FU,
        spendable: OU,
        shortOutcome: pU,
        endings: KU,
        gaveUp: TU,
        onShort: wU
      } = UU;
      const qU = (0, QU.d)(),
        [uU, AU] = (0, lU.useState)({
          kind: "choose"
        }),
        JU = (0, lU.useCallback)((() => {
          (async () => {
            let UU;
            AU({
              kind: "buying"
            });
            try {
              UU = await eU(jU.price)
            } catch (FU) {
              console.error("Creator purchase: sending failed", jU.sku, FU), UU = "failed"
            }
            if ("purchased" !== UU) {
              if (qU.current) UU === pU ? (await wU(), qU.current && AU({
                kind: "choose"
              })) : AU({
                kind: "ended",
                ending: KU[UU]
              })
            } else jU.isTest || nU.refresh()
          })()
        }), [eU, KU, qU, wU, jU.isTest, jU.price, jU.sku, pU, nU]);
      ! function(UU) {
        let {
          waiting: jU,
          store: eU,
          data: nU,
          arrived: FU,
          onArrived: OU,
          onGaveUp: pU
        } = UU;
        const KU = (0, lU.useRef)({
          arrived: FU,
          onArrived: OU,
          onGaveUp: pU
        });
        KU.current = {
          arrived: FU,
          onArrived: OU,
          onGaveUp: pU
        }, (0, lU.useEffect)((() => {
          jU && KU.current.arrived(nU) && KU.current.onArrived()
        }), [jU, nU]), (0, lU.useEffect)((() => {
          if (!jU) return;
          let UU, nU = !1,
            FU = 0;
          const OU = () => {
              UU = setTimeout((() => {
                pU()
              }), CU)
            },
            pU = async () => {
              FU++, await eU.refresh(), nU || KU.current.arrived(eU.getState().data) || (FU >= mU ? KU.current.onGaveUp() : OU())
            };
          return OU(), () => {
            nU = !0, clearTimeout(UU)
          }
        }), [jU, eU])
      }({
        waiting: "awaiting" === uU.kind,
        store: nU,
        data: FU,
        arrived: UU => null !== UU && OU(UU) >= jU.price,
        onArrived: JU,
        onGaveUp: () => {
          AU({
            kind: "ended",
            ending: TU
          })
        }
      });
      const WU = (0, lU.useCallback)((() => {
        AU((UU => "choose" === UU.kind ? {
          kind: "awaiting"
        } : UU))
      }), []);
      return {
        step: uU,
        purchase: JU,
        onPaid: WU
      }
    }

    function sU(UU) {
      let {
        skip: jU = !1,
        watch: eU
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const nU = (0, QU.d)(),
        [FU, OU] = (0, lU.useState)(!jU),
        pU = (0, lU.useCallback)((async () => {
          OU(!0), await UU.refresh(), nU.current && OU(!1)
        }), [nU, UU]);
      return (0, lU.useEffect)((() => {
        jU || pU()
      }), [pU, jU]), (0, lU.useEffect)((() => jU || null === eU || void 0 === eU ? void 0 : eU()), [jU, eU]), {
        reading: FU,
        read: pU
      }
    }
    const bU = {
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
      MU = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function xU() {
      return uU.premiumCurrencyWalletStore.refresh()
    }

    function vU(UU) {
      var jU, eU;
      let {
        prompt: nU,
        buy: FU,
        onLogIn: OU,
        onOpenStore: pU
      } = UU;
      const {
        t: KU
      } = (0, qU.P)(), TU = (0, uU.usePremiumCurrencyWalletState)(), wU = null !== (jU = null === (eU = TU.data) || void 0 === eU ? void 0 : eU.balance) && void 0 !== jU ? jU : null, lU = sU(uU.premiumCurrencyWalletStore, {
        skip: nU.isTest
      }), {
        step: JU,
        purchase: WU,
        onPaid: aU
      } = kU({
        prompt: nU,
        buy: FU,
        store: uU.premiumCurrencyWalletStore,
        data: TU.data,
        spendable: UU => UU.balance,
        shortOutcome: "notEnough",
        endings: bU,
        gaveUp: MU,
        onShort: xU
      }), zU = nU.isTest || null === wU ? 0 : nU.price - wU, fU = null === wU && !nU.isTest, HU = "choose" === JU.kind && fU && TU.failed && !lU.reading, RU = nU.name, LU = "choose" === JU.kind && zU <= 0 && !HU, SU = ("choose" === JU.kind || "awaiting" === JU.kind) && !LU;
      return (0, tU.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, tU.jsx)(rU, {
          title: KU("creatorPurchase:title", {
            item: RU
          }),
          aside: !nU.isTest && (0, tU.jsx)(AU.f, {
            amount: wU,
            className: "CreatorPurchaseBalance"
          })
        }), (0, tU.jsx)(GU, {
          prompt: nU,
          price: SU && (0, tU.jsx)(AU.f, {
            amount: nU.price,
            className: "CreatorPurchasePrice"
          })
        }), nU.isTest && (0, tU.jsx)(YU, {
          kind: "product"
        }), HU && (0, tU.jsx)(VU, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            lU.read()
          }
        }), "choose" === JU.kind && zU > 0 && (0, tU.jsx)(gU, {
          shortBy: zU,
          source: `creatorProduct:${nU.sku}`,
          onPaid: aU,
          onLogIn: OU,
          onOpenStore: pU
        }), LU && (0, tU.jsx)(DU, {
          disabled: fU,
          loading: fU,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: nU.sku
          },
          onBuy: WU,
          children: (0, tU.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [KU("general:buy"), (0, tU.jsx)("span", {
              children: "\xb7"
            }), (0, tU.jsx)(AU.f, {
              amount: nU.price
            })]
          })
        }, fU ? "awaitingBalance" : "ready"), ("awaiting" === JU.kind || "buying" === JU.kind) && (0, tU.jsx)(hU, {
          hint: "awaiting" === JU.kind ? KU("creatorPurchase:awaitingGems") : KU("creatorPurchase:buying", {
            item: RU
          }),
          label: KU("general:buy")
        }), "ended" === JU.kind && (0, tU.jsx)(iU, {
          ending: JU.ending,
          item: RU
        })]
      })
    }
    var PU = eU(2799),
      dU = eU(10236),
      Uj = eU(4710),
      jj = eU(5780),
      ej = eU(10291),
      nj = eU(3272),
      Fj = eU(10242),
      Oj = eU(10247),
      pj = eU(10252),
      Kj = eU(5374);

    function Tj(UU) {
      let {
        item: jU,
        coresNeeded: eU,
        sku: nU,
        upgrading: FU,
        onPaid: OU,
        onLogIn: pU
      } = UU;
      const {
        t: KU
      } = (0, qU.P)(), {
        plans: TU,
        loadFailed: wU,
        retry: uU,
        purchaseUnderWay: AU,
        notice: lU,
        subscribePlan: JU,
        changePlan: WU
      } = (0, Oj.d)(pU);
      if (wU) return (0, tU.jsx)(VU, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: uU
      });
      if (null === TU) return (0, tU.jsx)(yU, {});
      const aU = null === FU ? (0, Fj.l)(TU, eU) : (0, Fj.l)((0, Fj.e)(TU, FU.from.levels), FU.cores);
      if (null === aU) return null;
      const zU = (0, SU.f)(aU.pkg),
        fU = 1 === eU ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other";
      return (0, tU.jsxs)(tU.Fragment, {
        children: [null === FU && (0, tU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: KU(aU.cores === eU ? fU : "creatorPurchase:planNeedsBigger", {
            item: jU,
            count: eU,
            cores: aU.cores,
            price: zU
          })
        }), null !== FU && (0, tU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: KU("creatorPurchase:planUpgrade", {
            cores: aU.cores,
            price: zU
          })
        }), (0, tU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: KU(1 === eU ? "creatorPurchase:planCoresStay_one" : "creatorPurchase:planCoresStay_other", {
            item: jU
          })
        }), (0, tU.jsx)(cU.e, {
          notice: lU,
          className: "CreatorPurchaseNotice"
        }), (0, tU.jsx)(DU, {
          loading: AU,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${nU}:${aU.cores}`
          },
          onBuy: () => {
            !async function() {
              const UU = `creatorMembership:${nU}`,
                jU = await (null === FU ? JU(aU, UU) : WU(FU.from, aU, UU));
              "completed" === (null === jU || void 0 === jU ? void 0 : jU.kind) && OU()
            }()
          },
          children: (0, tU.jsx)("span", {
            className: "CreatorPurchaseSubscribe",
            children: (0, tU.jsx)(Kj.d, {
              label: KU(null === FU ? "payments:subscribe" : "payments:upgrade", {
                price: zU
              }),
              price: zU
            })
          })
        })]
      })
    }

    function wj(UU) {
      let {
        cores: jU,
        ...eU
      } = UU;
      const nU = (0, pj.c)(Fj.j, !0),
        FU = (0, Oj.h)(nU);
      return nU.loading ? (0, tU.jsx)(yU, {}) : nU.loadFailed && !nU.loaded ? (0, tU.jsx)(VU, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: nU.reload
      }) : null === FU ? null : (0, tU.jsx)(Tj, {
        ...eU,
        upgrading: {
          from: FU,
          cores: jU
        }
      })
    }
    const qj = {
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

    function uj(UU) {
      let {
        shortfall: jU,
        price: eU,
        item: nU,
        sku: FU,
        onOpenMemberCores: OU,
        onPaid: pU,
        onLogIn: KU
      } = UU;
      const {
        t: TU,
        selectedLanguage: wU
      } = (0, qU.P)();
      if (function(UU) {
          return "ownTooFew" === (null === UU || void 0 === UU ? void 0 : UU.kind) && 0 === UU.owned && 0 === UU.delegated
        }(jU)) return (0, tU.jsx)(Tj, {
        item: nU,
        coresNeeded: eU,
        sku: FU,
        upgrading: null,
        onPaid: pU,
        onLogIn: KU
      });
      const uU = 1 === jU.shortBy ? "one" : "other",
        AU = qj["ownTooFew" === jU.kind ? "more" : "free"][uU];
      return (0, tU.jsxs)(tU.Fragment, {
        children: [(0, tU.jsx)("div", {
          className: "CreatorPurchaseShort SmallTextBold",
          children: TU(AU, {
            count: jU.shortBy
          })
        }), "ownTooFew" === jU.kind && (0, tU.jsx)(wj, {
          cores: jU.upgradeTo,
          item: nU,
          coresNeeded: eU,
          sku: FU,
          onPaid: pU,
          onLogIn: KU
        }), "locked" === jU.kind && (0, tU.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: TU("creatorPurchase:coresLockedUntil", {
            date: (0, ej.e)(wU.code, "creatorPurchase:coresLockedUntil", jU.until)
          })
        }), "freeable" === jU.kind && (0, tU.jsxs)(tU.Fragment, {
          children: [(0, tU.jsx)("div", {
            className: "CreatorPurchaseHint",
            children: TU(qj.freeHint[uU])
          }), (0, tU.jsx)(aU.Z, {
            className: "CreatorPurchaseMemberCores",
            href: nj.e,
            showPress: !0,
            analyticsClick: {
              id: "creator_purchase.open_membercores",
              value: FU
            },
            onClick: OU,
            children: TU("memberCores:title")
          })]
        })]
      })
    }
    const Aj = {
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
      lj = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      Jj = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function Wj() {
      return dU.c.refetchWhileShown()
    }

    function aj(UU) {
      let {
        price: jU,
        item: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, qU.P)(), OU = (0, jj.c)(6e4), pU = 1 === jU ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, tU.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: nU(pU, {
          count: jU,
          item: eU,
          date: (0, ej.e)(FU.code, pU, OU + PU.e)
        })
      })
    }

    function zj(UU) {
      return UU.prompt.isTest || PU.g ? (0, tU.jsx)(tj, {
        ...UU
      }) : (0, tU.jsx)(fj, {
        prompt: UU.prompt
      })
    }

    function fj(UU) {
      let {
        prompt: jU
      } = UU;
      const {
        t: eU
      } = (0, qU.P)();
      return (0, tU.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, tU.jsx)(rU, {
          title: eU("creatorPurchase:titleJoin", {
            item: jU.name
          }),
          aside: null
        }), (0, tU.jsx)(GU, {
          prompt: jU,
          price: !1
        }), (0, tU.jsx)(iU, {
          ending: Jj,
          item: jU.name
        })]
      })
    }

    function tj(UU) {
      var jU;
      let {
        prompt: eU,
        buy: nU,
        onOpenMemberCores: FU,
        onLogIn: OU
      } = UU;
      const {
        t: pU
      } = (0, qU.P)(), KU = (0, Uj.j)(dU.c, !1), {
        reading: TU,
        read: wU
      } = sU(dU.c, {
        skip: eU.isTest,
        watch: Wj
      }), uU = (0, lU.useCallback)((() => {
        wU()
      }), [wU]), {
        step: JU,
        purchase: WU,
        onPaid: aU
      } = kU({
        prompt: eU,
        buy: nU,
        store: dU.c,
        data: KU.data,
        spendable: UU => UU.freeCores,
        shortOutcome: "notEnoughCores",
        endings: Aj,
        gaveUp: lj,
        onShort: uU
      }), zU = TU || KU.failed ? null : KU.data, fU = null === zU && !eU.isTest, HU = eU.isTest || null === zU ? null : function(UU, jU, eU) {
        const nU = jU - UU.freeCores;
        if (nU <= 0) return null;
        if (UU.ownedCores < jU) {
          const eU = UU.active.reduce(((UU, jU) => UU + jU.cores), 0);
          return {
            shortBy: nU,
            kind: "ownTooFew",
            owned: UU.ownedCores,
            delegated: eU,
            upgradeTo: jU + eU
          }
        }
        let FU = jU - UU.ownedCores,
          OU = 0;
        const pU = [];
        for (const TU of UU.active) FU += TU.cores, TU.unlocked || TU.lockedUntil <= eU ? OU += TU.cores : pU.push(TU);
        if (OU >= FU) return {
          shortBy: nU,
          kind: "freeable"
        };
        pU.sort(((UU, jU) => UU.lockedUntil - jU.lockedUntil));
        let KU = eU;
        for (const TU of pU)
          if (KU = TU.lockedUntil, OU += TU.cores, OU >= FU) break;
        return {
          shortBy: nU,
          kind: "locked",
          until: KU
        }
      }(zU, eU.price, Date.now()), RU = "choose" === JU.kind && fU && KU.failed && !TU, LU = eU.name, SU = !eU.isTest && (TU || !KU.failed) && "ended" !== JU.kind, cU = "choose" === JU.kind && null === HU && !RU, NU = ("choose" === JU.kind || "awaiting" === JU.kind) && !cU;
      return (0, tU.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, tU.jsx)(rU, {
          title: pU("creatorPurchase:titleJoin", {
            item: LU
          }),
          aside: SU && (0, tU.jsx)(AU.b, {
            amount: null !== (jU = null === zU || void 0 === zU ? void 0 : zU.freeCores) && void 0 !== jU ? jU : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, tU.jsx)("span", {
              children: pU("creatorPurchase:free")
            })
          })
        }), (0, tU.jsx)(GU, {
          prompt: eU,
          price: NU && (0, tU.jsx)(AU.b, {
            amount: eU.price,
            className: "CreatorPurchasePrice"
          })
        }), eU.isTest && (0, tU.jsx)(YU, {
          kind: "membership"
        }), RU && (0, tU.jsx)(VU, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            wU()
          }
        }), "choose" === JU.kind && null !== HU && (0, tU.jsx)(uj, {
          shortfall: HU,
          price: eU.price,
          item: LU,
          sku: eU.sku,
          onOpenMemberCores: FU,
          onPaid: aU,
          onLogIn: OU
        }), cU && (0, tU.jsxs)(tU.Fragment, {
          children: [!eU.isTest && (0, tU.jsx)(aj, {
            price: eU.price,
            item: LU
          }), (0, tU.jsx)(DU, {
            disabled: fU,
            loading: fU,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: eU.sku
            },
            onBuy: WU,
            children: (0, tU.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [pU("creatorPurchase:join"), (0, tU.jsx)("span", {
                children: "\xb7"
              }), (0, tU.jsx)(AU.b, {
                amount: eU.price
              })]
            })
          }, fU ? "awaitingCores" : "ready")]
        }), ("awaiting" === JU.kind || "buying" === JU.kind) && (0, tU.jsx)(hU, {
          hint: "awaiting" === JU.kind ? pU("creatorPurchase:awaitingCores") : pU("creatorPurchase:joining", {
            item: LU
          }),
          label: pU("creatorPurchase:join")
        }), "ended" === JU.kind && (0, tU.jsx)(iU, {
          ending: JU.ending,
          item: LU
        })]
      })
    }
    const Hj = 600,
      Dj = [{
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

    function Rj(UU) {
      let {
        prompt: jU,
        gate: eU,
        close: nU
      } = UU;
      const {
        t: FU
      } = (0, qU.P)(), {
        wrapperProps: OU
      } = fU(eU);
      return (0, tU.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${Hj}ms`
        },
        children: [(0, tU.jsx)(rU, {
          title: FU("creatorPurchase:got", {
            item: jU.name
          }),
          aside: jU.isTest && (0, tU.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: FU("creatorPurchase:testBadge")
          })
        }), (0, tU.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, tU.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, tU.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, tU.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: Dj.map(((UU, jU) => {
                let {
                  angle: eU,
                  reach: nU,
                  delayMs: FU,
                  colour: OU,
                  size: pU,
                  spin: KU
                } = UU;
                const TU = eU * Math.PI / 180;
                return (0, tU.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${OU}`,
                  style: {
                    "--x": Math.cos(TU) * nU,
                    "--y": Math.sin(TU) * nU,
                    "--angle": `${eU}deg`,
                    "--delay": `${FU}ms`,
                    "--size": pU,
                    "--spin": `${KU}deg`
                  }
                }, jU)
              }))
            }), (0, tU.jsx)(IU, {
              icon: jU.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, tU.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== jU.description && (0, tU.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: jU.description
            }), (0, tU.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...OU,
              children: (0, tU.jsx)(aU.o, {
                padDefaultFocus: !0,
                onClick: () => {
                  eU.takeClick() && nU()
                },
                children: FU("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function Lj(UU) {
      const {
        prompt: jU
      } = UU;
      let eU = !1,
        nU = !1,
        FU = () => {},
        qU = null;
      const uU = () => {
          qU ??= function(UU) {
            const jU = new zU(Hj, (() => performance.now())),
              eU = OU.NotificationProvider.showCustomPopup({
                body: eU => (0, tU.jsx)(Rj, {
                  prompt: UU,
                  gate: jU,
                  close: eU
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  jU.isReady() && eU.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return eU.tearDownNotification
          }(jU)
        },
        AU = () => {
          nU || FU()
        };

      function lU(UU) {
        return async jU => {
          nU = !0;
          try {
            const nU = await UU(jU);
            return "purchased" === nU && (eU = !0, uU(), FU()), nU
          } finally {
            nU = !1
          }
        }
      }
      const JU = OU.NotificationProvider.showCustomPopup({
        body: jU => {
          FU = jU;
          const eU = () => {
            jU(), (0, KU.c)()
          };
          return "membership" === UU.kind ? (0, tU.jsx)(zj, {
            prompt: UU.prompt,
            buy: lU(UU.buy),
            onOpenMemberCores: () => {
              jU(), (0, wU.c)(UU.prompt)
            },
            onLogIn: eU
          }) : (0, tU.jsx)(vU, {
            prompt: UU.prompt,
            buy: lU(UU.buy),
            onLogIn: eU,
            onOpenStore: () => {
              jU(), (0, TU.s)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: AU,
        onExitButton: AU,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: JU.getResult().then((() => (eU || (0, pU.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: jU.sku
        }), eU ? "purchased" : "declined"))),
        showSuccess: uU,
        close: () => {
          var UU;
          JU.tearDownNotification(), null === (UU = qU) || void 0 === UU || UU()
        }
      }
    }
    const Sj = 24e4;
    let cj = null;

    function Nj(UU, jU) {
      const eU = UU.waitingBuy;
      UU.waitingBuy = null, null === eU || void 0 === eU || eU.settle(jU)
    }

    function Xj(UU, jU) {
      nU.gameBridge.send("answerCreatorPurchase", {
        mp: UU,
        accepted: !0,
        kp: jU
      })
    }

    function oj(UU) {
      nU.gameBridge.send("answerCreatorPurchase", {
        mp: UU,
        accepted: !1,
        kp: 0
      })
    }

    function Ej(UU) {
      return "notEnoughCores" === UU || "alreadyMember" === UU ? (console.warn(`Creator purchase: a product prompt got the membership state ${UU}`), "failed") : UU
    }

    function Bj(UU) {
      return "notEnough" === UU ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : UU
    }

    function Zj(UU, jU) {
      const eU = {
          sku: UU.cpSku,
          name: UU.cpName,
          description: UU.cpDescription,
          icon: UU.cpIcon,
          price: UU.cpPrice,
          gameName: UU.cpGameName,
          isTest: UU.cpIsTest
        },
        nU = UU => eU => function(UU, jU, eU) {
          return new Promise((nU => {
            const FU = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${UU.mp}`), Nj(UU, "failed")
            }), Sj);
            UU.waitingBuy = {
              kp: jU,
              settle: UU => {
                clearTimeout(FU), nU(eU(UU))
              }
            }, Xj(UU.mp, jU)
          }))
        }(jU, eU, UU);
      return "product" === UU.cpProductKind ? {
        kind: "product",
        prompt: eU,
        buy: nU(Ej)
      } : {
        kind: "membership",
        prompt: eU,
        buy: nU(Bj)
      }
    }

    function rj(UU) {
      const jU = UU;
      "prompt" === jU.cpMsg ? function(UU) {
        var jU;
        if ((null === (jU = cj) || void 0 === jU ? void 0 : jU.mp) === UU.cpPromptId) return void(cj.declined ? oj(cj.mp) : null !== cj.waitingBuy && Xj(cj.mp, cj.waitingBuy.kp));
        const eU = {
            mp: UU.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          nU = Lj(Zj(UU, eU));
        eU.close = nU.close, eU.showSuccess = nU.showSuccess, cj = eU, (0, FU.d)((() => {
          eU.ended = !0, nU.close(), Nj(eU, "failed"), cj === eU && (cj = null)
        })), nU.result.then((UU => {
          "declined" !== UU || eU.ended || (eU.declined = !0, oj(eU.mp))
        }))
      }(jU) : "state" === jU.cpMsg ? function(UU) {
        const {
          cpPromptId: jU,
          cpState: eU
        } = UU, nU = cj, FU = "notEnough" === eU || "notEnoughCores" === eU;
        (null === nU || void 0 === nU ? void 0 : nU.mp) !== jU || nU.ended || FU && null === nU.waitingBuy || (FU || (nU.ended = !0), "closed" === eU || null === nU.waitingBuy ? nU.close() : "purchased" === eU && nU.showSuccess(), Nj(nU, "closed" === eU ? "failed" : eU))
      }(jU) : console.warn("Creator purchase: unknown game message", UU)
    }
  },
  10291: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(1527);

    function FU(UU, jU, eU) {
      return (0, nU.h)(UU, jU, function(UU) {
        return 6e4 * Math.ceil(UU / 6e4)
      }(eU), {
        month: "short",
        day: "numeric"
      })
    }
  },
  10236: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      d: () => AU,
      e: () => uU
    });
    var nU = eU(70),
      FU = eU(4710),
      OU = eU(2020),
      pU = eU(2240),
      KU = eU(1468),
      TU = eU(1475);
    class wU extends FU.e {
      constructor() {
        super("MemberCore delegations", ((UU, jU) => OU.e.makeSocialApiRequest("/social/membercores/mine", UU, {}, {
          retries: jU ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(pU.d, "memberships")
      }
      async end(UU) {
        const jU = {
            delegationId: UU
          },
          eU = await this.send("/social/membercores/end", jU);
        return "ended" === eU.outcome && this.refresh(), eU
      }
      async endLockNow(UU) {
        const jU = {
          delegationId: UU
        };
        await this.send("/social/membercores/end-lock-now", jU), this.refresh()
      }
      async send(UU, jU) {
        return await OU.e.makeSocialApiRequest(UU, await TU.userContextManager.getCurrentUserContext(), jU, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const qU = new wU;

    function uU() {
      const {
        userContext: UU
      } = (0, KU.b)();
      (0, nU.useEffect)((() => qU.refetchWhileShown()), []);
      const jU = (0, FU.j)(qU, !0);
      return jU.accountId === UU.whamm ? jU : {
        ...jU,
        data: null
      }
    }

    function AU(UU, jU) {
      return null !== UU && 0 === UU.ownedCores && jU.loaded && null === jU.subscription
    }
  },
  10242: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      e: () => TU,
      h: () => OU,
      j: () => pU,
      l: () => FU
    });
    var nU = eU(2807);

    function FU(UU, jU) {
      var eU;
      return null !== (eU = UU.find((UU => UU.cores >= jU))) && void 0 !== eU ? eU : null
    }

    function OU(UU) {
      return UU.flatMap((UU => {
        const jU = (0, nU.o)(UU.productId);
        return null === jU ? (console.warn(`Billing: the MemberCores placement sells ${UU.productId}, which is no MemberCore plan`), []) : [{
          cores: jU,
          pkg: UU
        }]
      })).sort(((UU, jU) => UU.cores - jU.cores))
    }
    const pU = {
      entitlementId: nU.l,
      placementId: nU.p
    };

    function KU(UU) {
      return UU.flatMap((UU => {
        const jU = (0, nU.o)(UU);
        return null === jU ? (console.warn(`Billing: a MemberCore subscription can change to ${UU}, which is no MemberCore plan`), []) : [jU]
      }))
    }

    function TU(UU, jU) {
      return UU.filter((UU => jU.includes(UU.cores)))
    }
  },
  10255: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU,
      f: () => qU,
      j: () => wU,
      m: () => KU
    });
    var nU = eU(4798),
      FU = eU(2789),
      OU = eU(1167),
      pU = eU(4791);
    const KU = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function TU(UU, jU) {
      return null !== jU && void 0 !== jU ? jU : nU.p[UU]
    }

    function wU(UU, jU) {
      const eU = Object.values(UU.subscriptions).find((UU => UU.store === jU && !(0, nU.m)(UU.status)));
      return void 0 === eU ? null : TU(jU, eU.managementUrl)
    }

    function qU(UU, jU) {
      let {
        store: eU,
        managementUrl: OU
      } = UU;
      if (!(0, nU.j)(eU)) return null;
      return {
        store: eU,
        url: eU === jU || !(0, FU.c)(jU) ? TU(eU, OU) : null
      }
    }
    async function uU() {
      try {
        return function(UU) {
          const jU = new Map;
          for (const {
              store: eU,
              status: FU,
              autoRenewStatus: OU,
              managementUrl: pU
            }
            of Object.values(UU.subscriptions)) !(0, nU.j)(eU) || (0, nU.m)(FU) || "willNotRenew" === OU || jU.has(eU) || jU.set(eU, TU(eU, pU));
          return Array.from(jU, (UU => {
            let [jU, eU] = UU;
            return {
              store: jU,
              managementUrl: eU
            }
          }))
        }(await (0, OU.j)((0, pU.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (UU) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", UU), null
      }
    }
  },
  10257: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(4798),
      FU = eU(144);

    function OU(UU, jU, eU) {
      const OU = (0, FU.c)(UU.entitlements, jU);
      return void 0 === OU || null === OU.expiresAt || (0, nU.g)(OU) <= eU ? null : OU.willRenew && null === OU.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(OU.expiresAt, eU)
      } : {
        renews: !1,
        at: (0, nU.g)(OU)
      }
    }
  },
  10247: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => lU,
      e: () => uU,
      h: () => qU
    });
    var nU = eU(70),
      FU = eU(2807),
      OU = eU(2776),
      pU = eU(10242),
      KU = eU(5370);

    function TU(UU) {
      return null !== UU && UU.info.store === (0, OU.getBillingStore)()
    }

    function wU(UU) {
      return (0, nU.useMemo)((() => null === UU ? [] : (0, pU.b)(UU)), [UU])
    }

    function qU(UU) {
      let {
        subscription: jU,
        reload: eU
      } = UU;
      const nU = wU(TU(jU) ? jU.actions.changeTo : null);
      return null === jU || 0 === nU.length ? null : {
        subscription: jU,
        levels: nU,
        reload: eU
      }
    }

    function uU(UU) {
      var jU;
      let {
        subscription: eU
      } = UU;
      const nU = TU(eU),
        OU = wU(nU ? eU.actions.changeAtRenewalTo : null),
        pU = nU ? eU.info.pendingProductId : null,
        KU = null === pU ? null : null !== (jU = (0, FU.o)(pU)) && void 0 !== jU ? jU : null;
      return null === eU || 0 === OU.length && null === KU ? null : {
        subscription: eU,
        levels: OU,
        movingTo: KU
      }
    }
    const AU = {
      placementId: FU.p,
      plan: {
        item: FU.p
      },
      loadPreview: null
    };

    function lU(UU) {
      const jU = (0, OU.useMemberCorePlansSold)(),
        {
          offer: eU,
          purchaseUnderWay: nU,
          notice: FU,
          subscribeHeld: TU,
          mountedRef: wU,
          checkOut: qU,
          retry: uU
        } = (0, KU.f)(AU, UU);
      let lU = null;
      return jU && "unavailable" !== (null === eU || void 0 === eU ? void 0 : eU.kind) ? "loaded" === (null === eU || void 0 === eU ? void 0 : eU.kind) && (lU = (0, pU.h)(eU.packages)) : lU = [], {
        plans: lU,
        loadFailed: jU && "loadFailed" === (null === eU || void 0 === eU ? void 0 : eU.kind),
        retry: uU,
        purchaseUnderWay: nU || TU,
        notice: FU,
        subscribePlan: function(UU, jU) {
          return qU(UU.pkg, jU)
        },
        changePlan: async function(UU, jU, eU) {
          const nU = await qU(jU.pkg, eU, UU.subscription.key);
          return wU.current && "completed" === (null === nU || void 0 === nU ? void 0 : nU.kind) && UU.reload(), nU
        }
      }
    }
  },
  10252: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => RU
    });
    var nU = eU(70),
      FU = eU(4805),
      OU = eU(4798),
      pU = eU(144),
      KU = eU(3025),
      TU = eU(1468),
      wU = eU(2240),
      qU = eU(858),
      uU = eU(1586),
      AU = eU(4257),
      lU = eU(2776),
      JU = eU(4834),
      WU = eU(4848),
      aU = eU(10255),
      zU = eU(10257),
      fU = eU(4786),
      tU = eU(4791);
    const HU = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function DU() {
      (0, KU.h)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function RU(UU, jU) {
      var eU;
      const {
        userContext: KU
      } = (0, TU.b)(), RU = (0, lU.usePurchasesAllowed)(), LU = jU && RU, SU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.placementId) && void 0 !== eU ? eU : null, [cU, NU] = (0, nU.useState)(null), [XU, oU] = (0, nU.useState)(!1), [EU, BU] = (0, nU.useState)(!1), [ZU, rU] = (0, nU.useState)(null), [YU, IU] = (0, nU.useState)(0);
      (0, nU.useEffect)((() => {
        if (!LU) return;
        let UU = !1;
        const jU = () => {
          Promise.all([(0, tU.getBillingClient)().getSubscriptions(), null === SU ? [] : (0, fU.h)(SU)]).then((jU => {
            let [eU, nU] = jU;
            UU || (NU({
              for: KU,
              answer: eU,
              packages: nU
            }), oU(!1))
          }), (jU => {
            console.error("Billing: loading the player's subscriptions failed:", jU), UU || oU(!0)
          }))
        };
        jU();
        const eU = wU.d.addRefetchListener("billing", jU);
        return () => {
          UU = !0, eU()
        }
      }), [LU, KU, SU, YU]);
      const GU = LU && null !== UU && null !== cU && cU.for === KU,
        hU = GU ? function(UU, jU, eU, nU) {
          var FU, KU, TU;
          const {
            customerInfo: wU,
            actions: qU
          } = UU, uU = (0, pU.c)(wU.entitlements, jU), AU = (0, zU.c)(wU, jU, nU);
          if (void 0 === uU || null === AU) return null;
          const JU = Object.entries(wU.subscriptions).find((UU => {
            let [, jU] = UU;
            return jU.productId === uU.productId && jU.store === uU.store && !(0, OU.m)(jU.status)
          }));
          if (void 0 === JU) return null;
          const [WU, fU] = JU, tU = (0, lU.getBillingStore)(), DU = null !== (FU = fU.pendingProductId) && void 0 !== FU ? FU : fU.productId, RU = fU.store === tU && null !== (KU = eU.find((UU => UU.productId === DU))) && void 0 !== KU ? KU : null;
          return {
            key: WU,
            info: fU,
            actions: null !== (TU = (0, pU.c)(qU, WU)) && void 0 !== TU ? TU : HU,
            date: AU,
            pkg: RU,
            storePage: (0, aU.f)(fU, tU)
          }
        }(cU.answer, UU.entitlementId, cU.packages, Date.now()) : null;

      function VU() {
        return !(0, lU.sessionActsForAccount)(KU) && (DU(), !0)
      }

      function yU(UU) {
        UU instanceof FU.e && "loginRequired" === UU.code ? DU() : rU(function(UU) {
          if (!(UU instanceof FU.e)) return console.error("Billing: changing a subscription failed:", UU), "store:subscriptionChangeFailed";
          switch (UU.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", UU), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", UU), "store:subscriptionActionUnavailable";
            default: {
              const jU = (0, JU.n)(UU);
              return null === jU && console.error("Billing: changing a subscription failed:", UU), null !== jU && void 0 !== jU ? jU : "store:subscriptionChangeFailed"
            }
          }
        }(UU))
      }
      const iU = LU && null !== UU && XU;
      return {
        subscription: hU,
        loaded: GU,
        loading: LU && null !== UU && !GU && !iU,
        loadFailed: iU,
        busy: EU,
        errorKey: ZU,
        change: async function(UU, jU) {
          if (null === hU || EU || VU()) return !1;
          if (void 0 !== jU && !await jU()) return !1;
          BU(!0), rU(null);
          try {
            const jU = await
            function(UU, jU) {
              const eU = (0, tU.getBillingClient)();
              switch (jU) {
                case "cancel":
                  return eU.cancelSubscription(UU);
                case "resume":
                  return eU.resumeSubscription(UU);
                default:
                  return eU.changeSubscriptionAtRenewal(UU, jU.changeAtRenewalTo)
              }
            }(hU.key, UU);
            return NU((UU => null === UU ? null : {
              ...UU,
              for: KU,
              answer: jU
            })), (0, WU.g)(), !1
          } catch (eU) {
            return yU(eU), !0
          } finally {
            BU(!1)
          }
        },
        openManagePage: async function() {
          if (null === hU || EU || VU()) return;
          const UU = (0, qU.isDiscordClient)() ? null : window.open("", "_blank");
          BU(!0), rU(null);
          try {
            const jU = await (0, tU.getBillingClient)().subscriptionManagementUrl(hU.key, uU.h.get().getCurrentLanguageCode());
            null === UU ? await (0, AU.f)(jU) : (UU.opener = null, UU.location.href = jU)
          } catch (jU) {
            null === UU || void 0 === UU || UU.close(), yU(jU)
          } finally {
            BU(!1)
          }
        },
        reload: function() {
          oU(!1), IU((UU => UU + 1))
        }
      }
    }
  },
  9933: (UU, jU, eU) => {
    function nU(UU) {
      let jU = OU[UU];
      const eU = UU.split(" ");
      if (eU.splice(eU.length - 2, 2), eU.length > 0) {
        const UU = eU.join(" "),
          nU = FU[UU];
        nU && (jU = nU)
      }
      return jU
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU
    });
    const FU = {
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
      OU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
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
  9923: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => JU,
      h: () => WU,
      j: () => uU,
      k: () => AU
    });
    var nU = eU(9931),
      FU = eU(9937),
      OU = eU(9933),
      pU = eU(144);
    const KU = new Set(["Air", "Unloaded", "temp"]),
      TU = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      wU = new Set(nU.e);

    function qU(UU) {
      var jU;
      return !KU.has(UU) && !TU.test(UU) && (null === (jU = (0, pU.c)(FU.q, UU)) || void 0 === jU ? void 0 : jU.name) === UU
    }

    function uU(UU) {
      return wU.has(UU)
    }

    function AU(UU) {
      return qU(UU) || uU(UU)
    }
    let lU = null;

    function JU() {
      return lU ??= Object.keys(FU.q).filter(qU).sort(((UU, jU) => Number(void 0 === FU.q[UU].type) - Number(void 0 === FU.q[jU].type))), lU
    }

    function WU(UU) {
      var jU, eU;
      return ("GrayscaleArmour" === (null === (jU = (0, pU.c)(FU.q, UU)) || void 0 === jU ? void 0 : jU.type) || Object.hasOwn(OU.d, UU)) && null !== (eU = (0, OU.e)(UU)) && void 0 !== eU ? eU : null
    }
  },
  9931: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      e: () => FU
    });
    const nU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      FU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  10072: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    var nU = eU(9986);
    const FU = "Air",
      OU = Object.freeze(new nU.f(FU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);