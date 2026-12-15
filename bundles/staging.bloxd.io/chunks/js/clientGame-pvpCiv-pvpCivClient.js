export const id = 30;
export const ids = [30];
export const modules = {
  65782: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => kO
    });
    const kO = function(OO, yO, EO) {
      let kO;
      return {
        onCreate: OO => {
          kO = OO
        },
        onPlayerAltAction: (OO, yO, EO, LO, zO, nO) => {
          null !== nO && "Mesh" === kO.getEntityType(nO) && "Weaponmaster" === kO.getEntityName(nO) && kO.openShop(OO, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);