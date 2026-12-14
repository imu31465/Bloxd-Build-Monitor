export const id = 24;
export const ids = [24];
export const modules = {
  65777: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Zp
    });
    const Zp = () => ({
      plugins: {
        cosmeticCompanions: null
      }
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);