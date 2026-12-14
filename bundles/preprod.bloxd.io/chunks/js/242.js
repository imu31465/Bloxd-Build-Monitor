export const id = 242;
export const ids = [242, 243];
export const modules = {
  12332: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      openRankBenefitPopup: () => Pp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(4157),
      Dp = gp(4596),
      ap = gp(738),
      Bp = gp(2082),
      Ip = gp(1981),
      lp = gp(2707),
      bp = gp(4755),
      jp = gp(1662),
      qp = gp(1521),
      Cp = gp(1840),
      ip = gp(4544),
      Up = gp(1844),
      rp = gp(4604),
      dp = gp(4208),
      Vp = gp(1954),
      vp = gp(1437),
      Sp = gp(5131),
      Rp = gp(5069),
      Fp = gp(2699),
      Ap = gp(2784),
      yp = gp(3978),
      sp = gp(4739),
      Jp = gp(4747),
      Lp = gp(12337),
      kp = gp(2637),
      Mp = gp(5451);
    let np = null;
    var Xp = gp(1620);
    let mp = null;
    const Wp = 4,
      cp = "rankBenefitBuy";
    let Gp = !1;

    function wp(pp) {
      var op, gp;
      let {
        popup: Zp,
        placement: Lp,
        closePopup: kp
      } = pp;
      const {
        t: Mp
      } = (0, qp.D)(), {
        userContext: np
      } = (0, vp.d)(), mp = (0, Fp.f)(), wp = np.getPlayerRanks().includes(ap.g.rank), Pp = (0, zp.useRef)(wp), [Hp, Yp] = (0, zp.useState)(lp.subscriptionsSold), xp = mp && (0, lp.subscriptionsSold)() && Hp, Qp = null !== (op = Zp.noteKey) && void 0 !== op ? op : mp ? function(pp) {
        return "homes" !== pp.benefit ? null : "rankBenefit:homeLockedTitle" === pp.titleKey ? "rankBenefit:homeLockedHint" : pp.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Zp) : null, Ep = mp && (0, Bp.f)(ap.g.id, Date.now()), hp = (0, Rp.f)(Ep && xp), tp = function(pp, op) {
        return null === op ? `rankBenefitPopup:${pp}` : `rankBenefitPopup:${pp}:${op}`
      }(Zp.benefit, Lp), ep = mp ? xp || !Ep ? "cancel" : "content" : "confirm";

      function fp() {
        Gp ? kp() : ((0, jp.A)(cp), kp(), async function(pp, op) {
          Gp = !0;
          try {
            const gp = Op.n.id,
              Zp = await (0, rp.h)(gp, null, pp, op);
            if (!Zp) return;
            const Tp = await ip.premiumCurrencyWalletStore.purchase(gp, null, Zp, op);
            if (null !== Tp) return Tp === Dp.d.rankTierNotSold && (0, sp.c)(gp), void Cp.NotificationProvider.showAlertPopup({
              title: Tp,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, Ip.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, Jp.b)(gp)
          } finally {
            Gp = !1, (0, jp.x)(cp)
          }
        }(((pp, op) => {
          (0, yp.v)(Zp.benefit, tp), (0, bp.g)(pp, op)
        }), tp))
      }
      return (0, zp.useEffect)((() => {
        wp && !Pp.current && kp(), Pp.current = wp
      }), [wp, kp]), (0, Xp.jsxs)(Up.i, {
        className: "RankBenefitPopup",
        title: Zp.titleKey,
        subtitle: mp ? Zp.textKey : null !== (gp = Zp.textKeyNoPurchase) && void 0 !== gp ? gp : Zp.textKey,
        textOpts: {
          title: Zp.params,
          subtitle: Zp.params
        },
        confirm: mp ? void 0 : {
          text: "general:ok",
          onClick: kp
        },
        padStartsOn: ep,
        cancel: mp ? {
          text: "rankBenefit:notNow",
          onClick: kp
        } : void 0,
        footer: mp && (0, Xp.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            kp(), (0, yp.v)(Zp.benefit, tp)
          },
          children: Mp("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Xp.jsx)(Ap.b, {
          className: "RankBenefitPopupLogo"
        }), Zp.details && (0, Xp.jsx)("ul", {
          className: Tp()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Zp.details.length > Wp
          }),
          children: Zp.details.map((pp => (0, Xp.jsx)("li", {
            children: pp
          }, pp)))
        }), Qp && (0, Xp.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Mp(Qp, Zp.params)
        }), mp && (0, Xp.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Xp.jsx)(Sp.c, {
            onOfferedChange: Yp,
            gold: !0,
            source: tp,
            inPopup: !0
          }), hp && (0, Xp.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Xp.jsx)(Rp.d, {
              days: Op.n.product.days,
              price: Op.n.price,
              onClick: fp
            })
          }), Ep && !hp && (0, Xp.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Xp.jsxs)(Vp.f, {
              padDefaultFocus: "content" === ep,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: fp,
              children: [(0, Xp.jsx)("span", {
                className: "StoreCtaLabel",
                children: Mp("store:buyDays", {
                  days: Op.n.product.days
                })
              }), (0, Xp.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Xp.jsx)(dp.b, {
                  amount: Op.n.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Pp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const gp = function(pp, op, gp) {
        return null !== op || pp.onlyWhereSold && !gp() ? void 0 !== pp.limitLine && op !== pp.benefit ? {
          kind: "line",
          line: pp.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(pp, mp, Fp.d);
      if ("open" !== gp.kind) return void("line" === gp.kind && function(pp) {
        var op;
        Mp.c.addMessage({
          content: [pp]
        });
        const gp = null !== (op = kp.d.get("middleTextLower")) && void 0 !== op ? op : "";
        let Zp = gp;
        null !== np && (clearTimeout(np.timer), gp === np.line && (Zp = np.replaced)), kp.d.apply({
          middleTextLower: pp
        });
        const Tp = setTimeout((() => {
          np = null, kp.d.get("middleTextLower") === pp && kp.d.apply({
            middleTextLower: Zp
          })
        }), Lp.f);
        np = {
          line: pp,
          replaced: Zp,
          timer: Tp
        }
      }(gp.line));
      mp = pp.benefit, (0, Ip.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: pp.benefit
      });
      Cp.NotificationProvider.showCustomPopup({
        body: gp => (0, Xp.jsx)(wp, {
          popup: pp,
          placement: op,
          closePopup: gp
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        mp = null
      }))
    }
  },
  12337: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      f: () => Op,
      i: () => Zp
    });
    const Zp = "Plugin|RankBenefits|Popup",
      Tp = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      zp = 32,
      Op = 4e3,
      Dp = 200;

    function ap(pp) {
      if ("object" !== typeof pp || null === pp) return null;
      const {
        benefit: op,
        titleKey: gp,
        textKey: Zp,
        params: Op,
        lapsed: ap,
        textKeyNoPurchase: Bp,
        details: Ip,
        noteKey: lp,
        onlyWhereSold: bp,
        limitLine: jp
      } = pp;
      if (qp = op, !Tp.includes(qp) || "string" !== typeof gp || "string" !== typeof Zp || "boolean" !== typeof ap) return null;
      var qp;
      const Cp = {};
      if ("object" === typeof Op && null !== Op)
        for (const [Tp, zp] of Object.entries(Op)) "string" !== typeof zp && "number" !== typeof zp || (Cp[Tp] = zp);
      const ip = Array.isArray(Ip) ? Ip.filter((pp => "string" === typeof pp)).slice(0, zp) : [];
      return {
        benefit: op,
        titleKey: gp,
        textKey: Zp,
        params: Cp,
        lapsed: ap,
        ..."string" === typeof Bp ? {
          textKeyNoPurchase: Bp
        } : {},
        ...ip.length > 0 ? {
          details: ip
        } : {},
        ..."string" === typeof lp ? {
          noteKey: lp
        } : {},
        ...!0 === bp ? {
          onlyWhereSold: bp
        } : {},
        ..."string" === typeof jp && "" !== jp ? {
          limitLine: jp.slice(0, Dp)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);