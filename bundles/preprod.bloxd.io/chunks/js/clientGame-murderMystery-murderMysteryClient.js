export const id = 25;
export const ids = [25];
export const modules = {
  43685: (PP, JP, RP) => {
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