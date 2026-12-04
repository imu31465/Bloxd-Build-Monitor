export const id = 26;
export const ids = [26];
export const modules = {
  42731: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => as
    });
    var Ps = qs(28);
    const as = function(ss, Ms, qs) {
      let as;
      return {
        onCreate: ss => {
          as = ss
        },
        onPlayerClick: (ss, Ms, qs, Ys, bs, gs) => {
          Ms || "Workbench" !== as.getMetaInfo(gs).rootName || Ps.l.ez("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);