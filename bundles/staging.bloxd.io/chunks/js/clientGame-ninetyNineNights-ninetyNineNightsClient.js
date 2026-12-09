export const id = 26;
export const ids = [26];
export const modules = {
  43652: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Me
    });
    var le = je(28);
    const Me = function(ee, Qe, je) {
      let Me;
      return {
        onCreate: ee => {
          Me = ee
        },
        onPlayerClick: (ee, Qe, je, ae, Re, ne) => {
          Qe || "Workbench" !== Me.getMetaInfo(ne).rootName || le.i.iK("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);