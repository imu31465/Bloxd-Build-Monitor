export const id = 20;
export const ids = [20];
export const modules = {
  66656: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => kD
    });
    const kD = function(DD, JD, FD) {
      let kD;
      return {
        onCreate: DD => {
          kD = DD
        },
        onPlayerAltAction: (DD, JD, FD, sD, UD, xD) => {
          xD && "Mesh" === kD.getEntityType(xD) && kD.openShop(DD, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);