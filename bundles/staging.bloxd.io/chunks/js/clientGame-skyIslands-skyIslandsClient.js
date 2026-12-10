export const id = 33;
export const ids = [33];
export const modules = {
  64736: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => bf
    });
    const bf = function() {
      let ff;
      return {
        onCreate: tf => {
          ff = tf
        },
        onPlayerAltAction: (tf, If, bf, ef, Lf, nf) => {
          if (!nf || "Mesh" !== ff.getEntityType(nf)) return;
          const Ef = ff.getEntityName(nf);
          "Perks" === Ef ? ff.openShop(tf, !1, "Perks") : "Returning Bonus" === Ef && ff.openShop(tf, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);