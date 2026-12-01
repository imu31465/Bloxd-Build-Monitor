export const id = 145;
export const ids = [145, 729];
export const modules = {
  7725: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Ze
    });
    var Be = Pe(1780),
      fe = Pe(1824),
      Ee = Pe(638),
      Ne = Pe(1814),
      Qe = Pe(4286),
      Fe = Pe(3201),
      ge = Pe(1702),
      Ue = Pe(1769),
      Ke = Pe(1272),
      ke = Pe(59),
      ie = Pe(1585),
      de = Pe(1456);

    function me(ee) {
      let {
        iconName: Me,
        iconCountPerGroup: Pe,
        animation: Be,
        midShowerStart: fe = !1,
        customClass: Ee
      } = ee;
      const [Ne, Qe] = (0, ke.useState)({});
      return (0, ke.useEffect)((() => {
        const ee = {};
        for (const Me of Array.from(Array(3).keys())) {
          ee[Me] = [];
          for (let Be = 0; Be < Pe; Be++) ee[Me].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (fe ? -1 : 1) + "s"
          })
        }
        Qe(ee)
      }), [Pe, fe]), (0, de.jsx)("div", {
        className: `IconShower IconShowerAnimation${Be} ${null!==Ee&&void 0!==Ee?Ee:""}`,
        children: Object.keys(Ne).map((ee => Ne[ee].map((Pe => (0, de.jsx)("div", {
          className: `Icon IconGroup${ee}`,
          style: {
            left: Pe.left,
            animationDelay: Pe.animationDelay
          },
          children: (0, de.jsx)(ie.c, {
            name: Me
          })
        }, Pe.left)))))
      })
    }
    var Oe = Pe(1355),
      Re = Pe(3416),
      ue = Pe(7729);

    function Ze() {
      var ee;
      const {
        t: Me
      } = (0, Oe.A)(), {
        pack: Pe
      } = (0, Be.A)(), {
        userContext: ke
      } = (0, Ke.c)();
      if (Pe) {
        const ee = Ne.e[Pe];
        if (null === ee || void 0 === ee || !ee.purchasable) return (0, de.jsx)(Ue.NavigatePreserveSearch, {
          to: "/"
        })
      } else if ((0, fe.s)(Date.now()) !== Ee.w) return (0, de.jsx)(ue.default, {});
      const Ze = Pe ? Ne.e[Pe] : null,
        Se = Pe ? Qe.j[(0, Fe.o)(Pe)] : null,
        re = void 0 !== (null === Ze || void 0 === Ze ? void 0 : Ze.characterSet) || null !== Ze && void 0 !== Ze && Ze.singleItem ? Ze.displayName : `${null!==(ee=null===Ze||void 0===Ze?void 0:Ze.displayName)&&void 0!==ee?ee:Pe} Pack`,
        Ie = Me((0, Re.l)(Ee.w.id).nameKey),
        De = Ze ? `Your ${re} is Ready!` : `Welcome To ${Ie}!`,
        be = Ze ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        ve = Ze ? !ke.getOwnedCosmeticPacks().includes(Pe) : !(0, Ee.c)(ke.getPlayerRanks()),
        ne = Ze ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${Ie} instantly, but it could take up to an hour to apply. If you don't have ${Ie} after an hour, contact help@bloxd.io.`;
      return (0, de.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [Se && (0, de.jsx)(Se, {}), !Ze && (0, de.jsx)(me, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, de.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: De
        }), (0, de.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: be
        }), ve && (0, de.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, de.jsx)(ie.c, {
            name: "circle-info"
          }), (0, de.jsx)("div", {
            children: ne
          })]
        }), (0, de.jsx)(Ue.LinkPreserveSearch, {
          to: "/",
          children: (0, de.jsx)(ge.o, {
            className: "PurchaseWelcomeContinue",
            children: Me("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);