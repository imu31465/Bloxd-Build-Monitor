export const id = 108;
export const ids = [108];
export const modules = {
  6887: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      reportCarriedGlLossWait: () => ef
    });
    var bf = If(6190);

    function ef(ff) {
      try {
        (0, bf.c)(ff.message, ff.code, void 0, {}, {})
      } catch (tf) {
        console.warn("Couldn't report the last page's WebGL context wait", tf)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);