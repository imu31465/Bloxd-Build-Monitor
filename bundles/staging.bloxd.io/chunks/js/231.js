export const id = 231;
export const ids = [231, 232];
export const modules = {
  11832: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      openRankBenefitPopup: () => Nf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(3889),
      Ef = If(4339),
      af = If(709),
      df = If(1912),
      sf = If(1799),
      Df = If(2485),
      zf = If(4456),
      uf = If(1480),
      Xf = If(1379),
      of = If(1641),
      Cf = If(4294),
      wf = If(1645),
      Uf = If(4348),
      Jf = If(3920),
      rf = If(1768),
      Tf = If(1299),
      Of = If(4761),
      kf = If(4705),
      Kf = If(2482),
      lf = If(2554),
      Bf = If(3681),
      Qf = If(4439),
      Yf = If(4447),
      Af = If(11839),
      Sf = If(2439),
      Vf = If(5053);
    let jf = null;
    var Rf = If(1474);
    let Pf = null;
    const yf = 4,
      mf = "rankBenefitBuy";
    let hf = !1;

    function vf(ff) {
      var tf, If;
      let {
        popup: bf,
        closePopup: Af
      } = ff;
      const {
        t: Sf
      } = (0, Xf.B)(), {
        userContext: Vf
      } = (0, Tf.c)(), jf = (0, Kf.e)(), Pf = Vf.getPlayerRanks().includes(af.e.rank), vf = (0, Lf.useRef)(Pf), [Nf, Gf] = (0, Lf.useState)(Df.subscriptionsSold), Zf = jf && (0, Df.subscriptionsSold)() && Nf, xf = null !== (tf = bf.noteKey) && void 0 !== tf ? tf : jf ? function(ff) {
        return "homes" !== ff.benefit ? null : "rankBenefit:homeLockedTitle" === ff.titleKey ? "rankBenefit:homeLockedHint" : ff.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(bf) : null, Mf = jf && (0, df.f)(af.e.id, Date.now()), Wf = `rankBenefitPopup:${bf.benefit}`, qf = jf ? Zf || !Mf ? "cancel" : "content" : "confirm";

      function gf() {
        hf ? Af() : ((0, uf.q)(mf), Af(), async function(ff, tf) {
          hf = !0;
          try {
            const If = nf.j.id,
              bf = await (0, Uf.k)(If, null, ff, tf);
            if (!bf) return;
            const ef = await Cf.premiumCurrencyWalletStore.purchase(If, null, bf, tf);
            if (null !== ef) return ef === Ef.b.rankTierNotSold && (0, Qf.e)(If), void of .NotificationProvider.showAlertPopup({
              title: ef,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, sf.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, Yf.c)(If)
          } finally {
            hf = !1, (0, uf.o)(mf)
          }
        }(((ff, tf) => {
          (0, Bf.s)(bf.benefit, "rankBenefitPopup"), (0, zf.d)(ff, tf)
        }), Wf))
      }
      return (0, Lf.useEffect)((() => {
        Pf && !vf.current && Af(), vf.current = Pf
      }), [Pf, Af]), (0, Rf.jsxs)(wf.j, {
        className: "RankBenefitPopup",
        title: bf.titleKey,
        subtitle: jf ? bf.textKey : null !== (If = bf.textKeyNoPurchase) && void 0 !== If ? If : bf.textKey,
        textOpts: {
          title: bf.params,
          subtitle: bf.params
        },
        confirm: jf ? void 0 : {
          text: "general:ok",
          onClick: Af
        },
        padStartsOn: qf,
        cancel: jf ? {
          text: "rankBenefit:notNow",
          onClick: Af
        } : void 0,
        footer: jf && (0, Rf.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Af(), (0, Bf.s)(bf.benefit, "rankBenefitPopup")
          },
          children: Sf("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Rf.jsx)(lf.c, {
          className: "RankBenefitPopupLogo"
        }), bf.details && (0, Rf.jsx)("ul", {
          className: ef()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: bf.details.length > yf
          }),
          children: bf.details.map((ff => (0, Rf.jsx)("li", {
            children: ff
          }, ff)))
        }), xf && (0, Rf.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Sf(xf, bf.params)
        }), jf && (0, Rf.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Rf.jsx)(Of.c, {
            onOfferedChange: Gf,
            gold: !0,
            source: Wf
          }), Mf && Zf && (0, Rf.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Rf.jsx)(kf.d, {
              days: nf.j.product.days,
              price: nf.j.price,
              onClick: gf
            })
          }), Mf && !Zf && (0, Rf.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Rf.jsxs)(rf.k, {
              padDefaultFocus: "content" === qf,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: gf,
              children: [(0, Rf.jsx)("span", {
                className: "StoreCtaLabel",
                children: Sf("store:buyDays", {
                  days: nf.j.product.days
                })
              }), (0, Rf.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Rf.jsx)(Jf.b, {
                  amount: nf.j.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Nf(ff) {
      const tf = function(ff, tf, If) {
        return null !== tf || ff.onlyWhereSold && !If() ? void 0 !== ff.limitLine && tf !== ff.benefit ? {
          kind: "line",
          line: ff.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(ff, Pf, Kf.b);
      if ("open" !== tf.kind) return void("line" === tf.kind && function(ff) {
        var tf;
        Vf.d.addMessage({
          content: [ff]
        });
        const If = null !== (tf = Sf.d.get("middleTextLower")) && void 0 !== tf ? tf : "";
        let bf = If;
        null !== jf && (clearTimeout(jf.timer), If === jf.line && (bf = jf.replaced)), Sf.d.apply({
          middleTextLower: ff
        });
        const ef = setTimeout((() => {
          jf = null, Sf.d.get("middleTextLower") === ff && Sf.d.apply({
            middleTextLower: bf
          })
        }), Af.f);
        jf = {
          line: ff,
          replaced: bf,
          timer: ef
        }
      }(tf.line));
      Pf = ff.benefit, (0, sf.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: ff.benefit
      });
      of.NotificationProvider.showCustomPopup({
        body: tf => (0, Rf.jsx)(vf, {
          popup: ff,
          closePopup: tf
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Pf = null
      }))
    }
  },
  11839: (ff, tf, If) => {
    If.d(tf, {
      d: () => af,
      f: () => nf,
      j: () => bf
    });
    const bf = "Plugin|RankBenefits|Popup",
      ef = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Lf = 32,
      nf = 4e3,
      Ef = 200;

    function af(ff) {
      if ("object" !== typeof ff || null === ff) return null;
      const {
        benefit: tf,
        titleKey: If,
        textKey: bf,
        params: nf,
        lapsed: af,
        textKeyNoPurchase: df,
        details: sf,
        noteKey: Df,
        onlyWhereSold: zf,
        limitLine: uf
      } = ff;
      if (Xf = tf, !ef.includes(Xf) || "string" !== typeof If || "string" !== typeof bf || "boolean" !== typeof af) return null;
      var Xf;
      const of = {};
      if ("object" === typeof nf && null !== nf)
        for (const [ef, Lf] of Object.entries(nf)) "string" !== typeof Lf && "number" !== typeof Lf || (of [ef] = Lf);
      const Cf = Array.isArray(sf) ? sf.filter((ff => "string" === typeof ff)).slice(0, Lf) : [];
      return {
        benefit: tf,
        titleKey: If,
        textKey: bf,
        params: of,
        lapsed: af,
        ..."string" === typeof df ? {
          textKeyNoPurchase: df
        } : {},
        ...Cf.length > 0 ? {
          details: Cf
        } : {},
        ..."string" === typeof Df ? {
          noteKey: Df
        } : {},
        ...!0 === zf ? {
          onlyWhereSold: zf
        } : {},
        ..."string" === typeof uf && "" !== uf ? {
          limitLine: uf.slice(0, Ef)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);