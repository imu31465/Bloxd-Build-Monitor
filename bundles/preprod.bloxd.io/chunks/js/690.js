export const id = 690;
export const ids = [690];
export const modules = {
  65804: (FF, jF, pF) => {
    pF.d(jF, {
      allocateF64Mat4: () => oF
    });
    var HF = pF(55144);

    function oF() {
      return new HF.e(16)
    }
    oF["@@MAT4_STORAGE_F64@@"] = !0
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);