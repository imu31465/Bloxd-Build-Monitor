export const id = 27;
export const ids = [27];
export const modules = {
  64429: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => xr
    });
    var mr = or(25);
    const xr = function(rr, Wr, or) {
      let xr;
      return {
        onCreate: rr => {
          xr = rr
        },
        onPlayerClick: (rr, Wr, or, Vr, Zr, dr) => {
          Wr || "Workbench" !== xr.getMetaInfo(dr).rootName || mr.l.Un("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);