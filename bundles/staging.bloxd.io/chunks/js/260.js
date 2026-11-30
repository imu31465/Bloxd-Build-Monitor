export const id = 260;
export const ids = [260];
export const modules = {
  38412: (ss, Qs, fs) => {
    fs.d(Qs, {
      showInterestPopup: () => Fs
    });
    fs(5690);
    var Ts = fs(53),
      ws = fs(1521),
      Ds = fs(5698),
      Ks = fs(5314),
      ls = fs(1357);

    function Fs() {
      const ss = {
        saved: !1
      };
      return ws.NotificationProvider.showCustomPopup({
        body: Qs => (0, ls.jsx)(vs, {
          onSave: fs => {
            ss.saved = !0, (0, Ks.m)(fs), Qs()
          },
          onSkip: Qs
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ss.saved || (0, Ks.n)("popup")
        }
      })
    }

    function vs(ss) {
      let {
        onSave: Qs,
        onSkip: fs
      } = ss;
      return (0, Ts.useEffect)((() => {
        (0, Ks.l)()
      }), []), (0, ls.jsx)(Ds.d, {
        onSave: Qs,
        onSkip: fs,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);