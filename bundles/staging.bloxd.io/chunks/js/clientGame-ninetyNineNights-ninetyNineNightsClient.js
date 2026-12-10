export const id = 27;
export const ids = [27];
export const modules = {
  64629: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => ef
    });
    var bf = If(28);
    const ef = function(ff, tf, If) {
      let ef;
      return {
        onCreate: ff => {
          ef = ff
        },
        onPlayerClick: (ff, tf, If, Lf, nf, Ef) => {
          tf || "Workbench" !== ef.getMetaInfo(Ef).rootName || bf.f.Os("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);