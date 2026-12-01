export const id = 23;
export const ids = [23];
export const modules = {
  41906: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => rx
    });
    const rx = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);