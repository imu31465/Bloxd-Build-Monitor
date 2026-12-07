export const id = 284;
export const ids = [284];
export const modules = {
  39768: (xx, px, gx) => {
    gx.d(px, {
      showInterestPopup: () => fx
    });
    gx(6218);
    var Zx = gx(74),
      Px = gx(1648),
      Ux = gx(6223),
      bx = gx(5817),
      Fx = gx(1526);

    function fx() {
      const xx = {
        saved: !1
      };
      return Px.NotificationProvider.showCustomPopup({
        body: px => (0, Fx.jsx)(zx, {
          onSave: gx => {
            xx.saved = !0, (0, bx.p)(gx), px()
          },
          onSkip: px
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          xx.saved || (0, bx.r)("popup")
        }
      })
    }

    function zx(xx) {
      let {
        onSave: px,
        onSkip: gx
      } = xx;
      return (0, Zx.useEffect)((() => {
        (0, bx.l)()
      }), []), (0, Fx.jsx)(Ux.d, {
        onSave: px,
        onSkip: gx,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);