export const id = 321;
export const ids = [321];
export const modules = {
  41530: (kk, Rk, jk) => {
    function rk() {
      return jk(41532)
    }

    function Yk() {
      return jk(41534)
    }

    function Qk(kk) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
    }
    jk.d(Rk, {
      b: () => Qk,
      d: () => rk,
      h: () => Yk
    })
  },
  41532: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41534: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);