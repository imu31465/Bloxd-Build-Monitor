export const id = 224;
export const ids = [224, 225];
export const modules = {
  11645: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      openRankBenefitPopup: () => Ox
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(74),
      bx = gx(3802),
      Fx = gx(4244),
      fx = gx(730),
      zx = gx(1894),
      kx = gx(1812),
      sx = gx(2502),
      ax = gx(4356),
      wx = gx(1540),
      Nx = gx(1429),
      lx = gx(1648),
      Ix = gx(4191),
      cx = gx(1656),
      vx = gx(4251),
      dx = gx(3840),
      Yx = gx(1770),
      qx = gx(1369),
      hx = gx(4637),
      nx = gx(4611),
      ox = gx(2500),
      Lx = gx(2570),
      Tx = gx(3622),
      Cx = gx(4340),
      Hx = gx(4348),
      Bx = gx(11651),
      ex = gx(2431),
      Xx = gx(4788);
    let yx = null;
    var Dx = gx(1526);
    let Jx = null;
    const Qx = 4,
      Kx = "rankBenefitBuy";
    let Wx = !1;

    function tx(xx) {
      var px, gx;
      let {
        popup: Zx,
        closePopup: Bx
      } = xx;
      const {
        t: ex
      } = (0, Nx.D)(), {
        userContext: Xx
      } = (0, qx.c)(), yx = (0, ox.g)(), Jx = Xx.getPlayerRanks().includes(fx.d.rank), tx = (0, Ux.useRef)(Jx), [Ox, Vx] = (0, Ux.useState)(sx.subscriptionsSold), Mx = yx && (0, sx.subscriptionsSold)() && Ox, Gx = null !== (px = Zx.noteKey) && void 0 !== px ? px : yx ? function(xx) {
        return "homes" !== xx.benefit ? null : "rankBenefit:homeLockedTitle" === xx.titleKey ? "rankBenefit:homeLockedHint" : xx.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(Zx) : null, Sx = yx && (0, zx.g)(fx.d.id, Date.now()), ux = `rankBenefitPopup:${Zx.benefit}`, ix = yx ? Mx || !Sx ? "cancel" : "content" : "confirm";

      function rx() {
        Wx ? Bx() : ((0, wx.u)(Kx), Bx(), async function(xx, px) {
          Wx = !0;
          try {
            const gx = bx.k.id,
              Zx = await (0, vx.h)(gx, null, xx, px);
            if (!Zx) return;
            const Px = await Ix.premiumCurrencyWalletStore.purchase(gx, null, Zx, px);
            if (null !== Px) return Px === Fx.c.rankTierNotSold && (0, Cx.d)(gx), void lx.NotificationProvider.showAlertPopup({
              title: Px,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, kx.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, Hx.d)(gx)
          } finally {
            Wx = !1, (0, wx.q)(Kx)
          }
        }(((xx, px) => {
          (0, Tx.v)(Zx.benefit, "rankBenefitPopup"), (0, ax.e)(xx, px)
        }), ux))
      }
      return (0, Ux.useEffect)((() => {
        Jx && !tx.current && Bx(), tx.current = Jx
      }), [Jx, Bx]), (0, Dx.jsxs)(cx.h, {
        className: "RankBenefitPopup",
        title: Zx.titleKey,
        subtitle: yx ? Zx.textKey : null !== (gx = Zx.textKeyNoPurchase) && void 0 !== gx ? gx : Zx.textKey,
        textOpts: {
          title: Zx.params,
          subtitle: Zx.params
        },
        confirm: yx ? void 0 : {
          text: "general:ok",
          onClick: Bx
        },
        padStartsOn: ix,
        cancel: yx ? {
          text: "rankBenefit:notNow",
          onClick: Bx
        } : void 0,
        footer: yx && (0, Dx.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            Bx(), (0, Tx.v)(Zx.benefit, "rankBenefitPopup")
          },
          children: ex("rankBenefit:seeAllBenefits")
        }),
        children: [(0, Dx.jsx)(Lx.c, {
          className: "RankBenefitPopupLogo"
        }), Zx.details && (0, Dx.jsx)("ul", {
          className: Px()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: Zx.details.length > Qx
          }),
          children: Zx.details.map((xx => (0, Dx.jsx)("li", {
            children: xx
          }, xx)))
        }), Gx && (0, Dx.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: ex(Gx, Zx.params)
        }), yx && (0, Dx.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, Dx.jsx)(hx.b, {
            onOfferedChange: Vx,
            gold: !0,
            source: ux
          }), Sx && Mx && (0, Dx.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, Dx.jsx)(nx.e, {
              days: bx.k.product.days,
              price: bx.k.price,
              onClick: rx
            })
          }), Sx && !Mx && (0, Dx.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, Dx.jsxs)(Yx.j, {
              padDefaultFocus: "content" === ix,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: rx,
              children: [(0, Dx.jsx)("span", {
                className: "StoreCtaLabel",
                children: ex("store:buyDays", {
                  days: bx.k.product.days
                })
              }), (0, Dx.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, Dx.jsx)(dx.d, {
                  amount: bx.k.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function Ox(xx) {
      const px = function(xx, px, gx) {
        return null !== px || xx.onlyWhereSold && !gx() ? void 0 !== xx.limitLine && px !== xx.benefit ? {
          kind: "line",
          line: xx.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(xx, Jx, ox.c);
      if ("open" !== px.kind) return void("line" === px.kind && function(xx) {
        var px;
        Xx.d.addMessage({
          content: [xx]
        });
        const gx = null !== (px = ex.d.get("middleTextLower")) && void 0 !== px ? px : "";
        let Zx = gx;
        null !== yx && (clearTimeout(yx.timer), gx === yx.line && (Zx = yx.replaced)), ex.d.apply({
          middleTextLower: xx
        });
        const Px = setTimeout((() => {
          yx = null, ex.d.get("middleTextLower") === xx && ex.d.apply({
            middleTextLower: Zx
          })
        }), Bx.e);
        yx = {
          line: xx,
          replaced: Zx,
          timer: Px
        }
      }(px.line));
      Jx = xx.benefit, (0, kx.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: xx.benefit
      });
      lx.NotificationProvider.showCustomPopup({
        body: px => (0, Dx.jsx)(tx, {
          popup: xx,
          closePopup: px
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Jx = null
      }))
    }
  },
  11651: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      e: () => bx,
      f: () => Zx
    });
    const Zx = "Plugin|RankBenefits|Popup",
      Px = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      Ux = 32,
      bx = 4e3,
      Fx = 200;

    function fx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const {
        benefit: px,
        titleKey: gx,
        textKey: Zx,
        params: bx,
        lapsed: fx,
        textKeyNoPurchase: zx,
        details: kx,
        noteKey: sx,
        onlyWhereSold: ax,
        limitLine: wx
      } = xx;
      if (Nx = px, !Px.includes(Nx) || "string" !== typeof gx || "string" !== typeof Zx || "boolean" !== typeof fx) return null;
      var Nx;
      const lx = {};
      if ("object" === typeof bx && null !== bx)
        for (const [Px, Ux] of Object.entries(bx)) "string" !== typeof Ux && "number" !== typeof Ux || (lx[Px] = Ux);
      const Ix = Array.isArray(kx) ? kx.filter((xx => "string" === typeof xx)).slice(0, Ux) : [];
      return {
        benefit: px,
        titleKey: gx,
        textKey: Zx,
        params: lx,
        lapsed: fx,
        ..."string" === typeof zx ? {
          textKeyNoPurchase: zx
        } : {},
        ...Ix.length > 0 ? {
          details: Ix
        } : {},
        ..."string" === typeof sx ? {
          noteKey: sx
        } : {},
        ...!0 === ax ? {
          onlyWhereSold: ax
        } : {},
        ..."string" === typeof wx && "" !== wx ? {
          limitLine: wx.slice(0, Fx)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);