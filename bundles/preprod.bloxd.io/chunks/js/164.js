export const id = 164;
export const ids = [164];
export const modules = {
  8010: (FF, jF, pF) => {
    pF.d(jF, {
      encodeBinaryMessageWithMetricsCookies: () => oF
    });
    var HF = pF(2614);

    function oF(FF) {
      return HF.m.toBuffer(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);