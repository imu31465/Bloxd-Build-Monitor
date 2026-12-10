export const id = 20;
export const ids = [20];
export const modules = {
  64279: (rr, Wr, or) => {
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
          Zr && "Mesh" === mr.getEntityType(Zr) && mr.openShop(rr, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);