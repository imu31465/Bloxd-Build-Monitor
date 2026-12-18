export const id = 27;
export const ids = [27];
export const modules = {
  66364: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => qe
    });
    var Me = Ne(1381);
    const qe = function(ee, Pe, Ne) {
      let qe;
      return {
        onCreate: ee => {
          qe = ee
        },
        onPlayerClick: (ee, Pe, Ne, ye, Ye, te) => {
          Pe || "Workbench" !== qe.getMetaInfo(te).rootName || Me.h.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);