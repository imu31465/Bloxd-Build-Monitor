export const id = 17;
export const ids = [17];
export const modules = {
  42100: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => fe
    });
    const Be = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      fe = function(ee, Me, Pe) {
        let fe;
        return {
          onCreate: ee => {
            fe = ee
          },
          onPlayerAltAction: (ee, Me, Pe, Ee, Ne, Qe) => {
            Be.some((ee => ee[0] === Me && ee[2] === Ee)) && fe.openShop(ee, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);