export const id = 24;
export const ids = [24];
export const modules = {
  64417: (rr, Wr, or) => {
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