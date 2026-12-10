export const id = 106;
export const ids = [106];
export const modules = {
  6981: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      reportCarriedGlLossWait: () => ns
    });
    var us = Gs(6172);

    function ns(ss) {
      try {
        (0, us.d)(ss.message, ss.code, void 0, {}, {})
      } catch (ws) {
        console.warn("Couldn't report the last page's WebGL context wait", ws)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);