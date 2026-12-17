export const id = 27;
export const ids = [27];
export const modules = {
  66952: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => SO
    });
    var TO = MO(1357);
    const SO = function(OO, DO, MO) {
      let SO;
      return {
        onCreate: OO => {
          SO = OO
        },
        onPlayerClick: (OO, DO, MO, HO, IO, uO) => {
          DO || "Workbench" !== SO.getMetaInfo(uO).rootName || TO.i.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);