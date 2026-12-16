export const id = 333;
export const ids = [333];
export const modules = {
  42371: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Zw
    });
    Uw(42367);
    var Fw = Uw(76),
      Dw = Uw(2059),
      uw = Uw(1527),
      jw = Uw(1813),
      pw = Uw(1524),
      ow = Uw(7301),
      Lw = Uw(2014),
      Kw = Uw(1597);
    let tw;

    function ew() {
      var ww;
      void 0 === tw && (tw = null !== (ww = window.bloxdGiftCardCode) && void 0 !== ww ? ww : null, delete window.bloxdGiftCardCode);
      return tw
    }

    function Qw() {
      tw = null
    }
    var hw = Uw(38396),
      Ew = Uw(1428);

    function Zw() {
      const {
        t: ww
      } = (0, uw.F)(), [Pw] = (0, Fw.useState)(ew);
      return (0, Fw.useEffect)((() => Qw), []), (0, Ew.jsxs)(ow.c, {
        children: [(0, Ew.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Ew.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Ew.jsx)("h1", {
              className: "FullyFancyText",
              children: ww("giftCard:heading")
            })
          }), (0, Ew.jsx)(Kw.d, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Ew.jsx)(hw.e, {
              initialCode: Pw,
              onSpend: () => {
                (0, Lw.navigatePreserveSearch)(Dw.j)
              }
            })
          })]
        }), (0, Ew.jsx)(jw.PopupHost, {}), pw.b]
      })
    }
  },
  42367: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);