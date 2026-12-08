export const id = 26;
export const ids = [26];
export const modules = {
  43690: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => fP
    });
    var AP = RP(23);
    const fP = function(PP, JP, RP) {
      let fP;
      return {
        onCreate: PP => {
          fP = PP
        },
        onPlayerClick: (PP, JP, RP, sP, SP, GP) => {
          JP || "Workbench" !== fP.getMetaInfo(GP).rootName || AP.m.lg("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);