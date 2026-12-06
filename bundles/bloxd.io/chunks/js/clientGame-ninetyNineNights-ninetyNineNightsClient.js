export const id = 26;
export const ids = [26];
export const modules = {
  42806: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => os
    });
    var ks = ts(14);
    const os = function(ss, Cs, ts) {
      let os;
      return {
        onCreate: ss => {
          os = ss
        },
        onPlayerClick: (ss, Cs, ts, Es, Ps, Os) => {
          Cs || "Workbench" !== os.getMetaInfo(Os).rootName || ks.j.vx("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);