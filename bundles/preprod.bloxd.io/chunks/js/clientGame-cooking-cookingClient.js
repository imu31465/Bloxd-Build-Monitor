export const id = 19;
export const ids = [19];
export const modules = {
  66649: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => sD
    });
    const kD = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      sD = function(DD, JD, FD) {
        let sD;
        return {
          onCreate: DD => {
            sD = DD
          },
          onPlayerAltAction: (DD, JD, FD, UD, xD, dD) => {
            kD.some((DD => DD[0] === JD && DD[2] === UD)) && sD.openShop(DD, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);