export const id = 108;
export const ids = [108];
export const modules = {
  6894: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      reportCarriedGlLossWait: () => xr
    });
    var mr = or(6197);

    function xr(rr) {
      try {
        (0, mr.b)(rr.message, rr.code, void 0, {}, {})
      } catch (Wr) {
        console.warn("Couldn't report the last page's WebGL context wait", Wr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);