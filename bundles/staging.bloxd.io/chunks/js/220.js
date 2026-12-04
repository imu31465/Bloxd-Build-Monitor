export const id = 220;
export const ids = [220, 221];
export const modules = {
  11245: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      openRankBenefitPopup: () => fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(3693),
      gs = qs(4781),
      vs = qs(740),
      Fs = qs(1909),
      zs = qs(1814),
      Xs = qs(2461),
      ds = qs(4853),
      os = qs(1567),
      Bs = qs(1467),
      Os = qs(1666),
      is = qs(4068),
      Ds = qs(1673),
      ts = qs(4724),
      Gs = qs(3769),
      Zs = qs(1785),
      Us = qs(1368),
      Qs = qs(11248),
      Ws = qs(2453),
      Es = qs(2522),
      cs = qs(3396),
      Ss = qs(4882),
      ps = qs(4891),
      Hs = qs(11268),
      Ks = qs(2402),
      ns = qs(4251);
    let Is = null;
    var ks = qs(1552);
    let xs = null;
    const Ls = 4,
      Ts = "rankBenefitBuy";
    let ls = !1;

    function As(ss) {
      var Ms, qs;
      let {
        popup: Ps,
        closePopup: Hs
      } = ss;
      const {
        t: Ks
      } = (0, Bs.H)(), {
        userContext: ns
      } = (0, Us.b)(), Is = (0, Ws.g)(), xs = ns.getPlayerRanks().includes(vs.e.rank), As = (0, Ys.useRef)(xs), [fs, Rs] = (0, Ys.useState)(Xs.subscriptionsSold), ys = Is && (0, Xs.subscriptionsSold)() && fs, Cs = null !== (Ms = Ps.noteKey) && void 0 !== Ms ? Ms : Is ? function(ss) {
        return "homes" !== ss.benefit ? null : "rankBenefit:homeLockedTitle" === ss.titleKey ? "rankBenefit:homeLockedHint" : ss.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Ps) : null, es = Is && (0, Fs.d)(vs.e.id, Date.now()), hs = `rankBenefitPopup:${Ps.benefit}`, Ns = Is ? ys || !es ? "cancel" : "content" : "confirm";
      return (0, Ys.useEffect)((() => {
        xs && !As.current && Hs(), As.current = xs
      }), [xs, Hs]), (0, ks.jsxs)(Ds.i, {
        className: "RankBenefitPopup",
        title: Ps.titleKey,
        subtitle: Is ? Ps.textKey : null !== (qs = Ps.textKeyNoPurchase) && void 0 !== qs ? qs : Ps.textKey,
        textOpts: {
          title: Ps.params,
          subtitle: Ps.params
        },
        confirm: Is ? void 0 : {
          text: "general:ok",
          onClick: Hs
        },
        padStartsOn: Ns,
        cancel: Is ? {
          text: "rankBenefit:notNow",
          onClick: Hs
        } : void 0,
        footer: Is && (0, ks.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Hs(), (0, cs.p)(Ps.benefit, "rankBenefitPopup")
          },
          children: Ks("rankBenefit:seeAllBenefits")
        }),
        children: [(0, ks.jsx)(Es.b, {
          className: "RankBenefitPopupLogo"
        }), Ps.details && (0, ks.jsx)("ul", {
          className: as()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Ps.details.length > Ls
          }),
          children: Ps.details.map((ss => (0, ks.jsx)("li", {
            children: ss
          }, ss)))
        }), Cs && (0, ks.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Ks(Cs, Ps.params)
        }), Is && (0, ks.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, ks.jsx)(Qs.d, {
            onOfferedChange: Rs,
            labelKey: Ps.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: hs
          }), es && (0, ks.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, ks.jsxs)(Zs.d, {
              padDefaultFocus: "content" === Ns,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                ls ? Hs() : ((0, os.x)(Ts), Hs(), async function(ss, Ms) {
                  ls = !0;
                  try {
                    const qs = bs.j.id,
                      Ps = await (0, ts.c)(qs, null, ss, Ms);
                    if (!Ps) return;
                    const as = await is.premiumCurrencyWalletStore.purchase(qs, null, Ps, Ms);
                    if (null !== as) return as === gs.c.rankTierNotSold && (0, Ss.e)(qs), void Os.NotificationProvider.showAlertPopup({
                      title: as,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, zs.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, ps.c)(qs)
                  } finally {
                    ls = !1, (0, os.u)(Ts)
                  }
                }(((ss, Ms) => {
                  (0, cs.p)(Ps.benefit, "rankBenefitPopup"), (0, ds.c)(ss, Ms)
                }), hs))
              },
              children: [(0, ks.jsx)("span", {
                className: "StoreCtaLabel",
                children: Ks("store:buyDays", {
                  days: bs.j.product.days
                })
              }), (0, ks.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, ks.jsx)(Gs.e, {
                  amount: bs.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function fs(ss) {
      const Ms = function(ss, Ms, qs) {
        return null !== Ms || ss.onlyWhereSold && !qs() ? void 0 !== ss.limitLine && Ms !== ss.benefit ? {
          kind: "line",
          line: ss.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ss, xs, Ws.d);
      if ("open" !== Ms.kind) return void("line" === Ms.kind && function(ss) {
        var Ms;
        ns.b.addMessage({
          content: [ss]
        });
        const qs = null !== (Ms = Ks.d.get("middleTextLower")) && void 0 !== Ms ? Ms : "";
        let Ps = qs;
        null !== Is && (clearTimeout(Is.timer), qs === Is.line && (Ps = Is.replaced)), Ks.d.apply({
          middleTextLower: ss
        });
        const as = setTimeout((() => {
          Is = null, Ks.d.get("middleTextLower") === ss && Ks.d.apply({
            middleTextLower: Ps
          })
        }), Hs.h);
        Is = {
          line: ss,
          replaced: Ps,
          timer: as
        }
      }(Ms.line));
      xs = ss.benefit, (0, zs.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ss.benefit
      });
      Os.NotificationProvider.showCustomPopup({
        body: Ms => (0, ks.jsx)(As, {
          popup: ss,
          closePopup: Ms
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        xs = null
      }))
    }
  },
  11268: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      h: () => bs,
      i: () => Ps
    });
    const Ps = "Plugin|RankBenefits|Popup",
      as = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Ys = 32,
      bs = 4e3,
      gs = 200;

    function vs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: Ms,
        titleKey: qs,
        textKey: Ps,
        params: bs,
        lapsed: vs,
        textKeyNoPurchase: Fs,
        details: zs,
        noteKey: Xs,
        onlyWhereSold: ds,
        limitLine: os
      } = ss;
      if (Bs = Ms, !as.includes(Bs) || "string" !== typeof qs || "string" !== typeof Ps || "boolean" !== typeof vs) return null;
      var Bs;
      const Os = {};
      if ("object" === typeof bs && null !== bs)
        for (const [as, Ys] of Object.entries(bs)) "string" !== typeof Ys && "number" !== typeof Ys || (Os[as] = Ys);
      const is = Array.isArray(zs) ? zs.filter((ss => "string" === typeof ss)).slice(0, Ys) : [];
      return {
        benefit: Ms,
        titleKey: qs,
        textKey: Ps,
        params: Os,
        lapsed: vs,
        ..."string" === typeof Fs ? {
          textKeyNoPurchase: Fs
        } : {},
        ...is.length > 0 ? {
          details: is
        } : {},
        ..."string" === typeof Xs ? {
          noteKey: Xs
        } : {},
        ...!0 === ds ? {
          onlyWhereSold: ds
        } : {},
        ..."string" === typeof os && "" !== os ? {
          limitLine: os.slice(0, gs)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);