export const id = 30;
export const ids = [30];
export const modules = {
  42039: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => rx
    });
    const rx = function() {
      let xx;
      return {
        onCreate: Hx => {
          xx = Hx
        },
        onPlayerAltAction: (Hx, Ox, rx, Kx, hx, cx) => {
          if (!cx || "Mesh" !== xx.getEntityType(cx)) return;
          const Jx = xx.getEntityName(cx);
          "Perks" === Jx ? xx.openShop(Hx, !1, "Perks") : "Returning Bonus" === Jx && xx.openShop(Hx, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);