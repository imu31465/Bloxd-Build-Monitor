export const id = 12;
export const ids = [12];
export const modules = {
  64048: (rr, Wr, or) => {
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
          Zr && "Mesh" === mr.getEntityType(Zr) && ("Permanent Upgrades" === mr.getEntityName(Zr) ? mr.openShop(rr, !1, "Upgrades") : "Items" === mr.getEntityName(Zr) ? mr.openShop(rr, !1, "Items") : "Prestige" === mr.getEntityName(Zr) && mr.openShop(rr, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);