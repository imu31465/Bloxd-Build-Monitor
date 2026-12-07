export const id = 29;
export const ids = [29];
export const modules = {
  43415: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Yb
    });
    const Yb = function(bb, Lb, Qb) {
      let Yb;
      return {
        onCreate: bb => {
          Yb = bb
        },
        onPlayerAltAction: (bb, Lb, Qb, Vb, Hb, Sb) => {
          null !== Sb && "Mesh" === Yb.getEntityType(Sb) && "Weaponmaster" === Yb.getEntityName(Sb) && Yb.openShop(bb, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);