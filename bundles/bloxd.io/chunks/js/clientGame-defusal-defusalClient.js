export const id = 19;
export const ids = [19];
export const modules = {
  42851: (ss, ds, xs) => {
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
          Ys && "Mesh" === fs.getEntityType(Ys) && fs.openShop(ss, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);