export const id = 240;
export const ids = [240, 241];
export const modules = {
  12054: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      openRankBenefitPopup: () => sT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(3995),
      YT = NT(4466),
      GT = NT(695),
      oT = NT(1947),
      VT = NT(1860),
      hT = NT(2581),
      mT = NT(4615),
      WT = NT(1538),
      BT = NT(1414),
      FT = NT(1720),
      RT = NT(4393),
      ST = NT(1725),
      AT = NT(4474),
      DT = NT(4044),
      MT = NT(1828),
      uT = NT(1337),
      fT = NT(4935),
      kT = NT(4883),
      XT = NT(2573),
      UT = NT(2646),
      lT = NT(3799),
      bT = NT(4603),
      gT = NT(4611),
      eT = NT(12057),
      LT = NT(2517),
      ET = NT(5243);
    let iT = null;
    var cT = NT(1513);
    let KT = null;
    const jT = 4,
      PT = "rankBenefitBuy";
    let qT = !1;

    function zT(TT) {
      var wT, NT;
      let {
        popup: dT,
        closePopup: eT
      } = TT;
      const {
        t: LT
      } = (0, BT.G)(), {
        userContext: ET
      } = (0, uT.b)(), iT = (0, XT.e)(), KT = ET.getPlayerRanks().includes(GT.c.rank), zT = (0, rT.useRef)(KT), [sT, aT] = (0, rT.useState)(hT.subscriptionsSold), pT = iT && (0, hT.subscriptionsSold)() && sT, nT = null !== (wT = dT.noteKey) && void 0 !== wT ? wT : iT ? function(TT) {
        return "homes" !== TT.benefit ? null : "rankBenefit:homeLockedTitle" === TT.titleKey ? "rankBenefit:homeLockedHint" : TT.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(dT) : null, vT = iT && (0, oT.e)(GT.c.id, Date.now()), JT = (0, kT.g)(vT && pT), OT = `rankBenefitPopup:${dT.benefit}`, CT = iT ? pT || !vT ? "cancel" : "content" : "confirm";

      function ZT() {
        qT ? eT() : ((0, WT.n)(PT), eT(), async function(TT, wT) {
          qT = !0;
          try {
            const NT = xT.g.id,
              dT = await (0, AT.f)(NT, null, TT, wT);
            if (!dT) return;
            const yT = await RT.premiumCurrencyWalletStore.purchase(NT, null, dT, wT);
            if (null !== yT) return yT === YT.d.rankTierNotSold && (0, bT.e)(NT), void FT.NotificationProvider.showAlertPopup({
              title: yT,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, VT.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, gT.e)(NT)
          } finally {
            qT = !1, (0, WT.l)(PT)
          }
        }(((TT, wT) => {
          (0, lT.s)(dT.benefit, "rankBenefitPopup"), (0, mT.d)(TT, wT)
        }), OT))
      }
      return (0, rT.useEffect)((() => {
        KT && !zT.current && eT(), zT.current = KT
      }), [KT, eT]), (0, cT.jsxs)(ST.g, {
        className: "RankBenefitPopup",
        title: dT.titleKey,
        subtitle: iT ? dT.textKey : null !== (NT = dT.textKeyNoPurchase) && void 0 !== NT ? NT : dT.textKey,
        textOpts: {
          title: dT.params,
          subtitle: dT.params
        },
        confirm: iT ? void 0 : {
          text: "general:ok",
          onClick: eT
        },
        padStartsOn: CT,
        cancel: iT ? {
          text: "rankBenefit:notNow",
          onClick: eT
        } : void 0,
        footer: iT && (0, cT.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            eT(), (0, lT.s)(dT.benefit, "rankBenefitPopup")
          },
          children: LT("rankBenefit:seeAllBenefits")
        }),
        children: [(0, cT.jsx)(UT.c, {
          className: "RankBenefitPopupLogo"
        }), dT.details && (0, cT.jsx)("ul", {
          className: yT()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: dT.details.length > jT
          }),
          children: dT.details.map((TT => (0, cT.jsx)("li", {
            children: TT
          }, TT)))
        }), nT && (0, cT.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: LT(nT, dT.params)
        }), iT && (0, cT.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, cT.jsx)(fT.d, {
            onOfferedChange: aT,
            gold: !0,
            source: OT,
            inPopup: !0
          }), JT && (0, cT.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, cT.jsx)(kT.e, {
              days: xT.g.product.days,
              price: xT.g.price,
              onClick: ZT
            })
          }), vT && !JT && (0, cT.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, cT.jsxs)(MT.j, {
              padDefaultFocus: "content" === CT,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: ZT,
              children: [(0, cT.jsx)("span", {
                className: "StoreCtaLabel",
                children: LT("store:buyDays", {
                  days: xT.g.product.days
                })
              }), (0, cT.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, cT.jsx)(DT.d, {
                  amount: xT.g.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function sT(TT) {
      const wT = function(TT, wT, NT) {
        return null !== wT || TT.onlyWhereSold && !NT() ? void 0 !== TT.limitLine && wT !== TT.benefit ? {
          kind: "line",
          line: TT.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(TT, KT, XT.c);
      if ("open" !== wT.kind) return void("line" === wT.kind && function(TT) {
        var wT;
        ET.e.addMessage({
          content: [TT]
        });
        const NT = null !== (wT = LT.b.get("middleTextLower")) && void 0 !== wT ? wT : "";
        let dT = NT;
        null !== iT && (clearTimeout(iT.timer), NT === iT.line && (dT = iT.replaced)), LT.b.apply({
          middleTextLower: TT
        });
        const yT = setTimeout((() => {
          iT = null, LT.b.get("middleTextLower") === TT && LT.b.apply({
            middleTextLower: dT
          })
        }), eT.f);
        iT = {
          line: TT,
          replaced: dT,
          timer: yT
        }
      }(wT.line));
      KT = TT.benefit, (0, VT.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: TT.benefit
      });
      FT.NotificationProvider.showCustomPopup({
        body: wT => (0, cT.jsx)(zT, {
          popup: TT,
          closePopup: wT
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        KT = null
      }))
    }
  },
  12057: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      f: () => xT,
      h: () => dT
    });
    const dT = "Plugin|RankBenefits|Popup",
      yT = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      rT = 32,
      xT = 4e3,
      YT = 200;

    function GT(TT) {
      if ("object" !== typeof TT || null === TT) return null;
      const {
        benefit: wT,
        titleKey: NT,
        textKey: dT,
        params: xT,
        lapsed: GT,
        textKeyNoPurchase: oT,
        details: VT,
        noteKey: hT,
        onlyWhereSold: mT,
        limitLine: WT
      } = TT;
      if (BT = wT, !yT.includes(BT) || "string" !== typeof NT || "string" !== typeof dT || "boolean" !== typeof GT) return null;
      var BT;
      const FT = {};
      if ("object" === typeof xT && null !== xT)
        for (const [yT, rT] of Object.entries(xT)) "string" !== typeof rT && "number" !== typeof rT || (FT[yT] = rT);
      const RT = Array.isArray(VT) ? VT.filter((TT => "string" === typeof TT)).slice(0, rT) : [];
      return {
        benefit: wT,
        titleKey: NT,
        textKey: dT,
        params: FT,
        lapsed: GT,
        ..."string" === typeof oT ? {
          textKeyNoPurchase: oT
        } : {},
        ...RT.length > 0 ? {
          details: RT
        } : {},
        ..."string" === typeof hT ? {
          noteKey: hT
        } : {},
        ...!0 === mT ? {
          onlyWhereSold: mT
        } : {},
        ..."string" === typeof WT && "" !== WT ? {
          limitLine: WT.slice(0, YT)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);