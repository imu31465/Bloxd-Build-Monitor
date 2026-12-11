export const id = 290;
export const ids = [290];
export const modules = {
  40280: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      showInterestPopup: () => fx
    });
    Hx(6532);
    var Kx = Hx(76),
      rx = Hx(1662),
      vx = Hx(6537),
      Bx = Hx(6191),
      ox = Hx(1482);

    function fx() {
      const xx = {
        saved: !1
      };
      return rx.NotificationProvider.showCustomPopup({
        body: Ex => (0, ox.jsx)(cx, {
          onSave: Hx => {
            xx.saved = !0, (0, Bx.j)(Hx), Ex()
          },
          onSkip: Ex
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          xx.saved || (0, Bx.k)("popup")
        }
      })
    }

    function cx(xx) {
      let {
        onSave: Ex,
        onSkip: Hx
      } = xx;
      return (0, Kx.useEffect)((() => {
        (0, Bx.i)()
      }), []), (0, ox.jsx)(vx.e, {
        onSave: Ex,
        onSkip: Hx,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);