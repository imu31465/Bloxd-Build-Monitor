export const id = 27;
export const ids = [27];
export const modules = {
  65681: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => LO
    });
    var kO = EO(1235);
    const LO = function(OO, yO, EO) {
      let LO;
      return {
        onCreate: OO => {
          LO = OO
        },
        onPlayerClick: (OO, yO, EO, zO, nO, dO) => {
          yO || "Workbench" !== LO.getMetaInfo(dO).rootName || kO.c.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);