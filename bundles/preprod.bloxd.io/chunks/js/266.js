export const id = 266;
export const ids = [266];
export const modules = {
  38706: (FF, jF, pF) => {
    pF.d(jF, {
      showInterestPopup: () => KF
    });
    pF(5799);
    var HF = pF(51),
      oF = pF(1571),
      vF = pF(5808),
      WF = pF(5385),
      tF = pF(1429);

    function KF() {
      const FF = {
        saved: !1
      };
      return oF.NotificationProvider.showCustomPopup({
        body: jF => (0, tF.jsx)(zF, {
          onSave: pF => {
            FF.saved = !0, (0, WF.m)(pF), jF()
          },
          onSkip: jF
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          FF.saved || (0, WF.p)("popup")
        }
      })
    }

    function zF(FF) {
      let {
        onSave: jF,
        onSkip: pF
      } = FF;
      return (0, HF.useEffect)((() => {
        (0, WF.k)()
      }), []), (0, tF.jsx)(vF.d, {
        onSave: jF,
        onSkip: pF,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);