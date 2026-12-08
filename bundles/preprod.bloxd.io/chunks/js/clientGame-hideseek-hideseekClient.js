export const id = 23;
export const ids = [23];
export const modules = {
  43677: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => AP
    });
    const AP = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);