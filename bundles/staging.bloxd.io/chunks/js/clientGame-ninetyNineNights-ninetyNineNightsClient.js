export const id = 25;
export const ids = [25];
export const modules = {
  42192: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => fe
    });
    var Be = Pe(26);
    const fe = function(ee, Me, Pe) {
      let fe;
      return {
        onCreate: ee => {
          fe = ee
        },
        onPlayerClick: (ee, Me, Pe, Ee, Ne, Qe) => {
          Me || "Workbench" !== fe.getMetaInfo(Qe).rootName || Be.i.cU("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);