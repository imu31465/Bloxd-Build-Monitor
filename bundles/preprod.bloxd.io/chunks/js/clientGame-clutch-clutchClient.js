export const id = 16;
export const ids = [16];
export const modules = {
  43091: (bb, Lb, Qb) => {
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
          Sb && "Mesh" === Yb.getEntityType(Sb) && "Quartermaster" === Yb.getEntityName(Sb) && Yb.openShop(bb, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);