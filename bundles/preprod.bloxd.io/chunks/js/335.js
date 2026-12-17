export const id = 335;
export const ids = [335];
export const modules = {
  42454: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => xO
    });
    MO(42446);
    var TO = MO(63),
      SO = MO(2037),
      HO = MO(1489),
      IO = MO(1804),
      uO = MO(1487),
      kO = MO(7290),
      aO = MO(2005),
      QO = MO(1564);
    let LO;

    function gO() {
      var OO;
      void 0 === LO && (LO = null !== (OO = window.bloxdGiftCardCode) && void 0 !== OO ? OO : null, delete window.bloxdGiftCardCode);
      return LO
    }

    function zO() {
      LO = null
    }
    var EO = MO(38793),
      PO = MO(1386);

    function xO() {
      const {
        t: OO
      } = (0, HO.E)(), [DO] = (0, TO.useState)(gO);
      return (0, TO.useEffect)((() => zO), []), (0, PO.jsxs)(kO.d, {
        children: [(0, PO.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, PO.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, PO.jsx)("h1", {
              className: "FullyFancyText",
              children: OO("giftCard:heading")
            })
          }), (0, PO.jsx)(QO.b, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, PO.jsx)(EO.b, {
              initialCode: DO,
              onSpend: () => {
                (0, aO.navigatePreserveSearch)(SO.l)
              }
            })
          })]
        }), (0, PO.jsx)(IO.PopupHost, {}), uO.c]
      })
    }
  },
  42446: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);