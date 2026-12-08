export const id = 19;
export const ids = [19];
export const modules = {
  43601: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => AP
    });
    const AP = function(PP, JP, RP) {
      let AP;
      return {
        onCreate: PP => {
          AP = PP
        },
        onPlayerAltAction: (PP, JP, RP, fP, sP, SP) => {
          SP && "Mesh" === AP.getEntityType(SP) && AP.openShop(PP, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);