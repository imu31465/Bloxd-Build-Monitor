export const id = 17;
export const ids = [17];
export const modules = {
  64340: (ff, tf, If) => {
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
          nf && "Mesh" === bf.getEntityType(nf) && "Quartermaster" === bf.getEntityName(nf) && bf.openShop(ff, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);