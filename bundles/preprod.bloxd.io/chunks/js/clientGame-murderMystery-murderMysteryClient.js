export const id = 24;
export const ids = [24];
export const modules = {
  42008: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => HF
    });
    const HF = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);