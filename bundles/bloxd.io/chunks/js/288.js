export const id = 288;
export const ids = [288];
export const modules = {
  40301: (NN, nN, eN) => {
    eN.d(nN, {
      showInterestPopup: () => HN
    });
    eN(6603);
    var tN = eN(77),
      ON = eN(1666),
      VN = eN(6610),
      uN = eN(6213),
      KN = eN(1521);

    function HN() {
      const NN = {
        saved: !1
      };
      return ON.NotificationProvider.showCustomPopup({
        body: nN => (0, KN.jsx)(FN, {
          onSave: eN => {
            NN.saved = !0, (0, uN.k)(eN), nN()
          },
          onSkip: nN
        }),
        middleScreenPopupClassName: "InterestPopup",
        disableExitButton: !0,
        ignoreBackgroundPress: !0,
        onClose: () => {
          NN.saved || (0, uN.n)("popup")
        }
      })
    }

    function FN(NN) {
      let {
        onSave: nN,
        onSkip: eN
      } = NN;
      return (0, tN.useEffect)((() => {
        (0, uN.j)()
      }), []), (0, KN.jsx)(VN.d, {
        onSave: nN,
        onSkip: eN,
        padDefaultFocus: !0
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);