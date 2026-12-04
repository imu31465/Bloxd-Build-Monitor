export const id = 16;
export const ids = [16];
export const modules = {
  42500: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ps
    });
    const Ps = function(ss, Ms, qs) {
      let Ps;
      return {
        onCreate: ss => {
          Ps = ss
        },
        onPlayerAltAction: (ss, Ms, qs, as, Ys, bs) => {
          bs && "Mesh" === Ps.getEntityType(bs) && "Quartermaster" === Ps.getEntityName(bs) && Ps.openShop(ss, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);