export const id = 169;
export const ids = [169];
export const modules = {
  8772: (PP, JP, RP) => {
    RP.d(JP, {
      encodeBinaryMessageWithMetricsCookies: () => fP
    });
    var AP = RP(3127);

    function fP(PP) {
      return AP.h.toBuffer(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);