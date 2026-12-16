export const id = 272;
export const ids = [272];
export const modules = {
  38059: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      showInterestPopup: () => Lw
    });
    Uw(7089);
    var Fw = Uw(76),
      Dw = Uw(1813),
      uw = Uw(4564),
      jw = Uw(7095),
      pw = Uw(6695),
      ow = Uw(1428);

    function Lw() {
      var ww;
      const Pw = {
        saved: !1
      };
      return Dw.NotificationProvider.showCustomPopup({
        body: ww => (0, ow.jsx)(Kw, {
          onSave: Uw => {
            Pw.saved = !0, (0, pw.q)(Uw), ww()
          },
          onSkip: ww
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0 !== (null === (ww = (0, uw.k)()) || void 0 === ww ? void 0 : ww.pickerCloseButton),
        ignoreBackgroundPress: !0,
        onClose: () => {
          Pw.saved || (0, pw.t)("popup")
        }
      })
    }

    function Kw(ww) {
      let {
        onSave: Pw,
        onSkip: Uw
      } = ww;
      return (0, Fw.useEffect)((() => {
        (0, pw.m)()
      }), []), (0, ow.jsx)(jw.b, {
        onSave: Pw,
        onSkip: Uw,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);