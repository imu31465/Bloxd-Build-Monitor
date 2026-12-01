export const id = 25;
export const ids = [25];
export const modules = {
  42018: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => sr
    });
    var pr = tr(33);
    const sr = function(rr, Lr, tr) {
      let sr;
      return {
        onCreate: rr => {
          sr = rr
        },
        onPlayerClick: (rr, Lr, tr, Kr, Cr, br) => {
          Lr || "Workbench" !== sr.getMetaInfo(br).rootName || pr.l.qN("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);