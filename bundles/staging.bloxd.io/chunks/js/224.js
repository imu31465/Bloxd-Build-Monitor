export const id = 224;
export const ids = [224, 225];
export const modules = {
  11496: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      openRankBenefitPopup: () => Cb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(3745),
      rb = Qb(4216),
      fb = Qb(705),
      mb = Qb(1942),
      Ab = Qb(1852),
      Fb = Qb(2508),
      wb = Qb(4316),
      Xb = Qb(1577),
      Gb = Qb(1477),
      Tb = Qb(1694),
      kb = Qb(4155),
      ib = Qb(1702),
      ab = Qb(4221),
      lb = Qb(3785),
      Nb = Qb(1811),
      sb = Qb(1400),
      xb = Qb(4606),
      zb = Qb(4571),
      Pb = Qb(2506),
      gb = Qb(2572),
      Jb = Qb(3558),
      eb = Qb(4306),
      Kb = Qb(4310),
      pb = Qb(11500),
      Mb = Qb(2454),
      ob = Qb(4749);
    let jb = null;
    var Ib = Qb(1569);
    let Eb = null;
    const Ob = 4,
      Bb = "rankBenefitBuy";
    let hb = !1;

    function tb(bb) {
      var Lb, Qb;
      let {
        popup: Yb,
        closePopup: pb
      } = bb;
      const {
        t: Mb
      } = (0, Gb.F)(), {
        userContext: ob
      } = (0, sb.e)(), jb = (0, Pb.i)(), Eb = ob.getPlayerRanks().includes(fb.e.rank), tb = (0, Hb.useRef)(Eb), [Cb, qb] = (0, Hb.useState)(Fb.subscriptionsSold), ub = jb && (0, Fb.subscriptionsSold)() && Cb, cb = null !== (Lb = Yb.noteKey) && void 0 !== Lb ? Lb : jb ? function(bb) {
        return "homes" !== bb.benefit ? null : "rankBenefit:homeLockedTitle" === bb.titleKey ? "rankBenefit:homeLockedHint" : bb.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Yb) : null, yb = jb && (0, mb.f)(fb.e.id, Date.now()), Wb = `rankBenefitPopup:${Yb.benefit}`, Db = jb ? ub || !yb ? "cancel" : "content" : "confirm";

      function Ub() {
        hb ? pb() : ((0, Xb.A)(Bb), pb(), async function(bb, Lb) {
          hb = !0;
          try {
            const Qb = Sb.l.id,
              Yb = await (0, ab.h)(Qb, null, bb, Lb);
            if (!Yb) return;
            const Vb = await kb.premiumCurrencyWalletStore.purchase(Qb, null, Yb, Lb);
            if (null !== Vb) return Vb === rb.e.rankTierNotSold && (0, eb.d)(Qb), void Tb.NotificationProvider.showAlertPopup({
              title: Vb,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, Ab.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, Kb.d)(Qb)
          } finally {
            hb = !1, (0, Xb.y)(Bb)
          }
        }(((bb, Lb) => {
          (0, Jb.t)(Yb.benefit, "rankBenefitPopup"), (0, wb.f)(bb, Lb)
        }), Wb))
      }
      return (0, Hb.useEffect)((() => {
        Eb && !tb.current && pb(), tb.current = Eb
      }), [Eb, pb]), (0, Ib.jsxs)(ib.g, {
        className: "RankBenefitPopup",
        title: Yb.titleKey,
        subtitle: jb ? Yb.textKey : null !== (Qb = Yb.textKeyNoPurchase) && void 0 !== Qb ? Qb : Yb.textKey,
        textOpts: {
          title: Yb.params,
          subtitle: Yb.params
        },
        confirm: jb ? void 0 : {
          text: "general:ok",
          onClick: pb
        },
        padStartsOn: Db,
        cancel: jb ? {
          text: "rankBenefit:notNow",
          onClick: pb
        } : void 0,
        footer: jb && (0, Ib.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            pb(), (0, Jb.t)(Yb.benefit, "rankBenefitPopup")
          },
          children: Mb("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Ib.jsx)(gb.c, {
          className: "RankBenefitPopupLogo"
        }), Yb.details && (0, Ib.jsx)("ul", {
          className: Vb()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Yb.details.length > Ob
          }),
          children: Yb.details.map((bb => (0, Ib.jsx)("li", {
            children: bb
          }, bb)))
        }), cb && (0, Ib.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Mb(cb, Yb.params)
        }), jb && (0, Ib.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Ib.jsx)(xb.b, {
            onOfferedChange: qb,
            gold: !0,
            source: Wb
          }), yb && ub && (0, Ib.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Ib.jsx)(zb.b, {
              days: Sb.l.product.days,
              price: Sb.l.price,
              onClick: Ub
            })
          }), yb && !ub && (0, Ib.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Ib.jsxs)(Nb.f, {
              padDefaultFocus: "content" === Db,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Ub,
              children: [(0, Ib.jsx)("span", {
                className: "StoreCtaLabel",
                children: Mb("store:buyDays", {
                  days: Sb.l.product.days
                })
              }), (0, Ib.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Ib.jsx)(lb.d, {
                  amount: Sb.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Cb(bb) {
      const Lb = function(bb, Lb, Qb) {
        return null !== Lb || bb.onlyWhereSold && !Qb() ? void 0 !== bb.limitLine && Lb !== bb.benefit ? {
          kind: "line",
          line: bb.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(bb, Eb, Pb.e);
      if ("open" !== Lb.kind) return void("line" === Lb.kind && function(bb) {
        var Lb;
        ob.d.addMessage({
          content: [bb]
        });
        const Qb = null !== (Lb = Mb.b.get("middleTextLower")) && void 0 !== Lb ? Lb : "";
        let Yb = Qb;
        null !== jb && (clearTimeout(jb.timer), Qb === jb.line && (Yb = jb.replaced)), Mb.b.apply({
          middleTextLower: bb
        });
        const Vb = setTimeout((() => {
          jb = null, Mb.b.get("middleTextLower") === bb && Mb.b.apply({
            middleTextLower: Yb
          })
        }), pb.e);
        jb = {
          line: bb,
          replaced: Yb,
          timer: Vb
        }
      }(Lb.line));
      Eb = bb.benefit, (0, Ab.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: bb.benefit
      });
      Tb.NotificationProvider.showCustomPopup({
        body: Lb => (0, Ib.jsx)(tb, {
          popup: bb,
          closePopup: Lb
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Eb = null
      }))
    }
  },
  11500: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      e: () => Sb,
      g: () => Yb
    });
    const Yb = "Plugin|RankBenefits|Popup",
      Vb = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Hb = 32,
      Sb = 4e3,
      rb = 200;

    function fb(bb) {
      if ("object" !== typeof bb || null === bb) return null;
      const {
        benefit: Lb,
        titleKey: Qb,
        textKey: Yb,
        params: Sb,
        lapsed: fb,
        textKeyNoPurchase: mb,
        details: Ab,
        noteKey: Fb,
        onlyWhereSold: wb,
        limitLine: Xb
      } = bb;
      if (Gb = Lb, !Vb.includes(Gb) || "string" !== typeof Qb || "string" !== typeof Yb || "boolean" !== typeof fb) return null;
      var Gb;
      const Tb = {};
      if ("object" === typeof Sb && null !== Sb)
        for (const [Vb, Hb] of Object.entries(Sb)) "string" !== typeof Hb && "number" !== typeof Hb || (Tb[Vb] = Hb);
      const kb = Array.isArray(Ab) ? Ab.filter((bb => "string" === typeof bb)).slice(0, Hb) : [];
      return {
        benefit: Lb,
        titleKey: Qb,
        textKey: Yb,
        params: Tb,
        lapsed: fb,
        ..."string" === typeof mb ? {
          textKeyNoPurchase: mb
        } : {},
        ...kb.length > 0 ? {
          details: kb
        } : {},
        ..."string" === typeof Fb ? {
          noteKey: Fb
        } : {},
        ...!0 === wb ? {
          onlyWhereSold: wb
        } : {},
        ..."string" === typeof Xb && "" !== Xb ? {
          limitLine: Xb.slice(0, rb)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);