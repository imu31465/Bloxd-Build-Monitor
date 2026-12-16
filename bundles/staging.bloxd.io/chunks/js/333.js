export const id = 333;
export const ids = [333];
export const modules = {
  42822: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => LI
    });
    iI(42815);
    var pI = iI(66),
      rI = iI(2121),
      mI = iI(1566),
      EI = iI(1857),
      gI = iI(1562),
      wI = iI(7378),
      MI = iI(2083),
      uI = iI(1639);
    let xI;

    function kI() {
      var II;
      void 0 === xI && (xI = null !== (II = window.bloxdGiftCardCode) && void 0 !== II ? II : null, delete window.bloxdGiftCardCode);
      return xI
    }

    function eI() {
      xI = null
    }
    var PI = iI(38759),
      DI = iI(1453);

    function LI() {
      const {
        t: II
      } = (0, mI.D)(), [JI] = (0, pI.useState)(kI);
      return (0, pI.useEffect)((() => eI), []), (0, DI.jsxs)(wI.c, {
        children: [(0, DI.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, DI.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, DI.jsx)("h1", {
              className: "FullyFancyText",
              children: II("giftCard:heading")
            })
          }), (0, DI.jsx)(uI.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, DI.jsx)(PI.e, {
              initialCode: JI,
              onSpend: () => {
                (0, MI.navigatePreserveSearch)(rI.j)
              }
            })
          })]
        }), (0, DI.jsx)(EI.PopupHost, {}), gI.b]
      })
    }
  },
  42815: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);