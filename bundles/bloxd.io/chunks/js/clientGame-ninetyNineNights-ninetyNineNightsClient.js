export const id = 24;
export const ids = [24];
export const modules = {
  41915: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Kx
    });
    var rx = Ox(21);
    const Kx = function(xx, Hx, Ox) {
      let Kx;
      return {
        onCreate: xx => {
          Kx = xx
        },
        onPlayerClick: (xx, Hx, Ox, hx, cx, Jx) => {
          Hx || "Workbench" !== Kx.getMetaInfo(Jx).rootName || rx.j.ao("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);