export const id = 15;
export const ids = [15];
export const modules = {
  41961: (ee, Me, Pe) => {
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
          Ne && "Mesh" === Be.getEntityType(Ne) && "Quartermaster" === Be.getEntityName(Ne) && Be.openShop(ee, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);