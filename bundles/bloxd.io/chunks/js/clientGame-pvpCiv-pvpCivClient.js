export const id = 28;
export const ids = [28];
export const modules = {
  42105: (rr, Lr, tr) => {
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
          null !== Cr && "Mesh" === pr.getEntityType(Cr) && "Weaponmaster" === pr.getEntityName(Cr) && pr.openShop(rr, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);