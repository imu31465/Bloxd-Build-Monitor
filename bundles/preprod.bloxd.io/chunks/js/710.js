export const id = 710;
export const ids = [710];
export const modules = {
  67265: (ss, ds, xs) => {
    xs.d(ds, {
      allocateF64Mat4: () => Bs
    });
    var fs = xs(56648);

    function Bs() {
      return new fs.e(16)
    }
    Bs["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);