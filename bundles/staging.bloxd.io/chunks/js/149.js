export const id = 149;
export const ids = [149];
export const modules = {
  7510: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => eX
    });
    var fX = CX(1676),
      aX = CX(1711),
      nX = CX(4131),
      AX = CX(3248),
      oX = CX(1590),
      iX = CX(1665),
      LX = CX(1213),
      cX = CX(58),
      dX = CX(1482),
      hX = CX(1373);

    function PX(XX) {
      let {
        iconName: RX,
        iconCountPerGroup: CX,
        animation: fX,
        midShowerStart: aX = !1,
        customClass: nX
      } = XX;
      const [AX, oX] = (0, cX.useState)({});
      return (0, cX.useEffect)((() => {
        const XX = {};
        for (const RX of Array.from(Array(3).keys())) {
          XX[RX] = [];
          for (let fX = 0; fX < CX; fX++) XX[RX].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (aX ? -1 : 1) + "s"
          })
        }
        oX(XX)
      }), [CX, aX]), (0, hX.jsx)("div", {
        className: `IconShower IconShowerAnimation${fX} ${null!==nX&&void 0!==nX?nX:""}`,
        children: Object.keys(AX).map((XX => AX[XX].map((CX => (0, hX.jsx)("div", {
          className: `Icon IconGroup${XX}`,
          style: {
            left: CX.left,
            animationDelay: CX.animationDelay
          },
          children: (0, hX.jsx)(dX.c, {
            name: RX
          })
        }, CX.left)))))
      })
    }
    var GX = CX(1275),
      NX = CX(3326);

    function eX() {
      var XX;
      const {
        t: RX
      } = (0, GX.E)(), {
        pack: CX
      } = (0, fX.x)(), {
        userContext: cX
      } = (0, LX.e)();
      if (CX) {
        const XX = aX.c[CX];
        if (null === XX || void 0 === XX || !XX.purchasable) return (0, hX.jsx)(iX.NavigatePreserveSearch, {
          to: "/"
        })
      }
      const eX = CX ? aX.c[CX] : null,
        bX = CX ? nX.n[(0, AX.h)(CX)] : null,
        QX = void 0 !== (null === eX || void 0 === eX ? void 0 : eX.characterSet) || null !== eX && void 0 !== eX && eX.singleItem ? eX.displayName : `${null!==(XX=null===eX||void 0===eX?void 0:eX.displayName)&&void 0!==XX?XX:CX} Pack`,
        TX = Date.now(),
        uX = RX((0, NX.p)(TX).nameKey),
        jX = eX ? `Your ${QX} is Ready!` : `Welcome To ${uX}!`,
        SX = eX ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        zX = eX ? !cX.getOwnedCosmeticPacks().includes(CX) : !(0, NX.g)(cX.getPlayerRanks(), TX),
        WX = eX ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${uX} instantly, but it could take up to an hour to apply. If you don't have ${uX} after an hour, contact help@bloxd.io.`;
      return (0, hX.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [bX && (0, hX.jsx)(bX, {}), !eX && (0, hX.jsx)(PX, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, hX.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: jX
        }), (0, hX.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: SX
        }), zX && (0, hX.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, hX.jsx)(dX.c, {
            name: "circle-info"
          }), (0, hX.jsx)("div", {
            children: WX
          })]
        }), (0, hX.jsx)(iX.LinkPreserveSearch, {
          to: "/",
          children: (0, hX.jsx)(oX.n, {
            className: "PurchaseWelcomeContinue",
            children: RX("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);