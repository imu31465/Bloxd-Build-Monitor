export const id = 305;
export const ids = [305];
export const modules = {
  41013: (OO, yO, EO) => {
    EO.d(yO, {
      showInterestPopup: () => BO
    });
    EO(6605);
    var kO = EO(58),
      LO = EO(1631),
      zO = EO(6609),
      nO = EO(6235),
      dO = EO(1265);

    function BO() {
      const OO = {
        saved: !1
      };
      return LO.NotificationProvider.showCustomPopup({
        body: yO => (0, dO.jsx)(HO, {
          onSave: EO => {
            OO.saved = !0, (0, nO.s)(EO), yO()
          },
          onSkip: yO
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          OO.saved || (0, nO.t)("popup")
        }
      })
    }

    function HO(OO) {
      let {
        onSave: yO,
        onSkip: EO
      } = OO;
      return (0, kO.useEffect)((() => {
        (0, nO.p)()
      }), []), (0, dO.jsx)(zO.e, {
        onSave: yO,
        onSkip: EO,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);