export const id = 33;
export const ids = [33];
export const modules = {
  64760: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => dT
    });
    const dT = function() {
      let TT;
      return {
        onCreate: wT => {
          TT = wT
        },
        onPlayerAltAction: (wT, NT, dT, yT, rT, xT) => {
          if (!xT || "Mesh" !== TT.getEntityType(xT)) return;
          const YT = TT.getEntityName(xT);
          "Perks" === YT ? TT.openShop(wT, !1, "Perks") : "Returning Bonus" === YT && TT.openShop(wT, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);