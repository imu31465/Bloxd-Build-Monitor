export const id = 10;
export const ids = [10];
export const modules = {
  40908: (JJ, ZJ, cJ) => {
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
          WJ && "Mesh" === eJ.getEntityType(WJ) && ("Permanent Upgrades" === eJ.getEntityName(WJ) ? eJ.openShop(JJ, !1, "Upgrades") : "Items" === eJ.getEntityName(WJ) ? eJ.openShop(JJ, !1, "Items") : "Prestige" === eJ.getEntityName(WJ) && eJ.openShop(JJ, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);