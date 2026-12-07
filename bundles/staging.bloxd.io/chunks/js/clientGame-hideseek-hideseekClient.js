export const id = 23;
export const ids = [23];
export const modules = {
  43351: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Zx
    });
    const Zx = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);