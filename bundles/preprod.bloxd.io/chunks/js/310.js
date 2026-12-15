export const id = 310;
export const ids = [310];
export const modules = {
  41351: (DD, JD, FD) => {
    function kD() {
      return FD(41357)
    }

    function sD() {
      return FD(41363)
    }

    function UD(DD) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
    }
    FD.d(JD, {
      e: () => UD,
      i: () => kD,
      m: () => sD
    })
  },
  41357: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41363: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);