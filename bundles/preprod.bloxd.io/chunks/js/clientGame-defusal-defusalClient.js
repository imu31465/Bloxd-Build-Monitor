export const id = 19;
export const ids = [19];
export const modules = {
  43233: (bb, Lb, Qb) => {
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
          Sb && "Mesh" === Yb.getEntityType(Sb) && Yb.openShop(bb, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);