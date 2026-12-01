export const id = 145;
export const ids = [145, 729];
export const modules = {
  7868: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => RF
    });
    var HF = pF(1742),
      oF = pF(1781),
      vF = pF(619),
      WF = pF(1775),
      tF = pF(4362),
      KF = pF(3173),
      zF = pF(1665),
      CF = pF(1730),
      qF = pF(1247),
      gF = pF(51),
      iF = pF(1550),
      lF = pF(1429);

    function sF(FF) {
      let {
        iconName: jF,
        iconCountPerGroup: pF,
        animation: HF,
        midShowerStart: oF = !1,
        customClass: vF
      } = FF;
      const [WF, tF] = (0, gF.useState)({});
      return (0, gF.useEffect)((() => {
        const FF = {};
        for (const jF of Array.from(Array(3).keys())) {
          FF[jF] = [];
          for (let HF = 0; HF < pF; HF++) FF[jF].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (oF ? -1 : 1) + "s"
          })
        }
        tF(FF)
      }), [pF, oF]), (0, lF.jsx)("div", {
        className: `IconShower IconShowerAnimation${HF} ${null!==vF&&void 0!==vF?vF:""}`,
        children: Object.keys(WF).map((FF => WF[FF].map((pF => (0, lF.jsx)("div", {
          className: `Icon IconGroup${FF}`,
          style: {
            left: pF.left,
            animationDelay: pF.animationDelay
          },
          children: (0, lF.jsx)(iF.e, {
            name: jF
          })
        }, pF.left)))))
      })
    }
    var ZF = pF(1314),
      yF = pF(3412),
      JF = pF(7870);

    function RF() {
      var FF;
      const {
        t: jF
      } = (0, ZF.C)(), {
        pack: pF
      } = (0, HF.v)(), {
        userContext: gF
      } = (0, qF.c)();
      if (pF) {
        const FF = WF.c[pF];
        if (null === FF || void 0 === FF || !FF.purchasable) return (0, lF.jsx)(CF.NavigatePreserveSearch, {
          to: "/"
        })
      } else if ((0, oF.j)(Date.now()) !== vF.v) return (0, lF.jsx)(JF.default, {});
      const RF = pF ? WF.c[pF] : null,
        DF = pF ? tF.k[(0, KF.n)(pF)] : null,
        hF = void 0 !== (null === RF || void 0 === RF ? void 0 : RF.characterSet) || null !== RF && void 0 !== RF && RF.singleItem ? RF.displayName : `${null!==(FF=null===RF||void 0===RF?void 0:RF.displayName)&&void 0!==FF?FF:pF} Pack`,
        bF = jF((0, yF.j)(vF.v.id).nameKey),
        OF = RF ? `Your ${hF} is Ready!` : `Welcome To ${bF}!`,
        YF = RF ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        XF = RF ? !gF.getOwnedCosmeticPacks().includes(pF) : !(0, vF.d)(gF.getPlayerRanks()),
        QF = RF ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${bF} instantly, but it could take up to an hour to apply. If you don't have ${bF} after an hour, contact help@bloxd.io.`;
      return (0, lF.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [DF && (0, lF.jsx)(DF, {}), !RF && (0, lF.jsx)(sF, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, lF.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: OF
        }), (0, lF.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: YF
        }), XF && (0, lF.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, lF.jsx)(iF.e, {
            name: "circle-info"
          }), (0, lF.jsx)("div", {
            children: QF
          })]
        }), (0, lF.jsx)(CF.LinkPreserveSearch, {
          to: "/",
          children: (0, lF.jsx)(zF.l, {
            className: "PurchaseWelcomeContinue",
            children: jF("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);