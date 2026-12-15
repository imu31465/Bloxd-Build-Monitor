export const id = 297;
export const ids = [297];
export const modules = {
  40613: (OO, yO, EO) => {
    function kO() {
      return EO(40615)
    }

    function LO() {
      return EO(40623)
    }

    function zO(OO) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(OO)
    }
    EO.d(yO, {
      c: () => zO,
      d: () => kO,
      g: () => LO
    })
  },
  40615: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  40623: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);