export const id = 106;
export const ids = [106];
export const modules = {
  6760: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      reportCarriedGlLossWait: () => fP
    });
    var AP = RP(6013);

    function fP(PP) {
      try {
        (0, AP.c)(PP.message, PP.code, void 0, {}, {})
      } catch (JP) {
        console.warn("Couldn't report the last page's WebGL context wait", JP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);