export const id = 288;
export const ids = [288];
export const modules = {
  40289: (tt, pt, ht) => {
    ht.d(pt, {
      showInterestPopup: () => Gt
    });
    ht(6563);
    var Lt = ht(64),
      Rt = ht(1631),
      At = ht(6569),
      bt = ht(6115),
      Ut = ht(1504);

    function Gt() {
      const tt = {
        saved: !1
      };
      return Rt.NotificationProvider.showCustomPopup({
        body: pt => (0, Ut.jsx)(et, {
          onSave: ht => {
            tt.saved = !0, (0, bt.q)(ht), pt()
          },
          onSkip: pt
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          tt.saved || (0, bt.u)("popup")
        }
      })
    }

    function et(tt) {
      let {
        onSave: pt,
        onSkip: ht
      } = tt;
      return (0, Lt.useEffect)((() => {
        (0, bt.m)()
      }), []), (0, Ut.jsx)(At.b, {
        onSave: pt,
        onSkip: ht,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);