export const id = 11;
export const ids = [11];
export const modules = {
  41755: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => HF
    });
    const HF = function(FF, jF, pF) {
      let HF;
      return {
        onCreate: FF => {
          HF = FF
        },
        onPlayerAltAction: (FF, jF, pF, oF, vF, WF) => {
          WF && "Mesh" === HF.getEntityType(WF) && ("Permanent Upgrades" === HF.getEntityName(WF) ? HF.openShop(FF, !1, "Upgrades") : "Items" === HF.getEntityName(WF) ? HF.openShop(FF, !1, "Items") : "Prestige" === HF.getEntityName(WF) && HF.openShop(FF, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);