export const id = 267;
export const ids = [267];
export const modules = {
  38546: (rr, Lr, tr) => {
    tr.d(Lr, {
      showInterestPopup: () => kr
    });
    tr(5795);
    var pr = tr(72),
      sr = tr(1583),
      Kr = tr(5797),
      Cr = tr(5360),
      br = tr(1423);

    function kr() {
      const rr = {
        saved: !1
      };
      return sr.NotificationProvider.showCustomPopup({
        body: Lr => (0, br.jsx)(Sr, {
          onSave: tr => {
            rr.saved = !0, (0, Cr.m)(tr), Lr()
          },
          onSkip: Lr
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          rr.saved || (0, Cr.o)("popup")
        }
      })
    }

    function Sr(rr) {
      let {
        onSave: Lr,
        onSkip: tr
      } = rr;
      return (0, pr.useEffect)((() => {
        (0, Cr.k)()
      }), []), (0, br.jsx)(Kr.b, {
        onSave: Lr,
        onSkip: tr,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);