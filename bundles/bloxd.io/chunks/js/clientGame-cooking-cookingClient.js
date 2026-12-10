export const id = 19;
export const ids = [19];
export const modules = {
  64270: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => xr
    });
    const mr = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      xr = function(rr, Wr, or) {
        let xr;
        return {
          onCreate: rr => {
            xr = rr
          },
          onPlayerAltAction: (rr, Wr, or, Vr, Zr, dr) => {
            mr.some((rr => rr[0] === Wr && rr[2] === Vr)) && xr.openShop(rr, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);