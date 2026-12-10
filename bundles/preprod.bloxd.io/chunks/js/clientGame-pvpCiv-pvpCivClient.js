export const id = 30;
export const ids = [30];
export const modules = {
  64524: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => mr
    });
    const mr = function(rr, Wr, or) {
      let mr;
      return {
        onCreate: rr => {
          mr = rr
        },
        onPlayerAltAction: (rr, Wr, or, xr, Vr, Zr) => {
          null !== Zr && "Mesh" === mr.getEntityType(Zr) && "Weaponmaster" === mr.getEntityName(Zr) && mr.openShop(rr, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);