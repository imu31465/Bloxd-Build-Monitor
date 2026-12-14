export const id = 305;
export const ids = [305];
export const modules = {
  41129: (pp, op, gp) => {
    gp.d(op, {
      showInterestPopup: () => ap
    });
    gp(6762);
    var Zp = gp(64),
      Tp = gp(1840),
      zp = gp(6766),
      Op = gp(6443),
      Dp = gp(1620);

    function ap() {
      const pp = {
        saved: !1
      };
      return Tp.NotificationProvider.showCustomPopup({
        body: op => (0, Dp.jsx)(Bp, {
          onSave: gp => {
            pp.saved = !0, (0, Op.j)(gp), op()
          },
          onSkip: op
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          pp.saved || (0, Op.n)("popup")
        }
      })
    }

    function Bp(pp) {
      let {
        onSave: op,
        onSkip: gp
      } = pp;
      return (0, Zp.useEffect)((() => {
        (0, Op.i)()
      }), []), (0, Dp.jsx)(zp.b, {
        onSave: op,
        onSkip: gp,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);