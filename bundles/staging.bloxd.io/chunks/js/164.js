export const id = 164;
export const ids = [164];
export const modules = {
  7640: (tt, jt, bt) => {
    bt.d(jt, {
      encodeBinaryMessageWithMetricsCookies: () => qt
    });
    var dt = bt(2470);

    function qt(tt) {
      return dt.m.toBuffer(tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);