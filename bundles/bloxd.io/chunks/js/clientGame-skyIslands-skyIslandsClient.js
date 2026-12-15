export const id = 33;
export const ids = [33];
export const modules = {
  65809: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => kO
    });
    const kO = function() {
      let OO;
      return {
        onCreate: yO => {
          OO = yO
        },
        onPlayerAltAction: (yO, EO, kO, LO, zO, nO) => {
          if (!nO || "Mesh" !== OO.getEntityType(nO)) return;
          const dO = OO.getEntityName(nO);
          "Perks" === dO ? OO.openShop(yO, !1, "Perks") : "Returning Bonus" === dO && OO.openShop(yO, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);