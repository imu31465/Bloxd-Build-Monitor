export const id = 323;
export const ids = [323];
export const modules = {
  42809: (kk, ek, Ck) => {
    Ck.d(ek, {
      showInterestPopup: () => Gk
    });
    Ck(7794);
    var Xk = Ck(62),
      Sk = Ck(1874),
      Tk = Ck(7801),
      wk = Ck(7422),
      ik = Ck(1402);

    function Gk() {
      const kk = {
        saved: !1
      };
      return Sk.NotificationProvider.showCustomPopup({
        body: ek => (0, ik.jsx)(Vk, {
          onSave: Ck => {
            kk.saved = !0, (0, wk.l)(Ck), ek()
          },
          onSkip: ek
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          kk.saved || (0, wk.m)("popup")
        }
      })
    }

    function Vk(kk) {
      let {
        onSave: ek,
        onSkip: Ck
      } = kk;
      return (0, Xk.useEffect)((() => {
        (0, wk.i)()
      }), []), (0, ik.jsx)(Tk.e, {
        onSave: ek,
        onSkip: Ck,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);