export const id = 27;
export const ids = [27];
export const modules = {
  41248: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => eJ
    });
    const eJ = function(JJ, ZJ, cJ) {
      let eJ;
      return {
        onCreate: JJ => {
          eJ = JJ
        },
        onPlayerAltAction: (JJ, ZJ, cJ, sJ, nJ, WJ) => {
          null !== WJ && "Mesh" === eJ.getEntityType(WJ) && "Weaponmaster" === eJ.getEntityName(WJ) && eJ.openShop(JJ, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);