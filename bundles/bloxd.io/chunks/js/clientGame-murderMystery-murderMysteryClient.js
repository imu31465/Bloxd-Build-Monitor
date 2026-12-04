export const id = 25;
export const ids = [25];
export const modules = {
  42942: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => fs
    });
    const fs = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);