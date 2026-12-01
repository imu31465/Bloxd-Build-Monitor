export const id = 18;
export const ids = [18];
export const modules = {
  41929: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => pr
    });
    const pr = function(rr, Lr, tr) {
      let pr;
      return {
        onCreate: rr => {
          pr = rr
        },
        onPlayerAltAction: (rr, Lr, tr, sr, Kr, Cr) => {
          Cr && "Mesh" === pr.getEntityType(Cr) && pr.openShop(rr, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);