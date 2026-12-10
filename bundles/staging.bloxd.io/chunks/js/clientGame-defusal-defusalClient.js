export const id = 20;
export const ids = [20];
export const modules = {
  64497: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => bf
    });
    const bf = function(ff, tf, If) {
      let bf;
      return {
        onCreate: ff => {
          bf = ff
        },
        onPlayerAltAction: (ff, tf, If, ef, Lf, nf) => {
          nf && "Mesh" === bf.getEntityType(nf) && bf.openShop(ff, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);