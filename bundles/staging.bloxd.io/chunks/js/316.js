export const id = 316;
export const ids = [316];
export const modules = {
  41748: (II, JI, iI) => {
    function pI() {
      return iI(41755)
    }

    function rI() {
      return iI(41758)
    }

    function mI(II) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(II)
    }
    iI.d(JI, {
      d: () => mI,
      h: () => pI,
      j: () => rI
    })
  },
  41755: (II, JI, iI) => {
    II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41758: (II, JI, iI) => {
    II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);