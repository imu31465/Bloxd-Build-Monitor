export const id = 144;
export const ids = [144];
export const modules = {
  7861: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Nx
    });
    var rx = Ox(1857),
      Kx = Ox(1892),
      hx = Ox(4374),
      cx = Ox(3273),
      Jx = Ox(1778),
      tx = Ox(1844),
      Sx = Ox(1289),
      Dx = Ox(64),
      ox = Ox(1641),
      ix = Ox(1484);

    function Xx(xx) {
      let {
        iconName: Hx,
        iconCountPerGroup: Ox,
        animation: rx,
        midShowerStart: Kx = !1,
        customClass: hx
      } = xx;
      const [cx, Jx] = (0, Dx.useState)({});
      return (0, Dx.useEffect)((() => {
        const xx = {};
        for (const Hx of Array.from(Array(3).keys())) {
          xx[Hx] = [];
          for (let rx = 0; rx < Ox; rx++) xx[Hx].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (Kx ? -1 : 1) + "s"
          })
        }
        Jx(xx)
      }), [Ox, Kx]), (0, ix.jsx)("div", {
        className: `IconShower IconShowerAnimation${rx} ${null!==hx&&void 0!==hx?hx:""}`,
        children: Object.keys(cx).map((xx => cx[xx].map((Ox => (0, ix.jsx)("div", {
          className: `Icon IconGroup${xx}`,
          style: {
            left: Ox.left,
            animationDelay: Ox.animationDelay
          },
          children: (0, ix.jsx)(ox.e, {
            name: Hx
          })
        }, Ox.left)))))
      })
    }
    var Ix = Ox(1360),
      jx = Ox(3269);

    function Nx() {
      var xx;
      const {
        t: Hx
      } = (0, Ix.D)(), {
        pack: Ox
      } = (0, rx.C)(), {
        userContext: Dx
      } = (0, Sx.b)();
      if (Ox) {
        const xx = Kx.d[Ox];
        if (null === xx || void 0 === xx || !xx.purchasable) return (0, ix.jsx)(tx.NavigatePreserveSearch, {
          to: "/"
        })
      }
      const Nx = Ox ? Kx.d[Ox] : null,
        Ax = Ox ? hx.i[(0, cx.j)(Ox)] : null,
        fx = void 0 !== (null === Nx || void 0 === Nx ? void 0 : Nx.characterSet) || null !== Nx && void 0 !== Nx && Nx.singleItem ? Nx.displayName : `${null!==(xx=null===Nx||void 0===Nx?void 0:Nx.displayName)&&void 0!==xx?xx:Ox} Pack`,
        Tx = Date.now(),
        ax = Hx((0, jx.o)(Tx).nameKey),
        Px = Nx ? `Your ${fx} is Ready!` : `Welcome To ${ax}!`,
        zx = Nx ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        Wx = Nx ? !Dx.getOwnedCosmeticPacks().includes(Ox) : !(0, jx.h)(Dx.getPlayerRanks(), Tx),
        Yx = Nx ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${ax} instantly, but it could take up to an hour to apply. If you don't have ${ax} after an hour, contact help@bloxd.io.`;
      return (0, ix.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [Ax && (0, ix.jsx)(Ax, {}), !Nx && (0, ix.jsx)(Xx, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, ix.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: Px
        }), (0, ix.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: zx
        }), Wx && (0, ix.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, ix.jsx)(ox.e, {
            name: "circle-info"
          }), (0, ix.jsx)("div", {
            children: Yx
          })]
        }), (0, ix.jsx)(tx.LinkPreserveSearch, {
          to: "/",
          children: (0, ix.jsx)(Jx.l, {
            className: "PurchaseWelcomeContinue",
            children: Hx("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);