export const id = 27;
export const ids = [27];
export const modules = {
  64614: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => yT
    });
    var dT = NT(32);
    const yT = function(TT, wT, NT) {
      let yT;
      return {
        onCreate: TT => {
          yT = TT
        },
        onPlayerClick: (TT, wT, NT, rT, xT, YT) => {
          wT || "Workbench" !== yT.getMetaInfo(YT).rootName || dT.h.Xh("toggleMenu", "inventory|Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);