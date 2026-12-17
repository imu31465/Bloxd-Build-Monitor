export const id = 335;
export const ids = [335];
export const modules = {
  42812: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => aU
    });
    eU(42804);
    var nU = eU(70),
      FU = eU(2083),
      OU = eU(1527),
      pU = eU(1853),
      KU = eU(1523),
      TU = eU(7474),
      wU = eU(2037),
      qU = eU(1621);
    let uU;

    function AU() {
      var UU;
      void 0 === uU && (uU = null !== (UU = window.bloxdGiftCardCode) && void 0 !== UU ? UU : null, delete window.bloxdGiftCardCode);
      return uU
    }

    function lU() {
      uU = null
    }
    var JU = eU(39232),
      WU = eU(1435);

    function aU() {
      const {
        t: UU
      } = (0, OU.P)(), [jU] = (0, nU.useState)(AU);
      return (0, nU.useEffect)((() => lU), []), (0, WU.jsxs)(TU.c, {
        children: [(0, WU.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, WU.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, WU.jsx)("h1", {
              className: "FullyFancyText",
              children: UU("giftCard:heading")
            })
          }), (0, WU.jsx)(qU.c, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, WU.jsx)(JU.d, {
              initialCode: jU,
              onSpend: () => {
                (0, wU.navigatePreserveSearch)(FU.h)
              }
            })
          })]
        }), (0, WU.jsx)(pU.PopupHost, {}), KU.c]
      })
    }
  },
  42804: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);