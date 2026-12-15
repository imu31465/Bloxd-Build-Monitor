export const id = 12;
export const ids = [12];
export const modules = {
  66419: (DD, JD, FD) => {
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
          xD && "Mesh" === kD.getEntityType(xD) && ("Permanent Upgrades" === kD.getEntityName(xD) ? kD.openShop(DD, !1, "Upgrades") : "Items" === kD.getEntityName(xD) ? kD.openShop(DD, !1, "Items") : "Prestige" === kD.getEntityName(xD) && kD.openShop(DD, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);