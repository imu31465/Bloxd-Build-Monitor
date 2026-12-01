export const id = 14;
export const ids = [14];
export const modules = {
  41681: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => rx
    });
    const rx = function(xx, Hx, Ox) {
      let rx;
      return {
        onCreate: xx => {
          rx = xx
        },
        onPlayerAltAction: (xx, Hx, Ox, Kx, hx, cx) => {
          cx && "Mesh" === rx.getEntityType(cx) && "Quartermaster" === rx.getEntityName(cx) && rx.openShop(xx, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);