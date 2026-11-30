export const id = 260;
export const ids = [260];
export const modules = {
  38458: (CC, DC, lC) => {
    lC.d(DC, {
      showInterestPopup: () => LC
    });
    lC(5687);
    var oC = lC(81),
      aC = lC(1607),
      PC = lC(5693),
      AC = lC(5318),
      KC = lC(1431);

    function LC() {
      const CC = {
        saved: !1
      };
      return aC.NotificationProvider.showCustomPopup({
        body: DC => (0, KC.jsx)(vC, {
          onSave: lC => {
            CC.saved = !0, (0, AC.k)(lC), DC()
          },
          onSkip: DC
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          CC.saved || (0, AC.o)("popup")
        }
      })
    }

    function vC(CC) {
      let {
        onSave: DC,
        onSkip: lC
      } = CC;
      return (0, oC.useEffect)((() => {
        (0, AC.j)()
      }), []), (0, KC.jsx)(PC.d, {
        onSave: DC,
        onSkip: lC,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);