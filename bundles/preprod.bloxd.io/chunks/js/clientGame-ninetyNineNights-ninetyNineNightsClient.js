export const id = 26;
export const ids = [26];
export const modules = {
  42949: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Bs
    });
    var fs = xs(19);
    const Bs = function(ss, ds, xs) {
      let Bs;
      return {
        onCreate: ss => {
          Bs = ss
        },
        onPlayerClick: (ss, ds, xs, Gs, Ys, Xs) => {
          ds || "Workbench" !== Bs.getMetaInfo(Xs).rootName || fs.k.EE("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);