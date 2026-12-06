export const id = 709;
export const ids = [709];
export const modules = {
  67250: (ss, Cs, ts) => {
    ts.d(Cs, {
      allocateF64Mat4: () => os
    });
    var ks = ts(56635);

    function os() {
      return new ks.g(16)
    }
    os["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);