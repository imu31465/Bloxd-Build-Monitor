export const id = 27;
export const ids = [27];
export const modules = {
  42019: (xx, Hx, Ox) => {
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
          null !== cx && "Mesh" === rx.getEntityType(cx) && "Weaponmaster" === rx.getEntityName(cx) && rx.openShop(xx, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);