export const id = 280;
export const ids = [280];
export const modules = {
  39466: (ss, ds, xs) => {
    xs.d(ds, {
      showInterestPopup: () => rs
    });
    xs(6055);
    var fs = xs(66),
      Bs = xs(1636),
      Gs = xs(6057),
      Ys = xs(5627),
      Xs = xs(1518);

    function rs() {
      const ss = {
        saved: !1
      };
      return Bs.NotificationProvider.showCustomPopup({
        body: ds => (0, Xs.jsx)(Es, {
          onSave: xs => {
            ss.saved = !0, (0, Ys.p)(xs), ds()
          },
          onSkip: ds
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ss.saved || (0, Ys.s)("popup")
        }
      })
    }

    function Es(ss) {
      let {
        onSave: ds,
        onSkip: xs
      } = ss;
      return (0, fs.useEffect)((() => {
        (0, Ys.l)()
      }), []), (0, Xs.jsx)(Gs.e, {
        onSave: ds,
        onSkip: xs,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);