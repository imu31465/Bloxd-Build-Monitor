export const id = 315;
export const ids = [315];
export const modules = {
  42405: (kk, ek, Ck) => {
    function Xk() {
      return Ck(42412)
    }

    function Sk() {
      return Ck(42420)
    }

    function Tk(kk) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(kk)
    }
    Ck.d(ek, {
      d: () => Tk,
      e: () => Xk,
      i: () => Sk
    })
  },
  42412: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  42420: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);