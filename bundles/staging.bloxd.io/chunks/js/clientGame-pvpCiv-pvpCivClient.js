export const id = 29;
export const ids = [29];
export const modules = {
  43743: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => le
    });
    const le = function(ee, Qe, je) {
      let le;
      return {
        onCreate: ee => {
          le = ee
        },
        onPlayerAltAction: (ee, Qe, je, Me, ae, Re) => {
          null !== Re && "Mesh" === le.getEntityType(Re) && "Weaponmaster" === le.getEntityName(Re) && le.openShop(ee, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);