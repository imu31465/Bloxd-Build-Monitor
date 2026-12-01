export const id = 18;
export const ids = [18];
export const modules = {
  42104: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Be
    });
    const Be = function(ee, Me, Pe) {
      let Be;
      return {
        onCreate: ee => {
          Be = ee
        },
        onPlayerAltAction: (ee, Me, Pe, fe, Ee, Ne) => {
          Ne && "Mesh" === Be.getEntityType(Ne) && Be.openShop(ee, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);