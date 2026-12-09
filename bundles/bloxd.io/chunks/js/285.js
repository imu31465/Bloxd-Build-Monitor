export const id = 285;
export const ids = [285];
export const modules = {
  39957: (ee, Qe, je) => {
    je.d(Qe, {
      showInterestPopup: () => Ye
    });
    je(6280);
    var le = je(69),
      Me = je(1638),
      ae = je(6284),
      Re = je(5843),
      ne = je(1515);

    function Ye() {
      const ee = {
        saved: !1
      };
      return Me.NotificationProvider.showCustomPopup({
        body: Qe => (0, ne.jsx)(re, {
          onSave: je => {
            ee.saved = !0, (0, Re.j)(je), Qe()
          },
          onSkip: Qe
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ee.saved || (0, Re.m)("popup")
        }
      })
    }

    function re(ee) {
      let {
        onSave: Qe,
        onSkip: je
      } = ee;
      return (0, le.useEffect)((() => {
        (0, Re.g)()
      }), []), (0, ne.jsx)(ae.c, {
        onSave: Qe,
        onSkip: je,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);