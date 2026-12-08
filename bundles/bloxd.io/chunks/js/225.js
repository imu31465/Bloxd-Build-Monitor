export const id = 225;
export const ids = [225, 226];
export const modules = {
  11635: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      openRankBenefitPopup: () => eP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(71),
      SP = RP(3782),
      GP = RP(4275),
      lP = RP(741),
      wP = RP(1925),
      IP = RP(1826),
      gP = RP(2492),
      jP = RP(4391),
      vP = RP(1548),
      yP = RP(1442),
      zP = RP(1658),
      pP = RP(4214),
      xP = RP(1664),
      LP = RP(4278),
      HP = RP(3825),
      ZP = RP(1784),
      nP = RP(1357),
      DP = RP(4693),
      TP = RP(4664),
      hP = RP(2486),
      aP = RP(2563),
      YP = RP(3614),
      iP = RP(4381),
      WP = RP(4384),
      mP = RP(11639),
      OP = RP(2437),
      rP = RP(4859);
    let XP = null;
    var oP = RP(1536);
    let NP = null;
    const cP = 4,
      FP = "rankBenefitBuy";
    let kP = !1;

    function qP(PP) {
      var JP, RP;
      let {
        popup: AP,
        closePopup: mP
      } = PP;
      const {
        t: OP
      } = (0, yP.A)(), {
        userContext: rP
      } = (0, nP.e)(), XP = (0, hP.e)(), NP = rP.getPlayerRanks().includes(lP.e.rank), qP = (0, sP.useRef)(NP), [eP, dP] = (0, sP.useState)(gP.subscriptionsSold), KP = XP && (0, gP.subscriptionsSold)() && eP, BP = null !== (JP = AP.noteKey) && void 0 !== JP ? JP : XP ? function(PP) {
        return "homes" !== PP.benefit ? null : "rankBenefit:homeLockedTitle" === PP.titleKey ? "rankBenefit:homeLockedHint" : PP.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
      }(AP) : null, QP = XP && (0, wP.e)(lP.e.id, Date.now()), CP = `rankBenefitPopup:${AP.benefit}`, MP = XP ? KP || !QP ? "cancel" : "content" : "confirm";

      function UP() {
        kP ? mP() : ((0, vP.q)(FP), mP(), async function(PP, JP) {
          kP = !0;
          try {
            const RP = SP.l.id,
              AP = await (0, LP.e)(RP, null, PP, JP);
            if (!AP) return;
            const fP = await pP.premiumCurrencyWalletStore.purchase(RP, null, AP, JP);
            if (null !== fP) return fP === GP.b.rankTierNotSold && (0, iP.d)(RP), void zP.NotificationProvider.showAlertPopup({
              title: fP,
              confirmText: "general:ok",
              unlockPointerKey: "rankBenefitBuyFailed"
            });
            (0, IP.reportAnalyticsClick)({
              id: "store.purchase_done",
              value: "self:superRank"
            }), (0, WP.b)(RP)
          } finally {
            kP = !1, (0, vP.p)(FP)
          }
        }(((PP, JP) => {
          (0, YP.m)(AP.benefit, "rankBenefitPopup"), (0, jP.e)(PP, JP)
        }), CP))
      }
      return (0, sP.useEffect)((() => {
        NP && !qP.current && mP(), qP.current = NP
      }), [NP, mP]), (0, oP.jsxs)(xP.j, {
        className: "RankBenefitPopup",
        title: AP.titleKey,
        subtitle: XP ? AP.textKey : null !== (RP = AP.textKeyNoPurchase) && void 0 !== RP ? RP : AP.textKey,
        textOpts: {
          title: AP.params,
          subtitle: AP.params
        },
        confirm: XP ? void 0 : {
          text: "general:ok",
          onClick: mP
        },
        padStartsOn: MP,
        cancel: XP ? {
          text: "rankBenefit:notNow",
          onClick: mP
        } : void 0,
        footer: XP && (0, oP.jsx)("button", {
          type: "button",
          className: "RankBenefitPopupAllBenefits",
          onClick: () => {
            mP(), (0, YP.m)(AP.benefit, "rankBenefitPopup")
          },
          children: OP("rankBenefit:seeAllBenefits")
        }),
        children: [(0, oP.jsx)(aP.d, {
          className: "RankBenefitPopupLogo"
        }), AP.details && (0, oP.jsx)("ul", {
          className: fP()("RankBenefitPopupDetails", {
            RankBenefitPopupDetailsColumns: AP.details.length > cP
          }),
          children: AP.details.map((PP => (0, oP.jsx)("li", {
            children: PP
          }, PP)))
        }), BP && (0, oP.jsx)("p", {
          className: "RankBenefitPopupNote",
          children: OP(BP, AP.params)
        }), XP && (0, oP.jsxs)("div", {
          className: "RankBenefitPopupSubscribe",
          children: [(0, oP.jsx)(DP.e, {
            onOfferedChange: dP,
            gold: !0,
            source: CP
          }), QP && KP && (0, oP.jsx)("div", {
            className: "RankBenefitPopupOneOff",
            children: (0, oP.jsx)(TP.b, {
              days: SP.l.product.days,
              price: SP.l.price,
              onClick: UP
            })
          }), QP && !KP && (0, oP.jsx)("div", {
            className: "StoreCta RankBenefitPopupBuy",
            children: (0, oP.jsxs)(ZP.f, {
              padDefaultFocus: "content" === MP,
              touchPressOn: "pointerup",
              analyticsClick: {
                id: "store.buy",
                value: "superRank"
              },
              onClick: UP,
              children: [(0, oP.jsx)("span", {
                className: "StoreCtaLabel",
                children: OP("store:buyDays", {
                  days: SP.l.product.days
                })
              }), (0, oP.jsxs)("span", {
                className: "StoreCtaPrice",
                children: ["\xb7", (0, oP.jsx)(HP.c, {
                  amount: SP.l.price
                })]
              })]
            })
          })]
        })]
      })
    }

    function eP(PP) {
      const JP = function(PP, JP, RP) {
        return null !== JP || PP.onlyWhereSold && !RP() ? void 0 !== PP.limitLine && JP !== PP.benefit ? {
          kind: "line",
          line: PP.limitLine
        } : {
          kind: "drop"
        } : {
          kind: "open"
        }
      }(PP, NP, hP.c);
      if ("open" !== JP.kind) return void("line" === JP.kind && function(PP) {
        var JP;
        rP.b.addMessage({
          content: [PP]
        });
        const RP = null !== (JP = OP.b.get("middleTextLower")) && void 0 !== JP ? JP : "";
        let AP = RP;
        null !== XP && (clearTimeout(XP.timer), RP === XP.line && (AP = XP.replaced)), OP.b.apply({
          middleTextLower: PP
        });
        const fP = setTimeout((() => {
          XP = null, OP.b.get("middleTextLower") === PP && OP.b.apply({
            middleTextLower: AP
          })
        }), mP.g);
        XP = {
          line: PP,
          replaced: AP,
          timer: fP
        }
      }(JP.line));
      NP = PP.benefit, (0, IP.reportAnalyticsClick)({
        id: "rank_benefit.shown",
        value: PP.benefit
      });
      zP.NotificationProvider.showCustomPopup({
        body: JP => (0, oP.jsx)(qP, {
          popup: PP,
          closePopup: JP
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        NP = null
      }))
    }
  },
  11639: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      g: () => SP,
      k: () => AP
    });
    const AP = "Plugin|RankBenefits|Popup",
      fP = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      sP = 32,
      SP = 4e3,
      GP = 200;

    function lP(PP) {
      if ("object" !== typeof PP || null === PP) return null;
      const {
        benefit: JP,
        titleKey: RP,
        textKey: AP,
        params: SP,
        lapsed: lP,
        textKeyNoPurchase: wP,
        details: IP,
        noteKey: gP,
        onlyWhereSold: jP,
        limitLine: vP
      } = PP;
      if (yP = JP, !fP.includes(yP) || "string" !== typeof RP || "string" !== typeof AP || "boolean" !== typeof lP) return null;
      var yP;
      const zP = {};
      if ("object" === typeof SP && null !== SP)
        for (const [fP, sP] of Object.entries(SP)) "string" !== typeof sP && "number" !== typeof sP || (zP[fP] = sP);
      const pP = Array.isArray(IP) ? IP.filter((PP => "string" === typeof PP)).slice(0, sP) : [];
      return {
        benefit: JP,
        titleKey: RP,
        textKey: AP,
        params: zP,
        lapsed: lP,
        ..."string" === typeof wP ? {
          textKeyNoPurchase: wP
        } : {},
        ...pP.length > 0 ? {
          details: pP
        } : {},
        ..."string" === typeof gP ? {
          noteKey: gP
        } : {},
        ...!0 === jP ? {
          onlyWhereSold: jP
        } : {},
        ..."string" === typeof vP && "" !== vP ? {
          limitLine: vP.slice(0, GP)
        } : {}
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);