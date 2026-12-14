export const id = 297;
export const ids = [297];
export const modules = {
  40964: (YY, QY, bY) => {
    function lY() {
      return bY(40967)
    }

    function HY() {
      return bY(40972)
    }

    function vY(YY) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(YY)
    }
    bY.d(QY, {
      c: () => vY,
      g: () => lY,
      j: () => HY
    })
  },
  40967: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  40972: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);