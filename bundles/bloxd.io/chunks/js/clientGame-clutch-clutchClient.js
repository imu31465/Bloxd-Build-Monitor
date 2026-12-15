export const id = 17;
export const ids = [17];
export const modules = {
  66490: (DD, JD, FD) => {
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
          xD && "Mesh" === kD.getEntityType(xD) && "Quartermaster" === kD.getEntityName(xD) && kD.openShop(DD, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);