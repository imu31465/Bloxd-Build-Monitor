export const id = 168;
export const ids = [168];
export const modules = {
  8934: (ss, ws, Gs) => {
    Gs.d(ws, {
      encodeBinaryMessageWithMetricsCookies: () => ns
    });
    var us = Gs(3099);

    function ns(ss) {
      return us.l.toBuffer(ss)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);