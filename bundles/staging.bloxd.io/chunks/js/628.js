export const id = 628;
export const ids = [628];
export const modules = {
  55100: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      openRankBenefitPopup: () => Nx
    });
    var rx = Ox(64),
      Kx = Ox(701),
      hx = Ox(3260),
      cx = Ox(1662),
      Jx = Ox(1665),
      tx = Ox(1289),
      Sx = Ox(36035),
      Dx = Ox(35992),
      ox = Ox(3269),
      ix = Ox(3349),
      Xx = Ox(1484);
    let Ix = !1;

    function jx(xx) {
      var Hx;
      let {
        popup: Ox,
        closePopup: cx
      } = xx;
      const {
        userContext: Ix
      } = (0, tx.b)(), jx = (0, Dx.d)(), Nx = Ix.getPlayerRanks().includes(Kx.d.rank), Ax = (0, rx.useRef)(Nx), [fx, Tx] = (0, rx.useState)(hx.subscriptionsSold), ax = jx && (0, hx.subscriptionsSold)() && fx, Px = {
        text: "rankBenefit:buyHyperRank",
        onClick: () => {
          cx(), (0, ix.p)(Ox.benefit, "rankBenefitPopup")
        }
      };
      return (0, rx.useEffect)((() => {
        Nx && !Ax.current && cx(), Ax.current = Nx
      }), [Nx, cx]), (0, Xx.jsxs)(Jx.e, {
        className: "RankBenefitPopup",
        title: Ox.titleKey,
        subtitle: jx ? Ox.textKey : null !== (Hx = Ox.textKeyNoPurchase) && void 0 !== Hx ? Hx : Ox.textKey,
        textOpts: {
          title: Ox.params,
          subtitle: Ox.params
        },
        secondary: ax ? Px : void 0,
        confirm: jx ? ax ? void 0 : Px : {
          text: "general:ok",
          onClick: cx
        },
        padStartsOn: ax ? "cancel" : "confirm",
        cancel: jx ? {
          text: "rankBenefit:notNow",
          onClick: cx
        } : void 0,
        children: [(0, Xx.jsx)(ox.b, {
          className: "RankBenefitPopupLogo"
        }), Ox.details && (0, Xx.jsx)("ul", {
          className: "RankBenefitPopupDetails",
          children: Ox.details.map((xx => (0, Xx.jsx)("li", {
            children: xx
          }, xx)))
        }), jx && (0, Xx.jsx)("div", {
          className: "RankBenefitPopupSubscribe",
          children: (0, Xx.jsx)(Sx.e, {
            onOfferedChange: Tx,
            labelKey: Ox.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue"
          })
        })]
      })
    }

    function Nx(xx) {
      if (Ix || xx.onlyWhereSold && !(0, Dx.c)()) return;
      Ix = !0;
      cx.NotificationProvider.showCustomPopup({
        body: Hx => (0, Xx.jsx)(jx, {
          popup: xx,
          closePopup: Hx
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Ix = !1
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);