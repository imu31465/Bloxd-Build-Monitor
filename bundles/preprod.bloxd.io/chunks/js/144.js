export const id = 144;
export const ids = [144];
export const modules = {
  7768: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => yC
    });
    var oC = lC(1767),
      aC = lC(1803),
      PC = lC(4313),
      AC = lC(3229),
      KC = lC(1700),
      LC = lC(1763),
      vC = lC(1228),
      bC = lC(81),
      cC = lC(1581),
      hC = lC(1431);

    function kC(CC) {
      let {
        iconName: DC,
        iconCountPerGroup: lC,
        animation: oC,
        midShowerStart: aC = !1,
        customClass: PC
      } = CC;
      const [AC, KC] = (0, bC.useState)({});
      return (0, bC.useEffect)((() => {
        const CC = {};
        for (const DC of Array.from(Array(3).keys())) {
          CC[DC] = [];
          for (let oC = 0; oC < lC; oC++) CC[DC].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (aC ? -1 : 1) + "s"
          })
        }
        KC(CC)
      }), [lC, aC]), (0, hC.jsx)("div", {
        className: `IconShower IconShowerAnimation${oC} ${null!==PC&&void 0!==PC?PC:""}`,
        children: Object.keys(AC).map((CC => AC[CC].map((lC => (0, hC.jsx)("div", {
          className: `Icon IconGroup${CC}`,
          style: {
            left: lC.left,
            animationDelay: lC.animationDelay
          },
          children: (0, hC.jsx)(cC.b, {
            name: DC
          })
        }, lC.left)))))
      })
    }
    var QC = lC(1312),
      rC = lC(3221);

    function yC() {
      var CC;
      const {
        t: DC
      } = (0, QC.E)(), {
        pack: lC
      } = (0, oC.z)(), {
        userContext: bC
      } = (0, vC.b)();
      if (lC) {
        const CC = aC.e[lC];
        if (null === CC || void 0 === CC || !CC.purchasable) return (0, hC.jsx)(LC.NavigatePreserveSearch, {
          to: "/"
        })
      }
      const yC = lC ? aC.e[lC] : null,
        iC = lC ? PC.p[(0, AC.k)(lC)] : null,
        XC = void 0 !== (null === yC || void 0 === yC ? void 0 : yC.characterSet) || null !== yC && void 0 !== yC && yC.singleItem ? yC.displayName : `${null!==(CC=null===yC||void 0===yC?void 0:yC.displayName)&&void 0!==CC?CC:lC} Pack`,
        RC = Date.now(),
        EC = DC((0, rC.r)(RC).nameKey),
        xC = yC ? `Your ${XC} is Ready!` : `Welcome To ${EC}!`,
        nC = yC ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        wC = yC ? !bC.getOwnedCosmeticPacks().includes(lC) : !(0, rC.f)(bC.getPlayerRanks(), RC),
        uC = yC ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${EC} instantly, but it could take up to an hour to apply. If you don't have ${EC} after an hour, contact help@bloxd.io.`;
      return (0, hC.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [iC && (0, hC.jsx)(iC, {}), !yC && (0, hC.jsx)(kC, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, hC.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: xC
        }), (0, hC.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: nC
        }), wC && (0, hC.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, hC.jsx)(cC.b, {
            name: "circle-info"
          }), (0, hC.jsx)("div", {
            children: uC
          })]
        }), (0, hC.jsx)(LC.LinkPreserveSearch, {
          to: "/",
          children: (0, hC.jsx)(KC.k, {
            className: "PurchaseWelcomeContinue",
            children: DC("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);