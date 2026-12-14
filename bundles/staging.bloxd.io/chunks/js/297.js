export const id = 297;
export const ids = [297];
export const modules = {
  40735: (pp, op, gp) => {
    function Zp() {
      return gp(40739)
    }

    function Tp() {
      return gp(40744)
    }

    function zp(pp) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(pp)
    }
    gp.d(op, {
      c: () => zp,
      f: () => Zp,
      g: () => Tp
    })
  },
  40739: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  40744: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);