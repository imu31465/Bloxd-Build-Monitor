export const id = 276;
export const ids = [276];
export const modules = {
  38457: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      showInterestPopup: () => se
    });
    Ne(7160);
    var Me = Ne(64),
      qe = Ne(1834),
      ye = Ne(4525),
      Ye = Ne(7163),
      te = Ne(6776),
      le = Ne(1411);

    function se() {
      var ee;
      const Pe = {
        saved: !1
      };
      return qe.NotificationProvider.showCustomPopup({
        body: ee => (0, le.jsx)(Qe, {
          onSave: Ne => {
            Pe.saved = !0, (0, te.r)(Ne), ee()
          },
          onSkip: ee
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (ee = (0, ye.p)()) || void 0 === ee ? void 0 : ee.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          Pe.saved || (0, te.v)("popup")
        }
      })
    }

    function Qe(ee) {
      let {
        onSave: Pe,
        onSkip: Ne
      } = ee;
      return (0, Me.useEffect)((() => {
        (0, te.p)()
      }), []), (0, le.jsx)(Ye.c, {
        onSave: Pe,
        onSkip: Ne,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);