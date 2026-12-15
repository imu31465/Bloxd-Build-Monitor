export const id = 251;
export const ids = [251];
export const modules = {
  12662: (DD, JD, FD) => {
    FD.d(JD, {
      showInterestPopup: () => pD
    });
    FD(6844);
    var kD = FD(66),
      sD = FD(1748),
      UD = FD(2458),
      xD = FD(6847),
      dD = FD(6508),
      uD = FD(1349);

    function pD() {
      var DD;
      const JD = {
        saved: !1
      };
      return sD.NotificationProvider.showCustomPopup({
        body: DD => (0, uD.jsx)(zD, {
          onSave: FD => {
            JD.saved = !0, (0, dD.r)(FD), DD()
          },
          onSkip: DD
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (DD = (0, UD.g)()) || void 0 === DD ? void 0 : DD.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          JD.saved || (0, dD.u)("popup")
        }
      })
    }

    function zD(DD) {
      let {
        onSave: JD,
        onSkip: FD
      } = DD;
      return (0, kD.useEffect)((() => {
        (0, dD.n)()
      }), []), (0, uD.jsx)(xD.c, {
        onSave: JD,
        onSkip: FD,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);