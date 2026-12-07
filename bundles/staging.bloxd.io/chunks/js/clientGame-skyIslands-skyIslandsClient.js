export const id = 32;
export const ids = [32];
export const modules = {
  43487: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Zx
    });
    const Zx = function() {
      let xx;
      return {
        onCreate: px => {
          xx = px
        },
        onPlayerAltAction: (px, gx, Zx, Px, Ux, bx) => {
          if (!bx || "Mesh" !== xx.getEntityType(bx)) return;
          const Fx = xx.getEntityName(bx);
          "Perks" === Fx ? xx.openShop(px, !1, "Perks") : "Returning Bonus" === Fx && xx.openShop(px, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);