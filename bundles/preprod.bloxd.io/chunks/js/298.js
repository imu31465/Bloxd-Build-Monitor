export const id = 298;
export const ids = [298];
export const modules = {
  40113: (TT, wT, NT) => {
    NT.d(wT, {
      showInterestPopup: () => GT
    });
    NT(6601);
    var dT = NT(78),
      yT = NT(1720),
      rT = NT(6609),
      xT = NT(6235),
      YT = NT(1513);

    function GT() {
      const TT = {
        saved: !1
      };
      return yT.NotificationProvider.showCustomPopup({
        body: wT => (0, YT.jsx)(oT, {
          onSave: NT => {
            TT.saved = !0, (0, xT.m)(NT), wT()
          },
          onSkip: wT
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          TT.saved || (0, xT.q)("popup")
        }
      })
    }

    function oT(TT) {
      let {
        onSave: wT,
        onSkip: NT
      } = TT;
      return (0, dT.useEffect)((() => {
        (0, xT.l)()
      }), []), (0, YT.jsx)(rT.b, {
        onSave: wT,
        onSkip: NT,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);