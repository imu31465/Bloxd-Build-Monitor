export const id = 26;
export const ids = [26];
export const modules = {
  43696: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ns
    });
    var us = Gs(25);
    const ns = function(ss, ws, Gs) {
      let ns;
      return {
        onCreate: ss => {
          ns = ss
        },
        onPlayerClick: (ss, ws, Gs, cs, Es, Ks) => {
          ws || "Workbench" !== ns.getMetaInfo(Ks).rootName || us.j.bo("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);