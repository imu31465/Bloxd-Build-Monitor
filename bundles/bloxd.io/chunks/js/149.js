export const id = 149;
export const ids = [149];
export const modules = {
  7610: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => gJ
    });
    var eJ = cJ(1623),
      sJ = cJ(1656),
      nJ = cJ(4208),
      WJ = cJ(3255),
      PJ = cJ(1536),
      xJ = cJ(1610),
      FJ = cJ(1138),
      iJ = cJ(45),
      hJ = cJ(1409),
      SJ = cJ(1317);

    function RJ(JJ) {
      let {
        iconName: ZJ,
        iconCountPerGroup: cJ,
        animation: eJ,
        midShowerStart: sJ = !1,
        customClass: nJ
      } = JJ;
      const [WJ, PJ] = (0, iJ.useState)({});
      return (0, iJ.useEffect)((() => {
        const JJ = {};
        for (const ZJ of Array.from(Array(3).keys())) {
          JJ[ZJ] = [];
          for (let eJ = 0; eJ < cJ; eJ++) JJ[ZJ].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (sJ ? -1 : 1) + "s"
          })
        }
        PJ(JJ)
      }), [cJ, sJ]), (0, SJ.jsx)("div", {
        className: `IconShower IconShowerAnimation${eJ} ${null!==nJ&&void 0!==nJ?nJ:""}`,
        children: Object.keys(WJ).map((JJ => WJ[JJ].map((cJ => (0, SJ.jsx)("div", {
          className: `Icon IconGroup${JJ}`,
          style: {
            left: cJ.left,
            animationDelay: cJ.animationDelay
          },
          children: (0, SJ.jsx)(hJ.e, {
            name: ZJ
          })
        }, cJ.left)))))
      })
    }
    var CJ = cJ(1201),
      tJ = cJ(3334);

    function gJ() {
      var JJ;
      const {
        t: ZJ
      } = (0, CJ.y)(), {
        pack: cJ
      } = (0, eJ.y)(), {
        userContext: iJ
      } = (0, FJ.b)();
      if (cJ) {
        const JJ = sJ.d[cJ];
        if (null === JJ || void 0 === JJ || !JJ.purchasable) return (0, SJ.jsx)(xJ.NavigatePreserveSearch, {
          to: "/"
        })
      }
      const gJ = cJ ? sJ.d[cJ] : null,
        pJ = cJ ? nJ.i[(0, WJ.n)(cJ)] : null,
        qJ = void 0 !== (null === gJ || void 0 === gJ ? void 0 : gJ.characterSet) || null !== gJ && void 0 !== gJ && gJ.singleItem ? gJ.displayName : `${null!==(JJ=null===gJ||void 0===gJ?void 0:gJ.displayName)&&void 0!==JJ?JJ:cJ} Pack`,
        jJ = Date.now(),
        IJ = ZJ((0, tJ.w)(jJ).nameKey),
        wJ = gJ ? `Your ${qJ} is Ready!` : `Welcome To ${IJ}!`,
        LJ = gJ ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        AJ = gJ ? !iJ.getOwnedCosmeticPacks().includes(cJ) : !(0, tJ.n)(iJ.getPlayerRanks(), jJ),
        bJ = gJ ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${IJ} instantly, but it could take up to an hour to apply. If you don't have ${IJ} after an hour, contact help@bloxd.io.`;
      return (0, SJ.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [pJ && (0, SJ.jsx)(pJ, {}), !gJ && (0, SJ.jsx)(RJ, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, SJ.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: wJ
        }), (0, SJ.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: LJ
        }), AJ && (0, SJ.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, SJ.jsx)(hJ.e, {
            name: "circle-info"
          }), (0, SJ.jsx)("div", {
            children: bJ
          })]
        }), (0, SJ.jsx)(xJ.LinkPreserveSearch, {
          to: "/",
          children: (0, SJ.jsx)(PJ.o, {
            className: "PurchaseWelcomeContinue",
            children: ZJ("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);