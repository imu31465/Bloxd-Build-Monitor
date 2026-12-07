export const id = 168;
export const ids = [168];
export const modules = {
  8703: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      encodeBinaryMessageWithMetricsCookies: () => Vb
    });
    var Yb = Qb(3067);

    function Vb(bb) {
      return Yb.p.toBuffer(bb)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);