export const id = 279;
export const ids = [279];
export const modules = {
  39223: (ss, Ms, qs) => {
    qs.d(Ms, {
      showInterestPopup: () => vs
    });
    qs(5973);
    var Ps = qs(60),
      as = qs(1666),
      Ys = qs(5977),
      bs = qs(5607),
      gs = qs(1552);

    function vs() {
      const ss = {
        saved: !1
      };
      return as.NotificationProvider.showCustomPopup({
        body: Ms => (0, gs.jsx)(Fs, {
          onSave: qs => {
            ss.saved = !0, (0, bs.p)(qs), Ms()
          },
          onSkip: Ms
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ss.saved || (0, bs.q)("popup")
        }
      })
    }

    function Fs(ss) {
      let {
        onSave: Ms,
        onSkip: qs
      } = ss;
      return (0, Ps.useEffect)((() => {
        (0, bs.m)()
      }), []), (0, gs.jsx)(Ys.e, {
        onSave: Ms,
        onSkip: qs,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);