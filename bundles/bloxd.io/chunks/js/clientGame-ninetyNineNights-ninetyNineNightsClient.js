export const id = 26;
export const ids = [26];
export const modules = {
  43999: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Rt
    });
    var Lt = ht(26);
    const Rt = function(tt, pt, ht) {
      let Rt;
      return {
        onCreate: tt => {
          Rt = tt
        },
        onPlayerClick: (tt, pt, ht, At, bt, Ut) => {
          pt || "Workbench" !== Rt.getMetaInfo(Ut).rootName || Lt.m.bm("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);