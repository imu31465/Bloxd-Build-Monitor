export const id = 27;
export const ids = [27];
export const modules = {
  66769: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Dw
    });
    var Fw = Uw(1392);
    const Dw = function(ww, Pw, Uw) {
      let Dw;
      return {
        onCreate: ww => {
          Dw = ww
        },
        onPlayerClick: (ww, Pw, Uw, uw, jw, pw) => {
          Pw || "Workbench" !== Dw.getMetaInfo(pw).rootName || Fw.b.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);