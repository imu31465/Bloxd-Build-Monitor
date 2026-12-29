export const id = 26;
export const ids = [26];
export const modules = {
  66730: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Sk
    });
    var Xk = Ck(1369);
    const Sk = function(kk, ek, Ck) {
      let Sk;
      return {
        onCreate: kk => {
          Sk = kk
        },
        onPlayerClick: (kk, ek, Ck, Tk, wk, ik) => {
          ek || "Workbench" !== Sk.getMetaInfo(ik).rootName || Xk.g.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);