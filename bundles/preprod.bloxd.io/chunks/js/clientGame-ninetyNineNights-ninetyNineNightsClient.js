export const id = 26;
export const ids = [26];
export const modules = {
  42647: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => sF
    });
    var KF = IF(34);
    const sF = function(FF, cF, IF) {
      let sF;
      return {
        onCreate: FF => {
          sF = FF
        },
        onPlayerClick: (FF, cF, IF, AF, uF, iF) => {
          cF || "Workbench" !== sF.getMetaInfo(iF).rootName || KF.k.YG("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);