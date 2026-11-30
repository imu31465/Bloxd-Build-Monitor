export const id = 14;
export const ids = [14];
export const modules = {
  41376: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ts
    });
    const Ts = function(ss, Qs, fs) {
      let Ts;
      return {
        onCreate: ss => {
          Ts = ss
        },
        onPlayerAltAction: (ss, Qs, fs, ws, Ds, Ks) => {
          Ks && "Mesh" === Ts.getEntityType(Ks) && "Quartermaster" === Ts.getEntityName(Ks) && Ts.openShop(ss, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);