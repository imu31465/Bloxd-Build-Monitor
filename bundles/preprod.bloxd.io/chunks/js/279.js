export const id = 279;
export const ids = [279];
export const modules = {
  39322: (FF, cF, IF) => {
    IF.d(cF, {
      showInterestPopup: () => bF
    });
    IF(5964);
    var KF = IF(83),
      sF = IF(1590),
      AF = IF(5970),
      uF = IF(5580),
      iF = IF(1490);

    function bF() {
      const FF = {
        saved: !1
      };
      return sF.NotificationProvider.showCustomPopup({
        body: cF => (0, iF.jsx)(oF, {
          onSave: IF => {
            FF.saved = !0, (0, uF.n)(IF), cF()
          },
          onSkip: cF
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          FF.saved || (0, uF.o)("popup")
        }
      })
    }

    function oF(FF) {
      let {
        onSave: cF,
        onSkip: IF
      } = FF;
      return (0, KF.useEffect)((() => {
        (0, uF.j)()
      }), []), (0, iF.jsx)(AF.c, {
        onSave: cF,
        onSkip: IF,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);