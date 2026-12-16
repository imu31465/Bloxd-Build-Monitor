export const id = 316;
export const ids = [316];
export const modules = {
  41261: (ww, Pw, Uw) => {
    function Fw() {
      return Uw(41270)
    }

    function Dw() {
      return Uw(41274)
    }

    function uw(ww) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ww)
    }
    Uw.d(Pw, {
      c: () => uw,
      d: () => Fw,
      e: () => Dw
    })
  },
  41270: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41274: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);