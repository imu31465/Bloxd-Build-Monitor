export const id = 30;
export const ids = [30];
export const modules = {
  41263: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => eJ
    });
    const eJ = function() {
      let JJ;
      return {
        onCreate: ZJ => {
          JJ = ZJ
        },
        onPlayerAltAction: (ZJ, cJ, eJ, sJ, nJ, WJ) => {
          if (!WJ || "Mesh" !== JJ.getEntityType(WJ)) return;
          const PJ = JJ.getEntityName(WJ);
          "Perks" === PJ ? JJ.openShop(ZJ, !1, "Perks") : "Returning Bonus" === PJ && JJ.openShop(ZJ, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);