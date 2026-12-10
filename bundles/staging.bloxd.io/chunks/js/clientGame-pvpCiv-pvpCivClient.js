export const id = 30;
export const ids = [30];
export const modules = {
  64720: (ff, tf, If) => {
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
          null !== nf && "Mesh" === bf.getEntityType(nf) && "Weaponmaster" === bf.getEntityName(nf) && bf.openShop(ff, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);