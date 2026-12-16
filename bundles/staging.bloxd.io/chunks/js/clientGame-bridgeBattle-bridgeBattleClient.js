export const id = 12;
export const ids = [12];
export const modules = {
  66383: (ww, Pw, Uw) => {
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
          jw && "Mesh" === Fw.getEntityType(jw) && ("Permanent Upgrades" === Fw.getEntityName(jw) ? Fw.openShop(ww, !1, "Upgrades") : "Items" === Fw.getEntityName(jw) ? Fw.openShop(ww, !1, "Items") : "Prestige" === Fw.getEntityName(jw) && Fw.openShop(ww, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);