export const id = 321;
export const ids = [321];
export const modules = {
  41282: (ee, Pe, Ne) => {
    function Me() {
      return Ne(41290)
    }

    function qe() {
      return Ne(41292)
    }

    function ye(ee) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
    }
    Ne.d(Pe, {
      b: () => ye,
      e: () => Me,
      f: () => qe
    })
  },
  41290: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41292: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);