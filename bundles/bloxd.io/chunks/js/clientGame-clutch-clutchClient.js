export const id = 15;
export const ids = [15];
export const modules = {
  41778: (rr, Lr, tr) => {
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
          Cr && "Mesh" === pr.getEntityType(Cr) && "Quartermaster" === pr.getEntityName(Cr) && pr.openShop(rr, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);