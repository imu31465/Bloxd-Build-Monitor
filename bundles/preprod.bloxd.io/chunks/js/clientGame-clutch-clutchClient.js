export const id = 16;
export const ids = [16];
export const modules = {
  43455: (PP, JP, RP) => {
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
          SP && "Mesh" === AP.getEntityType(SP) && "Quartermaster" === AP.getEntityName(SP) && AP.openShop(PP, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);