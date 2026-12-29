export const id = 333;
export const ids = [333];
export const modules = {
  43435: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Pk
    });
    Ck(43431);
    var Xk = Ck(62),
      Sk = Ck(2112),
      Tk = Ck(1510),
      wk = Ck(1874),
      ik = Ck(1502),
      Gk = Ck(7951),
      Vk = Ck(2079),
      Yk = Ck(1579);
    let dk;

    function uk() {
      var kk;
      void 0 === dk && (dk = null !== (kk = window.bloxdGiftCardCode) && void 0 !== kk ? kk : null, delete window.bloxdGiftCardCode);
      return dk
    }

    function Kk() {
      dk = null
    }
    var Qk = Ck(39935),
      Jk = Ck(1402);

    function Pk() {
      const {
        t: kk
      } = (0, Tk.D)(), [ek] = (0, Xk.useState)(uk);
      return (0, Xk.useEffect)((() => Kk), []), (0, Jk.jsxs)(Gk.f, {
        children: [(0, Jk.jsxs)("main", {
          className: "GiftCardPageBody GiftCardRedeemPage",
          children: [(0, Jk.jsx)("header", {
            className: "GiftCardPageHeader",
            children: (0, Jk.jsx)("h1", {
              className: "FullyFancyText",
              children: kk("giftCard:heading")
            })
          }), (0, Jk.jsx)(Yk.e, {
            level: 2,
            surface: "panel",
            className: "GiftCardRedeemPanel",
            children: (0, Jk.jsx)(Qk.b, {
              initialCode: ek,
              onSpend: () => {
                (0, Vk.navigatePreserveSearch)(Sk.j)
              }
            })
          })]
        }), (0, Jk.jsx)(wk.PopupHost, {}), ik.c]
      })
    }
  },
  43431: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);