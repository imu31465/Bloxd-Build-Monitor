export const id = 12;
export const ids = [12];
export const modules = {
  66589: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => TO
    });
    const TO = function(OO, DO, MO) {
      let TO;
      return {
        onCreate: OO => {
          TO = OO
        },
        onPlayerAltAction: (OO, DO, MO, SO, HO, IO) => {
          IO && "Mesh" === TO.getEntityType(IO) && ("Permanent Upgrades" === TO.getEntityName(IO) ? TO.openShop(OO, !1, "Upgrades") : "Items" === TO.getEntityName(IO) ? TO.openShop(OO, !1, "Items") : "Prestige" === TO.getEntityName(IO) && TO.openShop(OO, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);