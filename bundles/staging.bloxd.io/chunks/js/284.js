export const id = 284;
export const ids = [284];
export const modules = {
  39736: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      showInterestPopup: () => fb
    });
    Qb(6226);
    var Yb = Qb(73),
      Vb = Qb(1694),
      Hb = Qb(6232),
      Sb = Qb(5805),
      rb = Qb(1569);

    function fb() {
      const bb = {
        saved: !1
      };
      return Vb.NotificationProvider.showCustomPopup({
        body: Lb => (0, rb.jsx)(mb, {
          onSave: Qb => {
            bb.saved = !0, (0, Sb.n)(Qb), Lb()
          },
          onSkip: Lb
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          bb.saved || (0, Sb.q)("popup")
        }
      })
    }

    function mb(bb) {
      let {
        onSave: Lb,
        onSkip: Qb
      } = bb;
      return (0, Yb.useEffect)((() => {
        (0, Sb.j)()
      }), []), (0, rb.jsx)(Hb.d, {
        onSave: Lb,
        onSkip: Qb,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);