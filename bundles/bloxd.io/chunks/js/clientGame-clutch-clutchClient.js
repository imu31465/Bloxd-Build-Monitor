export const id = 16;
export const ids = [16];
export const modules = {
  42725: (ss, ds, xs) => {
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
          Ys && "Mesh" === fs.getEntityType(Ys) && "Quartermaster" === fs.getEntityName(Ys) && fs.openShop(ss, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);