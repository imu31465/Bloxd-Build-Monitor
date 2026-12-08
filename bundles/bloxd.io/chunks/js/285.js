export const id = 285;
export const ids = [285];
export const modules = {
  39988: (PP, JP, RP) => {
    RP.d(JP, {
      showInterestPopup: () => lP
    });
    RP(6283);
    var AP = RP(71),
      fP = RP(1658),
      sP = RP(6289),
      SP = RP(5880),
      GP = RP(1536);

    function lP() {
      const PP = {
        saved: !1
      };
      return fP.NotificationProvider.showCustomPopup({
        body: JP => (0, GP.jsx)(wP, {
          onSave: RP => {
            PP.saved = !0, (0, SP.k)(RP), JP()
          },
          onSkip: JP
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          PP.saved || (0, SP.o)("popup")
        }
      })
    }

    function wP(PP) {
      let {
        onSave: JP,
        onSkip: RP
      } = PP;
      return (0, AP.useEffect)((() => {
        (0, SP.j)()
      }), []), (0, GP.jsx)(sP.d, {
        onSave: JP,
        onSkip: RP,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);