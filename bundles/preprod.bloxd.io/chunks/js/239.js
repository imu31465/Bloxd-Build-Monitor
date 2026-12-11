export const id = 239;
export const ids = [239, 240];
export const modules = {
  12036: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      openRankBenefitPopup: () => kx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(3953),
      ox = Hx(4414),
      fx = Hx(707),
      cx = Hx(1897),
      Tx = Hx(1811),
      px = Hx(2513),
      hx = Hx(4535),
      Px = Hx(1513),
      Zx = Hx(1391),
      jx = Hx(1662),
      Yx = Hx(4353),
      Sx = Hx(1667),
      dx = Hx(4416),
      Gx = Hx(3992),
      ux = Hx(1772),
      ax = Hx(1326),
      Rx = Hx(4848),
      tx = Hx(4782),
      Ax = Hx(2511),
      bx = Hx(2589),
      Qx = Hx(3747),
      nx = Hx(4517),
      wx = Hx(4526),
      Dx = Hx(12038),
      Fx = Hx(2460),
      Xx = Hx(5161);
    let qx = null;
    var gx = Hx(1482);
    let Vx = null;
    const Ix = 4,
      lx = "rankBenefitBuy";
    let yx = !1;

    function Ux(xx) {
      var Ex, Hx;
      let {
        popup: Kx,
        closePopup: Dx
      } = xx;
      const {
        t: Fx
      } = (0, Zx.J)(), {
        userContext: Xx
      } = (0, ax.c)(), qx = (0, Ax.f)(), Vx = Xx.getPlayerRanks().includes(fx.g.rank), Ux = (0, vx.useRef)(Vx), [kx, Mx] = (0, vx.useState)(px.subscriptionsSold), Jx = qx && (0, px.subscriptionsSold)() && kx, ex = null !== (Ex = Kx.noteKey) && void 0 !== Ex ? Ex : qx ? function(xx) {
        return "homes" !== xx.benefit ? null : "rankBenefit:homeLockedTitle" === xx.titleKey ? "rankBenefit:homeLockedHint" : xx.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Kx) : null, mx = qx && (0, cx.f)(fx.g.id, Date.now()), Lx = (0, tx.g)(mx && Jx), Ox = `rankBenefitPopup:${Kx.benefit}`, Wx = qx ? Jx || !mx ? "cancel" : "content" : "confirm";

      function ix() {
        yx ? Dx() : ((0, Px.p)(lx), Dx(), async function(xx, Ex) {
          yx = !0;
          try {
            const Hx = Bx.l.id,
              Kx = await (0, dx.h)(Hx, null, xx, Ex);
            if (!Kx) return;
            const rx = await Yx.premiumCurrencyWalletStore.purchase(Hx, null, Kx, Ex);
            if (null !== rx) return rx === ox.d.rankTierNotSold && (0, nx.c)(Hx), void jx.NotificationProvider.showAlertPopup({
              title: rx,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, Tx.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, wx.d)(Hx)
          } finally {
            yx = !1, (0, Px.o)(lx)
          }
        }(((xx, Ex) => {
          (0, Qx.u)(Kx.benefit, "rankBenefitPopup"), (0, hx.f)(xx, Ex)
        }), Ox))
      }
      return (0, vx.useEffect)((() => {
        Vx && !Ux.current && Dx(), Ux.current = Vx
      }), [Vx, Dx]), (0, gx.jsxs)(Sx.l, {
        className: "RankBenefitPopup",
        title: Kx.titleKey,
        subtitle: qx ? Kx.textKey : null !== (Hx = Kx.textKeyNoPurchase) && void 0 !== Hx ? Hx : Kx.textKey,
        textOpts: {
          title: Kx.params,
          subtitle: Kx.params
        },
        confirm: qx ? void 0 : {
          text: "general:ok",
          onClick: Dx
        },
        padStartsOn: Wx,
        cancel: qx ? {
          text: "rankBenefit:notNow",
          onClick: Dx
        } : void 0,
        footer: qx && (0, gx.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Dx(), (0, Qx.u)(Kx.benefit, "rankBenefitPopup")
          },
          children: Fx("rankBenefit:seeAllBenefits")
        }),
        children: [(0, gx.jsx)(bx.e, {
          className: "RankBenefitPopupLogo"
        }), Kx.details && (0, gx.jsx)("ul", {
          className: rx()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Kx.details.length > Ix
          }),
          children: Kx.details.map((xx => (0, gx.jsx)("li", {
            children: xx
          }, xx)))
        }), ex && (0, gx.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: Fx(ex, Kx.params)
        }), qx && (0, gx.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, gx.jsx)(Rx.d, {
            onOfferedChange: Mx,
            gold: !0,
            source: Ox,
            inPopup: !0
          }), Lx && (0, gx.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, gx.jsx)(tx.d, {
              days: Bx.l.product.days,
              price: Bx.l.price,
              onClick: ix
            })
          }), mx && !Lx && (0, gx.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, gx.jsxs)(ux.i, {
              padDefaultFocus: "content" === Wx,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: ix,
              children: [(0, gx.jsx)("span", {
                className: "StoreCtaLabel",
                children: Fx("store:buyDays", {
                  days: Bx.l.product.days
                })
              }), (0, gx.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, gx.jsx)(Gx.c, {
                  amount: Bx.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function kx(xx) {
      const Ex = function(xx, Ex, Hx) {
        return null !== Ex || xx.onlyWhereSold && !Hx() ? void 0 !== xx.limitLine && Ex !== xx.benefit ? {
          kind: "line",
          line: xx.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(xx, Vx, Ax.e);
      if ("open" !== Ex.kind) return void("line" === Ex.kind && function(xx) {
        var Ex;
        Xx.b.addMessage({
          content: [xx]
        });
        const Hx = null !== (Ex = Fx.d.get("middleTextLower")) && void 0 !== Ex ? Ex : "";
        let Kx = Hx;
        null !== qx && (clearTimeout(qx.timer), Hx === qx.line && (Kx = qx.replaced)), Fx.d.apply({
          middleTextLower: xx
        });
        const rx = setTimeout((() => {
          qx = null, Fx.d.get("middleTextLower") === xx && Fx.d.apply({
            middleTextLower: Kx
          })
        }), Dx.d);
        qx = {
          line: xx,
          replaced: Kx,
          timer: rx
        }
      }(Ex.line));
      Vx = xx.benefit, (0, Tx.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: xx.benefit
      });
      jx.NotificationProvider.showCustomPopup({
        body: Ex => (0, gx.jsx)(Ux, {
          popup: xx,
          closePopup: Ex
        }),
        middleScreenPopupClassName: "RankBenefitPopupPanel",
        disableExitButton: !0,
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Vx = null
      }))
    }
  },
  12038: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      d: () => Bx,
      f: () => Kx
    });
    const Kx = "Plugin|RankBenefits|Popup",
      rx = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      vx = 32,
      Bx = 4e3,
      ox = 200;

    function fx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const {
        benefit: Ex,
        titleKey: Hx,
        textKey: Kx,
        params: Bx,
        lapsed: fx,
        textKeyNoPurchase: cx,
        details: Tx,
        noteKey: px,
        onlyWhereSold: hx,
        limitLine: Px
      } = xx;
      if (Zx = Ex, !rx.includes(Zx) || "string" !== typeof Hx || "string" !== typeof Kx || "boolean" !== typeof fx) return null;
      var Zx;
      const jx = {};
      if ("object" === typeof Bx && null !== Bx)
        for (const [rx, vx] of Object.entries(Bx)) "string" !== typeof vx && "number" !== typeof vx || (jx[rx] = vx);
      const Yx = Array.isArray(Tx) ? Tx.filter((xx => "string" === typeof xx)).slice(0, vx) : [];
      return {
        benefit: Ex,
        titleKey: Hx,
        textKey: Kx,
        params: jx,
        lapsed: fx,
        ..."string" === typeof cx ? {
          textKeyNoPurchase: cx
        } : {},
        ...Yx.length > 0 ? {
          details: Yx
        } : {},
        ..."string" === typeof px ? {
          noteKey: px
        } : {},
        ...!0 === hx ? {
          onlyWhereSold: hx
        } : {},
        ..."string" === typeof Px && "" !== Px ? {
          limitLine: Px.slice(0, ox)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);