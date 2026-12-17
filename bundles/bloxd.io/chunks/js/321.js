export const id = 321;
export const ids = [321];
export const modules = {
  41764: (UU, jU, eU) => {
    function nU() {
      return eU(41773)
    }

    function FU() {
      return eU(41780)
    }

    function OU(UU) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(UU)
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU,
      f: () => FU
    })
  },
  41773: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41780: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);