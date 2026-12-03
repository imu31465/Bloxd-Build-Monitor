export const id = 710;
export const ids = [710];
export const modules = {
  67410: (UU, uU, FU) => {
    FU.d(uU, {
      allocateF64Mat4: () => aU
    });
    var tU = FU(56809);

    function aU() {
      return new tU.e(16)
    }
    aU["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);