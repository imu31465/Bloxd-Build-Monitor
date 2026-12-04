export const id = 11;
export const ids = [11];
export const modules = {
  42693: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => fs
    });
    const fs = function(ss, ds, xs) {
      let fs;
      return {
        onCreate: ss => {
          fs = ss
        },
        onPlayerAltAction: (ss, ds, xs, Bs, Gs, Ys) => {
          Ys && "Mesh" === fs.getEntityType(Ys) && ("Permanent Upgrades" === fs.getEntityName(Ys) ? fs.openShop(ss, !1, "Upgrades") : "Items" === fs.getEntityName(Ys) ? fs.openShop(ss, !1, "Items") : "Prestige" === fs.getEntityName(Ys) && fs.openShop(ss, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);