export const id = 321;
export const ids = [321];
export const modules = {
  41329: (OO, DO, MO) => {
    function TO() {
      return MO(41336)
    }

    function SO() {
      return MO(41342)
    }

    function HO(OO) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
    }
    MO.d(DO, {
      b: () => HO,
      c: () => TO,
      d: () => SO
    })
  },
  41336: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41342: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);