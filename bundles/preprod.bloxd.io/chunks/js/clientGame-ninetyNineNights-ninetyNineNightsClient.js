export const id = 27;
export const ids = [27];
export const modules = {
  65792: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Tp
    });
    var Zp = gp(1401);
    const Tp = function(pp, op, gp) {
      let Tp;
      return {
        onCreate: pp => {
          Tp = pp
        },
        onPlayerClick: (pp, op, gp, zp, Op, Dp) => {
          op || "Workbench" !== Tp.getMetaInfo(Dp).rootName || Zp.b.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);