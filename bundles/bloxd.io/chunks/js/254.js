export const id = 254;
export const ids = [254, 255];
export const modules = {
  12965: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      openRankBenefitPopup: () => SI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(4268),
      gI = iI(4824),
      wI = iI(749),
      MI = iI(2135),
      uI = iI(2048),
      xI = iI(2771),
      kI = iI(4972),
      eI = iI(1680),
      PI = iI(1566),
      DI = iI(1857),
      LI = iI(4752),
      XI = iI(1866),
      HI = iI(4832),
      qI = iI(4334),
      hI = iI(2008),
      ZI = iI(1481),
      KI = iI(5375),
      yI = iI(5309),
      cI = iI(2764),
      nI = iI(2845),
      CI = iI(4063),
      FI = iI(4961),
      NI = iI(4969),
      AI = iI(12971),
      VI = iI(2706),
      bI = iI(5678);
    let WI = null;
    var GI = iI(1453);
    let jI = null;
    const oI = 4,
      fI = "rankBenefitBuy";
    let sI = !1;

    function tI(II) {
      var JI, iI;
      let {
        popup: pI,
        placement: AI,
        closePopup: VI
      } = II;
      const {
        t: bI
      } = (0, PI.D)(), {
        userContext: WI
      } = (0, ZI.b)(), jI = (0, cI.i)(), tI = WI.getPlayerRanks().includes(wI.g.rank), SI = (0, mI.useRef)(tI), [TI, dI] = (0, mI.useState)(xI.subscriptionsSold), aI = jI && (0, xI.subscriptionsSold)() && TI, OI = null !== (JI = pI.noteKey) && void 0 !== JI ? JI : jI ? function(II) {
        return "homes" !== II.benefit ? null : "rankBenefit:homeLockedTitle" === II.titleKey ? "rankBenefit:homeLockedHint" : II.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(pI) : null, YI = jI && (0, MI.i)(wI.g.id, Date.now()), RI = (0, yI.m)(YI && aI), QI = (0, yI.i)(jI), UI = function(II, JI) {
        return null === JI ? `rankBenefitPopup:${II}` : `rankBenefitPopup:${II}:${JI}`
      }(pI.benefit, AI), lI = jI ? aI || !YI ? "cancel" : "content" : "confirm";

      function vI() {
        sI ? VI() : ((0, eI.u)(fI), VI(), async function(II, JI) {
          sI = !0;
          try {
            const iI = EI.j.id,
              pI = await (0, HI.g)(iI, null, II, JI);
            if (!pI) return;
            const rI = await LI.premiumCurrencyWalletStore.purchase(iI, null, pI, JI);
            if (null !== rI) return rI === gI.h.rankTierNotSold && (0, FI.e)(iI), void DI.NotificationProvider.showAlertPopup({
              title: rI,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, uI.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, NI.b)(iI)
          } finally {
            sI = !1, (0, eI.r)(fI)
          }
        }(((II, JI) => {
          (0, CI.p)(pI.benefit, UI), (0, kI.h)(II, JI)
        }), UI))
      }
      return (0, mI.useEffect)((() => {
        tI && !SI.current && VI(), SI.current = tI
      }), [tI, VI]), (0, GI.jsxs)(XI.f, {
        className: "RankBenefitPopup",
        title: pI.titleKey,
        subtitle: jI ? pI.textKey : null !== (iI = pI.textKeyNoPurchase) && void 0 !== iI ? iI : pI.textKey,
        textOpts: {
          title: pI.params,
          subtitle: pI.params
        },
        confirm: jI ? void 0 : {
          text: "general:ok",
          onClick: VI
        },
        padStartsOn: lI,
        cancel: jI ? {
          text: "rankBenefit:notNow",
          onClick: VI
        } : void 0,
        footer: jI && (0, GI.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            VI(), (0, CI.p)(pI.benefit, UI)
          },
          children: bI("rankBenefit:seeAllBenefits")
        }),
        children: [(0, GI.jsx)(nI.c, {
          className: "RankBenefitPopupLogo"
        }), pI.details && (0, GI.jsx)("ul", {
          className: rI()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: pI.details.length > oI
          }),
          children: pI.details.map((II => (0, GI.jsx)("li", {
            children: II
          }, II)))
        }), OI && (0, GI.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: bI(OI, pI.params)
        }), jI && (0, GI.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, GI.jsx)(KI.d, {
            onOfferedChange: dI,
            gold: !0,
            source: UI,
            inPopup: !0,
            lapsed: pI.lapsed
          }), RI && (0, GI.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, GI.jsx)(yI.e, {
              days: EI.j.product.days,
              price: EI.j.price,
              onClick: vI
            })
          }), YI && !RI && (0, GI.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, GI.jsxs)(hI.k, {
              className: rI()({
                GemSalientB: QI
              }),
              padDefaultFocus: "content" === lI,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: vI,
              children: [(0, GI.jsx)("span", {
                className: "StoreCtaLabel",
                children: bI("store:buyDays", {
                  days: EI.j.product.days
                })
              }), (0, GI.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, GI.jsx)(qI.b, {
                  amount: EI.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function SI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const iI = function(II, JI, iI) {
        return null !== JI || II.onlyWhereSold && !iI() ? void 0 !== II.limitLine && JI !== II.benefit ? {
          kind: "line",
          line: II.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(II, jI, cI.e);
      if ("open" !== iI.kind) return void("line" === iI.kind && function(II) {
        var JI;
        bI.c.addMessage({
          content: [II]
        });
        const iI = null !== (JI = VI.d.get("middleTextLower")) && void 0 !== JI ? JI : "";
        let pI = iI;
        null !== WI && (clearTimeout(WI.timer), iI === WI.line && (pI = WI.replaced)), VI.d.apply({
          middleTextLower: II
        });
        const rI = setTimeout((() => {
          WI = null, VI.d.get("middleTextLower") === II && VI.d.apply({
            middleTextLower: pI
          })
        }), AI.g);
        WI = {
          line: II,
          replaced: pI,
          timer: rI
        }
      }(iI.line));
      jI = II.benefit, (0, uI.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: II.benefit
      });
      DI.NotificationProvider.showCustomPopup({
        body: iI => (0, GI.jsx)(tI, {
          popup: II,
          placement: JI,
          closePopup: iI
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        jI = null
      }))
    }
  },
  12971: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      g: () => EI,
      j: () => pI
    });
    const pI = "Plugin|RankBenefits|Popup",
      rI = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      mI = 32,
      EI = 4e3,
      gI = 200;

    function wI(II) {
      if ("object" !== typeof II || null === II) return null;
      const {
        benefit: JI,
        titleKey: iI,
        textKey: pI,
        params: EI,
        lapsed: wI,
        textKeyNoPurchase: MI,
        details: uI,
        noteKey: xI,
        onlyWhereSold: kI,
        limitLine: eI
      } = II;
      if (PI = JI, !rI.includes(PI) || "string" !== typeof iI || "string" !== typeof pI || "boolean" !== typeof wI) return null;
      var PI;
      const DI = {};
      if ("object" === typeof EI && null !== EI)
        for (const [rI, mI] of Object.entries(EI)) "string" !== typeof mI && "number" !== typeof mI || (DI[rI] = mI);
      const LI = Array.isArray(uI) ? uI.filter((II => "string" === typeof II)).slice(0, mI) : [];
      return {
        benefit: JI,
        titleKey: iI,
        textKey: pI,
        params: DI,
        lapsed: wI,
        ..."string" === typeof MI ? {
          textKeyNoPurchase: MI
        } : {},
        ...LI.length > 0 ? {
          details: LI
        } : {},
        ..."string" === typeof xI ? {
          noteKey: xI
        } : {},
        ...!0 === kI ? {
          onlyWhereSold: kI
        } : {},
        ..."string" === typeof eI && "" !== eI ? {
          limitLine: eI.slice(0, gI)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);