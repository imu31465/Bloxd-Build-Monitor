export const id = 16;
export const ids = [16];
export const modules = {
  42573: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => ks
    });
    const ks = function(ss, Cs, ts) {
      let ks;
      return {
        onCreate: ss => {
          ks = ss
        },
        onPlayerAltAction: (ss, Cs, ts, os, Es, Ps) => {
          Ps && "Mesh" === ks.getEntityType(Ps) && "Quartermaster" === ks.getEntityName(Ps) && ks.openShop(ss, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);