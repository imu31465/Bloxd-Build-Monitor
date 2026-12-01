export const id = 15;
export const ids = [15];
export const modules = {
  41786: (FF, jF, pF) => {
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
          WF && "Mesh" === HF.getEntityType(WF) && "Quartermaster" === HF.getEntityName(WF) && HF.openShop(FF, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);