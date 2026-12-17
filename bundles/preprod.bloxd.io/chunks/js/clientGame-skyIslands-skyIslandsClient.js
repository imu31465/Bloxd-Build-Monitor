export const id = 33;
export const ids = [33];
export const modules = {
  67080: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => TO
    });
    const TO = function() {
      let OO;
      return {
        onCreate: DO => {
          OO = DO
        },
        onPlayerAltAction: (DO, MO, TO, SO, HO, IO) => {
          if (!IO || "Mesh" !== OO.getEntityType(IO)) return;
          const uO = OO.getEntityName(IO);
          "Perks" === uO ? OO.openShop(DO, !1, "Perks") : "Returning Bonus" === uO && OO.openShop(DO, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);