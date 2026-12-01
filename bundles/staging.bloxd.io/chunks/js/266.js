export const id = 266;
export const ids = [266];
export const modules = {
  38842: (ee, Me, Pe) => {
    Pe.d(Me, {
      showInterestPopup: () => Fe
    });
    Pe(5632);
    var Be = Pe(59),
      fe = Pe(1605),
      Ee = Pe(5641),
      Ne = Pe(5236),
      Qe = Pe(1456);

    function Fe() {
      const ee = {
        saved: !1
      };
      return fe.NotificationProvider.showCustomPopup({
        body: Me => (0, Qe.jsx)(ge, {
          onSave: Pe => {
            ee.saved = !0, (0, Ne.o)(Pe), Me()
          },
          onSkip: Me
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ee.saved || (0, Ne.p)("popup")
        }
      })
    }

    function ge(ee) {
      let {
        onSave: Me,
        onSkip: Pe
      } = ee;
      return (0, Be.useEffect)((() => {
        (0, Ne.k)()
      }), []), (0, Qe.jsx)(Ee.d, {
        onSave: Me,
        onSkip: Pe,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);