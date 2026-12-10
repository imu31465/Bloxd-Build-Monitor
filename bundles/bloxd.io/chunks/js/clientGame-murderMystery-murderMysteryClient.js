export const id = 26;
export const ids = [26];
export const modules = {
  64423: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => mr
    });
    const mr = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);