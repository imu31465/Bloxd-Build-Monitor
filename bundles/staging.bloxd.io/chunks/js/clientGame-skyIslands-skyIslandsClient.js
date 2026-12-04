export const id = 32;
export const ids = [32];
export const modules = {
  42762: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => KF
    });
    const KF = function() {
      let FF;
      return {
        onCreate: cF => {
          FF = cF
        },
        onPlayerAltAction: (cF, IF, KF, sF, AF, uF) => {
          if (!uF || "Mesh" !== FF.getEntityType(uF)) return;
          const iF = FF.getEntityName(uF);
          "Perks" === iF ? FF.openShop(cF, !1, "Perks") : "Returning Bonus" === iF && FF.openShop(cF, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);