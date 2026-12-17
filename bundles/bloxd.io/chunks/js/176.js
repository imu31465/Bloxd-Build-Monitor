export const id = 176;
export const ids = [176];
export const modules = {
  55871: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      onCreatorPurchaseGameMessage: () => WD
    });
    var TO = MO(2601),
      SO = MO(3372),
      HO = MO(1804),
      IO = MO(1960),
      uO = MO(4792),
      kO = MO(3204),
      aO = MO(5517),
      QO = (MO(4616), MO(1489)),
      LO = MO(4571),
      gO = MO(4203),
      zO = MO(63),
      EO = MO(1348),
      PO = MO.n(EO),
      xO = MO(1940);
    class XO {
      constructor(OO, DO) {
        this.delayMs = OO, this.now = DO, this.readyAt = null, this.pressStartedAt = null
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
        const OO = this.pressStartedAt;
        return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === OO || OO >= this.readyAt)
      }
    }

    function pO(OO) {
      const [DO, MO] = (0, zO.useState)(!1);
      return (0, zO.useEffect)((() => {
        OO.open();
        const DO = setTimeout((() => {
          MO(!0)
        }), OO.delayMs);
        return () => {
          clearTimeout(DO)
        }
      }), [OO]), {
        ready: DO,
        wrapperProps: {
          "data-pad-arming": DO ? void 0 : "",
          onPointerDownCapture: () => {
            OO.pressStarted()
          },
          onKeyDownCapture: DO => {
            if ("Enter" === DO.key || " " === DO.key) return DO.repeat || !OO.isReady() ? (DO.preventDefault(), void DO.stopPropagation()) : void OO.pressStarted()
          }
        }
      }
    }
    var wO = MO(1386);
    const CO = 3e3;

    function ZO(OO) {
      let {
        disabled: DO = !1,
        loading: MO = !1,
        onBuy: TO,
        analyticsClick: SO,
        children: HO
      } = OO;
      const [uO] = (0, zO.useState)((() => new XO(CO, (() => performance.now())))), {
        ready: kO,
        wrapperProps: aO
      } = pO(uO);
      return (0, wO.jsxs)("div", {
        className: PO()("CreatorPurchaseBuy", {
          CreatorPurchaseBuyFilling: !kO
        }),
        ...aO,
        children: [(0, wO.jsx)(xO.m, {
          disabled: DO,
          loading: MO,
          padDefaultFocus: !0,
          onClick: () => {
            uO.takeClick() && null === document.pointerLockElement && (SO && (0, IO.reportAnalyticsClick)(SO), TO())
          },
          children: HO
        }), (0, wO.jsx)("div", {
          className: "CreatorPurchaseBuyBar",
          style: {
            animationDuration: `${CO}ms`
          }
        })]
      })
    }
    var KO = MO(4648),
      UO = MO(4762),
      sO = MO(4937),
      AO = MO(4970),
      RO = MO(2918),
      jO = MO(9552),
      eO = MO(1602),
      yO = MO(1844),
      iO = MO(2743),
      YO = MO(1951);

    function WO(OO) {
      let {
        title: DO,
        aside: MO
      } = OO;
      return (0, wO.jsxs)(eO.b, {
        className: "CreatorPurchaseHeader",
        children: [(0, wO.jsx)("span", {
          className: "CreatorPurchaseTitle",
          children: DO
        }), MO]
      })
    }

    function fO(OO) {
      let {
        kind: DO
      } = OO;
      const {
        t: MO
      } = (0, QO.E)();
      return (0, wO.jsxs)("div", {
        className: "CreatorPurchaseTestNotice",
        children: [(0, wO.jsx)("div", {
          children: MO("creatorPurchase:testFree")
        }), "membership" === DO && (0, wO.jsx)("div", {
          children: MO("creatorPurchase:testMembershipEnds")
        })]
      })
    }

    function NO(OO) {
      let {
        icon: DO,
        className: MO
      } = OO;
      return (0, wO.jsxs)("div", {
        className: MO,
        children: [(0, jO.h)(DO) && (0, wO.jsx)(yO.b, {
          name: DO
        }), !(0, jO.h)(DO) && (0, wO.jsx)(iO.e, {
          itemName: DO,
          amount: 0
        })]
      })
    }

    function lO(OO) {
      let {
        prompt: DO,
        price: MO
      } = OO;
      return (0, wO.jsxs)("div", {
        className: PO()("PremiumCurrencyPurchaseCard", {
          CreatorPurchaseCardPriced: Boolean(MO)
        }),
        children: [(0, wO.jsx)(NO, {
          icon: DO.icon,
          className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
        }), (0, wO.jsxs)("div", {
          className: "PremiumCurrencyPurchaseCardText",
          children: [(0, wO.jsx)("b", {
            children: DO.name
          }), "" !== DO.description && (0, wO.jsx)("span", {
            className: "CreatorPurchaseDescription",
            children: DO.description
          })]
        }), MO]
      })
    }

    function dO(OO) {
      let {
        hint: DO,
        label: MO
      } = OO;
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: DO
        }), (0, wO.jsx)(xO.m, {
          loading: !0,
          className: "CreatorPurchaseWait",
          children: MO
        })]
      })
    }

    function qO(OO) {
      let {
        messageKey: DO,
        onRetry: MO
      } = OO;
      return (0, wO.jsx)(AO.e, {
        messageKey: DO,
        retry: MO,
        unwrapped: !0,
        noticeClassName: "CreatorPurchaseNotice",
        buttonClassName: "CreatorPurchaseRetry",
        padDefaultFocus: !0
      })
    }

    function hO() {
      return (0, wO.jsx)("div", {
        className: "CreatorPurchaseBundlesLoading",
        children: (0, wO.jsx)(YO.c, {})
      })
    }

    function rO(OO) {
      let {
        ending: {
          messageKey: DO,
          tone: MO
        },
        item: TO
      } = OO;
      const {
        t: SO
      } = (0, QO.E)();
      return (0, wO.jsx)("div", {
        className: PO()("CreatorPurchaseNotice", {
          CreatorPurchaseFailed: "failed" === MO
        }),
        children: SO(DO, {
          item: TO
        })
      })
    }

    function cO(OO) {
      var DO;
      let {
        shortBy: MO,
        source: TO,
        onPaid: SO,
        onLogIn: HO,
        onOpenStore: IO
      } = OO;
      const {
        t: uO
      } = (0, QO.E)(), {
        bundles: kO,
        loadFailed: aO,
        retry: LO,
        purchaseUnderWay: EO,
        notice: xO,
        buyBundle: XO
      } = (0, KO.d)(HO), [pO, CO] = (0, zO.useState)(null), jO = (0, wO.jsx)("div", {
        className: "CreatorPurchaseShort SmallTextBold",
        children: uO("creatorPurchase:shortBy", {
          amount: MO.toLocaleString()
        })
      });
      if (aO) return (0, wO.jsxs)(wO.Fragment, {
        children: [jO, (0, wO.jsx)(qO, {
          messageKey: "homePage:premiumCurrencyBundlesUnavailable",
          onRetry: LO
        })]
      });
      if (!kO) return (0, wO.jsxs)(wO.Fragment, {
        children: [jO, (0, wO.jsx)(hO, {})]
      });
      const {
        suggested: eO,
        covers: yO
      } = (0, UO.c)(kO, MO), iO = null !== (DO = eO.find((OO => OO.sku === pO))) && void 0 !== DO ? DO : eO[0], YO = iO.amount - MO, WO = yO ? iO === eO[0] ? "covers" : "upsell" : "short";
      return (0, wO.jsxs)(wO.Fragment, {
        children: [jO, (0, wO.jsx)("div", {
          className: "CreatorPurchaseBundles",
          children: eO.map((OO => {
            const DO = OO === iO;
            return (0, wO.jsxs)("button", {
              type: "button",
              className: PO()("CreatorPurchaseBundle", {
                Selected: DO
              }),
              "aria-pressed": DO,
              disabled: EO,
              onClick: () => {
                CO(OO.sku)
              },
              children: [(0, wO.jsxs)("span", {
                className: "CreatorPurchaseBundleGems",
                children: [(0, wO.jsx)(gO.j, {
                  amount: OO.amount,
                  className: "CreatorPurchaseBundleAmount"
                }), yO && OO !== eO[0] && (0, wO.jsx)("span", {
                  className: "CreatorPurchaseBundleRecommended",
                  children: uO("creatorPurchase:recommended")
                })]
              }), (0, wO.jsx)("span", {
                className: "CreatorPurchaseBundlePrice",
                children: (0, sO.e)(OO.package)
              })]
            }, OO.sku)
          }))
        }), yO && YO > 0 && (0, wO.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: uO("creatorPurchase:leftOver", {
            amount: YO.toLocaleString()
          })
        }), !yO && (0, wO.jsx)(RO.b, {
          className: "CreatorPurchaseMoreGems",
          onClick: IO,
          children: uO("creatorPurchase:getMoreGems")
        }), (0, wO.jsx)(AO.b, {
          notice: xO,
          className: "CreatorPurchaseNotice"
        }), (0, wO.jsx)(ZO, {
          loading: EO,
          analyticsClick: {
            id: "creator_purchase.bundle_suggestion",
            value: `${iO.sku}:${WO}`
          },
          onBuy: () => {
            !async function(OO) {
              const DO = await XO(OO, TO);
              yO && "completed" === DO.kind && SO()
            }(iO)
          },
          children: uO("general:buy")
        })]
      })
    }
    var JO = MO(2951);
    const BO = 2e3,
      mO = 10;

    function FO(OO) {
      let {
        prompt: DO,
        buy: MO,
        store: TO,
        data: SO,
        spendable: HO,
        shortOutcome: IO,
        endings: uO,
        gaveUp: kO,
        onShort: aO
      } = OO;
      const QO = (0, JO.b)(),
        [LO, gO] = (0, zO.useState)({
          kind: "choose"
        }),
        EO = (0, zO.useCallback)((() => {
          (async () => {
            let OO;
            gO({
              kind: "buying"
            });
            try {
              OO = await MO(DO.price)
            } catch (SO) {
              console.error("Creator purchase: sending failed", DO.sku, SO), OO = "failed"
            }
            if ("purchased" !== OO) {
              if (QO.current) OO === IO ? (await aO(), QO.current && gO({
                kind: "choose"
              })) : gO({
                kind: "ended",
                ending: uO[OO]
              })
            } else DO.isTest || TO.refresh()
          })()
        }), [MO, uO, QO, aO, DO.isTest, DO.price, DO.sku, IO, TO]);
      ! function(OO) {
        let {
          waiting: DO,
          store: MO,
          data: TO,
          arrived: SO,
          onArrived: HO,
          onGaveUp: IO
        } = OO;
        const uO = (0, zO.useRef)({
          arrived: SO,
          onArrived: HO,
          onGaveUp: IO
        });
        uO.current = {
          arrived: SO,
          onArrived: HO,
          onGaveUp: IO
        }, (0, zO.useEffect)((() => {
          DO && uO.current.arrived(TO) && uO.current.onArrived()
        }), [DO, TO]), (0, zO.useEffect)((() => {
          if (!DO) return;
          let OO, TO = !1,
            SO = 0;
          const HO = () => {
              OO = setTimeout((() => {
                IO()
              }), BO)
            },
            IO = async () => {
              SO++, await MO.refresh(), TO || uO.current.arrived(MO.getState().data) || (SO >= mO ? uO.current.onGaveUp() : HO())
            };
          return HO(), () => {
            TO = !0, clearTimeout(OO)
          }
        }), [DO, MO])
      }({
        waiting: "awaiting" === LO.kind,
        store: TO,
        data: SO,
        arrived: OO => null !== OO && HO(OO) >= DO.price,
        onArrived: EO,
        onGaveUp: () => {
          gO({
            kind: "ended",
            ending: kO
          })
        }
      });
      const PO = (0, zO.useCallback)((() => {
        gO((OO => "choose" === OO.kind ? {
          kind: "awaiting"
        } : OO))
      }), []);
      return {
        step: LO,
        purchase: EO,
        onPaid: PO
      }
    }

    function tO(OO) {
      let {
        skip: DO = !1,
        watch: MO
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const TO = (0, JO.b)(),
        [SO, HO] = (0, zO.useState)(!DO),
        IO = (0, zO.useCallback)((async () => {
          HO(!0), await OO.refresh(), TO.current && HO(!1)
        }), [TO, OO]);
      return (0, zO.useEffect)((() => {
        DO || IO()
      }), [IO, DO]), (0, zO.useEffect)((() => DO || null === MO || void 0 === MO ? void 0 : MO()), [DO, MO]), {
        reading: SO,
        read: IO
      }
    }
    const oO = {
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
      vO = {
        messageKey: "creatorPurchase:gemsOnTheWay",
        tone: "info"
      };

    function VO() {
      return LO.premiumCurrencyWalletStore.refresh()
    }

    function bO(OO) {
      var DO, MO;
      let {
        prompt: TO,
        buy: SO,
        onLogIn: HO,
        onOpenStore: IO
      } = OO;
      const {
        t: uO
      } = (0, QO.E)(), kO = (0, LO.usePremiumCurrencyWalletState)(), aO = null !== (DO = null === (MO = kO.data) || void 0 === MO ? void 0 : MO.balance) && void 0 !== DO ? DO : null, zO = tO(LO.premiumCurrencyWalletStore, {
        skip: TO.isTest
      }), {
        step: EO,
        purchase: PO,
        onPaid: xO
      } = FO({
        prompt: TO,
        buy: SO,
        store: LO.premiumCurrencyWalletStore,
        data: kO.data,
        spendable: OO => OO.balance,
        shortOutcome: "notEnough",
        endings: oO,
        gaveUp: vO,
        onShort: VO
      }), XO = TO.isTest || null === aO ? 0 : TO.price - aO, pO = null === aO && !TO.isTest, CO = "choose" === EO.kind && pO && kO.failed && !zO.reading, KO = TO.name, UO = "choose" === EO.kind && XO <= 0 && !CO, sO = ("choose" === EO.kind || "awaiting" === EO.kind) && !UO;
      return (0, wO.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, wO.jsx)(WO, {
          title: uO("creatorPurchase:title", {
            item: KO
          }),
          aside: !TO.isTest && (0, wO.jsx)(gO.j, {
            amount: aO,
            className: "CreatorPurchaseBalance"
          })
        }), (0, wO.jsx)(lO, {
          prompt: TO,
          price: sO && (0, wO.jsx)(gO.j, {
            amount: TO.price,
            className: "CreatorPurchasePrice"
          })
        }), TO.isTest && (0, wO.jsx)(fO, {
          kind: "product"
        }), CO && (0, wO.jsx)(qO, {
          messageKey: "creatorPurchase:balanceFailed",
          onRetry: () => {
            zO.read()
          }
        }), "choose" === EO.kind && XO > 0 && (0, wO.jsx)(cO, {
          shortBy: XO,
          source: `creatorProduct:${TO.sku}`,
          onPaid: xO,
          onLogIn: HO,
          onOpenStore: IO
        }), UO && (0, wO.jsx)(ZO, {
          disabled: pO,
          loading: pO,
          analyticsClick: {
            id: "creator_purchase.confirm",
            value: TO.sku
          },
          onBuy: PO,
          children: (0, wO.jsxs)("span", {
            className: "PremiumCurrencyPurchaseBuy",
            children: [uO("general:buy"), (0, wO.jsx)("span", {
              children: "\xb7"
            }), (0, wO.jsx)(gO.j, {
              amount: TO.price
            })]
          })
        }, pO ? "awaitingBalance" : "ready"), ("awaiting" === EO.kind || "buying" === EO.kind) && (0, wO.jsx)(dO, {
          hint: "awaiting" === EO.kind ? uO("creatorPurchase:awaitingGems") : uO("creatorPurchase:buying", {
            item: KO
          }),
          label: uO("general:buy")
        }), "ended" === EO.kind && (0, wO.jsx)(rO, {
          ending: EO.ending,
          item: KO
        })]
      })
    }
    var GO = MO(2710),
      nO = MO(9867),
      OD = MO(4575),
      DD = MO(5581),
      MD = MO(9931),
      TD = MO(3149),
      SD = MO(9873),
      HD = MO(9876),
      ID = MO(9883),
      uD = MO(5216);

    function kD(OO) {
      let {
        item: DO,
        coresNeeded: MO,
        sku: TO,
        upgrading: SO,
        onPaid: HO,
        onLogIn: IO
      } = OO;
      const {
        t: uO
      } = (0, QO.E)(), {
        plans: kO,
        loadFailed: aO,
        retry: LO,
        purchaseUnderWay: gO,
        notice: zO,
        subscribePlan: EO,
        changePlan: PO
      } = (0, HD.e)(IO);
      if (aO) return (0, wO.jsx)(qO, {
        messageKey: "memberCores:plansLoadFailed",
        onRetry: LO
      });
      if (null === kO) return (0, wO.jsx)(hO, {});
      const xO = null === SO ? (0, SD.o)(kO, MO) : (0, SD.o)((0, SD.g)(kO, SO.from.levels), SO.cores);
      if (null === xO) return null;
      const XO = (0, sO.e)(xO.pkg),
        pO = 1 === MO ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other";
      return (0, wO.jsxs)(wO.Fragment, {
        children: [null === SO && (0, wO.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: uO(xO.cores === MO ? pO : "creatorPurchase:planNeedsBigger", {
            item: DO,
            count: MO,
            cores: xO.cores,
            price: XO
          })
        }), null !== SO && (0, wO.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: uO("creatorPurchase:planUpgrade", {
            cores: xO.cores,
            price: XO
          })
        }), (0, wO.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: uO(1 === MO ? "creatorPurchase:planCoresStay_one" : "creatorPurchase:planCoresStay_other", {
            item: DO
          })
        }), (0, wO.jsx)(AO.b, {
          notice: zO,
          className: "CreatorPurchaseNotice"
        }), (0, wO.jsx)(ZO, {
          loading: gO,
          analyticsClick: {
            id: "creator_purchase.upgrade_cores",
            value: `${TO}:${xO.cores}`
          },
          onBuy: () => {
            !async function() {
              const OO = `creatorMembership:${TO}`,
                DO = await (null === SO ? EO(xO, OO) : PO(SO.from, xO, OO));
              "completed" === (null === DO || void 0 === DO ? void 0 : DO.kind) && HO()
            }()
          },
          children: (0, wO.jsx)("span", {
            className: "CreatorPurchaseSubscribe",
            children: (0, wO.jsx)(uD.b, {
              label: uO(null === SO ? "payments:subscribe" : "payments:upgrade", {
                price: XO
              }),
              price: XO
            })
          })
        })]
      })
    }

    function aD(OO) {
      let {
        cores: DO,
        ...MO
      } = OO;
      const TO = (0, ID.b)(SD.n, !0),
        SO = (0, HD.j)(TO);
      return TO.loading ? (0, wO.jsx)(hO, {}) : TO.loadFailed && !TO.loaded ? (0, wO.jsx)(qO, {
        messageKey: "creatorPurchase:planLoadFailed",
        onRetry: TO.reload
      }) : null === SO ? null : (0, wO.jsx)(kD, {
        ...MO,
        upgrading: {
          from: SO,
          cores: DO
        }
      })
    }
    const QD = {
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

    function LD(OO) {
      let {
        shortfall: DO,
        price: MO,
        item: TO,
        sku: SO,
        onOpenMemberCores: HO,
        onPaid: IO,
        onLogIn: uO
      } = OO;
      const {
        t: kO,
        selectedLanguage: aO
      } = (0, QO.E)();
      if (function(OO) {
          return "ownTooFew" === (null === OO || void 0 === OO ? void 0 : OO.kind) && 0 === OO.owned && 0 === OO.delegated
        }(DO)) return (0, wO.jsx)(kD, {
        item: TO,
        coresNeeded: MO,
        sku: SO,
        upgrading: null,
        onPaid: IO,
        onLogIn: uO
      });
      const LO = 1 === DO.shortBy ? "one" : "other",
        gO = QD["ownTooFew" === DO.kind ? "more" : "free"][LO];
      return (0, wO.jsxs)(wO.Fragment, {
        children: [(0, wO.jsx)("div", {
          className: "CreatorPurchaseShort SmallTextBold",
          children: kO(gO, {
            count: DO.shortBy
          })
        }), "ownTooFew" === DO.kind && (0, wO.jsx)(aD, {
          cores: DO.upgradeTo,
          item: TO,
          coresNeeded: MO,
          sku: SO,
          onPaid: IO,
          onLogIn: uO
        }), "locked" === DO.kind && (0, wO.jsx)("div", {
          className: "CreatorPurchaseHint",
          children: kO("creatorPurchase:coresLockedUntil", {
            date: (0, MD.c)(aO.code, "creatorPurchase:coresLockedUntil", DO.until)
          })
        }), "freeable" === DO.kind && (0, wO.jsxs)(wO.Fragment, {
          children: [(0, wO.jsx)("div", {
            className: "CreatorPurchaseHint",
            children: kO(QD.freeHint[LO])
          }), (0, wO.jsx)(xO.X, {
            className: "CreatorPurchaseMemberCores",
            href: TD.i,
            showPress: !0,
            analyticsClick: {
              id: "creator_purchase.open_membercores",
              value: SO
            },
            onClick: HO,
            children: kO("memberCores:title")
          })]
        })]
      })
    }
    const gD = {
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
      zD = {
        messageKey: "creatorPurchase:coresOnTheWay",
        tone: "info"
      },
      ED = {
        messageKey: "creatorPurchase:membershipNotLaunched",
        tone: "info"
      };

    function PD() {
      return nO.e.refetchWhileShown()
    }

    function xD(OO) {
      let {
        price: DO,
        item: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: SO
      } = (0, QO.E)(), HO = (0, DD.d)(6e4), IO = 1 === DO ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
      return (0, wO.jsx)("div", {
        className: "CreatorPurchaseHint",
        children: TO(IO, {
          count: DO,
          item: MO,
          date: (0, MD.c)(SO.code, IO, HO + GO.d)
        })
      })
    }

    function XD(OO) {
      return OO.prompt.isTest || GO.g ? (0, wO.jsx)(wD, {
        ...OO
      }) : (0, wO.jsx)(pD, {
        prompt: OO.prompt
      })
    }

    function pD(OO) {
      let {
        prompt: DO
      } = OO;
      const {
        t: MO
      } = (0, QO.E)();
      return (0, wO.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, wO.jsx)(WO, {
          title: MO("creatorPurchase:titleJoin", {
            item: DO.name
          }),
          aside: null
        }), (0, wO.jsx)(lO, {
          prompt: DO,
          price: !1
        }), (0, wO.jsx)(rO, {
          ending: ED,
          item: DO.name
        })]
      })
    }

    function wD(OO) {
      var DO;
      let {
        prompt: MO,
        buy: TO,
        onOpenMemberCores: SO,
        onLogIn: HO
      } = OO;
      const {
        t: IO
      } = (0, QO.E)(), uO = (0, OD.f)(nO.e, !1), {
        reading: kO,
        read: aO
      } = tO(nO.e, {
        skip: MO.isTest,
        watch: PD
      }), LO = (0, zO.useCallback)((() => {
        aO()
      }), [aO]), {
        step: EO,
        purchase: PO,
        onPaid: xO
      } = FO({
        prompt: MO,
        buy: TO,
        store: nO.e,
        data: uO.data,
        spendable: OO => OO.freeCores,
        shortOutcome: "notEnoughCores",
        endings: gD,
        gaveUp: zD,
        onShort: LO
      }), XO = kO || uO.failed ? null : uO.data, pO = null === XO && !MO.isTest, CO = MO.isTest || null === XO ? null : function(OO, DO, MO) {
        const TO = DO - OO.freeCores;
        if (TO <= 0) return null;
        if (OO.ownedCores < DO) {
          const MO = OO.active.reduce(((OO, DO) => OO + DO.cores), 0);
          return {
            shortBy: TO,
            kind: "ownTooFew",
            owned: OO.ownedCores,
            delegated: MO,
            upgradeTo: DO + MO
          }
        }
        let SO = DO - OO.ownedCores,
          HO = 0;
        const IO = [];
        for (const kO of OO.active) SO += kO.cores, kO.unlocked || kO.lockedUntil <= MO ? HO += kO.cores : IO.push(kO);
        if (HO >= SO) return {
          shortBy: TO,
          kind: "freeable"
        };
        IO.sort(((OO, DO) => OO.lockedUntil - DO.lockedUntil));
        let uO = MO;
        for (const kO of IO)
          if (uO = kO.lockedUntil, HO += kO.cores, HO >= SO) break;
        return {
          shortBy: TO,
          kind: "locked",
          until: uO
        }
      }(XO, MO.price, Date.now()), KO = "choose" === EO.kind && pO && uO.failed && !kO, UO = MO.name, sO = !MO.isTest && (kO || !uO.failed) && "ended" !== EO.kind, AO = "choose" === EO.kind && null === CO && !KO, RO = ("choose" === EO.kind || "awaiting" === EO.kind) && !AO;
      return (0, wO.jsxs)("div", {
        className: "PremiumCurrencyPurchase CreatorPurchase",
        children: [(0, wO.jsx)(WO, {
          title: IO("creatorPurchase:titleJoin", {
            item: UO
          }),
          aside: sO && (0, wO.jsx)(gO.e, {
            amount: null !== (DO = null === XO || void 0 === XO ? void 0 : XO.freeCores) && void 0 !== DO ? DO : null,
            className: "CreatorPurchaseBalance CreatorPurchaseCores",
            children: (0, wO.jsx)("span", {
              children: IO("creatorPurchase:free")
            })
          })
        }), (0, wO.jsx)(lO, {
          prompt: MO,
          price: RO && (0, wO.jsx)(gO.e, {
            amount: MO.price,
            className: "CreatorPurchasePrice"
          })
        }), MO.isTest && (0, wO.jsx)(fO, {
          kind: "membership"
        }), KO && (0, wO.jsx)(qO, {
          messageKey: "creatorPurchase:coresFailed",
          onRetry: () => {
            aO()
          }
        }), "choose" === EO.kind && null !== CO && (0, wO.jsx)(LD, {
          shortfall: CO,
          price: MO.price,
          item: UO,
          sku: MO.sku,
          onOpenMemberCores: SO,
          onPaid: xO,
          onLogIn: HO
        }), AO && (0, wO.jsxs)(wO.Fragment, {
          children: [!MO.isTest && (0, wO.jsx)(xD, {
            price: MO.price,
            item: UO
          }), (0, wO.jsx)(ZO, {
            disabled: pO,
            loading: pO,
            analyticsClick: {
              id: "creator_purchase.confirm",
              value: MO.sku
            },
            onBuy: PO,
            children: (0, wO.jsxs)("span", {
              className: "PremiumCurrencyPurchaseBuy",
              children: [IO("creatorPurchase:join"), (0, wO.jsx)("span", {
                children: "\xb7"
              }), (0, wO.jsx)(gO.e, {
                amount: MO.price
              })]
            })
          }, pO ? "awaitingCores" : "ready")]
        }), ("awaiting" === EO.kind || "buying" === EO.kind) && (0, wO.jsx)(dO, {
          hint: "awaiting" === EO.kind ? IO("creatorPurchase:awaitingCores") : IO("creatorPurchase:joining", {
            item: UO
          }),
          label: IO("creatorPurchase:join")
        }), "ended" === EO.kind && (0, wO.jsx)(rO, {
          ending: EO.ending,
          item: UO
        })]
      })
    }
    const CD = 600,
      ZD = [{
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

    function KD(OO) {
      let {
        prompt: DO,
        gate: MO,
        close: TO
      } = OO;
      const {
        t: SO
      } = (0, QO.E)(), {
        wrapperProps: HO
      } = pO(MO);
      return (0, wO.jsxs)("div", {
        className: "CreatorPurchaseSuccess",
        style: {
          "--okDelay": `${CD}ms`
        },
        children: [(0, wO.jsx)(WO, {
          title: SO("creatorPurchase:got", {
            item: DO.name
          }),
          aside: DO.isTest && (0, wO.jsx)("span", {
            className: "CreatorPurchaseTestBadge",
            children: SO("creatorPurchase:testBadge")
          })
        }), (0, wO.jsxs)("div", {
          className: "CreatorPurchaseSuccessBody",
          children: [(0, wO.jsxs)("div", {
            className: "CreatorPurchaseSuccessStage",
            children: [(0, wO.jsx)("div", {
              className: "CreatorPurchaseSuccessRays"
            }), (0, wO.jsx)("div", {
              className: "CreatorPurchaseSuccessConfetti",
              "aria-hidden": !0,
              children: ZD.map(((OO, DO) => {
                let {
                  angle: MO,
                  reach: TO,
                  delayMs: SO,
                  colour: HO,
                  size: IO,
                  spin: uO
                } = OO;
                const kO = MO * Math.PI / 180;
                return (0, wO.jsx)("i", {
                  className: `CreatorPurchaseSuccessPiece Colour${HO}`,
                  style: {
                    "--x": Math.cos(kO) * TO,
                    "--y": Math.sin(kO) * TO,
                    "--angle": `${MO}deg`,
                    "--delay": `${SO}ms`,
                    "--size": IO,
                    "--spin": `${uO}deg`
                  }
                }, DO)
              }))
            }), (0, wO.jsx)(NO, {
              icon: DO.icon,
              className: "CreatorPurchaseSuccessIcon"
            })]
          }), (0, wO.jsxs)("div", {
            className: "CreatorPurchaseSuccessText",
            children: ["" !== DO.description && (0, wO.jsx)("div", {
              className: "CreatorPurchaseSuccessDescription",
              children: DO.description
            }), (0, wO.jsx)("div", {
              className: "CreatorPurchaseSuccessOk",
              ...HO,
              children: (0, wO.jsx)(xO.m, {
                padDefaultFocus: !0,
                onClick: () => {
                  MO.takeClick() && TO()
                },
                children: SO("creatorPurchase:ok")
              })
            })]
          })]
        })]
      })
    }

    function UD(OO) {
      const {
        prompt: DO
      } = OO;
      let MO = !1,
        TO = !1,
        SO = () => {},
        QO = null;
      const LO = () => {
          QO ??= function(OO) {
            const DO = new XO(CD, (() => performance.now())),
              MO = HO.NotificationProvider.showCustomPopup({
                body: MO => (0, wO.jsx)(KD, {
                  prompt: OO,
                  gate: DO,
                  close: MO
                }),
                middleScreenPopupContainerClassName: "CreatorPurchaseSuccessScreen",
                middleScreenPopupClassName: "CreatorPurchaseSuccessPopup",
                disableExitButton: !0,
                dismiss: () => {
                  DO.isReady() && MO.tearDownNotification()
                },
                unlockPointerKey: "CreatorPurchaseSuccess"
              });
            return MO.tearDownNotification
          }(DO)
        },
        gO = () => {
          TO || SO()
        };

      function zO(OO) {
        return async DO => {
          TO = !0;
          try {
            const TO = await OO(DO);
            return "purchased" === TO && (MO = !0, LO(), SO()), TO
          } finally {
            TO = !1
          }
        }
      }
      const EO = HO.NotificationProvider.showCustomPopup({
        body: DO => {
          SO = DO;
          const MO = () => {
            DO(), (0, uO.c)()
          };
          return "membership" === OO.kind ? (0, wO.jsx)(XD, {
            prompt: OO.prompt,
            buy: zO(OO.buy),
            onOpenMemberCores: () => {
              DO(), (0, aO.b)(OO.prompt)
            },
            onLogIn: MO
          }) : (0, wO.jsx)(bO, {
            prompt: OO.prompt,
            buy: zO(OO.buy),
            onLogIn: MO,
            onOpenStore: () => {
              DO(), (0, kO.s)({
                mode: "self",
                source: "creatorPurchase"
              })
            }
          })
        },
        middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
        dismiss: gO,
        onExitButton: gO,
        unlockPointerKey: "CreatorPurchase"
      });
      return {
        result: EO.getResult().then((() => (MO || (0, IO.reportAnalyticsClick)({
          id: "creator_purchase.decline",
          value: DO.sku
        }), MO ? "purchased" : "declined"))),
        showSuccess: LO,
        close: () => {
          var OO;
          EO.tearDownNotification(), null === (OO = QO) || void 0 === OO || OO()
        }
      }
    }
    const sD = 24e4;
    let AD = null;

    function RD(OO, DO) {
      const MO = OO.waitingBuy;
      OO.waitingBuy = null, null === MO || void 0 === MO || MO.settle(DO)
    }

    function jD(OO, DO) {
      TO.gameBridge.send("answerCreatorPurchase", {
        rI: OO,
        accepted: !0,
        cI: DO
      })
    }

    function eD(OO) {
      TO.gameBridge.send("answerCreatorPurchase", {
        rI: OO,
        accepted: !1,
        cI: 0
      })
    }

    function yD(OO) {
      return "notEnoughCores" === OO || "alreadyMember" === OO ? (console.warn(`Creator purchase: a product prompt got the membership state ${OO}`), "failed") : OO
    }

    function iD(OO) {
      return "notEnough" === OO ? (console.warn("Creator purchase: a membership prompt got the product state notEnough"), "failed") : OO
    }

    function YD(OO, DO) {
      const MO = {
          sku: OO.cpSku,
          name: OO.cpName,
          description: OO.cpDescription,
          icon: OO.cpIcon,
          price: OO.cpPrice,
          gameName: OO.cpGameName,
          isTest: OO.cpIsTest
        },
        TO = OO => MO => function(OO, DO, MO) {
          return new Promise((TO => {
            const SO = setTimeout((() => {
              console.warn(`Creator purchase: no answer to Buy on prompt ${OO.rI}`), RD(OO, "failed")
            }), sD);
            OO.waitingBuy = {
              cI: DO,
              settle: OO => {
                clearTimeout(SO), TO(MO(OO))
              }
            }, jD(OO.rI, DO)
          }))
        }(DO, MO, OO);
      return "product" === OO.cpProductKind ? {
        kind: "product",
        prompt: MO,
        buy: TO(yD)
      } : {
        kind: "membership",
        prompt: MO,
        buy: TO(iD)
      }
    }

    function WD(OO) {
      const DO = OO;
      "prompt" === DO.cpMsg ? function(OO) {
        var DO;
        if ((null === (DO = AD) || void 0 === DO ? void 0 : DO.rI) === OO.cpPromptId) return void(AD.declined ? eD(AD.rI) : null !== AD.waitingBuy && jD(AD.rI, AD.waitingBuy.cI));
        const MO = {
            rI: OO.cpPromptId,
            close: () => {},
            showSuccess: () => {},
            ended: !1,
            declined: !1,
            waitingBuy: null
          },
          TO = UD(YD(OO, MO));
        MO.close = TO.close, MO.showSuccess = TO.showSuccess, AD = MO, (0, SO.c)((() => {
          MO.ended = !0, TO.close(), RD(MO, "failed"), AD === MO && (AD = null)
        })), TO.result.then((OO => {
          "declined" !== OO || MO.ended || (MO.declined = !0, eD(MO.rI))
        }))
      }(DO) : "state" === DO.cpMsg ? function(OO) {
        const {
          cpPromptId: DO,
          cpState: MO
        } = OO, TO = AD, SO = "notEnough" === MO || "notEnoughCores" === MO;
        (null === TO || void 0 === TO ? void 0 : TO.rI) !== DO || TO.ended || SO && null === TO.waitingBuy || (SO || (TO.ended = !0), "closed" === MO || null === TO.waitingBuy ? TO.close() : "purchased" === MO && TO.showSuccess(), RD(TO, "closed" === MO ? "failed" : MO))
      }(DO) : console.warn("Creator purchase: unknown game message", OO)
    }
  },
  9931: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(1489);

    function SO(OO, DO, MO) {
      return (0, TO.g)(OO, DO, function(OO) {
        return 6e4 * Math.ceil(OO / 6e4)
      }(MO), {
        month: "short",
        day: "numeric"
      })
    }
  },
  9867: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => QO,
      f: () => gO,
      g: () => LO
    });
    var TO = MO(63),
      SO = MO(4575),
      HO = MO(1989),
      IO = MO(2153),
      uO = MO(1410),
      kO = MO(1415);
    class aO extends SO.c {
      constructor() {
        super("MemberCore delegations", ((OO, DO) => HO.d.makeSocialApiRequest("/social/membercores/mine", OO, {}, {
          retries: DO ? 0 : 1,
          minTimeout: 3e3
        })))
      }
      refetchWhileShown() {
        return this.watchAccount(), this.refreshOnPush(IO.b, "memberships")
      }
      async end(OO) {
        const DO = {
            delegationId: OO
          },
          MO = await this.send("/social/membercores/end", DO);
        return "ended" === MO.outcome && this.refresh(), MO
      }
      async endLockNow(OO) {
        const DO = {
          delegationId: OO
        };
        await this.send("/social/membercores/end-lock-now", DO), this.refresh()
      }
      async send(OO, DO) {
        return await HO.d.makeSocialApiRequest(OO, await kO.userContextManager.getCurrentUserContext(), DO, {
          retries: 0,
          minTimeout: 3e3
        })
      }
    }
    const QO = new aO;

    function LO() {
      const {
        userContext: OO
      } = (0, uO.d)();
      (0, TO.useEffect)((() => QO.refetchWhileShown()), []);
      const DO = (0, SO.f)(QO, !0);
      return DO.accountId === OO.whamm ? DO : {
        ...DO,
        data: null
      }
    }

    function gO(OO, DO) {
      return null !== OO && 0 === OO.ownedCores && DO.loaded && null === DO.subscription
    }
  },
  9873: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      g: () => kO,
      j: () => HO,
      n: () => IO,
      o: () => SO
    });
    var TO = MO(2712);

    function SO(OO, DO) {
      var MO;
      return null !== (MO = OO.find((OO => OO.cores >= DO))) && void 0 !== MO ? MO : null
    }

    function HO(OO) {
      return OO.flatMap((OO => {
        const DO = (0, TO.r)(OO.productId);
        return null === DO ? (console.warn(`Billing: the MemberCores placement sells ${OO.productId}, which is no MemberCore plan`), []) : [{
          cores: DO,
          pkg: OO
        }]
      })).sort(((OO, DO) => OO.cores - DO.cores))
    }
    const IO = {
      entitlementId: TO.n,
      placementId: TO.s
    };

    function uO(OO) {
      return OO.flatMap((OO => {
        const DO = (0, TO.r)(OO);
        return null === DO ? (console.warn(`Billing: a MemberCore subscription can change to ${OO}, which is no MemberCore plan`), []) : [DO]
      }))
    }

    function kO(OO, DO) {
      return OO.filter((OO => DO.includes(OO.cores)))
    }
  },
  9890: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => LO,
      g: () => QO,
      i: () => aO,
      l: () => uO
    });
    var TO = MO(4663),
      SO = MO(2705),
      HO = MO(1093),
      IO = MO(4654);
    const uO = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function kO(OO, DO) {
      return null !== DO && void 0 !== DO ? DO : TO.p[OO]
    }

    function aO(OO, DO) {
      const MO = Object.values(OO.subscriptions).find((OO => OO.store === DO && !(0, TO.l)(OO.status)));
      return void 0 === MO ? null : kO(DO, MO.managementUrl)
    }

    function QO(OO, DO) {
      let {
        store: MO,
        managementUrl: HO
      } = OO;
      if (!(0, TO.i)(MO)) return null;
      return {
        store: MO,
        url: MO === DO || !(0, SO.c)(DO) ? kO(MO, HO) : null
      }
    }
    async function LO() {
      try {
        return function(OO) {
          const DO = new Map;
          for (const {
              store: MO,
              status: SO,
              autoRenewStatus: HO,
              managementUrl: IO
            }
            of Object.values(OO.subscriptions)) !(0, TO.i)(MO) || (0, TO.l)(SO) || "willNotRenew" === HO || DO.has(MO) || DO.set(MO, kO(MO, IO));
          return Array.from(DO, (OO => {
            let [DO, MO] = OO;
            return {
              store: DO,
              managementUrl: MO
            }
          }))
        }(await (0, HO.k)((0, IO.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (OO) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", OO), null
      }
    }
  },
  9895: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(4663),
      SO = MO(115);

    function HO(OO, DO, MO) {
      const HO = (0, SO.e)(OO.entitlements, DO);
      return void 0 === HO || null === HO.expiresAt || (0, TO.f)(HO) <= MO ? null : HO.willRenew && null === HO.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(HO.expiresAt, MO)
      } : {
        renews: !1,
        at: (0, TO.f)(HO)
      }
    }
  },
  9876: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => zO,
      g: () => LO,
      j: () => QO
    });
    var TO = MO(63),
      SO = MO(2712),
      HO = MO(2685),
      IO = MO(9873),
      uO = MO(5203);

    function kO(OO) {
      return null !== OO && OO.info.store === (0, HO.getBillingStore)()
    }

    function aO(OO) {
      return (0, TO.useMemo)((() => null === OO ? [] : (0, IO.e)(OO)), [OO])
    }

    function QO(OO) {
      let {
        subscription: DO,
        reload: MO
      } = OO;
      const TO = aO(kO(DO) ? DO.actions.changeTo : null);
      return null === DO || 0 === TO.length ? null : {
        subscription: DO,
        levels: TO,
        reload: MO
      }
    }

    function LO(OO) {
      var DO;
      let {
        subscription: MO
      } = OO;
      const TO = kO(MO),
        HO = aO(TO ? MO.actions.changeAtRenewalTo : null),
        IO = TO ? MO.info.pendingProductId : null,
        uO = null === IO ? null : null !== (DO = (0, SO.r)(IO)) && void 0 !== DO ? DO : null;
      return null === MO || 0 === HO.length && null === uO ? null : {
        subscription: MO,
        levels: HO,
        movingTo: uO
      }
    }
    const gO = {
      placementId: SO.s,
      plan: {
        item: SO.s
      },
      loadPreview: null
    };

    function zO(OO) {
      const DO = (0, HO.useMemberCorePlansSold)(),
        {
          offer: MO,
          purchaseUnderWay: TO,
          notice: SO,
          subscribeHeld: kO,
          mountedRef: aO,
          checkOut: QO,
          retry: LO
        } = (0, uO.h)(gO, OO);
      let zO = null;
      return DO && "unavailable" !== (null === MO || void 0 === MO ? void 0 : MO.kind) ? "loaded" === (null === MO || void 0 === MO ? void 0 : MO.kind) && (zO = (0, IO.j)(MO.packages)) : zO = [], {
        plans: zO,
        loadFailed: DO && "loadFailed" === (null === MO || void 0 === MO ? void 0 : MO.kind),
        retry: LO,
        purchaseUnderWay: TO || kO,
        notice: SO,
        subscribePlan: function(OO, DO) {
          return QO(OO.pkg, DO)
        },
        changePlan: async function(OO, DO, MO) {
          const TO = await QO(DO.pkg, MO, OO.subscription.key);
          return aO.current && "completed" === (null === TO || void 0 === TO ? void 0 : TO.kind) && OO.reload(), TO
        }
      }
    }
  },
  9883: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => KO
    });
    var TO = MO(63),
      SO = MO(4665),
      HO = MO(4663),
      IO = MO(115),
      uO = MO(2895),
      kO = MO(1410),
      aO = MO(2153),
      QO = MO(761),
      LO = MO(1540),
      gO = MO(4151),
      zO = MO(2685),
      EO = MO(4696),
      PO = MO(4709),
      xO = MO(9890),
      XO = MO(9895),
      pO = MO(4652),
      wO = MO(4654);
    const CO = {
      cancel: !1,
      resume: !1,
      manage: !1,
      changeTo: [],
      changeAtRenewalTo: [],
      cancelChangeAtRenewal: !1
    };

    function ZO() {
      (0, uO.f)({
        titleKey: "payments:logInToManageSubscription"
      })
    }

    function KO(OO, DO) {
      var MO;
      const {
        userContext: uO
      } = (0, kO.d)(), KO = (0, zO.usePurchasesAllowed)(), UO = DO && KO, sO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.placementId) && void 0 !== MO ? MO : null, [AO, RO] = (0, TO.useState)(null), [jO, eO] = (0, TO.useState)(!1), [yO, iO] = (0, TO.useState)(!1), [YO, WO] = (0, TO.useState)(null), [fO, NO] = (0, TO.useState)(0);
      (0, TO.useEffect)((() => {
        if (!UO) return;
        let OO = !1;
        const DO = () => {
          Promise.all([(0, wO.getBillingClient)().getSubscriptions(), null === sO ? [] : (0, pO.j)(sO)]).then((DO => {
            let [MO, TO] = DO;
            OO || (RO({
              for: uO,
              answer: MO,
              packages: TO
            }), eO(!1))
          }), (DO => {
            console.error("Billing: loading the player's subscriptions failed:", DO), OO || eO(!0)
          }))
        };
        DO();
        const MO = aO.b.addRefetchListener("billing", DO);
        return () => {
          OO = !0, MO()
        }
      }), [UO, uO, sO, fO]);
      const lO = UO && null !== OO && null !== AO && AO.for === uO,
        dO = lO ? function(OO, DO, MO, TO) {
          var SO, uO, kO;
          const {
            customerInfo: aO,
            actions: QO
          } = OO, LO = (0, IO.e)(aO.entitlements, DO), gO = (0, XO.e)(aO, DO, TO);
          if (void 0 === LO || null === gO) return null;
          const EO = Object.entries(aO.subscriptions).find((OO => {
            let [, DO] = OO;
            return DO.productId === LO.productId && DO.store === LO.store && !(0, HO.l)(DO.status)
          }));
          if (void 0 === EO) return null;
          const [PO, pO] = EO, wO = (0, zO.getBillingStore)(), ZO = null !== (SO = pO.pendingProductId) && void 0 !== SO ? SO : pO.productId, KO = pO.store === wO && null !== (uO = MO.find((OO => OO.productId === ZO))) && void 0 !== uO ? uO : null;
          return {
            key: PO,
            info: pO,
            actions: null !== (kO = (0, IO.e)(QO, PO)) && void 0 !== kO ? kO : CO,
            date: gO,
            pkg: KO,
            storePage: (0, xO.g)(pO, wO)
          }
        }(AO.answer, OO.entitlementId, AO.packages, Date.now()) : null;

      function qO() {
        return !(0, zO.sessionActsForAccount)(uO) && (ZO(), !0)
      }

      function hO(OO) {
        OO instanceof SO.e && "loginRequired" === OO.code ? ZO() : WO(function(OO) {
          if (!(OO instanceof SO.e)) return console.error("Billing: changing a subscription failed:", OO), "store:subscriptionChangeFailed";
          switch (OO.code) {
            case "storeUnavailable":
              return console.warn("Billing: the store didn't take a subscription change:", OO), "store:subscriptionStoreUnavailable";
            case "subscriptionActionUnavailable":
              return console.warn("Billing: a subscription action billing no longer offers:", OO), "store:subscriptionActionUnavailable";
            default: {
              const DO = (0, EO.m)(OO);
              return null === DO && console.error("Billing: changing a subscription failed:", OO), null !== DO && void 0 !== DO ? DO : "store:subscriptionChangeFailed"
            }
          }
        }(OO))
      }
      const rO = UO && null !== OO && jO;
      return {
        subscription: dO,
        loaded: lO,
        loading: UO && null !== OO && !lO && !rO,
        loadFailed: rO,
        busy: yO,
        errorKey: YO,
        change: async function(OO, DO) {
          if (null === dO || yO || qO()) return !1;
          if (void 0 !== DO && !await DO()) return !1;
          iO(!0), WO(null);
          try {
            const DO = await
            function(OO, DO) {
              const MO = (0, wO.getBillingClient)();
              switch (DO) {
                case "cancel":
                  return MO.cancelSubscription(OO);
                case "resume":
                  return MO.resumeSubscription(OO);
                default:
                  return MO.changeSubscriptionAtRenewal(OO, DO.changeAtRenewalTo)
              }
            }(dO.key, OO);
            return RO((OO => null === OO ? null : {
              ...OO,
              for: uO,
              answer: DO
            })), (0, PO.f)(), !1
          } catch (MO) {
            return hO(MO), !0
          } finally {
            iO(!1)
          }
        },
        openManagePage: async function() {
          if (null === dO || yO || qO()) return;
          const OO = (0, QO.isDiscordClient)() ? null : window.open("", "_blank");
          iO(!0), WO(null);
          try {
            const DO = await (0, wO.getBillingClient)().subscriptionManagementUrl(dO.key, LO.d.get().getCurrentLanguageCode());
            null === OO ? await (0, gO.k)(DO) : (OO.opener = null, OO.location.href = DO)
          } catch (DO) {
            null === OO || void 0 === OO || OO.close(), hO(DO)
          } finally {
            iO(!1)
          }
        },
        reload: function() {
          eO(!1), NO((OO => OO + 1))
        }
      }
    }
  },
  9569: (OO, DO, MO) => {
    function TO(OO) {
      let DO = HO[OO];
      const MO = OO.split(" ");
      if (MO.splice(MO.length - 2, 2), MO.length > 0) {
        const OO = MO.join(" "),
          TO = SO[OO];
        TO && (DO = TO)
      }
      return DO
    }
    MO.d(DO, {
      d: () => HO,
      f: () => TO
    });
    const SO = {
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
      HO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
  9552: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => EO,
      g: () => PO,
      h: () => LO,
      j: () => gO
    });
    var TO = MO(9561),
      SO = MO(9572),
      HO = MO(9569),
      IO = MO(115);
    const uO = new Set(["Air", "Unloaded", "temp"]),
      kO = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      aO = new Set(TO.c);

    function QO(OO) {
      var DO;
      return !uO.has(OO) && !kO.test(OO) && (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.name) === OO
    }

    function LO(OO) {
      return aO.has(OO)
    }

    function gO(OO) {
      return QO(OO) || LO(OO)
    }
    let zO = null;

    function EO() {
      return zO ??= Object.keys(SO.l).filter(QO).sort(((OO, DO) => Number(void 0 === SO.l[OO].type) - Number(void 0 === SO.l[DO].type))), zO
    }

    function PO(OO) {
      var DO, MO;
      return ("GrayscaleArmour" === (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.type) || Object.hasOwn(HO.d, OO)) && null !== (MO = (0, HO.f)(OO)) && void 0 !== MO ? MO : null
    }
  },
  9561: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => SO
    });
    const TO = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      SO = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    var TO = MO(9620);
    const SO = "Air",
      HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);