export const id = 27;
export const ids = [27];
export const modules = {
  41680: (ss, Qs, fs) => {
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
          null !== Ks && "Mesh" === Ts.getEntityType(Ks) && "Weaponmaster" === Ts.getEntityName(Ks) && Ts.openShop(ss, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);