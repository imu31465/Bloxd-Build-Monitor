export const id = 276;
export const ids = [276];
export const modules = {
  38913: (UU, jU, eU) => {
    eU.d(jU, {
      showInterestPopup: () => wU
    });
    eU(7252);
    var nU = eU(70),
      FU = eU(1853),
      OU = eU(4599),
      pU = eU(7260),
      KU = eU(6887),
      TU = eU(1435);

    function wU() {
      var UU;
      const jU = {
        saved: !1
      };
      return FU.NotificationProvider.showCustomPopup({
        body: UU => (0, TU.jsx)(qU, {
          onSave: eU => {
            jU.saved = !0, (0, KU.k)(eU), UU()
          },
          onSkip: UU
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (UU = (0, OU.n)()) || void 0 === UU ? void 0 : UU.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          jU.saved || (0, KU.o)("popup")
        }
      })
    }

    function qU(UU) {
      let {
        onSave: jU,
        onSkip: eU
      } = UU;
      return (0, nU.useEffect)((() => {
        (0, KU.j)()
      }), []), (0, TU.jsx)(pU.c, {
        onSave: jU,
        onSkip: eU,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);