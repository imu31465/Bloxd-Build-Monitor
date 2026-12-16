export const id = 254;
export const ids = [254, 255];
export const modules = {
  12789: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      openRankBenefitPopup: () => Cw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(4236),
      pw = Uw(4733),
      ow = Uw(756),
      Lw = Uw(2078),
      Kw = Uw(1972),
      tw = Uw(2725),
      ew = Uw(4887),
      Qw = Uw(1632),
      hw = Uw(1527),
      Ew = Uw(1813),
      Zw = Uw(4670),
      gw = Uw(1817),
      Ww = Uw(4742),
      nw = Uw(4297),
      sw = Uw(1943),
      aw = Uw(1455),
      Aw = Uw(5263),
      lw = Uw(5203),
      dw = Uw(2718),
      Hw = Uw(2808),
      qw = Uw(4047),
      Mw = Uw(4881),
      mw = Uw(4883),
      fw = Uw(12797),
      Bw = Uw(2654),
      zw = Uw(5552);
    let Yw = null;
    var Sw = Uw(1428);
    let iw = null;
    const kw = 4,
      xw = "rankBenefitBuy";
    let Gw = !1;

    function vw(ww) {
      var Pw, Uw;
      let {
        popup: Fw,
        placement: fw,
        closePopup: Bw
      } = ww;
      const {
        t: zw
      } = (0, hw.F)(), {
        userContext: Yw
      } = (0, aw.b)(), iw = (0, dw.e)(), vw = Yw.getPlayerRanks().includes(ow.e.rank), Cw = (0, uw.useRef)(vw), [yw, Rw] = (0, uw.useState)(tw.subscriptionsSold), Ow = iw && (0, tw.subscriptionsSold)() && yw, Tw = null !== (Pw = Fw.noteKey) && void 0 !== Pw ? Pw : iw ? function(ww) {
        return "homes" !== ww.benefit ? null : "rankBenefit:homeLockedTitle" === ww.titleKey ? "rankBenefit:homeLockedHint" : ww.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Fw) : null, Jw = iw && (0, Lw.f)(ow.e.id, Date.now()), Vw = (0, lw.h)(Jw && Ow), rw = (0, lw.g)(iw), Iw = function(ww, Pw) {
        return null === Pw ? `rankBenefitPopup:${ww}` : `rankBenefitPopup:${ww}:${Pw}`
      }(Fw.benefit, fw), Xw = iw ? Ow || !Jw ? "cancel" : "content" : "confirm";

      function Nw() {
        Gw ? Bw() : ((0, Qw.y)(xw), Bw(), async function(ww, Pw) {
          Gw = !0;
          try {
            const Uw = jw.o.id,
              Fw = await (0, Ww.f)(Uw, null, ww, Pw);
            if (!Fw) return;
            const Dw = await Zw.premiumCurrencyWalletStore.purchase(Uw, null, Fw, Pw);
            if (null !== Dw) return Dw === pw.f.rankTierNotSold && (0, Mw.d)(Uw), void Ew.NotificationProvider.showAlertPopup({
              title: Dw,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, Kw.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, mw.b)(Uw)
          } finally {
            Gw = !1, (0, Qw.w)(xw)
          }
        }(((ww, Pw) => {
          (0, qw.s)(Fw.benefit, Iw), (0, ew.e)(ww, Pw)
        }), Iw))
      }
      return (0, uw.useEffect)((() => {
        vw && !Cw.current && Bw(), Cw.current = vw
      }), [vw, Bw]), (0, Sw.jsxs)(gw.g, {
        className: "RankBenefitPopup",
        title: Fw.titleKey,
        subtitle: iw ? Fw.textKey : null !== (Uw = Fw.textKeyNoPurchase) && void 0 !== Uw ? Uw : Fw.textKey,
        textOpts: {
          title: Fw.params,
          subtitle: Fw.params
        },
        confirm: iw ? void 0 : {
          text: "general:ok",
          onClick: Bw
        },
        padStartsOn: Xw,
        cancel: iw ? {
          text: "rankBenefit:notNow",
          onClick: Bw
        } : void 0,
        footer: iw && (0, Sw.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Bw(), (0, qw.s)(Fw.benefit, Iw)
          },
          children: zw("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Sw.jsx)(Hw.e, {
          className: "RankBenefitPopupLogo"
        }), Fw.details && (0, Sw.jsx)("ul", {
          className: Dw()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Fw.details.length > kw
          }),
          children: Fw.details.map((ww => (0, Sw.jsx)("li", {
            children: ww
          }, ww)))
        }), Tw && (0, Sw.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: zw(Tw, Fw.params)
        }), iw && (0, Sw.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Sw.jsx)(Aw.d, {
            onOfferedChange: Rw,
            gold: !0,
            source: Iw,
            inPopup: !0,
            lapsed: Fw.lapsed
          }), Vw && (0, Sw.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Sw.jsx)(lw.c, {
              days: jw.o.product.days,
              price: jw.o.price,
              onClick: Nw
            })
          }), Jw && !Vw && (0, Sw.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Sw.jsxs)(sw.k, {
              className: Dw()({
                GemSalientB: rw
              }),
              padDefaultFocus: "content" === Xw,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Nw,
              children: [(0, Sw.jsx)("span", {
                className: "StoreCtaLabel",
                children: zw("store:buyDays", {
                  days: jw.o.product.days
                })
              }), (0, Sw.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Sw.jsx)(nw.e, {
                  amount: jw.o.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Cw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Uw = function(ww, Pw, Uw) {
        return null !== Pw || ww.onlyWhereSold && !Uw() ? void 0 !== ww.limitLine && Pw !== ww.benefit ? {
          kind: "line",
          line: ww.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ww, iw, dw.b);
      if ("open" !== Uw.kind) return void("line" === Uw.kind && function(ww) {
        var Pw;
        zw.d.addMessage({
          content: [ww]
        });
        const Uw = null !== (Pw = Bw.b.get("middleTextLower")) && void 0 !== Pw ? Pw : "";
        let Fw = Uw;
        null !== Yw && (clearTimeout(Yw.timer), Uw === Yw.line && (Fw = Yw.replaced)), Bw.b.apply({
          middleTextLower: ww
        });
        const Dw = setTimeout((() => {
          Yw = null, Bw.b.get("middleTextLower") === ww && Bw.b.apply({
            middleTextLower: Fw
          })
        }), fw.f);
        Yw = {
          line: ww,
          replaced: Fw,
          timer: Dw
        }
      }(Uw.line));
      iw = ww.benefit, (0, Kw.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ww.benefit
      });
      Ew.NotificationProvider.showCustomPopup({
        body: Uw => (0, Sw.jsx)(vw, {
          popup: ww,
          placement: Pw,
          closePopup: Uw
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        iw = null
      }))
    }
  },
  12797: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      f: () => jw,
      h: () => Fw
    });
    const Fw = "Plugin|RankBenefits|Popup",
      Dw = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      uw = 32,
      jw = 4e3,
      pw = 200;

    function ow(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const {
        benefit: Pw,
        titleKey: Uw,
        textKey: Fw,
        params: jw,
        lapsed: ow,
        textKeyNoPurchase: Lw,
        details: Kw,
        noteKey: tw,
        onlyWhereSold: ew,
        limitLine: Qw
      } = ww;
      if (hw = Pw, !Dw.includes(hw) || "string" !== typeof Uw || "string" !== typeof Fw || "boolean" !== typeof ow) return null;
      var hw;
      const Ew = {};
      if ("object" === typeof jw && null !== jw)
        for (const [Dw, uw] of Object.entries(jw)) "string" !== typeof uw && "number" !== typeof uw || (Ew[Dw] = uw);
      const Zw = Array.isArray(Kw) ? Kw.filter((ww => "string" === typeof ww)).slice(0, uw) : [];
      return {
        benefit: Pw,
        titleKey: Uw,
        textKey: Fw,
        params: Ew,
        lapsed: ow,
        ..."string" === typeof Lw ? {
          textKeyNoPurchase: Lw
        } : {},
        ...Zw.length > 0 ? {
          details: Zw
        } : {},
        ..."string" === typeof tw ? {
          noteKey: tw
        } : {},
        ...!0 === ew ? {
          onlyWhereSold: ew
        } : {},
        ..."string" === typeof Qw && "" !== Qw ? {
          limitLine: Qw.slice(0, pw)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);