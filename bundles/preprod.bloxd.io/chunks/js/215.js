export const id = 215;
export const ids = [215, 216];
export const modules = {
  11029: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      openRankBenefitPopup: () => QV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(70),
      IV = PV(3601),
      SV = PV(4753),
      gV = PV(653),
      jV = PV(1857),
      ZV = PV(1763),
      cV = PV(2421),
      bV = PV(4834),
      kV = PV(1458),
      LV = PV(1338),
      TV = PV(1634),
      wV = PV(3997),
      nV = PV(1639),
      eV = PV(4694),
      sV = PV(3688),
      YV = PV(1736),
      UV = PV(1270),
      CV = PV(11033),
      lV = PV(2419),
      EV = PV(2448),
      OV = PV(3357),
      FV = PV(4872),
      KV = PV(4877),
      rV = PV(11054),
      WV = PV(2323),
      dV = PV(4198);
    let aV = null;
    var iV = PV(1452);
    let zV = null;
    const uV = 4,
      vV = "rankBenefitBuy";
    let DV = !1;

    function BV(VV) {
      var XV, PV;
      let {
        popup: tV,
        closePopup: rV
      } = VV;
      const {
        t: WV
      } = (0, LV.F)(), {
        userContext: dV
      } = (0, UV.d)(), aV = (0, lV.g)(), zV = dV.getPlayerRanks().includes(gV.h.rank), BV = (0, fV.useRef)(zV), [QV, oV] = (0, fV.useState)(cV.subscriptionsSold), hV = aV && (0, cV.subscriptionsSold)() && QV, qV = null !== (XV = tV.noteKey) && void 0 !== XV ? XV : aV ? function(VV) {
        return "homes" !== VV.benefit ? null : "rankBenefit:homeLockedTitle" === VV.titleKey ? "rankBenefit:homeLockedHint" : VV.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(tV) : null, GV = aV && (0, jV.h)(gV.h.id, Date.now()), JV = aV ? hV || !GV ? "cancel" : "content" : "confirm";
      return (0, fV.useEffect)((() => {
        zV && !BV.current && rV(), BV.current = zV
      }), [zV, rV]), (0, iV.jsxs)(nV.i, {
        className: "RankBenefitPopup",
        title: tV.titleKey,
        subtitle: aV ? tV.textKey : null !== (PV = tV.textKeyNoPurchase) && void 0 !== PV ? PV : tV.textKey,
        textOpts: {
          title: tV.params,
          subtitle: tV.params
        },
        confirm: aV ? void 0 : {
          text: "general:ok",
          onClick: rV
        },
        padStartsOn: JV,
        cancel: aV ? {
          text: "rankBenefit:notNow",
          onClick: rV
        } : void 0,
        footer: aV && (0, iV.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            rV(), (0, OV.t)(tV.benefit, "rankBenefitPopup")
          },
          children: WV("rankBenefit:seeAllBenefits")
        }),
        children: [(0, iV.jsx)(EV.c, {
          className: "RankBenefitPopupLogo"
        }), tV.details && (0, iV.jsx)("ul", {
          className: pV()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: tV.details.length > uV
          }),
          children: tV.details.map((VV => (0, iV.jsx)("li", {
            children: VV
          }, VV)))
        }), qV && (0, iV.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: WV(qV, tV.params)
        }), aV && (0, iV.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, iV.jsx)(CV.b, {
            onOfferedChange: oV,
            labelKey: tV.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0
          }), GV && (0, iV.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, iV.jsxs)(YV.e, {
              padDefaultFocus: "content" === JV,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                DV ? rV() : ((0, kV.t)(vV), rV(), async function(VV) {
                  DV = !0;
                  try {
                    const XV = IV.i.id,
                      PV = await (0, eV.c)(XV, null, VV);
                    if (!PV) return;
                    const tV = await wV.i.purchase(XV, null, PV);
                    if (null !== tV) return tV === SV.c.rankTierNotSold && (0, FV.e)(XV), void TV.NotificationProvider.showAlertPopup({
                      title: tV,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, ZV.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, KV.e)(XV)
                  } finally {
                    DV = !1, (0, kV.p)(vV)
                  }
                }(((VV, XV) => {
                  (0, OV.t)(tV.benefit, "rankBenefitPopup"), (0, bV.f)(VV, XV)
                })))
              },
              children: [(0, iV.jsx)("span", {
                className: "StoreCtaLabel",
                children: WV("store:buyDays", {
                  days: IV.i.product.days
                })
              }), (0, iV.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, iV.jsx)(sV.e, {
                  amount: IV.i.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function QV(VV) {
      const XV = function(VV, XV, PV) {
        return null !== XV || VV.onlyWhereSold && !PV() ? void 0 !== VV.limitLine && XV !== VV.benefit ? {
          kind: "line",
          line: VV.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(VV, zV, lV.e);
      if ("open" !== XV.kind) return void("line" === XV.kind && function(VV) {
        var XV;
        dV.e.addMessage({
          content: [VV]
        });
        const PV = null !== (XV = WV.c.get("middleTextLower")) && void 0 !== XV ? XV : "";
        let tV = PV;
        null !== aV && (clearTimeout(aV.timer), PV === aV.line && (tV = aV.replaced)), WV.c.apply({
          middleTextLower: VV
        });
        const pV = setTimeout((() => {
          aV = null, WV.c.get("middleTextLower") === VV && WV.c.apply({
            middleTextLower: tV
          })
        }), rV.f);
        aV = {
          line: VV,
          replaced: tV,
          timer: pV
        }
      }(XV.line));
      zV = VV.benefit;
      TV.NotificationProvider.showCustomPopup({
        body: XV => (0, iV.jsx)(BV, {
          popup: VV,
          closePopup: XV
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        zV = null
      }))
    }
  },
  11054: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      f: () => IV,
      g: () => tV
    });
    const tV = "Plugin|RankBenefits|Popup",
      pV = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      fV = 32,
      IV = 4e3,
      SV = 200;

    function gV(VV) {
      if ("object" !== typeof VV || null === VV) return null;
      const {
        benefit: XV,
        titleKey: PV,
        textKey: tV,
        params: IV,
        lapsed: gV,
        textKeyNoPurchase: jV,
        details: ZV,
        noteKey: cV,
        onlyWhereSold: bV,
        limitLine: kV
      } = VV;
      if (LV = XV, !pV.includes(LV) || "string" !== typeof PV || "string" !== typeof tV || "boolean" !== typeof gV) return null;
      var LV;
      const TV = {};
      if ("object" === typeof IV && null !== IV)
        for (const [pV, fV] of Object.entries(IV)) "string" !== typeof fV && "number" !== typeof fV || (TV[pV] = fV);
      const wV = Array.isArray(ZV) ? ZV.filter((VV => "string" === typeof VV)).slice(0, fV) : [];
      return {
        benefit: XV,
        titleKey: PV,
        textKey: tV,
        params: TV,
        lapsed: gV,
        ..."string" === typeof jV ? {
          textKeyNoPurchase: jV
        } : {},
        ...wV.length > 0 ? {
          details: wV
        } : {},
        ..."string" === typeof cV ? {
          noteKey: cV
        } : {},
        ...!0 === bV ? {
          onlyWhereSold: bV
        } : {},
        ..."string" === typeof kV && "" !== kV ? {
          limitLine: kV.slice(0, SV)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);