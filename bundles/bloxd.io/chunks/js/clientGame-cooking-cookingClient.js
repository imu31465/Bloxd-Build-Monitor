export const id = 18;
export const ids = [18];
export const modules = {
  43587: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ns
    });
    const us = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      ns = function(ss, ws, Gs) {
        let ns;
        return {
          onCreate: ss => {
            ns = ss
          },
          onPlayerAltAction: (ss, ws, Gs, cs, Es, Ks) => {
            us.some((ss => ss[0] === ws && ss[2] === cs)) && ns.openShop(ss, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);