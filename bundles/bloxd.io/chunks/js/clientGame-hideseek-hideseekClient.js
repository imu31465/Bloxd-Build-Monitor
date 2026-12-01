export const id = 22;
export const ids = [22];
export const modules = {
  42001: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => pr
    });
    const pr = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);