export const id = 18;
export const ids = [18];
export const modules = {
  43592: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => fP
    });
    const AP = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      fP = function(PP, JP, RP) {
        let fP;
        return {
          onCreate: PP => {
            fP = PP
          },
          onPlayerAltAction: (PP, JP, RP, sP, SP, GP) => {
            AP.some((PP => PP[0] === JP && PP[2] === sP)) && fP.openShop(PP, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);