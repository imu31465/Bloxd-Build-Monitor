export const id = 279;
export const ids = [279];
export const modules = {
  39358: (ss, Cs, ts) => {
    ts.d(Cs, {
      showInterestPopup: () => zs
    });
    ts(6091);
    var ks = ts(49),
      os = ts(1636),
      Es = ts(6099),
      Ps = ts(5687),
      Os = ts(1516);

    function zs() {
      const ss = {
        saved: !1
      };
      return os.NotificationProvider.showCustomPopup({
        body: Cs => (0, Os.jsx)(hs, {
          onSave: ts => {
            ss.saved = !0, (0, Ps.r)(ts), Cs()
          },
          onSkip: Cs
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ss.saved || (0, Ps.s)("popup")
        }
      })
    }

    function hs(ss) {
      let {
        onSave: Cs,
        onSkip: ts
      } = ss;
      return (0, ks.useEffect)((() => {
        (0, Ps.n)()
      }), []), (0, Os.jsx)(Es.b, {
        onSave: Cs,
        onSkip: ts,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);