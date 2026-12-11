export const id = 27;
export const ids = [27];
export const modules = {
  64632: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => rx
    });
    var Kx = Hx(30);
    const rx = function(xx, Ex, Hx) {
      let rx;
      return {
        onCreate: xx => {
          rx = xx
        },
        onPlayerClick: (xx, Ex, Hx, vx, Bx, ox) => {
          Ex || "Workbench" !== rx.getMetaInfo(ox).rootName || Kx.l.ap("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);