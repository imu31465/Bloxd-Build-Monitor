export const id = 23;
export const ids = [23];
export const modules = {
  42931: (ss, ds, xs) => {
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