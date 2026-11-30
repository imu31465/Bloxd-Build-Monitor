export const id = 30;
export const ids = [30];
export const modules = {
  41702: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ts
    });
    const Ts = function() {
      let ss;
      return {
        onCreate: Qs => {
          ss = Qs
        },
        onPlayerAltAction: (Qs, fs, Ts, ws, Ds, Ks) => {
          if (!Ks || "Mesh" !== ss.getEntityType(Ks)) return;
          const ls = ss.getEntityName(Ks);
          "Perks" === ls ? ss.openShop(Qs, !1, "Perks") : "Returning Bonus" === ls && ss.openShop(Qs, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);