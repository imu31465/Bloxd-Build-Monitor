export const id = 288;
export const ids = [288];
export const modules = {
  40165: (ss, ws, Gs) => {
    Gs.d(ws, {
      showInterestPopup: () => bs
    });
    Gs(6457);
    var us = Gs(67),
      ns = Gs(1618),
      cs = Gs(6461),
      Es = Gs(6045),
      Ks = Gs(1481);

    function bs() {
      const ss = {
        saved: !1
      };
      return ns.NotificationProvider.showCustomPopup({
        body: ws => (0, Ks.jsx)(os, {
          onSave: Gs => {
            ss.saved = !0, (0, Es.n)(Gs), ws()
          },
          onSkip: ws
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          ss.saved || (0, Es.q)("popup")
        }
      })
    }

    function os(ss) {
      let {
        onSave: ws,
        onSkip: Gs
      } = ss;
      return (0, us.useEffect)((() => {
        (0, Es.k)()
      }), []), (0, Ks.jsx)(cs.d, {
        onSave: ws,
        onSkip: Gs,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);