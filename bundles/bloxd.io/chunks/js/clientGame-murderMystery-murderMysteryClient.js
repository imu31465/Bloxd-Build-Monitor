export const id = 23;
export const ids = [23];
export const modules = {
  41184: (XX, RX, CX) => {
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