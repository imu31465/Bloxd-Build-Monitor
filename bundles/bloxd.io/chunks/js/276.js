export const id = 276;
export const ids = [276];
export const modules = {
  38653: (kk, Rk, jk) => {
    jk.d(Rk, {
      showInterestPopup: () => yk
    });
    jk(7108);
    var rk = jk(76),
      Yk = jk(1828),
      Qk = jk(4553),
      wk = jk(7114),
      Tk = jk(6733),
      ck = jk(1413);

    function yk() {
      var kk;
      const Rk = {
        saved: !1
      };
      return Yk.NotificationProvider.showCustomPopup({
        body: kk => (0, ck.jsx)(Uk, {
          onSave: jk => {
            Rk.saved = !0, (0, Tk.m)(jk), kk()
          },
          onSkip: kk
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (kk = (0, Qk.n)()) || void 0 === kk ? void 0 : kk.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          Rk.saved || (0, Tk.p)("popup")
        }
      })
    }

    function Uk(kk) {
      let {
        onSave: Rk,
        onSkip: jk
      } = kk;
      return (0, rk.useEffect)((() => {
        (0, Tk.j)()
      }), []), (0, ck.jsx)(wk.d, {
        onSave: Rk,
        onSkip: jk,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);