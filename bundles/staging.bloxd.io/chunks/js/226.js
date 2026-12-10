export const id = 226;
export const ids = [226, 227];
export const modules = {
  11842: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      openRankBenefitPopup: () => Ls
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(3813),
      Ks = Gs(4306),
      bs = Gs(669),
      os = Gs(1862),
      Zs = Gs(1781),
      Us = Gs(2399),
      Ps = Gs(4407),
      xs = Gs(1490),
      qs = Gs(1389),
      ks = Gs(1618),
      Qs = Gs(4230),
      Ms = Gs(1622),
      ls = Gs(4308),
      Cs = Gs(3850),
      ms = Gs(1733),
      gs = Gs(1311),
      rs = Gs(4698),
      Ds = Gs(4652),
      ys = Gs(2396),
      Fs = Gs(2467),
      zs = Gs(3630),
      Os = Gs(4397),
      Is = Gs(4402),
      es = Gs(11850),
      Bs = Gs(2335),
      Hs = Gs(5026);
    let Ts = null;
    var hs = Gs(1481);
    let Ss = null;
    const ts = 4,
      Rs = "rankBenefitBuy";
    let Ws = !1;

    function Vs(ss) {
      var ws, Gs;
      let {
        popup: us,
        closePopup: es
      } = ss;
      const {
        t: Bs
      } = (0, qs.B)(), {
        userContext: Hs
      } = (0, gs.d)(), Ts = (0, ys.g)(), Ss = Hs.getPlayerRanks().includes(bs.e.rank), Vs = (0, cs.useRef)(Ss), [Ls, ps] = (0, cs.useState)(Us.subscriptionsSold), vs = Ts && (0, Us.subscriptionsSold)() && Ls, Ys = null !== (ws = us.noteKey) && void 0 !== ws ? ws : Ts ? function(ss) {
        return "homes" !== ss.benefit ? null : "rankBenefit:homeLockedTitle" === ss.titleKey ? "rankBenefit:homeLockedHint" : ss.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(us) : null, as = Ts && (0, os.d)(bs.e.id, Date.now()), fs = `rankBenefitPopup:${us.benefit}`, Ns = Ts ? vs || !as ? "cancel" : "content" : "confirm";

      function Xs() {
        Ws ? es() : ((0, xs.x)(Rs), es(), async function(ss, ws) {
          Ws = !0;
          try {
            const Gs = Es.k.id,
              us = await (0, ls.h)(Gs, null, ss, ws);
            if (!us) return;
            const ns = await Qs.premiumCurrencyWalletStore.purchase(Gs, null, us, ws);
            if (null !== ns) return ns === Ks.c.rankTierNotSold && (0, Os.d)(Gs), void ks.NotificationProvider.showAlertPopup({
              title: ns,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, Zs.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, Is.e)(Gs)
          } finally {
            Ws = !1, (0, xs.t)(Rs)
          }
        }(((ss, ws) => {
          (0, zs.s)(us.benefit, "rankBenefitPopup"), (0, Ps.h)(ss, ws)
        }), fs))
      }
      return (0, cs.useEffect)((() => {
        Ss && !Vs.current && es(), Vs.current = Ss
      }), [Ss, es]), (0, hs.jsxs)(Ms.g, {
        className: "RankBenefitPopup",
        title: us.titleKey,
        subtitle: Ts ? us.textKey : null !== (Gs = us.textKeyNoPurchase) && void 0 !== Gs ? Gs : us.textKey,
        textOpts: {
          title: us.params,
          subtitle: us.params
        },
        confirm: Ts ? void 0 : {
          text: "general:ok",
          onClick: es
        },
        padStartsOn: Ns,
        cancel: Ts ? {
          text: "rankBenefit:notNow",
          onClick: es
        } : void 0,
        footer: Ts && (0, hs.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            es(), (0, zs.s)(us.benefit, "rankBenefitPopup")
          },
          children: Bs("rankBenefit:seeAllBenefits")
        }),
        children: [(0, hs.jsx)(Fs.d, {
          className: "RankBenefitPopupLogo"
        }), us.details && (0, hs.jsx)("ul", {
          className: ns()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: us.details.length > ts
          }),
          children: us.details.map((ss => (0, hs.jsx)("li", {
            children: ss
          }, ss)))
        }), Ys && (0, hs.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Bs(Ys, us.params)
        }), Ts && (0, hs.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, hs.jsx)(rs.c, {
            onOfferedChange: ps,
            gold: !0,
            source: fs
          }), as && vs && (0, hs.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, hs.jsx)(Ds.d, {
              days: Es.k.product.days,
              price: Es.k.price,
              onClick: Xs
            })
          }), as && !vs && (0, hs.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, hs.jsxs)(ms.k, {
              padDefaultFocus: "content" === Ns,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Xs,
              children: [(0, hs.jsx)("span", {
                className: "StoreCtaLabel",
                children: Bs("store:buyDays", {
                  days: Es.k.product.days
                })
              }), (0, hs.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, hs.jsx)(Cs.d, {
                  amount: Es.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Ls(ss) {
      const ws = function(ss, ws, Gs) {
        return null !== ws || ss.onlyWhereSold && !Gs() ? void 0 !== ss.limitLine && ws !== ss.benefit ? {
          kind: "line",
          line: ss.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ss, Ss, ys.e);
      if ("open" !== ws.kind) return void("line" === ws.kind && function(ss) {
        var ws;
        Hs.b.addMessage({
          content: [ss]
        });
        const Gs = null !== (ws = Bs.e.get("middleTextLower")) && void 0 !== ws ? ws : "";
        let us = Gs;
        null !== Ts && (clearTimeout(Ts.timer), Gs === Ts.line && (us = Ts.replaced)), Bs.e.apply({
          middleTextLower: ss
        });
        const ns = setTimeout((() => {
          Ts = null, Bs.e.get("middleTextLower") === ss && Bs.e.apply({
            middleTextLower: us
          })
        }), es.f);
        Ts = {
          line: ss,
          replaced: us,
          timer: ns
        }
      }(ws.line));
      Ss = ss.benefit, (0, Zs.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ss.benefit
      });
      ks.NotificationProvider.showCustomPopup({
        body: ws => (0, hs.jsx)(Vs, {
          popup: ss,
          closePopup: ws
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Ss = null
      }))
    }
  },
  11850: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      f: () => Es,
      h: () => us
    });
    const us = "Plugin|RankBenefits|Popup",
      ns = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      cs = 32,
      Es = 4e3,
      Ks = 200;

    function bs(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: ws,
        titleKey: Gs,
        textKey: us,
        params: Es,
        lapsed: bs,
        textKeyNoPurchase: os,
        details: Zs,
        noteKey: Us,
        onlyWhereSold: Ps,
        limitLine: xs
      } = ss;
      if (qs = ws, !ns.includes(qs) || "string" !== typeof Gs || "string" !== typeof us || "boolean" !== typeof bs) return null;
      var qs;
      const ks = {};
      if ("object" === typeof Es && null !== Es)
        for (const [ns, cs] of Object.entries(Es)) "string" !== typeof cs && "number" !== typeof cs || (ks[ns] = cs);
      const Qs = Array.isArray(Zs) ? Zs.filter((ss => "string" === typeof ss)).slice(0, cs) : [];
      return {
        benefit: ws,
        titleKey: Gs,
        textKey: us,
        params: ks,
        lapsed: bs,
        ..."string" === typeof os ? {
          textKeyNoPurchase: os
        } : {},
        ...Qs.length > 0 ? {
          details: Qs
        } : {},
        ..."string" === typeof Us ? {
          noteKey: Us
        } : {},
        ...!0 === Ps ? {
          onlyWhereSold: Ps
        } : {},
        ..."string" === typeof xs && "" !== xs ? {
          limitLine: xs.slice(0, Ks)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);