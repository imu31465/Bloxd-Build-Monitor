export const id = 28;
export const ids = [28];
export const modules = {
  42293: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Be
    });
    const Be = function(ee, Me, Pe) {
      let Be;
      return {
        onCreate: ee => {
          Be = ee
        },
        onPlayerAltAction: (ee, Me, Pe, fe, Ee, Ne) => {
          null !== Ne && "Mesh" === Be.getEntityType(Ne) && "Weaponmaster" === Be.getEntityName(Ne) && Be.openShop(ee, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);