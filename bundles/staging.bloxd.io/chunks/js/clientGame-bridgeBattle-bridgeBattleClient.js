export const id = 11;
export const ids = [11];
export const modules = {
  43419: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => AP
    });
    const AP = function(PP, JP, RP) {
      let AP;
      return {
        onCreate: PP => {
          AP = PP
        },
        onPlayerAltAction: (PP, JP, RP, fP, sP, SP) => {
          SP && "Mesh" === AP.getEntityType(SP) && ("Permanent Upgrades" === AP.getEntityName(SP) ? AP.openShop(PP, !1, "Upgrades") : "Items" === AP.getEntityName(SP) ? AP.openShop(PP, !1, "Items") : "Prestige" === AP.getEntityName(SP) && AP.openShop(PP, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);