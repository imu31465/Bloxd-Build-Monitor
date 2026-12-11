export const id = 30;
export const ids = [30];
export const modules = {
  64716: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Kx
    });
    const Kx = function(xx, Ex, Hx) {
      let Kx;
      return {
        onCreate: xx => {
          Kx = xx
        },
        onPlayerAltAction: (xx, Ex, Hx, rx, vx, Bx) => {
          null !== Bx && "Mesh" === Kx.getEntityType(Bx) && "Weaponmaster" === Kx.getEntityName(Bx) && Kx.openShop(xx, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);