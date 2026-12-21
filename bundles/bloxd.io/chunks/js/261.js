export const id = 261;
export const ids = [261, 262];
export const modules = {
  13252: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      openRankBenefitPopup: () => xk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(745),
      Tk = jk(2089),
      ck = jk(4211),
      yk = jk(4712),
      Uk = jk(1995),
      Ak = jk(2691),
      Ck = jk(4886),
      Ek = jk(1528),
      Gk = jk(1828),
      Lk = jk(1833),
      Dk = jk(4277),
      bk = jk(1970),
      Bk = jk(1454),
      Ik = jk(5269),
      dk = jk(5191),
      lk = jk(2686),
      Sk = jk(2782),
      qk = jk(4018),
      nk = jk(4871),
      Kk = jk(13255),
      ak = jk(13260),
      pk = jk(2633),
      zk = jk(5554);
    let Fk = null;
    var Hk = jk(1413);
    let Zk = null;
    const tk = 4;

    function Xk(kk) {
      var Rk, jk;
      let {
        popup: rk,
        placement: Uk,
        closePopup: Gk
      } = kk;
      const {
        t: ak
      } = (0, Ek.D)(), {
        userContext: pk
      } = (0, Bk.d)(), zk = (0, lk.i)(), Fk = pk.getPlayerRanks().includes(wk.g.rank), Zk = (0, Qk.useRef)(Fk), [Xk, xk] = (0, Qk.useState)(Ak.subscriptionsSold), Jk = zk && (0, Ak.subscriptionsSold)() && Xk, Nk = null !== (Rk = rk.noteKey) && void 0 !== Rk ? Rk : zk ? function(kk) {
        return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(rk) : null, vk = zk && (0, Tk.d)(wk.g.id, Date.now()), fk = (0, dk.i)(vk && Jk), ik = (0, dk.e)(zk), Vk = function(kk, Rk) {
        return null === Rk ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${Rk}`
      }(rk.benefit, Uk), sk = zk ? Jk || !vk ? "cancel" : "content" : "confirm";

      function uk() {
        const kk = ck.q.id;
        (0, Kk.e)(Gk, {
          productId: kk,
          logIn: (kk, Rk) => {
            (0, qk.s)(rk.benefit, Vk), (0, Ck.e)(kk, Rk)
          },
          source: Vk,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: Rk => {
            Rk === yk.g.rankTierNotSold && (0, nk.e)(kk)
          }
        })
      }
      return (0, Qk.useEffect)((() => {
        Fk && !Zk.current && Gk(), Zk.current = Fk
      }), [Fk, Gk]), (0, Hk.jsxs)(Lk.k, {
        className: "RankBenefitPopup",
        title: rk.titleKey,
        subtitle: zk ? rk.textKey : null !== (jk = rk.textKeyNoPurchase) && void 0 !== jk ? jk : rk.textKey,
        textOpts: {
          title: rk.params,
          subtitle: rk.params
        },
        confirm: zk ? void 0 : {
          text: "general:ok",
          onClick: Gk
        },
        padStartsOn: sk,
        cancel: zk ? {
          text: "rankBenefit:notNow",
          onClick: Gk
        } : void 0,
        footer: zk && (0, Hk.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Gk(), (0, qk.s)(rk.benefit, Vk)
          },
          children: ak("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Hk.jsx)(Sk.e, {
          className: "RankBenefitPopupLogo"
        }), rk.details && (0, Hk.jsx)("ul", {
          className: Yk()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: rk.details.length > tk
          }),
          children: rk.details.map((kk => (0, Hk.jsx)("li", {
            children: kk
          }, kk)))
        }), Nk && (0, Hk.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: ak(Nk, rk.params)
        }), zk && (0, Hk.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Hk.jsx)(Ik.b, {
            onOfferedChange: xk,
            gold: !0,
            source: Vk,
            inPopup: !0,
            lapsed: rk.lapsed,
            prefetch: !0
          }), fk && (0, Hk.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Hk.jsx)(dk.c, {
              days: ck.q.product.days,
              price: ck.q.price,
              onClick: uk
            })
          }), vk && !fk && (0, Hk.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Hk.jsxs)(bk.e, {
              className: Yk()({
                GemSalientB: ik
              }),
              padDefaultFocus: "content" === sk,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: uk,
              children: [(0, Hk.jsx)("span", {
                className: "StoreCtaLabel",
                children: ak("store:buyDays", {
                  days: ck.q.product.days
                })
              }), (0, Hk.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Hk.jsx)(Dk.g, {
                  amount: ck.q.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function xk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const jk = function(kk, Rk, jk) {
        return null !== Rk || kk.onlyWhereSold && !jk() ? void 0 !== kk.limitLine && Rk !== kk.benefit ? {
          kind: "line",
          line: kk.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(kk, Zk, lk.e);
      if ("open" !== jk.kind) return void("line" === jk.kind && function(kk) {
        var Rk;
        zk.e.addMessage({
          content: [kk]
        });
        const jk = null !== (Rk = pk.c.get("middleTextLower")) && void 0 !== Rk ? Rk : "";
        let rk = jk;
        null !== Fk && (clearTimeout(Fk.timer), jk === Fk.line && (rk = Fk.replaced)), pk.c.apply({
          middleTextLower: kk
        });
        const Yk = setTimeout((() => {
          Fk = null, pk.c.get("middleTextLower") === kk && pk.c.apply({
            middleTextLower: rk
          })
        }), ak.g);
        Fk = {
          line: kk,
          replaced: rk,
          timer: Yk
        }
      }(jk.line));
      Zk = kk.benefit, (0, Uk.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: kk.benefit
      });
      Gk.NotificationProvider.showCustomPopup({
        body: jk => (0, Hk.jsx)(Xk, {
          popup: kk,
          placement: Rk,
          closePopup: jk
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Zk = null
      }))
    }
  },
  13255: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk
    });
    var rk = jk(1995),
      Yk = jk(1650),
      Qk = jk(1828),
      wk = jk(4655),
      Tk = jk(4721),
      ck = jk(4877);
    let yk = !1;

    function Uk(kk, Rk) {
      yk ? kk() : ((0, Yk.w)(Rk.pointerKey), kk(), async function(kk) {
        let {
          productId: Rk,
          logIn: jk,
          source: Uk,
          doneValue: Ak,
          pointerKey: Ck,
          failedPointerKey: Ek,
          onRefused: Gk
        } = kk;
        yk = !0;
        try {
          const kk = await (0, Tk.j)(Rk, null, jk, Uk);
          if (!kk) return;
          const Yk = await wk.premiumCurrencyWalletStore.purchase(Rk, null, kk, Uk);
          if (null !== Yk) return null === Gk || void 0 === Gk || Gk(Yk), void Qk.NotificationProvider.showAlertPopup({
            title: Yk,
            confirmText: "general:ok",
            unlockPointerKey: Ek
          });
          (0, rk.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: Ak
          }), (0, ck.d)(Rk)
        } finally {
          yk = !1, (0, Yk.t)(Ck)
        }
      }(Rk))
    }
  },
  13260: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      g: () => wk,
      j: () => rk
    });
    const rk = "Plugin|RankBenefits|Popup",
      Yk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Qk = 32,
      wk = 4e3,
      Tk = 200;

    function ck(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const {
        benefit: Rk,
        titleKey: jk,
        textKey: rk,
        params: wk,
        lapsed: ck,
        textKeyNoPurchase: yk,
        details: Uk,
        noteKey: Ak,
        onlyWhereSold: Ck,
        limitLine: Ek
      } = kk;
      if (Gk = Rk, !Yk.includes(Gk) || "string" !== typeof jk || "string" !== typeof rk || "boolean" !== typeof ck) return null;
      var Gk;
      const Lk = {};
      if ("object" === typeof wk && null !== wk)
        for (const [Yk, Qk] of Object.entries(wk)) "string" !== typeof Qk && "number" !== typeof Qk || (Lk[Yk] = Qk);
      const Dk = Array.isArray(Uk) ? Uk.filter((kk => "string" === typeof kk)).slice(0, Qk) : [];
      return {
        benefit: Rk,
        titleKey: jk,
        textKey: rk,
        params: Lk,
        lapsed: ck,
        ..."string" === typeof yk ? {
          textKeyNoPurchase: yk
        } : {},
        ...Dk.length > 0 ? {
          details: Dk
        } : {},
        ..."string" === typeof Ak ? {
          noteKey: Ak
        } : {},
        ...!0 === Ck ? {
          onlyWhereSold: Ck
        } : {},
        ..."string" === typeof Ek && "" !== Ek ? {
          limitLine: Ek.slice(0, Tk)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);