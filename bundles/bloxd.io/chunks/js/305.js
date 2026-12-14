export const id = 305;
export const ids = [305];
export const modules = {
  41337: (YY, QY, bY) => {
    bY.d(QY, {
      showInterestPopup: () => VY
    });
    bY(6802);
    var lY = bY(64),
      HY = bY(1776),
      vY = bY(6808),
      qY = bY(6414),
      BY = bY(1418);

    function VY() {
      const YY = {
        saved: !1
      };
      return HY.NotificationProvider.showCustomPopup({
        body: QY => (0, BY.jsx)(yY, {
          onSave: bY => {
            YY.saved = !0, (0, qY.n)(bY), QY()
          },
          onSkip: QY
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          YY.saved || (0, qY.r)("popup")
        }
      })
    }

    function yY(YY) {
      let {
        onSave: QY,
        onSkip: bY
      } = YY;
      return (0, lY.useEffect)((() => {
        (0, qY.j)()
      }), []), (0, BY.jsx)(vY.c, {
        onSave: QY,
        onSkip: bY,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);