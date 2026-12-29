export const id = 266;
export const ids = [266, 267];
export const modules = {
  14327: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      openRankBenefitPopup: () => Lk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(396),
      ik = Ck(2121),
      Gk = Ck(4639),
      Vk = Ck(5316),
      Yk = Ck(2043),
      dk = Ck(2856),
      uk = Ck(5522),
      Kk = Ck(1510),
      Qk = Ck(1874),
      Jk = Ck(1876),
      Pk = Ck(4702),
      xk = Ck(2007),
      ck = Ck(1414),
      Ak = Ck(5945),
      yk = Ck(5832),
      Uk = Ck(2848),
      Rk = Ck(2959),
      lk = Ck(4208),
      pk = Ck(5508),
      nk = Ck(14332),
      fk = Ck(14337),
      Zk = Ck(2792),
      ak = Ck(6254);
    let qk = null;
    var bk = Ck(1402);
    let rk = null;
    const Mk = 4;

    function jk(kk) {
      var ek, Ck;
      let {
        popup: Xk,
        placement: Yk,
        closePopup: Qk
      } = kk;
      const {
        t: fk
      } = (0, Kk.D)(), {
        userContext: Zk
      } = (0, ck.b)(), ak = (0, Uk.c)(), qk = Zk.getPlayerRanks().includes(wk.f.rank), rk = (0, Tk.useRef)(qk), [jk, Lk] = (0, Tk.useState)(dk.subscriptionsSold), zk = ak && (0, dk.subscriptionsSold)() && jk, hk = null !== (ek = Xk.noteKey) && void 0 !== ek ? ek : ak ? function(kk) {
        return "homes" !== kk.benefit ? null : "rankBenefit:homeLockedTitle" === kk.titleKey ? "rankBenefit:homeLockedHint" : kk.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Xk) : null, Dk = ak && (0, ik.h)(wk.f.id, Date.now()), Ek = (0, yk.i)(Dk && zk), sk = (0, yk.f)(ak), Ik = function(kk, ek) {
        return null === ek ? `rankBenefitPopup:${kk}` : `rankBenefitPopup:${kk}:${ek}`
      }(Xk.benefit, Yk), tk = ak ? zk || !Dk ? "cancel" : "content" : "confirm";

      function Wk() {
        const kk = Gk.l.id;
        (0, nk.c)(Qk, {
          productId: kk,
          logIn: (kk, ek) => {
            (0, lk.n)(Xk.benefit, Ik), (0, uk.e)(kk, ek)
          },
          source: Ik,
          doneValue: "self:superRank",
          pointerKey: "rankBenefitBuy",
          failedPointerKey: "rankBenefitBuyFailed",
          onRefused: ek => {
            ek === Vk.f.rankTierNotSold && (0, pk.b)(kk)
          }
        })
      }
      return (0, Tk.useEffect)((() => {
        qk && !rk.current && Qk(), rk.current = qk
      }), [qk, Qk]), (0, bk.jsxs)(Jk.n, {
        className: "RankBenefitPopup",
        title: Xk.titleKey,
        subtitle: ak ? Xk.textKey : null !== (Ck = Xk.textKeyNoPurchase) && void 0 !== Ck ? Ck : Xk.textKey,
        textOpts: {
          title: Xk.params,
          subtitle: Xk.params
        },
        confirm: ak ? void 0 : {
          text: "general:ok",
          onClick: Qk
        },
        padStartsOn: tk,
        cancel: ak ? {
          text: "rankBenefit:notNow",
          onClick: Qk
        } : void 0,
        footer: ak && (0, bk.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Qk(), (0, lk.n)(Xk.benefit, Ik)
          },
          children: fk("rankBenefit:seeAllBenefits")
        }),
        children: [(0, bk.jsx)(Rk.d, {
          className: "RankBenefitPopupLogo"
        }), Xk.details && (0, bk.jsx)("ul", {
          className: Sk()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Xk.details.length > Mk
          }),
          children: Xk.details.map((kk => (0, bk.jsx)("li", {
            children: kk
          }, kk)))
        }), hk && (0, bk.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: fk(hk, Xk.params)
        }), ak && (0, bk.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, bk.jsx)(Ak.b, {
            onOfferedChange: Lk,
            gold: !0,
            source: Ik,
            inPopup: !0,
            lapsed: Xk.lapsed,
            prefetch: !0
          }), Ek && (0, bk.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, bk.jsx)(yk.b, {
              days: Gk.l.product.days,
              price: Gk.l.price,
              onClick: Wk
            })
          }), Dk && !Ek && (0, bk.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, bk.jsxs)(xk.g, {
              className: Sk()({
                GemSalientB: sk
              }),
              padDefaultFocus: "content" === tk,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: Wk,
              children: [(0, bk.jsx)("span", {
                className: "StoreCtaLabel",
                children: fk("store:buyDays", {
                  days: Gk.l.product.days
                })
              }), (0, bk.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, bk.jsx)(Pk.e, {
                  amount: Gk.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Lk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ck = function(kk, ek, Ck) {
        return null !== ek || kk.onlyWhereSold && !Ck() ? void 0 !== kk.limitLine && ek !== kk.benefit ? {
          kind: "line",
          line: kk.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(kk, rk, Uk.b);
      if ("open" !== Ck.kind) return void("line" === Ck.kind && function(kk) {
        var ek;
        ak.c.addMessage({
          content: [kk]
        });
        const Ck = null !== (ek = Zk.c.get("middleTextLower")) && void 0 !== ek ? ek : "";
        let Xk = Ck;
        null !== qk && (clearTimeout(qk.timer), Ck === qk.line && (Xk = qk.replaced)), Zk.c.apply({
          middleTextLower: kk
        });
        const Sk = setTimeout((() => {
          qk = null, Zk.c.get("middleTextLower") === kk && Zk.c.apply({
            middleTextLower: Xk
          })
        }), fk.i);
        qk = {
          line: kk,
          replaced: Xk,
          timer: Sk
        }
      }(Ck.line));
      rk = kk.benefit, (0, Yk.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: kk.benefit
      });
      Qk.NotificationProvider.showCustomPopup({
        body: Ck => (0, bk.jsx)(jk, {
          popup: kk,
          placement: ek,
          closePopup: Ck
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        rk = null
      }))
    }
  },
  14332: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk
    });
    var Xk = Ck(2043),
      Sk = Ck(1627),
      Tk = Ck(1874),
      wk = Ck(5246),
      ik = Ck(5321),
      Gk = Ck(5515);
    let Vk = !1;

    function Yk(kk, ek) {
      Vk ? kk() : ((0, Sk.o)(ek.pointerKey), kk(), async function(kk) {
        let {
          productId: ek,
          logIn: Ck,
          source: Yk,
          doneValue: dk,
          pointerKey: uk,
          failedPointerKey: Kk,
          onRefused: Qk
        } = kk;
        Vk = !0;
        try {
          const kk = await (0, ik.i)(ek, null, Ck, Yk);
          if (!kk) return;
          const Sk = await wk.premiumCurrencyWalletStore.purchase(ek, null, kk, Yk);
          if (null !== Sk) return null === Qk || void 0 === Qk || Qk(Sk), void Tk.NotificationProvider.showAlertPopup({
            title: Sk,
            confirmText: "general:ok",
            unlockPointerKey: Kk
          });
          (0, Xk.reportAnalyticsClick)({
            id: "store.purchase_done",
            value: dk
          }), (0, Gk.d)(ek)
        } finally {
          Vk = !1, (0, Sk.n)(uk)
        }
      }(ek))
    }
  },
  14337: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => wk,
      j: () => Xk
    });
    const Xk = "Plugin|RankBenefits|Popup",
      Sk = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Tk = 32,
      wk = 4e3,
      ik = 200;

    function Gk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const {
        benefit: ek,
        titleKey: Ck,
        textKey: Xk,
        params: wk,
        lapsed: Gk,
        textKeyNoPurchase: Vk,
        details: Yk,
        noteKey: dk,
        onlyWhereSold: uk,
        limitLine: Kk
      } = kk;
      if (Qk = ek, !Sk.includes(Qk) || "string" !== typeof Ck || "string" !== typeof Xk || "boolean" !== typeof Gk) return null;
      var Qk;
      const Jk = {};
      if ("object" === typeof wk && null !== wk)
        for (const [Sk, Tk] of Object.entries(wk)) "string" !== typeof Tk && "number" !== typeof Tk || (Jk[Sk] = Tk);
      const Pk = Array.isArray(Yk) ? Yk.filter((kk => "string" === typeof kk)).slice(0, Tk) : [];
      return {
        benefit: ek,
        titleKey: Ck,
        textKey: Xk,
        params: Jk,
        lapsed: Gk,
        ..."string" === typeof Vk ? {
          textKeyNoPurchase: Vk
        } : {},
        ...Pk.length > 0 ? {
          details: Pk
        } : {},
        ..."string" === typeof dk ? {
          noteKey: dk
        } : {},
        ...!0 === uk ? {
          onlyWhereSold: uk
        } : {},
        ..."string" === typeof Kk && "" !== Kk ? {
          limitLine: Kk.slice(0, ik)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);