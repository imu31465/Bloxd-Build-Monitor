export const id = 30;
export const ids = [30];
export const modules = {
  66910: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => kD
    });
    const kD = function(DD, JD, FD) {
      let kD;
      return {
        onCreate: DD => {
          kD = DD
        },
        onPlayerAltAction: (DD, JD, FD, sD, UD, xD) => {
          null !== xD && "Mesh" === kD.getEntityType(xD) && "Weaponmaster" === kD.getEntityName(xD) && kD.openShop(DD, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);