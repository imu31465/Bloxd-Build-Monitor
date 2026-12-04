export const id = 163;
export const ids = [163];
export const modules = {
  8479: (FF, cF, IF) => {
    IF.d(cF, {
      encodeBinaryMessageWithMetricsCookies: () => sF
    });
    var KF = IF(2811);

    function sF(FF) {
      return KF.k.toBuffer(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);