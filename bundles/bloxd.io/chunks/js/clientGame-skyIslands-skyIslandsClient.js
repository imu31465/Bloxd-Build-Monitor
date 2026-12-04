export const id = 32;
export const ids = [32];
export const modules = {
  42832: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ps
    });
    const Ps = function() {
      let ss;
      return {
        onCreate: Ms => {
          ss = Ms
        },
        onPlayerAltAction: (Ms, qs, Ps, as, Ys, bs) => {
          if (!bs || "Mesh" !== ss.getEntityType(bs)) return;
          const gs = ss.getEntityName(bs);
          "Perks" === gs ? ss.openShop(Ms, !1, "Perks") : "Returning Bonus" === gs && ss.openShop(Ms, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);