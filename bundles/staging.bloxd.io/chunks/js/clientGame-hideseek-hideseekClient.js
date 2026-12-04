export const id = 23;
export const ids = [23];
export const modules = {
  42628: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => KF
    });
    const KF = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);