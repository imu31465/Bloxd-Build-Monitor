export const id = 30;
export const ids = [30];
export const modules = {
  67378: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => pI
    });
    const pI = function(II, JI, iI) {
      let pI;
      return {
        onCreate: II => {
          pI = II
        },
        onPlayerAltAction: (II, JI, iI, rI, mI, EI) => {
          null !== EI && "Mesh" === pI.getEntityType(EI) && "Weaponmaster" === pI.getEntityName(EI) && pI.openShop(II, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);