export const id = 26;
export const ids = [26];
export const modules = {
  43374: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Px
    });
    var Zx = gx(32);
    const Px = function(xx, px, gx) {
      let Px;
      return {
        onCreate: xx => {
          Px = xx
        },
        onPlayerClick: (xx, px, gx, Ux, bx, Fx) => {
          px || "Workbench" !== Px.getMetaInfo(Fx).rootName || Zx.m.Ak("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);