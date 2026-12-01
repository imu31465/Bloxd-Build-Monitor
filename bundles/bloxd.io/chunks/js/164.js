export const id = 164;
export const ids = [164];
export const modules = {
  7957: (rr, Lr, tr) => {
    tr.d(Lr, {
      encodeBinaryMessageWithMetricsCookies: () => sr
    });
    var pr = tr(2704);

    function sr(rr) {
      return pr.m.toBuffer(rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);