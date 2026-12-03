export const id = 280;
export const ids = [280];
export const modules = {
  39430: (II, RI, sI) => {
    sI.d(RI, {
      showInterestPopup: () => MI
    });
    sI(6145);
    var WI = sI(73),
      QI = sI(1703),
      TI = sI(6152),
      eI = sI(5726),
      gI = sI(1575);

    function MI() {
      const II = {
        saved: !1
      };
      return QI.NotificationProvider.showCustomPopup({
        body: RI => (0, gI.jsx)(OI, {
          onSave: sI => {
            II.saved = !0, (0, eI.l)(sI), RI()
          },
          onSkip: RI
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          II.saved || (0, eI.o)("popup")
        }
      })
    }

    function OI(II) {
      let {
        onSave: RI,
        onSkip: sI
      } = II;
      return (0, WI.useEffect)((() => {
        (0, eI.k)()
      }), []), (0, gI.jsx)(TI.c, {
        onSave: RI,
        onSkip: sI,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);