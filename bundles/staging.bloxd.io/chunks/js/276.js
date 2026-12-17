export const id = 276;
export const ids = [276];
export const modules = {
  38511: (OO, DO, MO) => {
    MO.d(DO, {
      showInterestPopup: () => aO
    });
    MO(7086);
    var TO = MO(63),
      SO = MO(1804),
      HO = MO(4464),
      IO = MO(7094),
      uO = MO(6714),
      kO = MO(1386);

    function aO() {
      var OO;
      const DO = {
        saved: !1
      };
      return SO.NotificationProvider.showCustomPopup({
        body: OO => (0, kO.jsx)(QO, {
          onSave: MO => {
            DO.saved = !0, (0, uO.m)(MO), OO()
          },
          onSkip: OO
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (OO = (0, HO.n)()) || void 0 === OO ? void 0 : OO.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          DO.saved || (0, uO.q)("popup")
        }
      })
    }

    function QO(OO) {
      let {
        onSave: DO,
        onSkip: MO
      } = OO;
      return (0, TO.useEffect)((() => {
        (0, uO.l)()
      }), []), (0, kO.jsx)(IO.b, {
        onSave: DO,
        onSkip: MO,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);