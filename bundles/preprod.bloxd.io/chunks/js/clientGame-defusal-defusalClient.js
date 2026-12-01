export const id = 18;
export const ids = [18];
export const modules = {
  41929: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => HF
    });
    const HF = function(FF, jF, pF) {
      let HF;
      return {
        onCreate: FF => {
          HF = FF
        },
        onPlayerAltAction: (FF, jF, pF, oF, vF, WF) => {
          WF && "Mesh" === HF.getEntityType(WF) && HF.openShop(FF, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);