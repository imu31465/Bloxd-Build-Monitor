export const id = 283;
export const ids = [283];
export const modules = {
  40092: (ff, tf, If) => {
    If.d(tf, {
      showInterestPopup: () => af
    });
    If(6378);
    var bf = If(77),
      ef = If(1641),
      Lf = If(6386),
      nf = If(6041),
      Ef = If(1474);

    function af() {
      const ff = {
        saved: !1
      };
      return ef.NotificationProvider.showCustomPopup({
        body: tf => (0, Ef.jsx)(df, {
          onSave: If => {
            ff.saved = !0, (0, nf.j)(If), tf()
          },
          onSkip: tf
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ff.saved || (0, nf.n)("popup")
        }
      })
    }

    function df(ff) {
      let {
        onSave: tf,
        onSkip: If
      } = ff;
      return (0, bf.useEffect)((() => {
        (0, nf.i)()
      }), []), (0, Ef.jsx)(Lf.d, {
        onSave: tf,
        onSkip: If,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);