export const id = 23;
export const ids = [23];
export const modules = {
  42710: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ps
    });
    const Ps = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);