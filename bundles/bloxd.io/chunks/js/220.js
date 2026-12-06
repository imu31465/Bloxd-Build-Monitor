export const id = 220;
export const ids = [220, 221];
export const modules = {
  11512: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      openRankBenefitPopup: () => ys
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(3704),
      Os = ts(4873),
      zs = ts(676),
      hs = ts(1907),
      ps = ts(1803),
      xs = ts(2445),
      Ds = ts(4954),
      qs = ts(1528),
      fs = ts(1428),
      Hs = ts(1636),
      Ts = ts(4117),
      Ms = ts(1645),
      ws = ts(4821),
      Xs = ts(3790),
      As = ts(1766),
      Ss = ts(1343),
      us = ts(11518),
      ns = ts(2438),
      vs = ts(2500),
      ls = ts(3426),
      Vs = ts(4992),
      Gs = ts(5e3),
      as = ts(11547),
      Fs = ts(2380),
      Bs = ts(4327);
    let bs = null;
    var cs = ts(1516);
    let Ks = null;
    const Rs = 4,
      Ls = "rankBenefitBuy";
    let gs = !1;

    function Us(ss) {
      var Cs, ts;
      let {
        popup: ks,
        closePopup: as
      } = ss;
      const {
        t: Fs
      } = (0, fs.F)(), {
        userContext: Bs
      } = (0, Ss.b)(), bs = (0, ns.c)(), Ks = Bs.getPlayerRanks().includes(zs.g.rank), Us = (0, Es.useRef)(Ks), [ys, Ws] = (0, Es.useState)(xs.subscriptionsSold), is = bs && (0, xs.subscriptionsSold)() && ys, rs = null !== (Cs = ks.noteKey) && void 0 !== Cs ? Cs : bs ? function(ss) {
        return "homes" !== ss.benefit ? null : "rankBenefit:homeLockedTitle" === ss.titleKey ? "rankBenefit:homeLockedHint" : ss.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(ks) : null, Zs = bs && (0, hs.e)(zs.g.id, Date.now()), Qs = `rankBenefitPopup:${ks.benefit}`, Is = bs ? is || !Zs ? "cancel" : "content" : "confirm";
      return (0, Es.useEffect)((() => {
        Ks && !Us.current && as(), Us.current = Ks
      }), [Ks, as]), (0, cs.jsxs)(Ms.g, {
        className: "RankBenefitPopup",
        title: ks.titleKey,
        subtitle: bs ? ks.textKey : null !== (ts = ks.textKeyNoPurchase) && void 0 !== ts ? ts : ks.textKey,
        textOpts: {
          title: ks.params,
          subtitle: ks.params
        },
        confirm: bs ? void 0 : {
          text: "general:ok",
          onClick: as
        },
        padStartsOn: Is,
        cancel: bs ? {
          text: "rankBenefit:notNow",
          onClick: as
        } : void 0,
        footer: bs && (0, cs.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            as(), (0, ls.s)(ks.benefit, "rankBenefitPopup")
          },
          children: Fs("rankBenefit:seeAllBenefits")
        }),
        children: [(0, cs.jsx)(vs.c, {
          className: "RankBenefitPopupLogo"
        }), ks.details && (0, cs.jsx)("ul", {
          className: os()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: ks.details.length > Rs
          }),
          children: ks.details.map((ss => (0, cs.jsx)("li", {
            children: ss
          }, ss)))
        }), rs && (0, cs.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Fs(rs, ks.params)
        }), bs && (0, cs.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, cs.jsx)(us.b, {
            onOfferedChange: Ws,
            labelKey: ks.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue",
            gold: !0,
            source: Qs
          }), Zs && (0, cs.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, cs.jsxs)(As.d, {
              padDefaultFocus: "content" === Is,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: function() {
                gs ? as() : ((0, qs.t)(Ls), as(), async function(ss, Cs) {
                  gs = !0;
                  try {
                    const ts = Ps.l.id,
                      ks = await (0, ws.c)(ts, null, ss, Cs);
                    if (!ks) return;
                    const os = await Ts.premiumCurrencyWalletStore.purchase(ts, null, ks, Cs);
                    if (null !== os) return os === Os.e.rankTierNotSold && (0, Vs.b)(ts), void Hs.NotificationProvider.showAlertPopup({
                      title: os,
                      confirmText: "general:ok",
                      unlockPointerKey: "rankBenefitBuyFailed"
                    });
                    (0, ps.reportAnalyticsClick)({
                      id: "store.purchase_done",
                      value: "self:superRank"
                    }), (0, Gs.b)(ts)
                  } finally {
                    gs = !1, (0, qs.p)(Ls)
                  }
                }(((ss, Cs) => {
                  (0, ls.s)(ks.benefit, "rankBenefitPopup"), (0, Ds.h)(ss, Cs)
                }), Qs))
              },
              children: [(0, cs.jsx)("span", {
                className: "StoreCtaLabel",
                children: Fs("store:buyDays", {
                  days: Ps.l.product.days
                })
              }), (0, cs.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, cs.jsx)(Xs.b, {
                  amount: Ps.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function ys(ss) {
      const Cs = function(ss, Cs, ts) {
        return null !== Cs || ss.onlyWhereSold && !ts() ? void 0 !== ss.limitLine && Cs !== ss.benefit ? {
          kind: "line",
          line: ss.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ss, Ks, ns.b);
      if ("open" !== Cs.kind) return void("line" === Cs.kind && function(ss) {
        var Cs;
        Bs.b.addMessage({
          content: [ss]
        });
        const ts = null !== (Cs = Fs.e.get("middleTextLower")) && void 0 !== Cs ? Cs : "";
        let ks = ts;
        null !== bs && (clearTimeout(bs.timer), ts === bs.line && (ks = bs.replaced)), Fs.e.apply({
          middleTextLower: ss
        });
        const os = setTimeout((() => {
          bs = null, Fs.e.get("middleTextLower") === ss && Fs.e.apply({
            middleTextLower: ks
          })
        }), as.c);
        bs = {
          line: ss,
          replaced: ks,
          timer: os
        }
      }(Cs.line));
      Ks = ss.benefit, (0, ps.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ss.benefit
      });
      Hs.NotificationProvider.showCustomPopup({
        body: Cs => (0, cs.jsx)(Us, {
          popup: ss,
          closePopup: Cs
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Ks = null
      }))
    }
  },
  11547: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      c: () => Ps,
      e: () => ks
    });
    const ks = "Plugin|RankBenefits|Popup",
      os = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Es = 32,
      Ps = 4e3,
      Os = 200;

    function zs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: Cs,
        titleKey: ts,
        textKey: ks,
        params: Ps,
        lapsed: zs,
        textKeyNoPurchase: hs,
        details: ps,
        noteKey: xs,
        onlyWhereSold: Ds,
        limitLine: qs
      } = ss;
      if (fs = Cs, !os.includes(fs) || "string" !== typeof ts || "string" !== typeof ks || "boolean" !== typeof zs) return null;
      var fs;
      const Hs = {};
      if ("object" === typeof Ps && null !== Ps)
        for (const [os, Es] of Object.entries(Ps)) "string" !== typeof Es && "number" !== typeof Es || (Hs[os] = Es);
      const Ts = Array.isArray(ps) ? ps.filter((ss => "string" === typeof ss)).slice(0, Es) : [];
      return {
        benefit: Cs,
        titleKey: ts,
        textKey: ks,
        params: Hs,
        lapsed: zs,
        ..."string" === typeof hs ? {
          textKeyNoPurchase: hs
        } : {},
        ...Ts.length > 0 ? {
          details: Ts
        } : {},
        ..."string" === typeof xs ? {
          noteKey: xs
        } : {},
        ...!0 === Ds ? {
          onlyWhereSold: Ds
        } : {},
        ..."string" === typeof qs && "" !== qs ? {
          limitLine: qs.slice(0, Os)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);