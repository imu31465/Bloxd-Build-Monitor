export const id = 220;
export const ids = [220, 221];
export const modules = {
  11311: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      openRankBenefitPopup: () => ls
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(3702),
      Xs = xs(4813),
      rs = xs(705),
      Es = xs(1892),
      qs = xs(1807),
      Ns = xs(2452),
      Ks = xs(4907),
      ws = xs(1530),
      Ls = xs(1418),
      Vs = xs(1636),
      Fs = xs(4095),
      is = xs(1644),
      Os = xs(4761),
      ps = xs(3808),
      us = xs(1774),
      gs = xs(1331),
      es = xs(11318),
      Rs = xs(2450),
      Ss = xs(2515),
      bs = xs(3433),
      Ws = xs(4943),
      cs = xs(4949),
      Hs = xs(11340),
      vs = xs(2396),
      Us = xs(4280);
    let Ts = null;
    var ys = xs(1518);
    let Zs = null;
    const Cs = 4,
      As = "rankBenefitBuy";
    let zs = !1;

    function as(ss) {
      var ds, xs;
      let {
        popup: fs,
        closePopup: Hs
      } = ss;
      const {
        t: vs
      } = (0, Ls.I)(), {
        userContext: Us
      } = (0, gs.d)(), Ts = (0, Rs.f)(), Zs = Us.getPlayerRanks().includes(rs.c.rank), as = (0, Gs.useRef)(Zs), [ls, os] = (0, Gs.useState)(Ns.subscriptionsSold), ms = Ts && (0, Ns.subscriptionsSold)() && ls, Is = null !== (ds = fs.noteKey) && void 0 !== ds ? ds : Ts ? function(ss) {
        return "homes" !== ss.benefit ? null : "rankBenefit:homeLockedTitle" === ss.titleKey ? "rankBenefit:homeLockedHint" : ss.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(fs) : null, Qs = Ts && (0, Es.c)(rs.c.id, Date.now()), ks = `rankBenefitPopup:${fs.benefit}`, Ps = Ts ? ms || !Qs ? "cancel" : "content" : "confirm";
      return (0, Gs.useEffect)((() => {
        Zs && !as.current && Hs(), as.current = Zs
      }), [Zs, Hs]), (0, ys.jsxs)(is.h, {
        className: "RankBenefitPopup",
        title: fs.titleKey,
        subtitle: Ts ? fs.textKey : null !== (xs = fs.textKeyNoPurchase) && void 0 !== xs ? xs : fs.textKey,
        textOpts: {
          title: fs.params,
          subtitle: fs.params
        },
        confirm: Ts ? void 0 : {
          text: "general:ok",
          onClick: Hs
        },
        padStartsOn: Ps,
        cancel: Ts ? {
          text: "rankBenefit:notNow",
          onClick: Hs
        } : void 0,
        footer: Ts && (0, ys.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Hs(), (0, bs.s)(fs.benefit, "rankBenefitPopup")
          },
          children: vs("rankBenefit:seeAllBenefits")
        }),
        children: [(0, ys.jsx)(Ss.e, {
          className: "RankBenefitPopupLogo"
        }), fs.details && (0, ys.jsx)("ul", {
          className: Bs()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: fs.details.length > Cs
          }),
          children: fs.details.map((ss => (0, ys.jsx)("li", {
            children: ss
          }, ss)))
        }), Is && (0, ys.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: vs(Is, fs.params)
        }), Ts && (0, ys.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, ys.jsx)(es.e, {
            onOfferedChange: os,
            labelKey: fs.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: ks
          }), Qs && (0, ys.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, ys.jsxs)(us.g, {
              padDefaultFocus: "content" === Ps,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                zs ? Hs() : ((0, ws.r)(As), Hs(), async function(ss, ds) {
                  zs = !0;
                  try {
                    const xs = Ys.j.id,
                      fs = await (0, Os.d)(xs, null, ss, ds);
                    if (!fs) return;
                    const Bs = await Fs.premiumCurrencyWalletStore.purchase(xs, null, fs, ds);
                    if (null !== Bs) return Bs === Xs.d.rankTierNotSold && (0, Ws.e)(xs), void Vs.NotificationProvider.showAlertPopup({
                      title: Bs,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, qs.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, cs.e)(xs)
                  } finally {
                    zs = !1, (0, ws.q)(As)
                  }
                }(((ss, ds) => {
                  (0, bs.s)(fs.benefit, "rankBenefitPopup"), (0, Ks.e)(ss, ds)
                }), ks))
              },
              children: [(0, ys.jsx)("span", {
                className: "StoreCtaLabel",
                children: vs("store:buyDays", {
                  days: Ys.j.product.days
                })
              }), (0, ys.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, ys.jsx)(ps.c, {
                  amount: Ys.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function ls(ss) {
      const ds = function(ss, ds, xs) {
        return null !== ds || ss.onlyWhereSold && !xs() ? void 0 !== ss.limitLine && ds !== ss.benefit ? {
          kind: "line",
          line: ss.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ss, Zs, Rs.b);
      if ("open" !== ds.kind) return void("line" === ds.kind && function(ss) {
        var ds;
        Us.e.addMessage({
          content: [ss]
        });
        const xs = null !== (ds = vs.c.get("middleTextLower")) && void 0 !== ds ? ds : "";
        let fs = xs;
        null !== Ts && (clearTimeout(Ts.timer), xs === Ts.line && (fs = Ts.replaced)), vs.c.apply({
          middleTextLower: ss
        });
        const Bs = setTimeout((() => {
          Ts = null, vs.c.get("middleTextLower") === ss && vs.c.apply({
            middleTextLower: fs
          })
        }), Hs.f);
        Ts = {
          line: ss,
          replaced: fs,
          timer: Bs
        }
      }(ds.line));
      Zs = ss.benefit, (0, qs.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ss.benefit
      });
      Vs.NotificationProvider.showCustomPopup({
        body: ds => (0, ys.jsx)(as, {
          popup: ss,
          closePopup: ds
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Zs = null
      }))
    }
  },
  11340: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      f: () => Ys,
      h: () => fs
    });
    const fs = "Plugin|RankBenefits|Popup",
      Bs = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Gs = 32,
      Ys = 4e3,
      Xs = 200;

    function rs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: ds,
        titleKey: xs,
        textKey: fs,
        params: Ys,
        lapsed: rs,
        textKeyNoPurchase: Es,
        details: qs,
        noteKey: Ns,
        onlyWhereSold: Ks,
        limitLine: ws
      } = ss;
      if (Ls = ds, !Bs.includes(Ls) || "string" !== typeof xs || "string" !== typeof fs || "boolean" !== typeof rs) return null;
      var Ls;
      const Vs = {};
      if ("object" === typeof Ys && null !== Ys)
        for (const [Bs, Gs] of Object.entries(Ys)) "string" !== typeof Gs && "number" !== typeof Gs || (Vs[Bs] = Gs);
      const Fs = Array.isArray(qs) ? qs.filter((ss => "string" === typeof ss)).slice(0, Gs) : [];
      return {
        benefit: ds,
        titleKey: xs,
        textKey: fs,
        params: Vs,
        lapsed: rs,
        ..."string" === typeof Es ? {
          textKeyNoPurchase: Es
        } : {},
        ...Fs.length > 0 ? {
          details: Fs
        } : {},
        ..."string" === typeof Ns ? {
          noteKey: Ns
        } : {},
        ...!0 === Ks ? {
          onlyWhereSold: Ks
        } : {},
        ..."string" === typeof ws && "" !== ws ? {
          limitLine: ws.slice(0, Xs)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);