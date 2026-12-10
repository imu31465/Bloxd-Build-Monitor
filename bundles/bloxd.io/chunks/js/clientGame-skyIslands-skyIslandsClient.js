export const id = 33;
export const ids = [33];
export const modules = {
  64551: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => mr
    });
    const mr = function() {
      let rr;
      return {
        onCreate: Wr => {
          rr = Wr
        },
        onPlayerAltAction: (Wr, or, mr, xr, Vr, Zr) => {
          if (!Zr || "Mesh" !== rr.getEntityType(Zr)) return;
          const dr = rr.getEntityName(Zr);
          "Perks" === dr ? rr.openShop(Wr, !1, "Perks") : "Returning Bonus" === dr && rr.openShop(Wr, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);