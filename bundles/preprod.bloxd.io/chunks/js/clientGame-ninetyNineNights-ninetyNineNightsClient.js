export const id = 27;
export const ids = [27];
export const modules = {
  66814: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => sD
    });
    var kD = FD(1324);
    const sD = function(DD, JD, FD) {
      let sD;
      return {
        onCreate: DD => {
          sD = DD
        },
        onPlayerClick: (DD, JD, FD, UD, xD, dD) => {
          JD || "Workbench" !== sD.getMetaInfo(dD).rootName || kD.d.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);