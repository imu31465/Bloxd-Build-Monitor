export const id = 20;
export const ids = [20];
export const modules = {
  66612: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Fw
    });
    const Fw = function(ww, Pw, Uw) {
      let Fw;
      return {
        onCreate: ww => {
          Fw = ww
        },
        onPlayerAltAction: (ww, Pw, Uw, Dw, uw, jw) => {
          jw && "Mesh" === Fw.getEntityType(jw) && Fw.openShop(ww, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);