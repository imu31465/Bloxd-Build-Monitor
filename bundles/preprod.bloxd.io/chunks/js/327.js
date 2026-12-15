export const id = 327;
export const ids = [327];
export const modules = {
  42478: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => rD
    });
    FD(42475);
    var kD = FD(66),
      sD = FD(1976),
      UD = FD(1447),
      xD = FD(1748),
      dD = FD(1442),
      uD = FD(7034),
      pD = FD(1942),
      zD = FD(1530);
    let jD;

    function tD() {
      var DD;
      void 0 === jD && (jD = null !== (DD = window.bloxdGiftCardCode) && void 0 !== DD ? DD : null, delete window.bloxdGiftCardCode);
      return jD
    }

    function eD() {
      jD = null
    }
    var yD = FD(38424),
      hD = FD(1349);

    function rD() {
      const {
        t: DD
      } = (0, UD.I)(), [JD] = (0, kD.useState)(tD);
      return (0, kD.useEffect)((() => eD), []), (0, hD.jsxs)(uD.d, {
        children: [(0, hD.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, hD.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, hD.jsx)("h1", {
              className: "FullyFancyText",
              children: DD("giftCard:heading")
            })
          }), (0, hD.jsx)(zD.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, hD.jsx)(yD.c, {
              initialCode: JD,
              onSpend: () => {
                (0, pD.navigatePreserveSearch)(sD.j)
              }
            })
          })]
        }), (0, hD.jsx)(xD.PopupHost, {}), dD.e]
      })
    }
  },
  42475: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);