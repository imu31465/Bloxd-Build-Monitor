export const id = 19;
export const ids = [19];
export const modules = {
  42622: (ss, Ms, qs) => {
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
          bs && "Mesh" === Ps.getEntityType(bs) && Ps.openShop(ss, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);