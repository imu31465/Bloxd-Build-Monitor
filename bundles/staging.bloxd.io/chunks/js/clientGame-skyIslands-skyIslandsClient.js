export const id = 33;
export const ids = [33];
export const modules = {
  64740: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Kx
    });
    const Kx = function() {
      let xx;
      return {
        onCreate: Ex => {
          xx = Ex
        },
        onPlayerAltAction: (Ex, Hx, Kx, rx, vx, Bx) => {
          if (!Bx || "Mesh" !== xx.getEntityType(Bx)) return;
          const ox = xx.getEntityName(Bx);
          "Perks" === ox ? xx.openShop(Ex, !1, "Perks") : "Returning Bonus" === ox && xx.openShop(Ex, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);