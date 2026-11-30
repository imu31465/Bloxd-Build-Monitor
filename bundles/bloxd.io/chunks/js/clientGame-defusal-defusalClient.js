export const id = 17;
export const ids = [17];
export const modules = {
  41483: (ss, Qs, fs) => {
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
          Ks && "Mesh" === Ts.getEntityType(Ks) && Ts.openShop(ss, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);