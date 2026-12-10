export const id = 283;
export const ids = [283];
export const modules = {
  40071: (rr, Wr, or) => {
    or.d(Wr, {
      showInterestPopup: () => Rr
    });
    or(6369);
    var mr = or(68),
      xr = or(1604),
      Vr = or(6371),
      Zr = or(6048),
      dr = or(1425);

    function Rr() {
      const rr = {
        saved: !1
      };
      return xr.NotificationProvider.showCustomPopup({
        body: Wr => (0, dr.jsx)(gr, {
          onSave: or => {
            rr.saved = !0, (0, Zr.p)(or), Wr()
          },
          onSkip: Wr
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          rr.saved || (0, Zr.r)("popup")
        }
      })
    }

    function gr(rr) {
      let {
        onSave: Wr,
        onSkip: or
      } = rr;
      return (0, mr.useEffect)((() => {
        (0, Zr.m)()
      }), []), (0, dr.jsx)(Vr.d, {
        onSave: Wr,
        onSkip: or,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);