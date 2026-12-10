export const id = 231;
export const ids = [231, 232];
export const modules = {
  11827: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      openRankBenefitPopup: () => vr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(3863),
      dr = or(4355),
      Rr = or(675),
      gr = or(1862),
      Xr = or(1776),
      nr = or(2406),
      Sr = or(4471),
      Er = or(1432),
      Br = or(1329),
      Nr = or(1604),
      Ur = or(4276),
      zr = or(1613),
      Dr = or(4358),
      pr = or(3894),
      Kr = or(1733),
      Lr = or(1267),
      lr = or(4796),
      Qr = or(4741),
      Fr = or(2402),
      ar = or(2463),
      Cr = or(3702),
      Ar = or(4458),
      fr = or(4465),
      wr = or(11835),
      Or = or(2347),
      kr = or(5086);
    let hr = null;
    var cr = or(1425);
    let br = null;
    const Gr = 4,
      tr = "rankBenefitBuy";
    let er = !1;

    function Ir(rr) {
      var Wr, or;
      let {
        popup: mr,
        closePopup: wr
      } = rr;
      const {
        t: Or
      } = (0, Br.v)(), {
        userContext: kr
      } = (0, Lr.d)(), hr = (0, Fr.d)(), br = kr.getPlayerRanks().includes(Rr.f.rank), Ir = (0, Vr.useRef)(br), [vr, Mr] = (0, Vr.useState)(nr.subscriptionsSold), Jr = hr && (0, nr.subscriptionsSold)() && vr, qr = null !== (Wr = mr.noteKey) && void 0 !== Wr ? Wr : hr ? function(rr) {
        return "homes" !== rr.benefit ? null : "rankBenefit:homeLockedTitle" === rr.titleKey ? "rankBenefit:homeLockedHint" : rr.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(mr) : null, Hr = hr && (0, gr.h)(Rr.f.id, Date.now()), ur = `rankBenefitPopup:${mr.benefit}`, Tr = hr ? Jr || !Hr ? "cancel" : "content" : "confirm";

      function Yr() {
        er ? wr() : ((0, Er.u)(tr), wr(), async function(rr, Wr) {
          er = !0;
          try {
            const or = Zr.k.id,
              mr = await (0, Dr.f)(or, null, rr, Wr);
            if (!mr) return;
            const xr = await Ur.premiumCurrencyWalletStore.purchase(or, null, mr, Wr);
            if (null !== xr) return xr === dr.c.rankTierNotSold && (0, Ar.d)(or), void Nr.NotificationProvider.showAlertPopup({
              title: xr,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, Xr.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, fr.e)(or)
          } finally {
            er = !1, (0, Er.t)(tr)
          }
        }(((rr, Wr) => {
          (0, Cr.s)(mr.benefit, "rankBenefitPopup"), (0, Sr.f)(rr, Wr)
        }), ur))
      }
      return (0, Vr.useEffect)((() => {
        br && !Ir.current && wr(), Ir.current = br
      }), [br, wr]), (0, cr.jsxs)(zr.j, {
        className: "RankBenefitPopup",
        title: mr.titleKey,
        subtitle: hr ? mr.textKey : null !== (or = mr.textKeyNoPurchase) && void 0 !== or ? or : mr.textKey,
        textOpts: {
          title: mr.params,
          subtitle: mr.params
        },
        confirm: hr ? void 0 : {
          text: "general:ok",
          onClick: wr
        },
        padStartsOn: Tr,
        cancel: hr ? {
          text: "rankBenefit:notNow",
          onClick: wr
        } : void 0,
        footer: hr && (0, cr.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            wr(), (0, Cr.s)(mr.benefit, "rankBenefitPopup")
          },
          children: Or("rankBenefit:seeAllBenefits")
        }),
        children: [(0, cr.jsx)(ar.b, {
          className: "RankBenefitPopupLogo"
        }), mr.details && (0, cr.jsx)("ul", {
          className: xr()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: mr.details.length > Gr
          }),
          children: mr.details.map((rr => (0, cr.jsx)("li", {
            children: rr
          }, rr)))
        }), qr && (0, cr.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Or(qr, mr.params)
        }), hr && (0, cr.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, cr.jsx)(lr.b, {
            onOfferedChange: Mr,
            gold: !0,
            source: ur
          }), Hr && Jr && (0, cr.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, cr.jsx)(Qr.d, {
              days: Zr.k.product.days,
              price: Zr.k.price,
              onClick: Yr
            })
          }), Hr && !Jr && (0, cr.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, cr.jsxs)(Kr.g, {
              padDefaultFocus: "content" === Tr,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Yr,
              children: [(0, cr.jsx)("span", {
                className: "StoreCtaLabel",
                children: Or("store:buyDays", {
                  days: Zr.k.product.days
                })
              }), (0, cr.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, cr.jsx)(pr.e, {
                  amount: Zr.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function vr(rr) {
      const Wr = function(rr, Wr, or) {
        return null !== Wr || rr.onlyWhereSold && !or() ? void 0 !== rr.limitLine && Wr !== rr.benefit ? {
          kind: "line",
          line: rr.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(rr, br, Fr.b);
      if ("open" !== Wr.kind) return void("line" === Wr.kind && function(rr) {
        var Wr;
        kr.b.addMessage({
          content: [rr]
        });
        const or = null !== (Wr = Or.c.get("middleTextLower")) && void 0 !== Wr ? Wr : "";
        let mr = or;
        null !== hr && (clearTimeout(hr.timer), or === hr.line && (mr = hr.replaced)), Or.c.apply({
          middleTextLower: rr
        });
        const xr = setTimeout((() => {
          hr = null, Or.c.get("middleTextLower") === rr && Or.c.apply({
            middleTextLower: mr
          })
        }), wr.d);
        hr = {
          line: rr,
          replaced: mr,
          timer: xr
        }
      }(Wr.line));
      br = rr.benefit, (0, Xr.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: rr.benefit
      });
      Nr.NotificationProvider.showCustomPopup({
        body: Wr => (0, cr.jsx)(Ir, {
          popup: rr,
          closePopup: Wr
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        br = null
      }))
    }
  },
  11835: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      d: () => Zr,
      f: () => mr
    });
    const mr = "Plugin|RankBenefits|Popup",
      xr = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Vr = 32,
      Zr = 4e3,
      dr = 200;

    function Rr(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const {
        benefit: Wr,
        titleKey: or,
        textKey: mr,
        params: Zr,
        lapsed: Rr,
        textKeyNoPurchase: gr,
        details: Xr,
        noteKey: nr,
        onlyWhereSold: Sr,
        limitLine: Er
      } = rr;
      if (Br = Wr, !xr.includes(Br) || "string" !== typeof or || "string" !== typeof mr || "boolean" !== typeof Rr) return null;
      var Br;
      const Nr = {};
      if ("object" === typeof Zr && null !== Zr)
        for (const [xr, Vr] of Object.entries(Zr)) "string" !== typeof Vr && "number" !== typeof Vr || (Nr[xr] = Vr);
      const Ur = Array.isArray(Xr) ? Xr.filter((rr => "string" === typeof rr)).slice(0, Vr) : [];
      return {
        benefit: Wr,
        titleKey: or,
        textKey: mr,
        params: Nr,
        lapsed: Rr,
        ..."string" === typeof gr ? {
          textKeyNoPurchase: gr
        } : {},
        ...Ur.length > 0 ? {
          details: Ur
        } : {},
        ..."string" === typeof nr ? {
          noteKey: nr
        } : {},
        ...!0 === Sr ? {
          onlyWhereSold: Sr
        } : {},
        ..."string" === typeof Er && "" !== Er ? {
          limitLine: Er.slice(0, dr)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);