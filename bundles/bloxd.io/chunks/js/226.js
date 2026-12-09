export const id = 226;
export const ids = [226, 227];
export const modules = {
  11914: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      openRankBenefitPopup: () => Zt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(3869),
      Ut = ht(4337),
      Gt = ht(696),
      et = ht(1906),
      kt = ht(1797),
      mt = ht(2477),
      Tt = ht(4441),
      Ot = ht(1516),
      rt = ht(1418),
      ft = ht(1631),
      Kt = ht(4269),
      it = ht(1640),
      qt = ht(4344),
      ot = ht(3907),
      It = ht(1762),
      Qt = ht(1345),
      Yt = ht(4771),
      Bt = ht(4705),
      Dt = ht(2468),
      Mt = ht(2521),
      Ct = ht(3694),
      jt = ht(4429),
      lt = ht(4432),
      Xt = ht(11920),
      st = ht(2419),
      dt = ht(5064);
    let Wt = null;
    var ut = ht(1504);
    let Pt = null;
    const gt = 4,
      Ft = "rankBenefitBuy";
    let nt = !1;

    function vt(tt) {
      var pt, ht;
      let {
        popup: Lt,
        closePopup: Xt
      } = tt;
      const {
        t: st
      } = (0, rt.A)(), {
        userContext: dt
      } = (0, Qt.d)(), Wt = (0, Dt.g)(), Pt = dt.getPlayerRanks().includes(Gt.d.rank), vt = (0, At.useRef)(Pt), [Zt, yt] = (0, At.useState)(mt.subscriptionsSold), Nt = Wt && (0, mt.subscriptionsSold)() && Zt, wt = null !== (pt = Lt.noteKey) && void 0 !== pt ? pt : Wt ? function(tt) {
        return "homes" !== tt.benefit ? null : "rankBenefit:homeLockedTitle" === tt.titleKey ? "rankBenefit:homeLockedHint" : tt.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Lt) : null, xt = Wt && (0, et.c)(Gt.d.id, Date.now()), Ht = `rankBenefitPopup:${Lt.benefit}`, Vt = Wt ? Nt || !xt ? "cancel" : "content" : "confirm";

      function ct() {
        nt ? Xt() : ((0, Ot.x)(Ft), Xt(), async function(tt, pt) {
          nt = !0;
          try {
            const ht = bt.g.id,
              Lt = await (0, qt.f)(ht, null, tt, pt);
            if (!Lt) return;
            const Rt = await Kt.premiumCurrencyWalletStore.purchase(ht, null, Lt, pt);
            if (null !== Rt) return Rt === Ut.e.rankTierNotSold && (0, jt.c)(ht), void ft.NotificationProvider.showAlertPopup({
              title: Rt,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, kt.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, lt.d)(ht)
          } finally {
            nt = !1, (0, Ot.u)(Ft)
          }
        }(((tt, pt) => {
          (0, Ct.o)(Lt.benefit, "rankBenefitPopup"), (0, Tt.d)(tt, pt)
        }), Ht))
      }
      return (0, At.useEffect)((() => {
        Pt && !vt.current && Xt(), vt.current = Pt
      }), [Pt, Xt]), (0, ut.jsxs)(it.k, {
        className: "RankBenefitPopup",
        title: Lt.titleKey,
        subtitle: Wt ? Lt.textKey : null !== (ht = Lt.textKeyNoPurchase) && void 0 !== ht ? ht : Lt.textKey,
        textOpts: {
          title: Lt.params,
          subtitle: Lt.params
        },
        confirm: Wt ? void 0 : {
          text: "general:ok",
          onClick: Xt
        },
        padStartsOn: Vt,
        cancel: Wt ? {
          text: "rankBenefit:notNow",
          onClick: Xt
        } : void 0,
        footer: Wt && (0, ut.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Xt(), (0, Ct.o)(Lt.benefit, "rankBenefitPopup")
          },
          children: st("rankBenefit:seeAllBenefits")
        }),
        children: [(0, ut.jsx)(Mt.d, {
          className: "RankBenefitPopupLogo"
        }), Lt.details && (0, ut.jsx)("ul", {
          className: Rt()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Lt.details.length > gt
          }),
          children: Lt.details.map((tt => (0, ut.jsx)("li", {
            children: tt
          }, tt)))
        }), wt && (0, ut.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: st(wt, Lt.params)
        }), Wt && (0, ut.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, ut.jsx)(Yt.c, {
            onOfferedChange: yt,
            gold: !0,
            source: Ht
          }), xt && Nt && (0, ut.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, ut.jsx)(Bt.c, {
              days: bt.g.product.days,
              price: bt.g.price,
              onClick: ct
            })
          }), xt && !Nt && (0, ut.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, ut.jsxs)(It.h, {
              padDefaultFocus: "content" === Vt,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: ct,
              children: [(0, ut.jsx)("span", {
                className: "StoreCtaLabel",
                children: st("store:buyDays", {
                  days: bt.g.product.days
                })
              }), (0, ut.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, ut.jsx)(ot.b, {
                  amount: bt.g.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Zt(tt) {
      const pt = function(tt, pt, ht) {
        return null !== pt || tt.onlyWhereSold && !ht() ? void 0 !== tt.limitLine && pt !== tt.benefit ? {
          kind: "line",
          line: tt.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(tt, Pt, Dt.d);
      if ("open" !== pt.kind) return void("line" === pt.kind && function(tt) {
        var pt;
        dt.b.addMessage({
          content: [tt]
        });
        const ht = null !== (pt = st.d.get("middleTextLower")) && void 0 !== pt ? pt : "";
        let Lt = ht;
        null !== Wt && (clearTimeout(Wt.timer), ht === Wt.line && (Lt = Wt.replaced)), st.d.apply({
          middleTextLower: tt
        });
        const Rt = setTimeout((() => {
          Wt = null, st.d.get("middleTextLower") === tt && st.d.apply({
            middleTextLower: Lt
          })
        }), Xt.h);
        Wt = {
          line: tt,
          replaced: Lt,
          timer: Rt
        }
      }(pt.line));
      Pt = tt.benefit, (0, kt.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: tt.benefit
      });
      ft.NotificationProvider.showCustomPopup({
        body: pt => (0, ut.jsx)(vt, {
          popup: tt,
          closePopup: pt
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Pt = null
      }))
    }
  },
  11920: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      h: () => bt,
      l: () => Lt
    });
    const Lt = "Plugin|RankBenefits|Popup",
      Rt = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      At = 32,
      bt = 4e3,
      Ut = 200;

    function Gt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const {
        benefit: pt,
        titleKey: ht,
        textKey: Lt,
        params: bt,
        lapsed: Gt,
        textKeyNoPurchase: et,
        details: kt,
        noteKey: mt,
        onlyWhereSold: Tt,
        limitLine: Ot
      } = tt;
      if (rt = pt, !Rt.includes(rt) || "string" !== typeof ht || "string" !== typeof Lt || "boolean" !== typeof Gt) return null;
      var rt;
      const ft = {};
      if ("object" === typeof bt && null !== bt)
        for (const [Rt, At] of Object.entries(bt)) "string" !== typeof At && "number" !== typeof At || (ft[Rt] = At);
      const Kt = Array.isArray(kt) ? kt.filter((tt => "string" === typeof tt)).slice(0, At) : [];
      return {
        benefit: pt,
        titleKey: ht,
        textKey: Lt,
        params: ft,
        lapsed: Gt,
        ..."string" === typeof et ? {
          textKeyNoPurchase: et
        } : {},
        ...Kt.length > 0 ? {
          details: Kt
        } : {},
        ..."string" === typeof mt ? {
          noteKey: mt
        } : {},
        ...!0 === Tt ? {
          onlyWhereSold: Tt
        } : {},
        ..."string" === typeof Ot && "" !== Ot ? {
          limitLine: Ot.slice(0, Ut)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);