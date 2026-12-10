export const id = 11;
export const ids = [11];
export const modules = {
  43402: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => us
    });
    const us = function(ss, ws, Gs) {
      let us;
      return {
        onCreate: ss => {
          us = ss
        },
        onPlayerAltAction: (ss, ws, Gs, ns, cs, Es) => {
          Es && "Mesh" === us.getEntityType(Es) && ("Permanent Upgrades" === us.getEntityName(Es) ? us.openShop(ss, !1, "Upgrades") : "Items" === us.getEntityName(Es) ? us.openShop(ss, !1, "Items") : "Prestige" === us.getEntityName(Es) && us.openShop(ss, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);