export const id = 33;
export const ids = [33];
export const modules = {
  66882: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Fw
    });
    const Fw = function() {
      let ww;
      return {
        onCreate: Pw => {
          ww = Pw
        },
        onPlayerAltAction: (Pw, Uw, Fw, Dw, uw, jw) => {
          if (!jw || "Mesh" !== ww.getEntityType(jw)) return;
          const pw = ww.getEntityName(jw);
          "Perks" === pw ? ww.openShop(Pw, !1, "Perks") : "Returning Bonus" === pw && ww.openShop(Pw, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);