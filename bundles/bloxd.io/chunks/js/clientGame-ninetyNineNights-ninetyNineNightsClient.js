export const id = 24;
export const ids = [24];
export const modules = {
  41024: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => qt
    });
    var dt = bt(19);
    const qt = function(tt, jt, bt) {
      let qt;
      return {
        onCreate: tt => {
          qt = tt
        },
        onPlayerClick: (tt, jt, bt, Kt, Wt, Dt) => {
          jt || "Workbench" !== qt.getMetaInfo(Dt).rootName || dt.k.kC("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);