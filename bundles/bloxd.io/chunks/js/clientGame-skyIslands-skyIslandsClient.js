export const id = 32;
export const ids = [32];
export const modules = {
  42907: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => ks
    });
    const ks = function() {
      let ss;
      return {
        onCreate: Cs => {
          ss = Cs
        },
        onPlayerAltAction: (Cs, ts, ks, os, Es, Ps) => {
          if (!Ps || "Mesh" !== ss.getEntityType(Ps)) return;
          const Os = ss.getEntityName(Ps);
          "Perks" === Os ? ss.openShop(Cs, !1, "Perks") : "Returning Bonus" === Os && ss.openShop(Cs, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);