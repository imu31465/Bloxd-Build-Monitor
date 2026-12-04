export const id = 32;
export const ids = [32];
export const modules = {
  43058: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => fs
    });
    const fs = function() {
      let ss;
      return {
        onCreate: ds => {
          ss = ds
        },
        onPlayerAltAction: (ds, xs, fs, Bs, Gs, Ys) => {
          if (!Ys || "Mesh" !== ss.getEntityType(Ys)) return;
          const Xs = ss.getEntityName(Ys);
          "Perks" === Xs ? ss.openShop(ds, !1, "Perks") : "Returning Bonus" === Xs && ss.openShop(ds, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);