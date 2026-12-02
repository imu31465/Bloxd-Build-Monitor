export const id = 267;
export const ids = [267];
export const modules = {
  39194: (VV, XV, PV) => {
    PV.d(XV, {
      showInterestPopup: () => gV
    });
    PV(5963);
    var tV = PV(70),
      pV = PV(1634),
      fV = PV(5966),
      IV = PV(5557),
      SV = PV(1452);

    function gV() {
      const VV = {
        saved: !1
      };
      return pV.NotificationProvider.showCustomPopup({
        body: XV => (0, SV.jsx)(jV, {
          onSave: PV => {
            VV.saved = !0, (0, IV.j)(PV), XV()
          },
          onSkip: XV
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          VV.saved || (0, IV.n)("popup")
        }
      })
    }

    function jV(VV) {
      let {
        onSave: XV,
        onSkip: PV
      } = VV;
      return (0, tV.useEffect)((() => {
        (0, IV.i)()
      }), []), (0, SV.jsx)(fV.c, {
        onSave: XV,
        onSkip: PV,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);