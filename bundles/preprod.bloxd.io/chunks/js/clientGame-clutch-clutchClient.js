export const id = 17;
export const ids = [17];
export const modules = {
  64112: (rr, Wr, or) => {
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
          Zr && "Mesh" === mr.getEntityType(Zr) && "Quartermaster" === mr.getEntityName(Zr) && mr.openShop(rr, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);