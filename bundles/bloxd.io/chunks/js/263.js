export const id = 263;
export const ids = [263, 264];
export const modules = {
  13548: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      openRankBenefitPopup: () => iU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(4242),
      KU = eU(4763),
      TU = eU(752),
      wU = eU(2105),
      qU = eU(2004),
      uU = eU(2776),
      AU = eU(4945),
      lU = eU(1666),
      JU = eU(1527),
      WU = eU(1853),
      aU = eU(4702),
      zU = eU(1858),
      fU = eU(4772),
      tU = eU(4297),
      HU = eU(1979),
      DU = eU(1468),
      RU = eU(5363),
      LU = eU(5299),
      SU = eU(2767),
      cU = eU(2869),
      NU = eU(4040),
      XU = eU(4929),
      oU = eU(4936),
      EU = eU(13552),
      BU = eU(2719),
      ZU = eU(5699);
    let rU = null;
    var YU = eU(1435);
    let IU = null;
    const GU = 4,
      hU = "rankBenefitBuy";
    let VU = !1;

    function yU(UU) {
      var jU, eU;
      let {
        popup: nU,
        placement: EU,
        closePopup: BU
      } = UU;
      const {
        t: ZU
      } = (0, JU.P)(), {
        userContext: rU
      } = (0, DU.b)(), IU = (0, SU.c)(), yU = rU.getPlayerRanks().includes(TU.h.rank), iU = (0, OU.useRef)(yU), [gU, QU] = (0, OU.useState)(uU.subscriptionsSold), CU = IU && (0, uU.subscriptionsSold)() && gU, mU = null !== (jU = nU.noteKey) && void 0 !== jU ? jU : IU ? function(UU) {
        return "homes" !== UU.benefit ? null : "rankBenefit:homeLockedTitle" === UU.titleKey ? "rankBenefit:homeLockedHint" : UU.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(nU) : null, kU = IU && (0, wU.d)(TU.h.id, Date.now()), sU = (0, LU.g)(kU && CU), bU = (0, LU.c)(IU), MU = function(UU, jU) {
        return null === jU ? `rankBenefitPopup:${UU}` : `rankBenefitPopup:${UU}:${jU}`
      }(nU.benefit, EU), xU = IU ? CU || !kU ? "cancel" : "content" : "confirm";

      function vU() {
        VU ? BU() : ((0, lU.B)(hU), BU(), async function(UU, jU) {
          VU = !0;
          try {
            const eU = pU.j.id,
              nU = await (0, fU.l)(eU, null, UU, jU);
            if (!nU) return;
            const FU = await aU.premiumCurrencyWalletStore.purchase(eU, null, nU, jU);
            if (null !== FU) return FU === KU.g.rankTierNotSold && (0, XU.e)(eU), void WU.NotificationProvider.showAlertPopup({
              title: FU,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, qU.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, oU.e)(eU)
          } finally {
            VU = !1, (0, lU.z)(hU)
          }
        }(((UU, jU) => {
          (0, NU.u)(nU.benefit, MU), (0, AU.e)(UU, jU)
        }), MU))
      }
      return (0, OU.useEffect)((() => {
        yU && !iU.current && BU(), iU.current = yU
      }), [yU, BU]), (0, YU.jsxs)(zU.n, {
        className: "RankBenefitPopup",
        title: nU.titleKey,
        subtitle: IU ? nU.textKey : null !== (eU = nU.textKeyNoPurchase) && void 0 !== eU ? eU : nU.textKey,
        textOpts: {
          title: nU.params,
          subtitle: nU.params
        },
        confirm: IU ? void 0 : {
          text: "general:ok",
          onClick: BU
        },
        padStartsOn: xU,
        cancel: IU ? {
          text: "rankBenefit:notNow",
          onClick: BU
        } : void 0,
        footer: IU && (0, YU.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            BU(), (0, NU.u)(nU.benefit, MU)
          },
          children: ZU("rankBenefit:seeAllBenefits")
        }),
        children: [(0, YU.jsx)(cU.d, {
          className: "RankBenefitPopupLogo"
        }), nU.details && (0, YU.jsx)("ul", {
          className: FU()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: nU.details.length > GU
          }),
          children: nU.details.map((UU => (0, YU.jsx)("li", {
            children: UU
          }, UU)))
        }), mU && (0, YU.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: ZU(mU, nU.params)
        }), IU && (0, YU.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, YU.jsx)(RU.c, {
            onOfferedChange: QU,
            gold: !0,
            source: MU,
            inPopup: !0,
            lapsed: nU.lapsed
          }), sU && (0, YU.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, YU.jsx)(LU.b, {
              days: pU.j.product.days,
              price: pU.j.price,
              onClick: vU
            })
          }), kU && !sU && (0, YU.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, YU.jsxs)(HU.i, {
              className: FU()({
                GemSalientB: bU
              }),
              padDefaultFocus: "content" === xU,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: vU,
              children: [(0, YU.jsx)("span", {
                className: "StoreCtaLabel",
                children: ZU("store:buyDays", {
                  days: pU.j.product.days
                })
              }), (0, YU.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, YU.jsx)(tU.f, {
                  amount: pU.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function iU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eU = function(UU, jU, eU) {
        return null !== jU || UU.onlyWhereSold && !eU() ? void 0 !== UU.limitLine && jU !== UU.benefit ? {
          kind: "line",
          line: UU.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(UU, IU, SU.b);
      if ("open" !== eU.kind) return void("line" === eU.kind && function(UU) {
        var jU;
        ZU.b.addMessage({
          content: [UU]
        });
        const eU = null !== (jU = BU.e.get("middleTextLower")) && void 0 !== jU ? jU : "";
        let nU = eU;
        null !== rU && (clearTimeout(rU.timer), eU === rU.line && (nU = rU.replaced)), BU.e.apply({
          middleTextLower: UU
        });
        const FU = setTimeout((() => {
          rU = null, BU.e.get("middleTextLower") === UU && BU.e.apply({
            middleTextLower: nU
          })
        }), EU.h);
        rU = {
          line: UU,
          replaced: nU,
          timer: FU
        }
      }(eU.line));
      IU = UU.benefit, (0, qU.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: UU.benefit
      });
      WU.NotificationProvider.showCustomPopup({
        body: eU => (0, YU.jsx)(yU, {
          popup: UU,
          placement: jU,
          closePopup: eU
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        IU = null
      }))
    }
  },
  13552: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      h: () => pU,
      k: () => nU
    });
    const nU = "Plugin|RankBenefits|Popup",
      FU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      OU = 32,
      pU = 4e3,
      KU = 200;

    function TU(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const {
        benefit: jU,
        titleKey: eU,
        textKey: nU,
        params: pU,
        lapsed: TU,
        textKeyNoPurchase: wU,
        details: qU,
        noteKey: uU,
        onlyWhereSold: AU,
        limitLine: lU
      } = UU;
      if (JU = jU, !FU.includes(JU) || "string" !== typeof eU || "string" !== typeof nU || "boolean" !== typeof TU) return null;
      var JU;
      const WU = {};
      if ("object" === typeof pU && null !== pU)
        for (const [FU, OU] of Object.entries(pU)) "string" !== typeof OU && "number" !== typeof OU || (WU[FU] = OU);
      const aU = Array.isArray(qU) ? qU.filter((UU => "string" === typeof UU)).slice(0, OU) : [];
      return {
        benefit: jU,
        titleKey: eU,
        textKey: nU,
        params: WU,
        lapsed: TU,
        ..."string" === typeof wU ? {
          textKeyNoPurchase: wU
        } : {},
        ...aU.length > 0 ? {
          details: aU
        } : {},
        ..."string" === typeof uU ? {
          noteKey: uU
        } : {},
        ...!0 === AU ? {
          onlyWhereSold: AU
        } : {},
        ..."string" === typeof lU && "" !== lU ? {
          limitLine: lU.slice(0, KU)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);