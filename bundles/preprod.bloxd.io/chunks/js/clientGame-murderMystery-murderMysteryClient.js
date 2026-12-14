export const id = 26;
export const ids = [26];
export const modules = {
  65787: (pp, op, gp) => {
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