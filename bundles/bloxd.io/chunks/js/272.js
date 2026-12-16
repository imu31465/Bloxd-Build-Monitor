export const id = 272;
export const ids = [272];
export const modules = {
  38386: (II, JI, iI) => {
    iI.d(JI, {
      showInterestPopup: () => MI
    });
    iI(7179);
    var pI = iI(66),
      rI = iI(1857),
      mI = iI(4646),
      EI = iI(7185),
      gI = iI(6787),
      wI = iI(1453);

    function MI() {
      var II;
      const JI = {
        saved: !1
      };
      return rI.NotificationProvider.showCustomPopup({
        body: II => (0, wI.jsx)(uI, {
          onSave: iI => {
            JI.saved = !0, (0, gI.r)(iI), II()
          },
          onSkip: II
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (II = (0, mI.r)()) || void 0 === II ? void 0 : II.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          JI.saved || (0, gI.t)("popup")
        }
      })
    }

    function uI(II) {
      let {
        onSave: JI,
        onSkip: iI
      } = II;
      return (0, pI.useEffect)((() => {
        (0, gI.n)()
      }), []), (0, wI.jsx)(EI.c, {
        onSave: JI,
        onSkip: iI,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);