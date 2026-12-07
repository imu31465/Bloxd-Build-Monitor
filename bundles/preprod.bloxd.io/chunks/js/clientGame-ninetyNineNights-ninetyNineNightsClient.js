export const id = 26;
export const ids = [26];
export const modules = {
  43325: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Vb
    });
    var Yb = Qb(30);
    const Vb = function(bb, Lb, Qb) {
      let Vb;
      return {
        onCreate: bb => {
          Vb = bb
        },
        onPlayerClick: (bb, Lb, Qb, Hb, Sb, rb) => {
          Lb || "Workbench" !== Vb.getMetaInfo(rb).rootName || Yb.i.YF("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);