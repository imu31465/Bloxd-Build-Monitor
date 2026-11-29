export const id = 21;
export const ids = [21];
export const modules = {
  41177: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => fX
    });
    const fX = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);