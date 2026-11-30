export const id = 24;
export const ids = [24];
export const modules = {
  41574: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => ws
    });
    var Ts = fs(28);
    const ws = function(ss, Qs, fs) {
      let ws;
      return {
        onCreate: ss => {
          ws = ss
        },
        onPlayerClick: (ss, Qs, fs, Ds, Ks, ls) => {
          Qs || "Workbench" !== ws.getMetaInfo(ls).rootName || Ts.k.oU("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);