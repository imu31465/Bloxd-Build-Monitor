export const id = 29;
export const ids = [29];
export const modules = {
  43046: (ss, ds, xs) => {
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
          null !== Ys && "Mesh" === fs.getEntityType(Ys) && "Weaponmaster" === fs.getEntityName(Ys) && fs.openShop(ss, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);