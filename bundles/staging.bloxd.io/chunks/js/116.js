export const id = 116;
export const ids = [116];
export const modules = {
  7675: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      reportCarriedGlLossWait: () => Dw
    });
    var Fw = Uw(6860);

    function Dw(ww) {
      try {
        (0, Fw.c)(ww.message, ww.code, void 0, {}, {})
      } catch (Pw) {
        console.warn("Couldn't report the last page's WebGL context wait", Pw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);