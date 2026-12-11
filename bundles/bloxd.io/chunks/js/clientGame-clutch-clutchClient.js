export const id = 17;
export const ids = [17];
export const modules = {
  64326: (xx, Ex, Hx) => {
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
          Bx && "Mesh" === Kx.getEntityType(Bx) && "Quartermaster" === Kx.getEntityName(Bx) && Kx.openShop(xx, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);