export const id = 17;
export const ids = [17];
export const modules = {
  66456: (ww, Pw, Uw) => {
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
          jw && "Mesh" === Fw.getEntityType(jw) && "Quartermaster" === Fw.getEntityName(jw) && Fw.openShop(ww, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);