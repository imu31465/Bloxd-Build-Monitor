export const id = 12;
export const ids = [12];
export const modules = {
  65288: (OO, yO, EO) => {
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
          nO && "Mesh" === kO.getEntityType(nO) && ("Permanent Upgrades" === kO.getEntityName(nO) ? kO.openShop(OO, !1, "Upgrades") : "Items" === kO.getEntityName(nO) ? kO.openShop(OO, !1, "Items") : "Prestige" === kO.getEntityName(nO) && kO.openShop(OO, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);