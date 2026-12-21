export const id = 27;
export const ids = [27];
export const modules = {
  66681: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Yk
    });
    var rk = jk(1386);
    const Yk = function(kk, Rk, jk) {
      let Yk;
      return {
        onCreate: kk => {
          Yk = kk
        },
        onPlayerClick: (kk, Rk, jk, Qk, wk, Tk) => {
          Rk || "Workbench" !== Yk.getMetaInfo(Tk).rootName || rk.g.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);