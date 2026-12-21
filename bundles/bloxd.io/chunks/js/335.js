export const id = 335;
export const ids = [335];
export const modules = {
  42618: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Dk
    });
    jk(42611);
    var rk = jk(76),
      Yk = jk(2075),
      Qk = jk(1528),
      wk = jk(1828),
      Tk = jk(1525),
      ck = jk(7341),
      yk = jk(2034),
      Uk = jk(1606);
    let Ak;

    function Ck() {
      var kk;
      void 0 === Ak && (Ak = null !== (kk = window.bloxdGiftCardCode) && void 0 !== kk ? kk : null, delete window.bloxdGiftCardCode);
      return Ak
    }

    function Ek() {
      Ak = null
    }
    var Gk = jk(38958),
      Lk = jk(1413);

    function Dk() {
      const {
        t: kk
      } = (0, Qk.D)(), [Rk] = (0, rk.useState)(Ck);
      return (0, rk.useEffect)((() => Ek), []), (0, Lk.jsxs)(ck.e, {
        children: [(0, Lk.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Lk.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Lk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            })
          }), (0, Lk.jsx)(Uk.b, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Lk.jsx)(Gk.c, {
              initialCode: Rk,
              onSpend: () => {
                (0, yk.navigatePreserveSearch)(Yk.n)
              }
            })
          })]
        }), (0, Lk.jsx)(wk.PopupHost, {}), Tk.c]
      })
    }
  },
  42611: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);