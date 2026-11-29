export const id = 24;
export const ids = [24];
export const modules = {
  41192: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => aX
    });
    var fX = CX(27);
    const aX = function(XX, RX, CX) {
      let aX;
      return {
        onCreate: XX => {
          aX = XX
        },
        onPlayerClick: (XX, RX, CX, nX, AX, oX) => {
          RX || "Workbench" !== aX.getMetaInfo(oX).rootName || fX.j.ed("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);