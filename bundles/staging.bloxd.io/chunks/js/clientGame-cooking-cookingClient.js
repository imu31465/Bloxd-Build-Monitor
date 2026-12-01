export const id = 17;
export const ids = [17];
export const modules = {
  41923: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => sr
    });
    const pr = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      sr = function(rr, Lr, tr) {
        let sr;
        return {
          onCreate: rr => {
            sr = rr
          },
          onPlayerAltAction: (rr, Lr, tr, Kr, Cr, br) => {
            pr.some((rr => rr[0] === Lr && rr[2] === Kr)) && sr.openShop(rr, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);