export const id = 30;
export const ids = [30];
export const modules = {
  67065: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => nU
    });
    const nU = function(UU, jU, eU) {
      let nU;
      return {
        onCreate: UU => {
          nU = UU
        },
        onPlayerAltAction: (UU, jU, eU, FU, OU, pU) => {
          null !== pU && "Mesh" === nU.getEntityType(pU) && "Weaponmaster" === nU.getEntityName(pU) && nU.openShop(UU, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);