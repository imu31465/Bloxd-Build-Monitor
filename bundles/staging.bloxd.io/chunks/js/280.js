export const id = 280;
export const ids = [280];
export const modules = {
  39635: (UU, uU, FU) => {
    FU.d(uU, {
      showInterestPopup: () => NU
    });
    FU(6152);
    var tU = FU(55),
      aU = FU(1667),
      gU = FU(6157),
      pU = FU(5783),
      nU = FU(1548);

    function NU() {
      const UU = {
        saved: !1
      };
      return aU.NotificationProvider.showCustomPopup({
        body: uU => (0, nU.jsx)(dU, {
          onSave: FU => {
            UU.saved = !0, (0, pU.t)(FU), uU()
          },
          onSkip: uU
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          UU.saved || (0, pU.w)("popup")
        }
      })
    }

    function dU(UU) {
      let {
        onSave: uU,
        onSkip: FU
      } = UU;
      return (0, tU.useEffect)((() => {
        (0, pU.p)()
      }), []), (0, nU.jsx)(gU.e, {
        onSave: uU,
        onSkip: FU,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);