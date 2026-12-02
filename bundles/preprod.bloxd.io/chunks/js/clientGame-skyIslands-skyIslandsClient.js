export const id = 31;
export const ids = [31];
export const modules = {
  42673: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => tV
    });
    const tV = function() {
      let VV;
      return {
        onCreate: XV => {
          VV = XV
        },
        onPlayerAltAction: (XV, PV, tV, pV, fV, IV) => {
          if (!IV || "Mesh" !== VV.getEntityType(IV)) return;
          const SV = VV.getEntityName(IV);
          "Perks" === SV ? VV.openShop(XV, !1, "Perks") : "Returning Bonus" === SV && VV.openShop(XV, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);