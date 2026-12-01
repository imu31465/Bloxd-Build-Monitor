export const id = 11;
export const ids = [11];
export const modules = {
  41755: (rr, Lr, tr) => {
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
          Cr && "Mesh" === pr.getEntityType(Cr) && ("Permanent Upgrades" === pr.getEntityName(Cr) ? pr.openShop(rr, !1, "Upgrades") : "Items" === pr.getEntityName(Cr) ? pr.openShop(rr, !1, "Items") : "Prestige" === pr.getEntityName(Cr) && pr.openShop(rr, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);