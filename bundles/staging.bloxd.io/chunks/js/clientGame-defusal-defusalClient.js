export const id = 19;
export const ids = [19];
export const modules = {
  43593: (ss, ws, Gs) => {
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
          Es && "Mesh" === us.getEntityType(Es) && us.openShop(ss, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);