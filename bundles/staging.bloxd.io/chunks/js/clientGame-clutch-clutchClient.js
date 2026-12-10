export const id = 16;
export const ids = [16];
export const modules = {
  43442: (ss, ws, Gs) => {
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
          Es && "Mesh" === us.getEntityType(Es) && "Quartermaster" === us.getEntityName(Es) && us.openShop(ss, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);