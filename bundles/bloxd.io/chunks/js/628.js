export const id = 628;
export const ids = [628];
export const modules = {
  54580: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      openRankBenefitPopup: () => Ms
    });
    var Ts = fs(53),
      ws = fs(622),
      Ds = fs(3089),
      Ks = fs(1521),
      ls = fs(1524),
      Fs = fs(1183),
      vs = fs(35787),
      Us = fs(35740),
      Hs = fs(3108),
      as = fs(3206),
      Bs = fs(1357);
    let Os = !1;

    function As(ss) {
      var Qs;
      let {
        popup: fs,
        closePopup: Ks
      } = ss;
      const {
        userContext: Os
      } = (0, Fs.e)(), As = (0, Us.h)(), Ms = Os.getPlayerRanks().includes(ws.d.rank), ys = (0, Ts.useRef)(Ms), [es, ns] = (0, Ts.useState)(Ds.subscriptionsSold), Ns = As && (0, Ds.subscriptionsSold)() && es, cs = {
        text: "rankBenefit:buyHyperRank",
        onClick: () => {
          Ks(), (0, as.l)(fs.benefit, "rankBenefitPopup")
        }
      };
      return (0, Ts.useEffect)((() => {
        Ms && !ys.current && Ks(), ys.current = Ms
      }), [Ms, Ks]), (0, Bs.jsxs)(ls.h, {
        className: "RankBenefitPopup",
        title: fs.titleKey,
        subtitle: As ? fs.textKey : null !== (Qs = fs.textKeyNoPurchase) && void 0 !== Qs ? Qs : fs.textKey,
        textOpts: {
          title: fs.params,
          subtitle: fs.params
        },
        secondary: Ns ? cs : void 0,
        confirm: As ? Ns ? void 0 : cs : {
          text: "general:ok",
          onClick: Ks
        },
        padStartsOn: Ns ? "cancel" : "confirm",
        cancel: As ? {
          text: "rankBenefit:notNow",
          onClick: Ks
        } : void 0,
        children: [(0, Bs.jsx)(Hs.e, {
          className: "RankBenefitPopupLogo"
        }), fs.details && (0, Bs.jsx)("ul", {
          className: "RankBenefitPopupDetails",
          children: fs.details.map((ss => (0, Bs.jsx)("li", {
            children: ss
          }, ss)))
        }), As && (0, Bs.jsx)("div", {
          className: "RankBenefitPopupSubscribe",
          children: (0, Bs.jsx)(vs.c, {
            onOfferedChange: ns,
            labelKey: fs.lapsed ? "rankBenefit:resubscribe" : "payments:subscribeContinue"
          })
        })]
      })
    }

    function Ms(ss) {
      if (Os || ss.onlyWhereSold && !(0, Us.e)()) return;
      Os = !0;
      Ks.NotificationProvider.showCustomPopup({
        body: Qs => (0, Bs.jsx)(As, {
          popup: ss,
          closePopup: Qs
        }),
        unlockPointerKey: "rankBenefitPopup"
      }).getResult().finally((() => {
        Os = !1
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);