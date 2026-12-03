export const id = 29;
export const ids = [29];
export const modules = {
  42949: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => WI
    });
    const WI = function(II, RI, sI) {
      let WI;
      return {
        onCreate: II => {
          WI = II
        },
        onPlayerAltAction: (II, RI, sI, QI, TI, eI) => {
          null !== eI && "Mesh" === WI.getEntityType(eI) && "Weaponmaster" === WI.getEntityName(eI) && WI.openShop(II, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);