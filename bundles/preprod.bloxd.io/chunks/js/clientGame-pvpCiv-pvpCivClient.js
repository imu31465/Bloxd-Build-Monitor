export const id = 30;
export const ids = [30];
export const modules = {
  66465: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => Me
    });
    const Me = function(ee, Pe, Ne) {
      let Me;
      return {
        onCreate: ee => {
          Me = ee
        },
        onPlayerAltAction: (ee, Pe, Ne, qe, ye, Ye) => {
          null !== Ye && "Mesh" === Me.getEntityType(Ye) && "Weaponmaster" === Me.getEntityName(Ye) && Me.openShop(ee, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);