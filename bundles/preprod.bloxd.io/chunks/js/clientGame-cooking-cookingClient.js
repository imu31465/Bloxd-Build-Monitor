export const id = 18;
export const ids = [18];
export const modules = {
  43900: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Rt
    });
    const Lt = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Rt = function(tt, pt, ht) {
        let Rt;
        return {
          onCreate: tt => {
            Rt = tt
          },
          onPlayerAltAction: (tt, pt, ht, At, bt, Ut) => {
            Lt.some((tt => tt[0] === pt && tt[2] === At)) && Rt.openShop(tt, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);