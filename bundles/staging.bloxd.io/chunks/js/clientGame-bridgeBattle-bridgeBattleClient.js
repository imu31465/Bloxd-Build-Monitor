export const id = 10;
export const ids = [10];
export const modules = {
  41341: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ts
    });
    const Ts = function(ss, Qs, fs) {
      let Ts;
      return {
        onCreate: ss => {
          Ts = ss
        },
        onPlayerAltAction: (ss, Qs, fs, ws, Ds, Ks) => {
          Ks && "Mesh" === Ts.getEntityType(Ks) && ("Permanent Upgrades" === Ts.getEntityName(Ks) ? Ts.openShop(ss, !1, "Upgrades") : "Items" === Ts.getEntityName(Ks) ? Ts.openShop(ss, !1, "Items") : "Prestige" === Ts.getEntityName(Ks) && Ts.openShop(ss, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);