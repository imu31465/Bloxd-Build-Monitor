export const id = 17;
export const ids = [17];
export const modules = {
  41814: (xx, Hx, Ox) => {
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
          cx && "Mesh" === rx.getEntityType(cx) && rx.openShop(xx, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);