export const id = 19;
export const ids = [19];
export const modules = {
  42711: (ss, Cs, ts) => {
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
          Ps && "Mesh" === ks.getEntityType(Ps) && ks.openShop(ss, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);