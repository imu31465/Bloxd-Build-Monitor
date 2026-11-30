export const id = 27;
export const ids = [27];
export const modules = {
  41825: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => oC
    });
    const oC = function(CC, DC, lC) {
      let oC;
      return {
        onCreate: CC => {
          oC = CC
        },
        onPlayerAltAction: (CC, DC, lC, aC, PC, AC) => {
          null !== AC && "Mesh" === oC.getEntityType(AC) && "Weaponmaster" === oC.getEntityName(AC) && oC.openShop(CC, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);