export const id = 18;
export const ids = [18];
export const modules = {
  43549: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Me
    });
    const le = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Me = function(ee, Qe, je) {
        let Me;
        return {
          onCreate: ee => {
            Me = ee
          },
          onPlayerAltAction: (ee, Qe, je, ae, Re, ne) => {
            le.some((ee => ee[0] === Qe && ee[2] === ae)) && Me.openShop(ee, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);