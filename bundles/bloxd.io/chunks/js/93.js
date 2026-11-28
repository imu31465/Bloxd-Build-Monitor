export const id = 93;
export const ids = [93];
export const modules = {
  5511: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      reportCarriedGlLossWait: () => qt
    });
    var dt = bt(5145);

    function qt(tt) {
      try {
        (0, dt.e)(tt.message, tt.code, void 0, {}, {})
      } catch (jt) {
        console.warn("Couldn't report the last page's WebGL context wait", jt)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);