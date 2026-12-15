export const id = 24;
export const ids = [24];
export const modules = {
  66800: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => kD
    });
    const kD = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);