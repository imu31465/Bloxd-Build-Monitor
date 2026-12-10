export const id = 12;
export const ids = [12];
export const modules = {
  64264: (ff, tf, If) => {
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
          nf && "Mesh" === bf.getEntityType(nf) && ("Permanent Upgrades" === bf.getEntityName(nf) ? bf.openShop(ff, !1, "Upgrades") : "Items" === bf.getEntityName(nf) ? bf.openShop(ff, !1, "Items") : "Prestige" === bf.getEntityName(nf) && bf.openShop(ff, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);