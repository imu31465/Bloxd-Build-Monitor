export const id = 290;
export const ids = [290];
export const modules = {
  39708: (TT, wT, NT) => {
    function dT() {
      return NT(39711)
    }

    function yT() {
      return NT(39719)
    }

    function rT(TT) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(TT)
    }
    NT.d(wT, {
      c: () => rT,
      e: () => dT,
      h: () => yT
    })
  },
  39711: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39719: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);