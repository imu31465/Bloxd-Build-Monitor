export const id = 25;
export const ids = [25];
export const modules = {
  43365: (xx, px, gx) => {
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