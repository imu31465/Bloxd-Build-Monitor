export const id = 32;
export const ids = [32];
export const modules = {
  43815: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => AP
    });
    const AP = function() {
      let PP;
      return {
        onCreate: JP => {
          PP = JP
        },
        onPlayerAltAction: (JP, RP, AP, fP, sP, SP) => {
          if (!SP || "Mesh" !== PP.getEntityType(SP)) return;
          const GP = PP.getEntityName(SP);
          "Perks" === GP ? PP.openShop(JP, !1, "Perks") : "Returning Bonus" === GP && PP.openShop(JP, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);