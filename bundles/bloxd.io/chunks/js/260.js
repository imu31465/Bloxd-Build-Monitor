export const id = 260;
export const ids = [260];
export const modules = {
  38749: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      showInterestPopup: () => tx
    });
    Ox(5731);
    var rx = Ox(64),
      Kx = Ox(1662),
      hx = Ox(5735),
      cx = Ox(5363),
      Jx = Ox(1484);

    function tx() {
      const xx = {
        saved: !1
      };
      return Kx.NotificationProvider.showCustomPopup({
        body: Hx => (0, Jx.jsx)(Sx, {
          onSave: Ox => {
            xx.saved = !0, (0, cx.n)(Ox), Hx()
          },
          onSkip: Hx
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          xx.saved || (0, cx.q)("popup")
        }
      })
    }

    function Sx(xx) {
      let {
        onSave: Hx,
        onSkip: Ox
      } = xx;
      return (0, rx.useEffect)((() => {
        (0, cx.j)()
      }), []), (0, Jx.jsx)(hx.d, {
        onSave: Hx,
        onSkip: Ox,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);