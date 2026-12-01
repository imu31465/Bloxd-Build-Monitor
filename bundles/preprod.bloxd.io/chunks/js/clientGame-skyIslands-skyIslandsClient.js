export const id = 31;
export const ids = [31];
export const modules = {
  42120: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => HF
    });
    const HF = function() {
      let FF;
      return {
        onCreate: jF => {
          FF = jF
        },
        onPlayerAltAction: (jF, pF, HF, oF, vF, WF) => {
          if (!WF || "Mesh" !== FF.getEntityType(WF)) return;
          const tF = FF.getEntityName(WF);
          "Perks" === tF ? FF.openShop(jF, !1, "Perks") : "Returning Bonus" === tF && FF.openShop(jF, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);