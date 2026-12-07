export const id = 18;
export const ids = [18];
export const modules = {
  43228: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Vb
    });
    const Yb = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Vb = function(bb, Lb, Qb) {
        let Vb;
        return {
          onCreate: bb => {
            Vb = bb
          },
          onPlayerAltAction: (bb, Lb, Qb, Hb, Sb, rb) => {
            Yb.some((bb => bb[0] === Lb && bb[2] === Hb)) && Vb.openShop(bb, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);