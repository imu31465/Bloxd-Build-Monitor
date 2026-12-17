export const id = 27;
export const ids = [27];
export const modules = {
  66949: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => FU
    });
    var nU = eU(1414);
    const FU = function(UU, jU, eU) {
      let FU;
      return {
        onCreate: UU => {
          FU = UU
        },
        onPlayerClick: (UU, jU, eU, OU, pU, KU) => {
          jU || "Workbench" !== FU.getMetaInfo(KU).rootName || nU.d.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);