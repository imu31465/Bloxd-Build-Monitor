export const id = 32;
export const ids = [32];
export const modules = {
  43808: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => us
    });
    const us = function() {
      let ss;
      return {
        onCreate: ws => {
          ss = ws
        },
        onPlayerAltAction: (ws, Gs, us, ns, cs, Es) => {
          if (!Es || "Mesh" !== ss.getEntityType(Es)) return;
          const Ks = ss.getEntityName(Es);
          "Perks" === Ks ? ss.openShop(ws, !1, "Perks") : "Returning Bonus" === Ks && ss.openShop(ws, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);