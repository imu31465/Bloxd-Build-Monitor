export const id = 29;
export const ids = [29];
export const modules = {
  43109: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => tU
    });
    const tU = function(UU, uU, FU) {
      let tU;
      return {
        onCreate: UU => {
          tU = UU
        },
        onPlayerAltAction: (UU, uU, FU, aU, gU, pU) => {
          null !== pU && "Mesh" === tU.getEntityType(pU) && "Weaponmaster" === tU.getEntityName(pU) && tU.openShop(UU, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);