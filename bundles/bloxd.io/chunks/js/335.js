export const id = 335;
export const ids = [335];
export const modules = {
  42385: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ue
    });
    Ne(42381);
    var Me = Ne(64),
      qe = Ne(2072),
      ye = Ne(1535),
      Ye = Ne(1834),
      te = Ne(1530),
      le = Ne(7371),
      se = Ne(2028),
      Qe = Ne(1623);
    let xe;

    function Re() {
      var ee;
      void 0 === xe && (xe = null !== (ee = window.bloxdGiftCardCode) && void 0 !== ee ? ee : null, delete window.bloxdGiftCardCode);
      return xe
    }

    function Le() {
      xe = null
    }
    var me = Ne(38758),
      he = Ne(1411);

    function ue() {
      const {
        t: ee
      } = (0, ye.D)(), [Pe] = (0, Me.useState)(Re);
      return (0, Me.useEffect)((() => Le), []), (0, he.jsxs)(le.c, {
        children: [(0, he.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, he.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, he.jsx)("h1", {
              className: "FullyFancyText",
              children: ee("giftCard:heading")
            })
          }), (0, he.jsx)(Qe.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, he.jsx)(me.c, {
              initialCode: Pe,
              onSpend: () => {
                (0, se.navigatePreserveSearch)(qe.h)
              }
            })
          })]
        }), (0, he.jsx)(Ye.PopupHost, {}), te.d]
      })
    }
  },
  42381: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);