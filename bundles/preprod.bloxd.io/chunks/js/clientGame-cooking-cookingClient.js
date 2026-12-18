export const id = 19;
export const ids = [19];
export const modules = {
  66220: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => qe
    });
    const Me = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      qe = function(ee, Pe, Ne) {
        let qe;
        return {
          onCreate: ee => {
            qe = ee
          },
          onPlayerAltAction: (ee, Pe, Ne, ye, Ye, te) => {
            Me.some((ee => ee[0] === Pe && ee[2] === ye)) && qe.openShop(ee, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);